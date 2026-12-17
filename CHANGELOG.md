# Changelog

All notable changes to **Mawjoodly** are documented in this file.

## [2.2.1] - 2026-12-17
- Fixed **Working During Lunch (1-2 PM)** cap so it never exceeds `60 min`, and fixed **Overtime** calculation so Early OT (`< 7:30 AM`) is not double-counted inside Post OT (`> 9h`).

## [2.2.0] - 2026-12-17
- Added automatic **PDF Report Drive Upload** via `MawjoodlyRelay.gs` (`upload_pdf` action) and a clickable **`View Full PDF Report`** button directly inside Google Chat Check-Out Summary Cards.

## [2.1.3] - 2026-12-17
- Centered the Shoutout Banner badge, `28pt` message, and `Acknowledge` button cleanly inside the full-width edge-to-edge banner.

## [2.1.2] - 2026-12-17
- Upgraded the Shoutout Callout to a full-width, edge-to-edge centered screen banner (`26pt` bold message, `#18181B` dark backdrop with `#ED1C24` red borders, and prominent `Acknowledge` button).

## [2.1.1] - 2026-12-17
- Improved Team Live & Shoutouts dialog to verify HTTP responses and display clear error messages (e.g. `401 Unauthorized`) instead of assuming delivery succeeded.

## [2.1.0] - 2026-12-17
- Added **Team Live & Shoutout Banner** via Google Apps Script (`MawjoodlyRelay.gs`): Admin can view live team status (`Online`, `On Break`, `Idle`, `Offline`) and send targeted or broadcast **Shoutout Callout Banners** to employee screens with acknowledgment tracking.

## [2.0.1] - 2026-12-17
- Embedded custom company logos directly as Base64 inside `mawjoodly_config.json` and `settings.json` so PDF reports show the organization logo on all staff PCs without needing local image files.
- Updated `README.md` screenshot to the latest release.

## [2.0.0] - 2026-12-17
- Consolidated public releases into a single clean `v2.0.0` release.
- Added `CHANGELOG.md`, `SECURITY.md`, `LICENSE`, and widget screenshots in `README.md`.
- Centered custom company logos on the first line of PDF reports with proportional scaling.
- Added optional `Department` field across First-Run Welcome, Admin Settings, IT config, PDF reports, and Google Chat cards.
- Replaced all system MessageBox popups with styled in-app `NotoSC` dialogs.
- Added AES-256 + HMAC-SHA256 encryption for `mawjoodly_config.json` (auto-imports, hides Settings icon, and deletes itself on first launch).
- Added Windows DPAPI encryption for local `settings.json`, strict TLS 1.2, anti-debugger checks on Admin Unlock, and PE binary validation on auto-updates.

## [1.1.0] - 2026-12-17
- Unified the widget, About dialog, Settings, Webhook Guide, and PDF reports under the charcoal black (`#18181B`) and brand red (`#ED1C24`) theme.
- Kept desktop widget branding as Mawjoodly while reserving custom company name and logo for PDF reports.
- Added `ABOUT` dialog with developer profile, KSA IBAN copy button, overseas email support, and Security & Privacy summary.
- Updated System Tray tooltip and Unlock button hover styling; added `Enter` key support and inline wrong-password errors.

## [1.0.0] - 2026-12-17
- Initial release of Mawjoodly desktop attendance and break tracker with 7 break/meeting toggles, 15-second cancel protection, idle & PC lock detection, 11:59 PM auto check-out, multi-page PDF reports, Google Chat Webhooks, and silent auto-updates.
