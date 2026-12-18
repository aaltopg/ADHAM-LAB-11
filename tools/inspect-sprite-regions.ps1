$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -Path "$PSScriptRoot/SpriteExtract.cs" -ReferencedAssemblies System.Drawing
Get-ChildItem -LiteralPath 'D:\ADHAM LAP 11\LAP.11' -File | Where-Object Name -Match 'c28eba60|20444775|a07797d1|4841b069' | ForEach-Object {
  $_.Name
  $sheet = [SpriteExtract]::Analyze($_.FullName, ($_.Name -match '20444775'))
  $sheet.Regions | ForEach-Object { $_.ToString() }
}
