# Baut beide Lebensläufe und legt die PDFs in assets/docs/ ab.
# Ausführen:  Rechtsklick > "Mit PowerShell ausführen"  oder  powershell -File cv/build.ps1
$ErrorActionPreference = "Stop"
$src  = Join-Path $PSScriptRoot "src"
$out  = Join-Path $PSScriptRoot "..\assets\docs"
$tmp  = Join-Path $PSScriptRoot "build"
New-Item -ItemType Directory -Force $out, $tmp | Out-Null

$docs = @{ "CV_de" = "Lebenslauf_Luca_Hindelang_DE.pdf"; "CV_en" = "Resume_Luca_Hindelang_EN.pdf" }
Push-Location $src
try {
  foreach ($name in $docs.Keys) {
    Write-Host "Baue $name ..."
    pdflatex -interaction=nonstopmode -halt-on-error -output-directory="$tmp" "$name.tex" | Out-Null
    if ($LASTEXITCODE -ne 0) { Get-Content "$tmp\$name.log" -Tail 30; throw "Fehler in $name.tex" }
    Copy-Item "$tmp\$name.pdf" (Join-Path $out $docs[$name]) -Force
  }
} finally { Pop-Location }
Write-Host "Fertig: $out"
