# Sets the non-database production settings on the linked Vercel project.
# Neon's database variables are added by the Neon integration itself.
#
#   .\scripts\vercel-env-production.ps1
#
# Running it again generates a NEW auth secret, which signs everyone out.
# The Gmail app password is NOT set here: add it yourself with
#   vercel env add SMTP_PASS --environment production --sensitive
$ErrorActionPreference = 'Stop'

$siteUrl = 'https://hitsim-studio.vercel.app'
$mailbox = 'hitsimstudio@gmail.com'

function Set-ProductionVar([string]$Name, [string]$Value, [switch]$Secret) {
  $kind = if ($Secret) { '--sensitive' } else { '--no-sensitive' }
  $Value | vercel env add $Name --environment production $kind --force --yes | Out-Null
  if ($LASTEXITCODE -ne 0) { throw "Could not set $Name" }
  Write-Host "  set $Name"
}

# 32 random bytes from the OS generator; goes straight to Vercel, never printed.
$bytes = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
$authSecret = [Convert]::ToBase64String($bytes)

Write-Host 'Setting production variables on Vercel...'
Set-ProductionVar 'BETTER_AUTH_SECRET' $authSecret -Secret
Set-ProductionVar 'BETTER_AUTH_URL' $siteUrl
Set-ProductionVar 'NEXT_PUBLIC_APP_URL' $siteUrl
Set-ProductionVar 'EMAIL_TRANSPORT' 'smtp'
Set-ProductionVar 'SMTP_USER' $mailbox
Set-ProductionVar 'EMAIL_FROM' "Hitsim Studio <$mailbox>"
Remove-Variable authSecret
Write-Host 'Done. Still needed: SMTP_PASS (the Gmail app password), added by you.'
