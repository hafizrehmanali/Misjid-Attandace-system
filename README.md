# Faiza Masjid Attendance — v2.3

**Daily Workflow & Communication Update**

Current version of this branch: **v2.3** (review release). A single-teacher Quran class management application using Firebase Authentication and Cloud Firestore.

## What's new in v2.3

- Home dashboard keeps the original attendance action, class overview, reminders and alerts, with quick access to the weekly register and guardian follow-ups.
- Bottom navigation: Home, Weekly, Follow-ups and More. The More tab opens categorized Class Management.
- Weekly register: choose a week and day, filter saved attendance, and tap an absent mark to contact the relevant guardian directly.
- Guardian follow-ups: review recorded absences by date, filter pending/contacted students, prepare English or Urdu WhatsApp messages, call guardians, and record contact attempts, outcomes and notes.
- Individual contact history records the student, attendance date, contact timestamp, method, outcome and optional response. Opening a message or call does not automatically mark contact as completed.
- Attendance-save summary links directly to the saved week's register or follow-up list.

Holidays, approved leave, future dates and missing marks are not treated as actionable absences.

## Daily workflow

1. Open Home and mark today's attendance.
2. Save attendance to the cloud.
3. Open Weekly or Guardian Follow-ups from the save summary or bottom navigation.
4. Select the attendance date and review absences.
5. Contact guardians individually and record the actual outcome.

WhatsApp messages are sent manually by the teacher; there is no automatic or bulk sending.

## Other included features

- Student enrollment, lifecycle history, archiving, reactivation and milestones.
- Daily, weekly and monthly attendance registers, leave planner and class holidays.
- Certificate centre with issue, print/PDF, correction and void history. Existing certificate numbers are preserved; new certificates use internal references only.
- Individual performance reports, optional temporary teacher assessments, annual reports and Excel exports.
- Attendance alerts for consecutive absences, low monthly attendance and ended approved leave. Thresholds can be configured.
- General bilingual message templates, guardian contact directory, local activity history, theme and Hijri date settings, optional certificate signature and backup reminders.

## Setup and deployment

1. Download a fresh JSON backup from the existing website after all records have loaded.
2. Keep `index.html` and the complete `assets/` directory together in the website root.
3. Serve the files using a static web server (no build step). For example, run `python -m http.server 8000` in the project folder and open `http://localhost:8000`.
4. Review the update before merging into the production branch. If using a separate test deployment, remember that the unchanged Firebase configuration still points to the same live database; avoid test writes to real records.

## Database and compatibility

Existing Firebase configuration, app ID, authentication mapping and four collection names are unchanged. Existing student IDs, roll numbers, attendance records, certificates, leave and holiday records are retained. No migration runs on launch.

**Guardian follow-up history currently uses browser-local storage.** It is not yet synchronized with Firebase, and is not included in the existing JSON backup. Permanent cloud storage, secure access rules and backup integration are planned for Phase 2. Clearing browser data may erase this local history.

Existing backup format version 4 remains supported. Restore inserts missing cloud documents only; it does not overwrite existing records or restore missing fields in existing documents. Settings are exported for reference; uploaded signature preferences are not exported, but signed certificate snapshots are included in student records. Avoid storing sensitive official signatures. Device activity is not a cross-device audit log.

Attendance percentage in individual and annual reports is present divided by present plus absent; holidays and leave are excluded. Missing marks are not inferred. Historical saved marks are retained. Unknown enrollment dates can limit historic roster accuracy.

## Verification status

- JavaScript syntax check passed.
- Eight simulated checks passed for absence detection, approved leave, holidays, unrecorded marks, future dates, attempted contacts, per-student/date history and loading safeguards.
- Existing application views and Firebase configuration were preserved.
- End-to-end browser operation, real Firebase authentication and saves, print/PDF and Excel exports have not been tested for this release.
- Firebase security rules have not been verified. The existing anonymous authentication and client-side login model require a security review before expanding cloud storage.
- No live database writes or historical WhatsApp attendance imports were performed during this update.

## Version history

See [CHANGELOG.md](CHANGELOG.md) for previous releases. Older README versions remain available through Git history.

Designed by HR Apex Studio.
