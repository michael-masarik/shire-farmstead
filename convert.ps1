#!/opt/homebrew/bin/pwsh

$dir = "src/assets/workshop-gallery"
$index = 0
Get-ChildItem -Path $dir -File | 
 Where-Object { $_.Extension -match '^\.(heic|heif|png|jpe?g)$' } |
  ForEach-Object {
    $dest = Join-Path $dir ($_.BaseName + '.webp')
    magick $_.FullName -auto-orient -strip -resize '2000x2000>' -quality 82 $dest
    if ($LASTEXITCODE -ne 0) { Write-Warning "Failed: $($_.Name)" }
    $index++
  }
  Write-Host "Updated $index file(s)" -ForegroundColor Green
# foreach ($file in $files) {
#     Rename-Item -LiteralPath $file.FullName -NewName "$index$($file.Extension.ToLower())" 
#     $index++
# }

