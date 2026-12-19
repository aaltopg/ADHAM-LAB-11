param(
  [Parameter(Mandatory = $true)][string]$ReferencePath,
  [Parameter(Mandatory = $true)][string]$OutputPath
)

Add-Type -AssemblyName System.Drawing
$reference = [System.Drawing.Image]::FromFile($ReferencePath)
$scale = 3
$canvas = [System.Drawing.Bitmap]::new(340 * $scale, 720 * $scale, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$graphics = [System.Drawing.Graphics]::FromImage($canvas)
$outline = [System.Drawing.Drawing2D.GraphicsPath]::new()
try {
  if ($reference.Width -ne 2048 -or $reference.Height -ne 2048) { throw "Expected the 2048px reference sheet." }
  $points = @(
    @(119,22),@(139,19),@(157,23),@(172,31),@(183,41),@(189,55),@(190,73),@(185,92),
    @(191,97),@(193,107),@(188,120),@(179,130),@(173,143),@(179,151),@(198,159),
    @(213,171),@(224,188),@(231,207),@(239,229),@(249,251),@(258,271),@(261,289),
    @(258,309),@(254,327),@(256,344),@(260,355),@(260,370),@(254,384),@(250,398),
    @(241,414),@(231,426),@(223,429),@(216,422),@(214,413),@(216,400),@(214,387),
    @(207,376),@(205,394),@(209,416),@(210,440),@(214,463),@(220,485),@(220,509),
    @(225,526),@(230,544),@(231,562),@(224,582),@(224,596),@(233,603),@(239,617),
    @(241,635),@(249,650),@(264,665),@(269,677),@(264,684),@(243,687),@(222,684),
    @(207,679),@(200,668),@(199,652),@(196,634),@(195,614),@(196,596),@(190,584),
    @(186,563),@(181,544),@(177,523),@(171,501),@(165,480),@(158,457),@(150,431),
    @(144,408),@(139,432),@(133,456),@(127,481),@(122,504),@(117,525),@(112,548),
    @(109,568),@(108,586),@(104,597),@(106,614),@(105,632),@(101,647),@(101,660),
    @(93,673),@(80,681),@(57,686),@(34,683),@(26,677),@(28,665),@(37,653),
    @(50,641),@(63,630),@(69,615),@(74,602),@(76,590),@(70,575),@(70,558),
    @(75,538),@(77,517),@(76,495),@(79,474),@(83,452),@(83,431),@(79,414),
    @(74,399),@(70,390),@(65,400),@(62,412),@(59,424),@(53,430),@(46,426),
    @(39,414),@(34,401),@(34,386),@(37,372),@(37,355),@(42,342),@(44,324),
    @(40,310),@(38,295),@(41,278),@(48,259),@(54,241),@(61,218),@(68,198),
    @(76,182),@(89,170),@(104,160),@(112,151),@(111,140),@(104,131),@(98,120),
    @(93,108),@(94,98),@(99,92),@(94,81),@(91,67),@(94,52),@(101,39),@(108,30)
  )
  $scaled = [System.Drawing.PointF[]]@($points | ForEach-Object { [System.Drawing.PointF]::new($_[0] * $scale, $_[1] * $scale) })
  $outline.AddPolygon($scaled)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.SetClip($outline)
  $graphics.DrawImage($reference, [System.Drawing.Rectangle]::new(0,0,340*$scale,720*$scale), [System.Drawing.Rectangle]::new(105,200,340,720), [System.Drawing.GraphicsUnit]::Pixel)
  $result = [System.Drawing.Bitmap]::new(260,680,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $resize = [System.Drawing.Graphics]::FromImage($result)
  try {
    $resize.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $resize.DrawImage($canvas, [System.Drawing.Rectangle]::new(0,0,260,680), [System.Drawing.Rectangle]::new(20*$scale,15*$scale,260*$scale,680*$scale), [System.Drawing.GraphicsUnit]::Pixel)
    $result.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
  } finally { $resize.Dispose(); $result.Dispose() }
} finally { $outline.Dispose(); $graphics.Dispose(); $canvas.Dispose(); $reference.Dispose() }
