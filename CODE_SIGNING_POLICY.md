# Code signing policy

LingoGeek has applied to the SignPath Foundation open source programme. Subject to acceptance, Windows release files will use free code signing provided by [SignPath.io](https://signpath.io), certificate by [SignPath Foundation](https://signpath.org). Until then, release files are unsigned and each release lists its SHA-256 checksum.

## What gets signed

Only the Windows installer and program files built from this repository by the GitHub Actions workflow in `.github/workflows/build-windows.yml`. Nothing built on a personal computer is signed, and no third-party binaries are signed as LingoGeek.

## Team roles

| Role | Members |
| --- | --- |
| Committers and reviewers | [@techygeekshome](https://github.com/techygeekshome) |
| Approvers | [@techygeekshome](https://github.com/techygeekshome) |

Every signing request is approved by hand by an approver, for a tagged release only.

## Privacy policy

This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it.

The one time LingoGeek goes online is to download a language pack, the first time you pick a language pair. Your documents and their text never leave your PC.

## Uninstalling

Remove LingoGeek from Windows Settings, Apps, Installed apps. Downloaded language packs are kept in the LingoGeek data folder and can be deleted by hand.

## Reporting a problem

If you believe a signed LingoGeek file breaks this policy, open an issue on this repository or email hello@thegeeknetwork.co.uk.
