# Mawjoodly — Smart Desktop Attendance, Break & Activity Monitor

**Mawjoodly** is a lightweight, plug-and-play Windows desktop widget for tracking daily attendance, breaks, meetings, inactivity, overtime, and automated PDF reporting — with real-time team notifications via **Google Chat / Gmail Spaces Webhooks**.

---

## Key Features

- **Always-on-Top Floating Widget:** Clean, compact desktop widget with live 12-hour AM/PM clock, local UTC timezone, and smooth shift progress bar.
- **System Tray & Auto-Start:** Minimizing or closing hides Mawjoodly to the Windows System Tray. Automatically launches on Windows startup.
- **7 Break & Activity Toggles:**
  - `🚬` Smoke Break
  - `☕` Coffee Break
  - `🍽️` Lunch Break
  - `🕌` Prayer Break
  - `🚻` Toilet Break
  - `🏃` Exercise Break
  - `🤝` Physical Meeting
  - *Accidental tap protection:* Any break cancelled within **15 seconds** is automatically discarded from totals and logs, and sends a cancellation notice to Google Chat.
- **Smart Shift & Overtime Rules:**
  - Configurable shift duration (default **9 hours / 540 min**).
  - **Early Overtime:** Work logged before `7:30 AM`.
  - **Post Overtime:** Work logged beyond the 9-hour shift.
  - **Late Arrival:** First check-in after `9:20 AM` is flagged as `LATE`.
  - **Lunch Work Detection:** Active work between `1:00 PM – 2:00 PM` is highlighted in reports.
- **Inactivity & Windows Lock Detection:** Detects idle time and Windows Lock (`Win + L`) when no break is active. Locks triggered during an active break/meeting are ignored.
- **11:59 PM Auto Check-Out & Multi-Page PDF Reports:** Automatically checks out active sessions at `11:59 PM`, generates a formatted multi-page PDF daily report, and posts a clean summary card to Google Chat.
- **White-Label & IT Plug-and-Play:** Organizations can set their own **Company Name**, **Custom Logo**, **Admin Password**, and export a `mawjoodly_config.json` file for zero-touch rollout.
- **Silent Auto-Updates:** Automatically checks GitHub Releases for new versions while preserving all user settings and local history.

---

## Step-by-Step: Connect Google Chat / Gmail Spaces Webhook

Mawjoodly sends real-time check-in, break, inactivity, and daily summary cards directly to your team's Google Chat Space (works in both **Google Chat** and the **Chat** tab inside **Gmail**).

> **Note:** Incoming Webhooks in Google Chat require a **Google Workspace** account.

1. Open **Google Chat** ([chat.google.com](https://chat.google.com)) or open **Gmail** and click **Chat** / **Spaces** in the left sidebar.
2. Open an existing **Space** (or click **+ New space** to create one, e.g., `Team Attendance`).
3. Click the **Space name** at the top of the conversation header to open the dropdown menu.
4. Select **Apps & integrations**.
5. Click **+ Add webhooks** (or **Manage webhooks**).
6. Enter a name (for example: `Mawjoodly`), optionally add an avatar URL, and click **Save**.
7. Click the **Copy** icon next to the generated Webhook URL (it starts with `https://chat.googleapis.com/v1/spaces/...`).
8. In Mawjoodly, click the **⚙ (Settings)** icon, paste the URL into **Google Chat Webhook URL**, and click **Save**.

Your header badge will immediately turn **● Online**.

---

## Company / IT Plug-and-Play Deployment

1. Download **`Mawjoodly.exe`** from the [Releases](https://github.com/Omeraliayoub/mawjoodly/releases/latest) page.
2. Open **⚙ Settings** on an admin machine and configure:
   - **Company / Organization Name**
   - **Company Logo** (`.png` or `.jpg`)
   - **Google Chat Webhook URL**
   - **Shift Duration**, **Inactivity Threshold**, and **Custom Admin Password**
3. Click **Export IT Config** to save `mawjoodly_config.json`.
4. Distribute `Mawjoodly.exe` and `mawjoodly_config.json` together in the same folder to employees.
5. On first launch, each employee only needs to confirm their **Full Name** — all company branding, webhook settings, and admin locks are applied automatically.

---

## Local Data & Reports Location

All user settings, daily logs, CSV exports, and PDF reports are stored locally per user and preserved across updates:

- **Settings & Logs:** `%LocalAppData%\Mawjoodly\data\`
- **PDF Reports:** `%LocalAppData%\Mawjoodly\reports\`
