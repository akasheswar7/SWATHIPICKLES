Add-Type -AssemblyName System.Drawing
$filePath = "c:\SWATHI PICKLES WEBSITE\images\hero_full_reference.jpg"
$img = [System.Drawing.Image]::FromFile($filePath)
Write-Output "Width: $($img.Width), Height: $($img.Height)"

# Function to crop and save
function Crop-Image($source, $x, $y, $w, $h, $destPath) {
    $rect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)
    $bmp = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $destRect = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
    $g.DrawImage($source, $destRect, $rect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()
    $bmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $bmp.Dispose()
    Write-Output "Saved: $destPath ($w x $h)"
}

# The reference image is approximately 1920x1080 or 1280x720 or similar aspect ratio.
# Let's crop:
# 1. Logo pot: around top left
# 2. Hero Right composition: right half of the image down to the category cards
# 3. Five category cards thumbnails
$w = $img.Width
$h = $img.Height

# Hero right side: roughly x = 0.40 * w to 0.98 * w, y = 0.08 * h to 0.69 * h
$heroRightX = [int]($w * 0.41)
$heroRightY = [int]($h * 0.09)
$heroRightW = [int]($w * 0.58)
$heroRightH = [int]($h * 0.60)
Crop-Image $img $heroRightX $heroRightY $heroRightW $heroRightH "c:\SWATHI PICKLES WEBSITE\images\hero_jars_showcase.jpg"

# Logo Pot: roughly x = 0.03 * w, y = 0.015 * h, w = 0.07 * w, h = 0.08 * h
$logoX = [int]($w * 0.025)
$logoY = [int]($h * 0.015)
$logoW = [int]($w * 0.08)
$logoH = [int]($h * 0.08)
Crop-Image $img $logoX $logoY $logoW $logoH "c:\SWATHI PICKLES WEBSITE\images\brand_logo_pot.jpg"

# Category 1 thumbnail (Pickles bowl):
$c1X = [int]($w * 0.14)
$c1Y = [int]($h * 0.73)
$c1W = [int]($w * 0.07)
$c1H = [int]($h * 0.12)
Crop-Image $img $c1X $c1Y $c1W $c1H "c:\SWATHI PICKLES WEBSITE\images\cat_pickles.jpg"

# Category 2 thumbnail (Spicy specials bowl):
$c2X = [int]($w * 0.32)
$c2Y = [int]($h * 0.73)
$c2W = [int]($w * 0.07)
$c2H = [int]($h * 0.12)
Crop-Image $img $c2X $c2Y $c2W $c2H "c:\SWATHI PICKLES WEBSITE\images\cat_spicy.jpg"

# Category 3 thumbnail (Lemons on board):
$c3X = [int]($w * 0.51)
$c3Y = [int]($h * 0.73)
$c3W = [int]($w * 0.07)
$c3H = [int]($h * 0.12)
Crop-Image $img $c3X $c3Y $c3W $c3H "c:\SWATHI PICKLES WEBSITE\images\cat_flavours.jpg"

# Category 4 thumbnail (Clay barni pot):
$c4X = [int]($w * 0.69)
$c4Y = [int]($h * 0.73)
$c4W = [int]($w * 0.07)
$c4H = [int]($h * 0.12)
Crop-Image $img $c4X $c4Y $c4W $c4H "c:\SWATHI PICKLES WEBSITE\images\cat_story.jpg"

# Category 5 thumbnail (Video cooking thumbnail):
$c5X = [int]($w * 0.88)
$c5Y = [int]($h * 0.73)
$c5W = [int]($w * 0.07)
$c5H = [int]($h * 0.12)
Crop-Image $img $c5X $c5Y $c5W $c5H "c:\SWATHI PICKLES WEBSITE\images\cat_recipes.jpg"

$img.Dispose()
