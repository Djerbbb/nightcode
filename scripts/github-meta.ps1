$ErrorActionPreference = "Stop"
$env:GCM_INTERACTIVE = "never"
$env:GIT_TERMINAL_PROMPT = "0"
$cred = @("protocol=https", "host=github.com", "username=Djerbbb", "", "") |
  & "C:\Program Files\Git\mingw64\bin\git-credential-manager.exe" get --no-ui 2>$null
$token = (($cred | Where-Object { $_ -match "^password=" } | Select-Object -First 1) -replace "^password=", "")
if (-not $token) { throw "No GitHub credential" }
$headers = @{ Authorization = "token $token"; "User-Agent" = "nightcode-agent"; Accept = "application/vnd.github+json" }

$patch = @{
  description = "NIGHTCODE: FiveM UI kit (React/TS), Minecraft/CS2/Discord/launcher offers. Live demo + MIT source."
  homepage = "https://djerbbb.github.io/nightcode/"
} | ConvertTo-Json
Invoke-RestMethod -Method Patch -Uri "https://api.github.com/repos/Djerbbb/nightcode" -Headers $headers -Body $patch -ContentType "application/json" | Out-Null
Write-Host "repo metadata updated"

$topics = @{ names = @("fivem", "fivem-ui", "react", "typescript", "vite", "game-ui", "minecraft", "sourcemod", "cs2", "discord-bot", "ui-kit") } | ConvertTo-Json
Invoke-RestMethod -Method Put -Uri "https://api.github.com/repos/Djerbbb/nightcode/topics" -Headers $headers -Body $topics -ContentType "application/json" | Out-Null
Write-Host "topics updated"

$releaseBody = @"
## CEF.LAB - free FiveM UI kit

- HUD: player, cash/bank, health, armor, hunger, thirst, stamina, radar, location
- Phone: home, messages, bank, jobs, taxi, settings
- Admin panel: players, search, reports, logs, quick actions
- React 19 + TypeScript + Vite, NUI + Lua, MIT

Demo: https://djerbbb.github.io/nightcode/demo/
Landing: https://djerbbb.github.io/nightcode/
Source archive: https://djerbbb.github.io/nightcode/downloads/nightcode-fivem-ui-kit.zip

Custom UI / ESX-QBCore-Qbox integrations: Telegram @djerbbb. 50% upfront, text-only, RU card.
"@
$release = @{
  tag_name = "v0.1.0"
  target_commitish = "main"
  name = "CEF.LAB - Open-source FiveM UI Kit"
  body = $releaseBody
  draft = $false
  prerelease = $false
} | ConvertTo-Json
try {
  $created = Invoke-RestMethod -Method Post -Uri "https://api.github.com/repos/Djerbbb/nightcode/releases" -Headers $headers -Body $release -ContentType "application/json"
  Write-Host "release created: $($created.html_url)"
} catch {
  Write-Host "release: $($_.Exception.Message)"
}

$repo = Invoke-RestMethod -Uri "https://api.github.com/repos/Djerbbb/nightcode" -Headers $headers
Write-Host "homepage=$($repo.homepage)"
Write-Host "topics=$($repo.topics -join ',')"
