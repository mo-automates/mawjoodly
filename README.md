# Mawjoodly - Desktop Attendance & Break Tracker

Mawjoodly is a lightweight Windows desktop widget for tracking daily check-ins, breaks, meetings, idle time, and overtime, with instant Google Chat notifications and daily PDF reports.

![Mawjoodly Desktop Widget](mawjoodly-widget.png)

---

## Who Is It For?

Mawjoodly is built for **small-to-mid-sized Windows teams (especially those using Google Workspace / Google Chat)** that want simple, transparent attendance and availability tracking without heavy HR software or monthly per-seat fees:

- **Engineering, Operations & Maintenance Teams:** Coordinators can see in Google Chat or **Team Live** who is at their desk, in a meeting, or on a break, and send urgent **Shoutout Banners** directly to a colleague's screen.
- **Remote, Hybrid & Distributed Teams:** Replaces manual "I'm online / stepping out / back" chat messages with one-click status buttons, idle/`Win+L` awareness, and daily PDF summaries.
- **Shift-Based Offices & Control Rooms:** Tracks 9-hour shifts, early overtime (before 7:30 AM), post-shift overtime, late arrivals, and lunch-hour work with automatic `11:59 PM` check-out.
- **IT Admins:** Single portable `.exe` with zero database server to maintain, encrypted IT rollout (`mawjoodly_config.json`), custom company branding on PDFs, and silent auto-updates.
- **Freelancers & Consultants:** Clean, timestamped daily PDF/CSV timesheets of work hours, breaks, and meetings.

---

## What It Does

- **Always-on-Top Widget:** Compact desktop timer with a 12-hour AM/PM clock, local timezone, and shift progress bar.
- **System Tray & Auto-Start:** Closing or minimizing sends Mawjoodly to the Windows System Tray, and it starts automatically with Windows.
- **7 Break & Activity Buttons:** Smoke, Coffee, Lunch, Prayer, Toilet, Exercise, and Meeting (with automatic cancellation for accidental taps under 15 seconds).
- **Shift & Overtime Tracking:** Configurable shift length (default 9 hours / 540 minutes), early overtime (before 7:30 AM), post-shift overtime, late arrival flagging (after 9:20 AM), and lunch-hour work detection (1:00 PM - 2:00 PM).
- **Idle & PC Lock Detection:** Logs idle periods and Windows Lock (`Win + L`) when no break is active.
- **11:59 PM Auto Check-Out & PDF Reports:** Automatically checks out open sessions at 11:59 PM, saves a multi-page PDF report, and posts a summary card to Google Chat.
- **Encrypted IT Rollout:** Admins can set a company name, custom logo, department, webhook, and admin password, then export an encrypted `mawjoodly_config.json` that auto-imports, hides Settings, and deletes itself on first launch.
- **Silent Auto-Updates:** Checks GitHub Releases for newer versions in the background without overwriting user settings.

See [CHANGELOG.md](CHANGELOG.md) for version history and [SECURITY.md](SECURITY.md) for security details.

---

## How to Connect Google Chat / Gmail Spaces

Mawjoodly posts live updates and daily summaries to your team's Google Chat Space (works in both Google Chat and the Chat tab inside Gmail).

> Note: Incoming webhooks require a Google Workspace account.

1. Open **Google Chat** ([chat.google.com](https://chat.google.com)) or open **Gmail** and go to **Chat / Spaces**.
2. Open your team Space (or create a new one, such as `Team Attendance`).
3. Click the Space name at the top and choose **Apps & integrations**.
4. Click **+ Add webhooks** (or **Manage webhooks**).
5. Name it `Mawjoodly` and click **Save**.
6. Copy the webhook URL (starts with `https://chat.googleapis.com/v1/spaces/...`).
7. In Mawjoodly, click **⚙ (Settings)**, paste the URL into **Google Chat Webhook URL**, and click **Save**.

---

## Team Live Status, Shoutout Callouts & PDF Cloud Links (Optional)

Admins can view everyone's live status (`Online`, `On Break`, `Idle`, `Offline`), send full-width **Shoutout Banners** to employee screens, and attach a clickable **`View Full PDF Report`** button to Google Chat Check-Out cards:

1. Create a Google Sheet using a **standard `@gmail.com` account** (corporate Workspace domains often block `"Anyone"` Web App access) -> **Extensions -> Apps Script**.
2. Paste [MawjoodlyRelay.gs](MawjoodlyRelay.gs) into `Code.gs` and press **`Ctrl + S`**.
3. Select **`authorizeDrive`** in the top function dropdown, click **Run**, and grant Google Drive permission (`Review permissions -> Allow`).
4. Click **Deploy -> New deployment -> Web app** (`Execute as: Me`, `Who has access: Anyone`) and copy the `/exec` Web App URL.
5. Paste it into **⚙ Settings -> Team Live & Shoutout Relay URL** and click **Save** (or **Export IT Config**).

> When updating an existing deployment later, use **Deploy -> Manage deployments -> Edit -> New version -> Deploy** so the `/exec` URL stays unchanged for existing users.

---

## Team Deployment (IT Setup)

1. Download **`Mawjoodly.exe`** from [Releases](https://github.com/mo-automates/mawjoodly/releases/latest).
2. Open **⚙ Settings** on an admin PC and set your **Company Name**, **Company Logo**, **Google Chat Webhook URL**, shift rules, and custom admin password.
3. Click **Export IT Config** to save an encrypted `mawjoodly_config.json`.
4. Place `Mawjoodly.exe` and `mawjoodly_config.json` in the same folder when deploying to staff PCs.
5. On first launch, `mawjoodly_config.json` auto-imports, hides the **⚙ Settings** icon, and deletes itself so staff only confirm their **Full Name** and **Department**.

---

## Local Data & Reports

Settings, logs, and PDFs are saved per user and kept across updates:

- **Settings & CSV Logs:** `%LocalAppData%\Mawjoodly\data\`
- **Daily PDF Reports:** `%LocalAppData%\Mawjoodly\reports\`
