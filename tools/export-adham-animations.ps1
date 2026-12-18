param([string]$SourceDirectory = 'D:\ADHAM LAP 11\LAP.11', [string]$OutputDirectory = "$PSScriptRoot/../public/assets")
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -Path "$PSScriptRoot/SpriteExtract.cs" -ReferencedAssemblies System.Drawing
$sheets = @{ idle = '4841b069'; walk = 'a07797d1'; run = '20444775'; jump = 'c28eba60' }
foreach ($name in $sheets.Keys) {
  $file = @(Get-ChildItem -LiteralPath $SourceDirectory -File | Where-Object Name -Match $sheets[$name])
  if ($file.Count -ne 1) { throw "Expected one source sheet for $name" }
  [SpriteExtract]::Export($file[0].FullName, (Join-Path $OutputDirectory "adham-$name.png"), ($name -eq 'run'))
  "Exported $name"
}
