$ErrorActionPreference = 'Stop'
$source = Join-Path $PSScriptRoot 'skills/meet-manager'
$out = Join-Path $PSScriptRoot 'dist'
New-Item -ItemType Directory -Force -Path $out | Out-Null
$zip = Join-Path $out 'meet-manager.zip'
[System.IO.Compression.ZipFile]::CreateFromDirectory($source, ($tmp = Join-Path $out ([IO.Path]::GetRandomFileName())), [System.IO.Compression.CompressionLevel]::Optimal, $true)
Move-Item -LiteralPath $tmp -Destination $zip -Force
Write-Output $zip
