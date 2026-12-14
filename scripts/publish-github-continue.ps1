$ErrorActionPreference = "Continue"
$root = Split-Path -Parent $PSScriptRoot
$gcm = "C:\Program Files\Git\mingw64\bin\git-credential-manager.exe"
$repoName = "nightcode"

$env:GCM_INTERACTIVE = "never"
$env:GIT_TERMINAL_PROMPT = "0"
$cred = @("protocol=https", "host=github.com", "username=Djerbbb", "", "") |
  & $gcm get --no-ui 2>$null
$token = (($cred | Where-Object { $_ -match "^password=" } | Select-Object -First 1) -replace "^password=", "")
if (-not $token) { throw "GitHub credential not found." }

$headers = @{ Authorization = "token $token"; "User-Agent" = "nightcode-agent"; Accept = "application/vnd.github+json" }
$user = Invoke-RestMethod -Uri "https://api.github.com/user" -Headers $headers -ErrorAction Stop
$login = $user.login
$remote = "https://github.com/$login/$repoName.git"

$existingRemote = git -C $root remote get-url origin 2>$null
if ($LASTEXITCODE -eq 0) {
  git -C $root remote set-url origin $remote | Out-Null
} else {
  git -C $root remote add origin $remote | Out-Null
}
git -C $root branch -M main | Out-Null

$env:GH_TOKEN = $token
$helper = '!f() { echo username=Djerbbb; echo password=$GH_TOKEN; }; f'
git -C $root -c credential.helper= -c "credential.helper=$helper" push -u origin main
if ($LASTEXITCODE -ne 0) { throw "git push failed" }
Write-Host "Pushed: $remote"

$pagesBody = @{ source = @{ branch = "main"; path = "/docs" } } | ConvertTo-Json -Depth 4
try {
  $pages = Invoke-RestMethod -Method Post -Uri "https://api.github.com/repos/$login/$repoName/pages" -Headers $headers -Body $pagesBody -ContentType "application/json" -ErrorAction Stop
  Write-Host "Pages enabled: $($pages.html_url)"
} catch {
  try {
    $pages = Invoke-RestMethod -Method Put -Uri "https://api.github.com/repos/$login/$repoName/pages" -Headers $headers -Body $pagesBody -ContentType "application/json" -ErrorAction Stop
    Write-Host "Pages updated: $($pages.html_url)"
  } catch {
    Write-Host "Pages API error: $($_.Exception.Message)"
  }
}

$pagesUrl = "https://$login.github.io/$repoName/"
Write-Host "Pages URL: $pagesUrl"
Write-Host "Demo URL: ${pagesUrl}demo/"

$live = $false
for ($i = 0; $i -lt 24; $i++) {
  try {
    $response = Invoke-WebRequest -Uri $pagesUrl -UseBasicParsing -TimeoutSec 15 -ErrorAction Stop
    if ($response.StatusCode -eq 200) {
      $live = $true
      Write-Host "Pages live after $($i * 5) seconds."
      break
    }
  } catch { }
  Start-Sleep -Seconds 5
}
if (-not $live) { Write-Host "Pages not live yet. Check: $pagesUrl" }
Write-Host "Repo: https://github.com/$login/$repoName"
