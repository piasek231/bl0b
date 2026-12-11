$ErrorActionPreference = 'Stop'
$native = (Get-Content 'D:\Steam\steamui\css\chunk~2dcc5aaf7.css' -Raw) + (Get-Content 'D:\Steam\steamui\css\sp.css' -Raw)
$modules = @{
    main = @('components/menus','views/downloads','views/popup','views/collections')
    game = @('views/bigpicture','views/news','views/overlay','views/overlay-panels')
    friends = @('components/panels','views/friends','views/chat')
    popup = @('components/menus','components/fields','components/buttons','views/popup','views/settings','views/properties','views/overlay-panels')
}
foreach ($entry in $modules.Keys) {
    $imports = Get-Content "entry/$entry.css" -Raw
    foreach ($name in $modules[$entry]) {
        $path = "styles/$name.css"
        if (!$imports.Contains("../$path")) { throw "Missing $path from $entry" }
        $css = Get-Content $path -Raw
        if (($css -split '{').Count -ne ($css -split '}').Count -or
            $css -match '#[0-9a-f]{3,8}\b|--sb-(preset|custom|active)-|!important') { throw $path }
        foreach ($m in [regex]::Matches($css, '\.(?!bl0b-)[\w-]{19,24}(?![\w-])')) {
            if (!$native.Contains($m.Value)) { throw "Unknown Steam selector $m in $path" }
        }
    }
    "PASS $entry window imports and selectors"
}
