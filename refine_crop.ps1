Add-Type -AssemblyName System.Drawing
$filePath = "c:\SWATHI PICKLES WEBSITE\images\hero_full_reference.jpg"
$img = [System.Drawing.Image]::FromFile($filePath)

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

# The reference image has:
# Header: y = 0 to 65
# Hero content: y = 65 to 405
# Category cards: y = 412 to 510
# Brand strip: y = 515 to 565

# 1. Exact Hero Right Showcase (from basket & speech bubble down to wooden table edge):
# x: 420 to 1015 (w = 595), y: 65 to 405 (h = 340)
Crop-Image $img 425 65 590 340 "c:\SWATHI PICKLES WEBSITE\images\hero_jars_showcase.jpg"

# 2. Logo Pot & leaves (clean crop):
# x: 30 to 110 (w = 80), y: 15 to 65 (h = 50)
Crop-Image $img 30 16 80 50 "c:\SWATHI PICKLES WEBSITE\images\brand_logo_pot.png"

# 3. Category Cards thumbnails (the right-side circular or plate food images):
# Card 1 (Pickles):
Crop-Image $img 148 425 60 70 "c:\SWATHI PICKLES WEBSITE\images\cat_pickles.jpg"

# Card 2 (Spicy Specials):
Crop-Image $img 338 425 68 70 "c:\SWATHI PICKLES WEBSITE\images\cat_spicy.jpg"

# Card 3 (Traditional Flavours - Lemons):
Crop-Image $img 522 425 68 70 "c:\SWATHI PICKLES WEBSITE\images\cat_flavours.jpg"

# Card 4 (Our Story - Jaadi/Barni pot):
Crop-Image $img 710 425 68 70 "c:\SWATHI PICKLES WEBSITE\images\cat_story.jpg"

# Card 5 (Recipes & Videos - Video thumbnail):
Crop-Image $img 898 425 72 70 "c:\SWATHI PICKLES WEBSITE\images\cat_recipes.jpg"

$img.Dispose()
