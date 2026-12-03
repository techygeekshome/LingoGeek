$ErrorActionPreference = 'Stop'

# LingoGeek ships an Inno Setup installer. The package downloads it from the GitHub release for the
# matching tag and verifies it against a SHA-256 checksum rather than embedding the binary. Because
# nothing is embedded, this package must NOT contain a tools\VERIFICATION.txt - that file is only
# for packages that ship a binary inside the nupkg.
$packageArgs = @{
  packageName    = 'lingogeek'
  fileType       = 'exe'
  url            = 'https://github.com/techygeekshome/LingoGeek/releases/download/1.0.3/LingoGeekSetup.exe'
  checksum       = 'c86f392108fe28277dd448da6d60f3c6ed4efe46345d934759a3b87aff0004e2'
  checksumType   = 'sha256'
  silentArgs     = '/VERYSILENT /SUPPRESSMSGBOXES /NORESTART /SP-'
  validExitCodes = @(0, 3010, 1641)
}

Install-ChocolateyPackage @packageArgs
