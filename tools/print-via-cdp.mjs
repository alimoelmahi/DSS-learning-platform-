const targets = await (await fetch('http://127.0.0.1:9222/json')).json()

async function printTarget(target, output, route) {
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  let nextId = 1
  const pending = new Map()

  ws.onmessage = event => {
    const message = JSON.parse(event.data)
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message)
      pending.delete(message.id)
    }
  }

  await new Promise((resolve, reject) => {
    ws.onopen = resolve
    ws.onerror = reject
  })

  function send(method, params = {}) {
    const id = nextId++
    ws.send(JSON.stringify({ id, method, params }))
    return new Promise(resolve => pending.set(id, resolve))
  }

  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setEmulatedMedia', { media: 'print' })
  await send('Runtime.evaluate', {
    expression: `window.location.hash=''; window.dispatchEvent(new HashChangeEvent('hashchange')); window.location.hash='${route}'; window.dispatchEvent(new HashChangeEvent('hashchange'));`,
    awaitPromise: true,
  })
  await new Promise(resolve => setTimeout(resolve, 2000))
  await send('Runtime.evaluate', { expression: 'document.fonts && document.fonts.ready', awaitPromise: true })

  const pdf = await send('Page.printToPDF', {
    landscape: route === '/schedule',
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false,
    scale: 1,
  })

  if (!pdf.result?.data) throw new Error(`PDF generation failed for ${route}`)
  const fs = await import('node:fs/promises')
  await fs.writeFile(output, Buffer.from(pdf.result.data, 'base64'))
  ws.close()
}

const pageTarget = targets.find(target => target.type === 'page')

if (pageTarget) {
  await printTarget(pageTarget, 'print-schedule-cdp.pdf', '/schedule')
  await printTarget(pageTarget, 'print-evaluation-cdp.pdf', '/evaluation')
}

console.log(JSON.stringify({
  schedule: pageTarget ? 'print-schedule-cdp.pdf' : null,
  evaluation: pageTarget ? 'print-evaluation-cdp.pdf' : null,
}, null, 2))
