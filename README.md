# Faiza Masjid Attendance — v2.0 Preview

An improved, responsive version of the existing Faiza Masjid teacher attendance website. Prepared by **HR Apex Studio**.

## What changed

- New responsive dashboard (phone and desktop), with quick attendance action, class totals, today's saved attendance counts, recent attendance average and a five-session timeline.
- Navigation bar for Home, Attendance, Students, Reports and Backup.
- Improved student/contact/attendance search input: typing now retains keyboard focus and cursor position.
- Updated date defaults to use the device's local date rather than UTC.
- Fixed the end-of-week month label for weeks that cross months.
- Added dated, versioned JSON backups while keeping the existing array structure and document IDs.
- Added **Restore missing records** with a file preview, teacher check, user confirmation, progress and results.
- Bundled an optimized Tailwind stylesheet locally (`assets/tailwind.css`) instead of loading the Tailwind runtime from a CDN.

## Unchanged on purpose

- Both configured teacher accounts and their existing PIN behavior.
- Your original Firebase project, application ID, Firestore collection names and document formats.
- Attendance defaults to **Present**, exactly as before.
- Existing enrollment, weekly register, Excel export, calling desk, leave planner and class holiday functions.

## Run or deploy

1. Keep `index.html` and the `assets` folder together at the root of the website.
2. For Netlify, upload this folder as a **separate test site**, or commit these files to a test branch and deploy it separately. No build command is needed; the publish directory is the root folder.
3. Open the site in a connected browser, sign into your normal teacher account and verify the dashboard, register and exports. The existing Firebase project remains configured.
4. Only replace your production Netlify deployment once you're happy with the result.

The site loads Firebase, Lucide icons and ExcelJS from external services, so the first connected run still requires internet access. The included Tailwind layout styles are local.

## Backup and safe restore

- Open **Backup**, then select **Download JSON backup**. Store this file somewhere you control.
- To restore, open **Backup**, choose an old or v2 JSON backup, review the teacher and record counts, then select **Restore missing records** and confirm.
- The tool compares document IDs against the Firebase server. **It inserts only missing records. It never replaces existing records.** A missing document is written with its original ID; documents already present are skipped.
- A file for the other teacher is rejected. Restores require an internet connection and should not be interrupted.
- Limits: 30 MB JSON file and up to 25,000 records per category. These are protection limits, not a recommended database size.
- A JSON backup captures the currently loaded class data. Confirm the app has finished syncing before downloading.
- **Important:** The restore process makes real writes to the connected Firebase database after you explicitly confirm. Do not test it against production unless you actually want to restore missing records.

## Compatibility and testing

The application remains a plain static web application; there is no Node.js server to set up.

- Syntax checked with Node.js.
- Tested in a headless Chromium browser using **fictional local records**, without accessing your live Firebase database.
- Tested navigation and live search input focus.
- Tested old-format backup preview, restoring a missing record, skipping an existing record and rejecting a backup belonging to the other teacher.
- **Not verified:** live Firebase rules, network performance, real-data restore, or your deployed Netlify URL.

## Files

- `index.html` — app, Firebase integration and UI logic.
- `assets/tailwind.css` — precompiled responsive styles.
- `CHANGELOG.md` — detailed upgrade notes.

Do not upload the Visual Studio `.vs` folder from the previous archive; it is not necessary to host this site.
