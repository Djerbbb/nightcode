# NIGHTCODE public demo: local static server + Tailscale Funnel
# Usage: right-click -> Run with PowerShell, or:
#   powershell -ExecutionPolicy Bypass -File .\start-public.ps1
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$docs = Join-Path $root "docs"

# Stop an old local server on 3202, if any.
$existing = Get-NetTCPConnection -LocalPort 3202 -State Listen -ErrorAction SilentlyContinue
if ($existing) {
  Write-Host "Port 3202 is already in use. Reusing it."
} else {
  Start-Process -WindowStyle Hidden -FilePath "python" -ArgumentList @("-m", "http.server", "3202", "--directory", $docs)
  Start-Sleep -Seconds 2
}

$tailscale = "C:\Program Files\Tailscale\tailscale.exe"
if (Test-Path $tailscale) {
  & $tailscale funnel --bg --https=8443 3202
  Write-Host ""
  Write-Host "Landing: https://dsh-laptop.tail2bd678.ts.net:8443/"
  Write-Host "Demo:    https://dsh-laptop.tail2bd678.ts.net:8443/demo/"
} else {
  Write-Host "Tailscale not found. Local landing: http://127.0.0.1:3202/"
}
