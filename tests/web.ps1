param([string]$SnapshotDir)
$ErrorActionPreference = 'Stop'
$entry = Get-Content entry/web.css -Raw
$anchors = @{
    web = '.responsive_page_template_content'
    store = '.home_page_body_ctn','.search_result_row','.game_area_purchase_game'
    community = '.community_home_header','.apphub_sectionTab','.apphub_Card'
    account = '#blotter_page','.friends_nav','.group_block','#BG_top_sharedfiles','.badge_row','#tabcontent_inventory','.gIuYhaWQ4fc-'
    profile = '.profile_header_bg_texture','.profile_rightcol','.recent_game'
}
foreach ($name in $anchors.Keys) {
    $path = "styles/views/$name.css"
    if (!$entry.Contains("../$path")) { throw "Missing $name import" }
    $css = Get-Content $path -Raw
    if (($css -split '{').Count -ne ($css -split '}').Count -or
        $css -match 'url\(|!important|--sb-(custom|preset|active)-|#[0-9a-f]{3,8}\b|display:\s*none|pointer-events:') { throw $name }
    foreach ($anchor in $anchors[$name]) {
        if (!$css.Contains($anchor)) { throw "Missing selector $anchor" }
        if ($SnapshotDir -and !(Get-ChildItem $SnapshotDir -File -Include *.html,*.css -Recurse |
            Select-String -SimpleMatch $anchor.Substring(1) -Quiet)) { throw "Unknown class $anchor" }
    }
    "PASS $name CSS"
}
