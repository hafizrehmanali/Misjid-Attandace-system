# Faiza Masjid Attendance — v2.1

Personal teacher workspace for Hafiz Rehman Ali. This release is an additive upgrade of the uploaded v2.0 project, not a new Firebase project. The original v2.0 ZIP remains unchanged.

## Deploy safely

1. Keep your original v2.0 ZIP and download a fresh JSON backup from the live site while connected and after the data has finished loading.
2. Extract this ZIP. Keep `index.html` and the entire `assets/` directory together in the website root. No build command is required.
3. Deploy the extracted `Faiza-Masjid-Attendance-v2.1` folder as a separate Netlify test deployment. Sign in with your existing username and PIN. Check student names, older registers and reports before replacing your production deployment.
4. Once satisfied, deploy the same folder to your current site. Do not run attendance writes concurrently from v2.0 and v2.1.

**Important:** A test deployment of this source uses the same live Firestore project, not a separate test database. Viewing data is fine; submitting attendance, enrollment, departure, milestone, reactivation or certificate forms writes actual data. To test writes without affecting live records, use a separately configured test Firebase project. This package was tested against simulated data only.

## Student lifecycle

- Open Students, then **Journey** for a student's complete profile. Use **Leave** to record a departure instead of deleting the student.
- Enter the last day in class, departure reason, optional destination and notes. The last day is inclusive; the student is excluded from attendance on later dates.
- Choose Student archive from Home or Students. Filter by reason, search names or roll numbers, reopen profiles, or reactivate students. A return date must be after the last day of the previous period. Transfers are record-only: no recipient account or separate class is created.
- Existing students are treated as active until a departure is explicitly recorded. Their true enrollment date is unknown unless entered. An existing `createdAt` registration timestamp is shown as a reference, not asserted to be their actual enrollment date. Set or correct the initial date in Journey; new enrollments default to today's date, which you may edit or clear.
- Add milestones from a student profile. View study periods, known calendar days enrolled, guardian information, saved attendance totals and certificates. Inactive intervals do not count toward enrollment duration. Historical records already saved are retained even if a date falls outside a later-defined enrollment period.
- On graduation, open **Create certificate**, choose the graduation date and category, and optionally enter course details. An issued certificate stores a snapshot of the name, teacher, dates, achievement and unique ID. Reopen it later from Journey. Use Print / Save PDF and choose Save as PDF in the browser's print dialog; select A4 landscape if needed. The certificate bears the teacher's printed name, not a handwritten or digital signature.
- Lifecycle writes require an internet connection and are transactional; the server record is updated only after confirmation of the current state. Attendance continues to use the existing cloud/cache workflow. Wait for a register to load before committing it.

## Data compatibility

- The Firebase configuration, anonymous authentication initialization, Hafiz Rehman Ali's login check, application ID and original four collection names are unchanged. The second teacher is no longer selectable; their database collections are not deleted or modified.
- No data migration runs on launch. Lifecycle metadata is added inside the original student document only when a new student is enrolled or when you save a lifecycle action. Original student document IDs and enrollment fields are retained. No hard-delete student action remains.
- Daily attendance and planned-leave selection use enrolled/active students as appropriate; daily attendance defaults to Present unless planned leave applies. Weekly and monthly reports include students enrolled in the selected period or with previously saved attendance in it. Monthly Excel register includes the historical roster; contact directory is current active students. Existing attendance document paths and status formats remain intact. Attendance save merges only eligible student entries, retaining other existing entries.
- Backup JSON version 3 includes all students (active and archived), including their lifecycle metadata, along with the existing attendance, holiday and leave arrays. Older backups remain accepted. The existing restore tool only inserts missing documents and never overwrites existing ones. It therefore does not restore an earlier version of an already-existing student document or merge missing lifecycle fields into one. For a full recovery of updated existing records, preserve the JSON and plan a separate recovery procedure.
- Rolling back to v2.0 restores the previous interface, but v2.0 does not understand lifecycle metadata and would treat archived students as active. If a rollback is necessary, avoid taking attendance in v2.0 until you have accounted for that difference. Neither version is automatically backed up by deployment.

## Test coverage and limitations

- Node syntax checks for both JavaScript modules and lifecycle unit tests passed.
- Mock Chromium browser tests passed for graduation, certificate issue, archive, reactivation, gap exclusion, old report roster and merged historical attendance.
- Exact source comparisons confirmed the Firebase configuration, authentication initialization, login handler, retained teacher mapping and original CSS are unchanged.
- Live Firestore security rules, actual account connectivity, full Excel exports and real-data writes have not been verified. Certificate print uses the browser's print engine; check the print preview before sharing.

## Files

- `index.html`: existing app with additive integration
- `assets/tailwind.css`: unchanged v2.0 stylesheet
- `assets/lifecycle.mjs`: lifecycle rules and certificate markup
- `assets/lifecycle.css`: archive, profile and certificate styles
- `CHANGELOG.md`: changes for this release
