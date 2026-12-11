# Faiza Masjid Attendance — v2.3.1

**Simple Guardian Messaging & Cloud Checkmarks**

Current version of this branch: **v2.3.1**. A single-teacher Quran class management application using Firebase Authentication and Cloud Firestore.

## What's new

- Guardian Follow-ups has only Message and a reversible Messaged checkmark for each absent student.
- Select a date, filter All / Pending / Messaged and see counts. Only saved absences qualify; holidays, approved leave, unrecorded marks and future dates are excluded.
- Open an editable English or Urdu WhatsApp message with the student's guardian number and absence date. Send manually in WhatsApp, then tick the checkmark. Opening WhatsApp does not mark it sent.
- Weekly Register shows A for absent and A✓ for absent and messaged. Tap either mark to open the same message and checkmark controls.
- Checkmarks are stored in the existing Firestore attendance document, not local storage. Both devices and both views read the same live snapshot.
- Calling remains in Contact Log. Follow-ups no longer record calls, outcomes, replies, remarks or communication history. The obsolete v2.3 local follow-up store is cleared when this version runs; no previous notes are uploaded.

## Database

No new Firebase project, collection or migration is required in the application. Existing configuration, authentication mapping, collection paths, student IDs and attendance data are retained. For each attendance date, the existing document may acquire an optional Boolean map:

```json
{
  "date": "2026-12-11",
  "records": { "example-student-id": "A" },
  "messaged": { "example-student-id": true }
}
```

Only the selected student's nested Boolean is updated in a Firestore transaction, which verifies that the saved mark is still absent. A missing flag or false means not marked messaged. Unchecking stores false. Other students' flags, attendance marks and reasons are preserved. If attendance is corrected to a non-absence, the old checkmark is hidden; if corrected back to absence, its prior checkmark is retained.

Live snapshots synchronize updates. Offline or cached views display the last available state but disable checkmark writes. Failed writes are reported, not treated as success. No actual WhatsApp message, guardian response, contact method or timestamp is stored by the follow-up feature.

**Firebase deployment prerequisite:** the deployed Firestore rules must allow the authorized teacher to read attendance and update the optional `messaged` map. Rules were not retrieved or modified. The existing anonymous Firebase authentication and client-side login do not independently establish secure teacher authorization; do not loosen rules to make this work. Review the existing rules and authentication before production use.

## Setup and verification

1. Download a fresh JSON backup from the current portal after records load.
2. Keep `index.html` and the entire `assets/` directory together. Serve using a static web server (for example `python -m http.server 8000`); no build step.
3. Test on two signed-in devices using the same Firebase project and an authorized attendance record. The unchanged Firebase configuration points to the same live database even in a separate test deployment.
4. Tick a student on one device, confirm A✓ and the Messaged filter on both devices, uncheck on the other and confirm both revert. Check that other attendance entries remain unchanged. Confirm offline writes are disabled and WhatsApp opening does not auto-tick.
5. Review permissions and merge only after successful live testing.

JavaScript syntax and eleven simulated checks passed, including independent checkmarks, undo, attendance preservation, exclusion of invalid absences, offline/cache handling, permission failure and concurrent attendance correction. Real browser and live Firebase operations, deployed security rules and two-device synchronization have not been verified.

## Backup compatibility

The existing JSON backup already exports complete attendance documents, including the optional `messaged` map. Restore validates Boolean checkmarks and imports them with missing attendance documents. As before, restore does not overwrite existing cloud documents; it will not restore a checkmark into an already-existing date. Older backups without `messaged` remain compatible.

## Existing functionality

Home dashboard, Weekly and Follow-ups navigation, categorized Class Management, enrollment and archive, daily/weekly/monthly attendance, leave and holidays, certificates and corrections, student and annual reports, Excel and print/PDF, attendance alerts, general WhatsApp templates, contact directory, activity history, theme, Hijri date and backup reminders remain available.

See [CHANGELOG.md](CHANGELOG.md) for earlier versions. Only one active README is maintained.

Designed by HR Apex Studio.
