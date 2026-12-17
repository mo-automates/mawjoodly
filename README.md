# Mawjoodly - Desktop Attendance & Break Tracker

Mawjoodly is a lightweight Windows desktop widget for tracking daily check-ins, breaks, meetings, idle time, and overtime, with instant Google Chat notifications and daily PDF reports.

---

## What It Does

- **Always-on-Top Widget:** Compact desktop timer with a 12-hour AM/PM clock, local timezone, and shift progress bar.
- **System Tray & Auto-Start:** Closing or minimizing sends Mawjoodly to the Windows System Tray, and it starts automatically with Windows.
- **7 Break & Activity Buttons:**
  - Smoke Break
  - Coffee Break
  - Lunch Break
  - Prayer Break
  - Toilet Break
  - Exercise Break
  - Physical Meeting
  - *Accidental tap protection:* Any break ended within **15 seconds** is cancelled automatically and noted in Google Chat.
- **Shift & Overtime Tracking:**
  - Configurable shift length (default 9 hours / 540 minutes).
  - Flags early overtime (before 7:30 AM), post-shift overtime (past 9 hours), late arrival (after 9:20 AM), and work done during the 1:00 PM - 2:00 PM lunch hour.
- **Idle & PC Lock Detection:** Logs idle periods and Windows Lock (`Win + L`) when no break is selected. Locking the PC during a break is ignored.
- **11:59 PM Auto Check-Out & PDF Reports:** Automatically checks out open sessions at 11:59 PM, saves a multi-page PDF report, and posts a summary card to Google Chat.
- **Custom Company Branding:** Admins can set a company name, custom logo, and admin password, then export a `mawjoodly_config.json` file for team rollout.
- **Silent Auto-Updates:** Checks GitHub Releases for newer versions in the background without overwriting user settings.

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

The status pill in the header will switch to **● Online**.

---

## Team Deployment (IT Setup)

1. Download **`Mawjoodly.exe`** from [Releases](https://github.com/mo-automates/mawjoodly/releases/latest).
2. Open **⚙ Settings** on an admin PC and set your **Company Name**, **Company Logo**, **Google Chat Webhook URL**, shift rules, and custom admin password.
3. Click **Export IT Config** to save `mawjoodly_config.json`.
4. Place `Mawjoodly.exe` and `mawjoodly_config.json` in the same folder when deploying to staff PCs.
5. On first launch, each user only needs to confirm their **Full Name** - all company settings apply automatically.

---

## Local Data & Reports

Settings, logs, and PDFs are saved per user and kept across updates:

- **Settings & CSV Logs:** `%LocalAppData%\Mawjoodly\data\`
- **Daily PDF Reports:** `%LocalAppData%\Mawjoodly\reports\`
