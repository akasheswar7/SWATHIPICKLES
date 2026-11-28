Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile('c:\SWATHI PICKLES WEBSITE\images\menu_pickles.png')
$w = $img.Width
$h = $img.Height
Write-Output "Dimensions: $w x $h"

# Crop the authentic bowl:
$rect = New-Object System.Drawing.Rectangle([int]($w * 0.52), [int]($h * 0.54), [int]($w * 0.44), [int]($h * 0.32))
$bmp = New-Object System.Drawing.Bitmap($rect.Width, $rect.Height)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.DrawImage($img, (New-Object System.Drawing.Rectangle(0,0,$rect.Width,$rect.Height)), $rect, [System.Drawing.GraphicsUnit]::Pixel)
$g.Dispose()
$bmp.Save('c:\SWATHI PICKLES WEBSITE\images\authentic_pickle_bowl.png', [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
$img.Dispose()
Write-Output "Successfully saved authentic_pickle_bowl.png"
