# Nén riêng ảnh mở rộng (x-*.jpg): max 1200px, JPEG q80
Add-Type -AssemblyName System.Drawing
$files = Get-ChildItem -Recurse 'public\images' -Filter 'x-*.jpg'
$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 80)
$totalBefore = 0; $totalAfter = 0
foreach ($f in $files) {
  $before = $f.Length
  $img = [System.Drawing.Image]::FromFile($f.FullName)
  $w = $img.Width; $h = $img.Height
  $maxW = 1200
  $scale = [Math]::Min(1.0, $maxW / $w)
  $nw = [Math]::Max(1, [int]($w * $scale)); $nh = [Math]::Max(1, [int]($h * $scale))
  $bmp = New-Object System.Drawing.Bitmap($nw, $nh)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.DrawImage($img, 0, 0, $nw, $nh)
  $img.Dispose()
  $bmp.Save($f.FullName, $enc, $ep)
  $g.Dispose(); $bmp.Dispose()
  $after = (Get-Item $f.FullName).Length
  $totalBefore += $before; $totalAfter += $after
}
Write-Output ("{0} files: {1:N1}MB -> {2:N1}MB" -f $files.Count, ($totalBefore/1MB), ($totalAfter/1MB))
