$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot)
$m = Get-Content skin.json -Raw | ConvertFrom-Json
$c = $m.Conditions.'Use Windows accent'
$source = $m.Conditions.'Use custom colors'
if ($source.default -cne 'no' -or ($source.values.PSObject.Properties.Name -join ',') -cne 'yes,no' -or
    $source.values.no.TargetCss -or !$source.values.yes.TargetCss.src -or !$m.RootColors) { throw 'Color source' }
$root = Get-Content $m.RootColors -Raw
if ($root -notmatch '^\s*:root\s*\{[^{}]+\}\s*$' -or
    [regex]::Matches($root,'@name ').Count -ne 12 -or
    [regex]::Matches($root,'--sb-clouds-[\w-]+:\s*#[a-fA-F0-9]{6};').Count -ne 12) { throw 'RootColors' }
if ($m.UseDefaultPatches -or $m.'Steam-WebKit' -or $m.Patches.Count -ne 10 -or
    $m.Conditions.'Dark mode' -or $c.default -cne 'no' -or ($c.values.PSObject.Properties.Name -join ',') -cne 'yes,no') { throw 'Manifest' }

function MatchesWindow($pattern, $title, $classes) {
    if ($title -cmatch $pattern) { return $true }
    foreach ($class in $classes) { if ($class.Contains($pattern)) { return $true } }
    return $false
}
function CheckFile($path) {
    $file = (Resolve-Path -LiteralPath $path).Path
    if (!$file.StartsWith("$pwd\") -or $seen.ContainsKey($file)) { throw "Unexpected or repeated import $file" }
    $seen[$file] = $true
    $css = Get-Content -LiteralPath $file -Raw
    if ($css -match 'https?:|!important|url\(') { throw $file }
    foreach ($i in [regex]::Matches($css,'@import "([^"]+)";')) {
        CheckFile (Join-Path (Split-Path $file) $i.Groups[1].Value)
    }
    foreach ($v in [regex]::Matches($css,'(--sb-[\w-]+)\s*:\s*([^;]+);')) {
        $key = $v.Groups[1].Value
        if ($vars.ContainsKey($key)) { throw "Repeated $key" }
        $vars[$key] = $v.Groups[2].Value
    }
    foreach ($ref in [regex]::Matches($css,'var\((--sb-[\w-]+)')) { $refs.Add($ref.Groups[1].Value) }
}
function Route($title,$classes,$want) {
    $patches = @($m.Patches | Where-Object { MatchesWindow $_.MatchRegexString $title $classes })
    $affects = @($option.affects | Where-Object { MatchesWindow $_ $title $classes })
    $customMatches = @($source.values.yes.TargetCss.affects | Where-Object { MatchesWindow $_ $title $classes })
    if ($customMatches.Count -ne $affects.Count) { throw "Color routing $title" }
    if (!$want) { if ($patches.Count + $affects.Count) { throw $title }; return }
    # Dispatch.ts deduplicates links by href when more than one class matches.
    $targets = @($patches.TargetCss | Sort-Object -Unique)
    if ($targets.Count -ne 1 -or $targets[0] -ne "entry/$want.css" -or !$affects.Count) { throw "Route $title" }
    $seen = @{}; $vars = @{}; $refs = New-Object 'Collections.Generic.List[string]'
    if ($useCustom) { CheckFile $source.values.yes.TargetCss.src }
    CheckFile $patches[0].TargetCss
    CheckFile $m.RootColors
    foreach ($ref in $refs) {
        if (!$useCustom -and $ref.StartsWith('--sb-active-')) { continue }
        if (!$vars.ContainsKey($ref)) { throw "Missing $ref" }
    }
    foreach ($role in 'background','chrome','panel','surface','text','muted','border','accent','on-accent','selection','on-selection') {
        $active = $vars["--sb-active-$mode-$role"]
        $expected = if ($role -like "*selection") { "var(--sb-$($role.Replace('selection','accent')))" } else { "var(--sb-active-$mode-$role, var(--sb-preset-$mode-$role))" }
        if ($vars["--sb-$role"] -ne $expected -or
            ($useCustom -and $active -ne "var(--sb-clouds-$role)") -or
            (!$useCustom -and $active) -or
            $vars["--sb-clouds-$role"] -ne $vars["--sb-preset-$mode-$role"] -or
            $vars["--sb-preset-$mode-$role"] -notmatch '^#[0-9a-f]{6}$') { throw "$mode $role" }
    }
}
foreach ($useCustom in $false,$true) {
    $mode = 'dark'
    $option = $c.values.yes.TargetCss
    Route 'Steam' @() main
    Route 'Steam Games List' @() main
    Route 'Friends' @('.friendsui-container') friends
    Route 'Private chat' @('.friendsui-container','.ChatPopup') friends
    Route 'Game actions' @('.ContextMenuPopupBody') popup
    Route 'Menu' @('.ContextMenuPopupBody') popup
    Route 'Rename' @('.ModalDialogPopup') popup
    Route 'Settings' @('.ModalDialogPopup','.FullModalOverlay') popup
    Route 'Steam Settings' @('.ModalDialogPopup') popup
    Route 'Counter-Strike 2' @('.ModalDialogPopup') popup
    Route 'Steam Root Menu' @() popup
    Route 'https://store.steampowered.com/app/1/' @() web
    Route 'https://steamcommunity.com/' @() web
    Route 'https://store.steampowered.com/' @() web
    Route 'https://store.steampowered.com/search/?term=Portal' @() web
    Route 'https://steamcommunity.com/app/620/' @() web
    Route 'https://steamcommunity.com/id/example/' @() web
    foreach ($page in 'home','friends','groups','screenshots','badges','inventory') {
        Route "https://steamcommunity.com/id/example/$page/" @() web
    }
    Route 'https://store.steampowered.com/replay/123456789/2025' @() web
    Route 'https://steamcommunity.com/profiles/123456789/' @() web
    Route 'https://steamcommunity.com.example.org/id/test/' @() ''
    Route 'https://checkout.steampowered.com/' @() ''
    Route 'https://store.steampowered.com.example.org/' @() ''
    Route 'Steam Big Picture Mode' @('.GamepadMode','.BasicUI') game
    Route 'Steam Big Picture Mode' @() game
    Route 'MainMenu_uid23' @() game
    Route 'Tryb Big Picture' @('.GamepadMode') game
    Route 'SP Overlay: 1234/12/3' @('.DesktopUI') game
    Route 'SP Overlay: 1234/12/3' @('.GamepadMode') game
    Route 'SP Overlay settings' @() ''
    Route 'https://example.org/SP Overlay: 12/34/56' @() ''
    "PASS $mode custom=$useCustom"
}
