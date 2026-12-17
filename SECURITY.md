# Security Policy

## Security Architecture

Mawjoodly is built for local desktop attendance tracking with minimal network exposure:

- **Outbound-Only HTTPS (TLS 1.2):** No listening ports, no inbound server, and no remote shell. Outbound requests are limited to your configured Google Chat Webhook URL and GitHub Releases update checks.
- **Encrypted Local Settings:** User configuration (`%LocalAppData%\Mawjoodly\data\settings.json`) is encrypted at rest using Windows DPAPI (`ProtectedData`, `DataProtectionScope.CurrentUser`).
- **Encrypted IT Deployment Config:** Exported `mawjoodly_config.json` files use AES-256-CBC + HMAC-SHA256, auto-import into DPAPI storage, hide the Settings icon, and delete themselves on first launch.
- **Admin Lock:** Administrative controls and System Tray Exit are protected by SHA-256 password verification and anti-debugger checks.
- **Update Integrity:** Auto-updates run over HTTPS and validate the downloaded PE binary header before applying.

## Reporting a Vulnerability

If you discover a security issue, please email **omeraliayoub@gmail.com** with steps to reproduce rather than opening a public issue.
