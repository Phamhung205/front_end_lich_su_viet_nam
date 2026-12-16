Add-Type -AssemblyName System.Drawing
$files = @(
  'public\images\events\x-e-nguyen-dinh-thi.jpg',
  'public\images\periods\x-dn-au-lac.jpg'
)
$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 85)
foreach ($f in $files) {
  $full = (Resolve-Path $f).Path
  $img = [System.Drawing.Image]::FromFile($full)
  $bmp = New-Object System.Drawing.Bitmap($img.Width, $img.Height)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.DrawImage($img, 0, 0)
  $img.Dispose()
  $bmp.Save($full, $enc, $ep)
  $g.Dispose(); $bmp.Dispose()
  Write-Output "converted $f"
}
