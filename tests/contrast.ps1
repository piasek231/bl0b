$ErrorActionPreference = 'Stop'
function Luminance($hex) {
    $rgb = foreach ($i in 0,2,4) {
        $c = [Convert]::ToInt32($hex.Substring($i,2),16) / 255.0
        if ($c -le 0.04045) { $c / 12.92 } else { [Math]::Pow((($c + 0.055) / 1.055),2.4) }
    }
    0.2126*$rgb[0] + 0.7152*$rgb[1] + 0.0722*$rgb[2]
}
$css = Get-Content colors/presets.css -Raw
foreach ($mode in 'dark') {
    $lum = @{}
    foreach ($m in [regex]::Matches($css,"--sb-preset-$mode-([a-z-]+):\s*#([0-9A-Fa-f]{6});")) {
        $lum[$m.Groups[1].Value] = Luminance $m.Groups[2].Value
    }
    $ratios = foreach ($bg in 'chrome','background','panel','surface','selection','accent') {
        $roles = if ($bg -in 'selection','accent') { "on-$bg" } else { 'text','muted' }
        foreach ($fg in $roles) {
            if (!$lum.ContainsKey($bg) -or !$lum.ContainsKey($fg)) { throw "Missing $bg or $fg" }
            $a,$b = @($lum[$fg],$lum[$bg]) | Sort-Object
            $ratio = ($b + 0.05) / ($a + 0.05)
            if ($ratio -lt 4.5) { throw "$mode $fg / $bg = $ratio" }
            $ratio
        }
    }
    "PASS $mode $($ratios.Count) base pairs, minimum {0:F2}" -f ($ratios | Measure-Object -Minimum).Minimum
}
foreach ($file in Get-ChildItem styles -Recurse -Filter *.css) {
    if ((Get-Content $file.FullName -Raw) -match 'background:\s*(?:linear-gradient\(rgb\(255|var\(--sb-lift\))[^;]*, var\(--sb-(?:accent|selection)\);') {
        throw "White gradient reduces contrast in $file"
    }
}
