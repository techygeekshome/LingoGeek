$ErrorActionPreference = 'Stop'

# LingoGeek ships an Inno Setup installer. The package downloads it from the GitHub release for the
# matching tag and verifies it against a SHA-256 checksum rather than embedding the binary. Because
# nothing is embedded, this package must NOT contain a tools\VERIFICATION.txt - that file is only
# for packages that ship a binary inside the nupkg.
$packageArgs = @{
  packageName    = 'lingogeek'
  fileType       = 'exe'
  url            = 'https://github.com/techygeekshome/LingoGeek/releases/download/1.0.4/LingoGeekSetup.exe'
  checksum       = '3d60a2c64762060074b5ca75f922bb9e132edad4a2b1458cd262e9cadbe75b9e'
  checksumType   = 'sha256'
  silentArgs     = '/VERYSILENT /SUPPRESSMSGBOXES /NORESTART /SP-'
  validExitCodes = @(0, 3010, 1641)
}

Install-ChocolateyPackage @packageArgs
