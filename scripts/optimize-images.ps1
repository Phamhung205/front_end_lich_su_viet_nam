# Tối ưu ảnh: resize max 1600px, nén JPEG quality 85.
Add-Type -AssemblyName System.Drawing
$root = Join-Path $PSScriptRoot '..\public\images'
$files = Get-ChildItem -Recurse $root -File
foreach ($f in $files) {
  try {
    $img = [System.Drawing.Image]::FromFile($f.FullName)
    $w = $img.Width; $h = $img.Height
    $maxW = 1600
    if ($w -le $maxW -and $f.Extension -eq '.jpg') {
      # vẫn nén lại nếu file lớn
      if ($f.Length -lt 400KB) { $img.Dispose(); continue }
    }
    $scale = [Math]::Min(1.0, $maxW / $w)
    $nw = [int]($w * $scale); $nh = [int]($h * $scale)
    $bmp = New-Object System.Drawing.Bitmap($nw, $nh)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($img, 0, 0, $nw, $nh)
    $img.Dispose()
    $enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
    $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 85L)
    $tmpJpg = $f.FullName -replace '\.(png|jpg)$', '.jpg'
    $bmp.Save($tmpJpg, $enc, $ep)
    $g.Dispose(); $bmp.Dispose()
    if ($tmpJpg -ne $f.FullName) { Remove-Item $f.FullName }
    $newSize = (Get-Item $tmpJpg).Length
    Write-Output ("{0} -> {1}KB ({2}x{3})" -f $f.Name, [int]($newSize/1KB), $nw, $nh)
  } catch {
    Write-Output ("FAIL {0}: {1}" -f $f.Name, $_.Exception.Message)
  }
}
