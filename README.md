# Daily Tasks

A calendar-based daily task app (PWA) for your phone. Tap any date, past or future, to see and write
the tasks for that day, tick them off, and keep the full history forever. Works offline; all data stays
on your device.

**Live app:** https://nitesh123-nits.github.io/DailytaskApp/

## Features
- Month calendar with a dot per day (green = all done, amber = pending); swipe to change month; tap the month name to jump to any date or year
- **Week / Month toggle**: collapse the calendar to the selected week so the task list gets the screen; the whole page scrolls and the day header stays pinned on top
- A newly added or edited task scrolls into view and flashes, so it never lands off-screen
- **Reminders** (🔔 next to the date, or ⋮ > Reminders): a nudge every 1/2/3/4 hours between chosen times listing today's pending tasks (high priority first; stays quiet once everything is done), plus an optional alert at each task's time. Tap a reminder to open that day
- Tasks per date with notes, optional time, and priority (Low / Medium / High, colour-coded)
- Tick-box for done / not done; done items sink to the bottom, strike-through
- Repeating tasks: daily, weekdays, weekly, monthly. They extend automatically; delete one day or "this and all future days"
- Overdue tasks: one tap moves unfinished past tasks to today (with Undo)
- Undo for deletes
- History: every task grouped by day, search text/notes, filter Done / Pending
- Stats: streak, best streak, monthly completion, last 7 days, 12-week heatmap
- Light / dark / auto theme
- **Auto-save folder** (⋮ > Auto-save folder): every change is saved to a “Daily Tasks” folder. On the Android app it is `Documents/Daily Tasks/daily-tasks-backup.json` on the phone, visible in the Files app. On Chrome or Edge on a computer, pick a folder once and it is saved there
- Backup: save to Downloads, share to Drive/WhatsApp, restore from file; reminder when a backup is overdue
- Installable, offline, home-screen shortcut "Add task"

## Install on your phone
1. Open the live link in **Chrome** on Android.
2. Chrome menu (⋮) > **Install app** (or Add to Home screen).
3. Open it from the new icon. Installing lets Chrome mark the data as persistent so it isn't auto-cleared.

Clearing site data or uninstalling erases the data, so use **⋮ > Save backup file** now and then.

## Reminders: app vs browser
- **Android app** (see `apps/README.md`, download from Releases): reminders are real phone alarms. They arrive with the app closed and after a reboot. They cover the next 7 days and are rebuilt each time you open the app or change a task, so open it at least once a week.
- **Chrome / installed PWA**: Chrome can't wake a closed web page every 2 hours, so reminders arrive only while the app is open (plus occasional background checks Chrome decides on). Use the Android app for dependable reminders.
- Some phones (Xiaomi, Oppo, Vivo, Samsung) delay alarms to save battery. If reminders come late, set Daily Tasks to *Unrestricted* in Settings > Apps > Daily Tasks > Battery.

## Deploy (GitHub Pages)
Repo **Settings > Pages > Build and deployment > Source: GitHub Actions**. Every push to `main`
deploys automatically via `.github/workflows/pages.yml`. No build step; the site is plain HTML/JS.

## Files
- `index.html` the whole app (UI, IndexedDB storage, logic)
- `sw.js` offline cache, `manifest.webmanifest` install metadata, `icons/` app icons

## Hindu Panchang (offline, any year)

Tap **Panchang** in the header, or the strip under the calendar, to see tithi, paksha, nakshatra, yoga, karana, Hindu month, Vikram Samvat, sunrise/sunset, Rahu Kaal and Abhijit Muhurta for any date, with festivals and vrats listed for the month. Tithi labels (S = Shukla, K = Krishna) also appear on the main calendar.

- Computed on the device from Sun and Moon positions (Lahiri ayanamsa), so no internet or scraping is needed and any year works.
- Settings (gear icon): English/Hindi, Purnimanta/Amanta months, city or current location, tithi on/off.
- Tap **+ Task** next to a festival to add it as a task.
- Accuracy: tithi times are within a few minutes. Festival dates can differ by a day between traditions; confirm locally for religious use.
