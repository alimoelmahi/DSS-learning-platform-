$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

function Get-DocumentBlocks([string]$path) {
  $zip = [IO.Compression.ZipFile]::OpenRead((Join-Path $PSScriptRoot "..\$path"))
  try {
      $reader = [IO.StreamReader]::new($zip.GetEntry('word/document.xml').Open())
    try { $xml = [xml]$reader.ReadToEnd() } finally { $reader.Dispose() }
    $relsReader = [IO.StreamReader]::new($zip.GetEntry('word/_rels/document.xml.rels').Open())
    try { $relsXml = [xml]$relsReader.ReadToEnd() } finally { $relsReader.Dispose() }
  } finally {
    $zip.Dispose()
  }

  $ns = New-Object Xml.XmlNamespaceManager($xml.NameTable)
  $ns.AddNamespace('w', 'http://schemas.openxmlformats.org/wordprocessingml/2006/main')
  $ns.AddNamespace('a', 'http://schemas.openxmlformats.org/drawingml/2006/main')
  $ns.AddNamespace('r', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships')
  $imageRelationships = @{}
  foreach ($relationship in $relsXml.Relationships.Relationship) {
    if ($relationship.Type -match '/image$') { $imageRelationships[$relationship.Id] = $relationship.Target }
  }
  $sections = @()
  $current = $null
  $started = $false

  foreach ($node in $xml.document.body.ChildNodes) {
    if ($node.LocalName -eq 'p') {
      $text = (($node.SelectNodes('.//w:t', $ns) | ForEach-Object InnerText) -join '').Trim()
      $imageIds = $node.SelectNodes('.//a:blip/@r:embed', $ns) | ForEach-Object { $_.Value }
      foreach ($imageId in $imageIds) {
        if ($started -and $null -ne $current -and $imageRelationships.ContainsKey($imageId)) {
          $target = $imageRelationships[$imageId].Replace('/', '\')
          $current.blocks.Add([ordered]@{ type = 'image'; file = $target.Replace('\', '/') })
        }
      }
      if (-not $text) { continue }
      $outline = $node.SelectSingleNode('./w:pPr/w:outlineLvl/@w:val', $ns)
      $level = if ($outline) { [int]$outline.Value } else { $null }
      $sizeValues = $node.SelectNodes('.//w:sz/@w:val', $ns) | ForEach-Object { [int]$_.Value }
      $maxSize = if ($sizeValues) { ($sizeValues | Measure-Object -Maximum).Maximum } else { 0 }
      $bold = ($node.SelectNodes('.//w:rPr/w:b', $ns).Count + $node.SelectNodes('.//w:rPr/w:bCs', $ns).Count) -gt 0

      if (($level -eq 0 -or $level -eq 1) -and $maxSize -ge 28) {
        if ($level -eq 0 -and -not $started) { $started = $true }
        if (-not $started) { continue }
        $current = [ordered]@{
          level = $level
          title = $text
          blocks = [Collections.Generic.List[object]]::new()
        }
        $sections += $current
        continue
      }

      if (-not $started -or $null -eq $current) { continue }
      $style = $node.SelectSingleNode('./w:pPr/w:pStyle/@w:val', $ns)
      $type = if ($style -and $style.Value -eq 'ListParagraph') { 'bullet' } else { 'paragraph' }
      $current.blocks.Add([ordered]@{ type = $type; text = $text })
      continue
    }

    if ($node.LocalName -eq 'tbl' -and $started -and $null -ne $current) {
      $tableRows = [Collections.Generic.List[object]]::new()
      foreach ($row in $node.SelectNodes('./w:tr', $ns)) {
        $cells = [string[]]@(
          foreach ($cell in $row.SelectNodes('./w:tc', $ns)) {
            (($cell.SelectNodes('.//w:t', $ns) | ForEach-Object InnerText) -join '').Trim()
          }
        )
        $tableRows.Add($cells)
      }
      if ($tableRows.Count -gt 0) {
        $current.blocks.Add([ordered]@{ type = 'table'; rows = $tableRows.ToArray() })
      }
    }
  }

  return @($sections)
}

function ConvertTo-JsonLiteral([object]$value) {
  return ConvertTo-Json $value -Depth 20 -Compress | ForEach-Object { $_.Replace("'", '\u0027') }
}

$english = @(Get-DocumentBlocks 'ToT_Course_Module_09122026.docx')
$arabic = @(Get-DocumentBlocks 'ToT_Course_Module_09122026_AR.docx')
if ($english.Count -ne $arabic.Count) {
  throw "English sections ($($english.Count)) do not match Arabic sections ($($arabic.Count))."
}
for ($index = 0; $index -lt $english.Count; $index++) {
  if ($english[$index].level -ne $arabic[$index].level) {
    throw "Section level mismatch at index $index."
  }
  if ($english[$index].blocks.Count -ne $arabic[$index].blocks.Count) {
    throw "Block count mismatch at section ${index}: $($english[$index].title) / $($arabic[$index].title)"
  }
  for ($blockIndex = 0; $blockIndex -lt $english[$index].blocks.Count; $blockIndex++) {
    if ($english[$index].blocks[$blockIndex].type -ne $arabic[$index].blocks[$blockIndex].type) {
      throw "Block type mismatch at section $index block $blockIndex."
    }
  }
}

$paired = for ($index = 0; $index -lt $english.Count; $index++) {
  $blocks = for ($blockIndex = 0; $blockIndex -lt $english[$index].blocks.Count; $blockIndex++) {
    $enBlock = $english[$index].blocks[$blockIndex]
    $arBlock = $arabic[$index].blocks[$blockIndex]
    if ($enBlock.type -eq 'table') {
      [ordered]@{ type = 'table'; rows = [ordered]@{ en = $enBlock.rows; ar = $arBlock.rows } }
    } elseif ($enBlock.type -eq 'image') {
      [ordered]@{ type = 'image'; file = "tot-course-media/$([IO.Path]::GetFileName($enBlock.file))" }
    } else {
      [ordered]@{ type = $enBlock.type; text = [ordered]@{ en = $enBlock.text; ar = $arBlock.text } }
    }
  }
  [ordered]@{ level = $english[$index].level; title = [ordered]@{ en = $english[$index].title; ar = $arabic[$index].title }; blocks = @($blocks) }
}

$imageOutput = Join-Path $PSScriptRoot '..\public\tot-course-media'
if (Test-Path $imageOutput) { Remove-Item $imageOutput -Recurse -Force }
[IO.Directory]::CreateDirectory($imageOutput) | Out-Null
$usedMedia = [Collections.Generic.HashSet[string]]::new([StringComparer]::OrdinalIgnoreCase)
foreach ($section in $paired) {
  foreach ($block in $section.blocks) {
    if ($block.type -eq 'image') { [void]$usedMedia.Add([IO.Path]::GetFileName($block.file)) }
  }
}
$imageZip = [IO.Compression.ZipFile]::OpenRead((Join-Path $PSScriptRoot '..\ToT_Course_Module_09122026.docx'))
try {
  foreach ($entry in $imageZip.Entries) {
    if ($entry.FullName -like 'word/media/*' -and $entry.Length -gt 0 -and $usedMedia.Contains($entry.Name)) {
      $targetStream = [IO.File]::Create((Join-Path $imageOutput $entry.Name))
      try { $entry.Open().CopyTo($targetStream) } finally { $targetStream.Dispose() }
    }
  }
} finally { $imageZip.Dispose() }

$content = "export type TotText = { en: string; ar: string }`nexport type TotBlock = { type: 'paragraph' | 'bullet'; text: TotText } | { type: 'table'; rows: { en: string[][]; ar: string[][] } } | { type: 'image'; file: string }`nexport type TotSectionSource = { level: number; title: TotText; blocks: TotBlock[] }`n`nexport const totCourseSections: TotSectionSource[] = $(ConvertTo-JsonLiteral $paired)`n"
$outputPath = Join-Path $PSScriptRoot '..\src\totCourseContent.ts'
[IO.File]::WriteAllText($outputPath, $content, [Text.UTF8Encoding]::new($false))
Write-Output "Generated $outputPath with $($paired.Count) bilingual sections."
