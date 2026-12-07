$ErrorActionPreference = 'Stop'
$entry = Get-Content entry/main.css -Raw
$native = Get-Content 'D:\Steam\steamui\css\chunk~2dcc5aaf7.css' -Raw
foreach ($name in 'shell','home','collections','news','games','details','actions','activity','social') {
    $path = "styles/views/$name.css"
    if (!$entry.Contains("../$path")) { throw "Missing $name" }
    $css = Get-Content $path -Raw
    if ($name -eq 'games') {
        # Plain titles are bare spans. Only titles with status include GameListEntryName.
        if ($css -notmatch '\._2-O4ZG0KrnSrzISHBKctFQ\._5YTBr7WwIfzVU_3nUtAph\s*\{\s*color:\s*color-mix') {
            throw 'Missing uninstalled row color for plain game titles'
        }
    }
    if (($css -split '{').Count -ne ($css -split '}').Count) { throw $name }
    foreach ($match in [regex]::Matches($css,'\.[a-zA-Z_][\w-]{17,24}\b')) {
        if (!$native.Contains($match.Value)) { throw "Unknown selector $match" }
    }
    "PASS $name"
}
