param(
  [string]$PreferredRepo = "nightcode"
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$gcm = "C:\Program Files\Git\mingw64\bin\git-credential-manager.exe"

# Retrieve the cached GitHub credential for Djerbbb without any UI.
$env:GCM_INTERACTIVE = "never"
$env:GIT_TERMINAL_PROMPT = "0"
$cred = @("protocol=https", "host=github.com", "username=Djerbbb", "", "") |
  & $gcm get --no-ui 2>$null
$tokenLine = $cred | Where-Object { $_ -match "^password=" } | Select-Object -First 1
$token = $tokenLine -replace "^password=", ""
if (-not $token) {
  throw "GitHub credential for Djerbbb was not found."
}

$headers = @{
  Authorization = "token $token"
  "User-Agent" = "nightcode-agent"
  Accept = "application/vnd.github+json"
}

$user = Invoke-RestMethod -Uri "https://api.github.com/user" -Headers $headers
$login = $user.login
Write-Host "GitHub user: $login"

$candidates = @($PreferredRepo, "nightcode-ui", "nightcode-game-ui", "nightcode-studio")
$repoName = $null
foreach ($candidate in $candidates) {
  try {
    $existing = Invoke-RestMethod -Uri "https://api.github.com/repos/$login/$candidate" -Headers $headers
    Write-Host "Exists, skipping: $($existing.full_name)"
  } catch {
    $repoName = $candidate
    break
  }
}
if (-not $repoName) { throw "No free repository name among candidates." }

$body = @{
  name = $repoName
  description = "NIGHTCODE - FiveM UI kit (React/TS) + game UI studio landing: Minecraft, CS2, Discord, launchers."
  private = $false
  has_issues = $true
  has_projects = $false
  has_wiki = $false
  auto_init = $false
} | ConvertTo-Json -Depth 4

$created = Invoke-RestMethod -Method Post -Uri "https://api.github.com/user/repos" -Headers $headers -Body $body -ContentType "application/json"
Write-Host "Created: $($created.html_url)"

# Push local repo (main branch) using a one-shot credential helper; token stays in env only.
$env:GH_TOKEN = $token
$remote = "https://github.com/$login/$repoName.git"
git -C $root branch -M main | Out-Null
git -C $root remote remove origin 2>$null | Out-Null
git -C $root remote add origin $remote
$helper = '!f() { echo username=Djerbbb; echo password=$GH_TOKEN; }; f'
git -C $root -c credential.helper= -c "credential.helper=$helper" push -u origin main
Write-Host "Pushed: $remote"

# Enable GitHub Pages from /docs on main.
$pagesBody = @{ source = @{ branch = "main"; path = "/docs" } } | ConvertTo-Json -Depth 4
try {
  $pages = Invoke-RestMethod -Method Post -Uri "https://api.github.com/repos/$login/$repoName/pages" -Headers $headers -Body $pagesBody -ContentType "application/json"
  Write-Host "Pages enabled: $($pages.html_url)"
} catch {
  try {
    $pages = Invoke-RestMethod -Method Put -Uri "https://api.github.com/repos/$login/$repoName/pages" -Headers $headers -Body $pagesBody -ContentType "application/json"
    Write-Host "Pages updated: $($pages.html_url)"
  } catch {
    Write-Host "Pages API: $($_.Exception.Message)"
  }
}

$pagesUrl = "https://$login.github.io/$repoName/"
Write-Host "Pages URL: $pagesUrl"
Write-Host "Demo URL: ${pagesUrl}demo/"

# Poll the public URL for up to ~3 minutes.
$live = $false
for ($i = 0; $i -lt 24; $i++) {
  try {
    $response = Invoke-WebRequest -Uri $pagesUrl -UseBasicParsing -TimeoutSec 15
    if ($response.StatusCode -eq 200) {
      $live = $true
      Write-Host "Pages live after $($i * 5) seconds."
      break
    }
  } catch { }
  Start-Sleep -Seconds 5
}
if (-not $live) {
  Write-Host "Pages not live yet. Check: $pagesUrl"
}

Write-Host "Repo: https://github.com/$login/$repoName"
