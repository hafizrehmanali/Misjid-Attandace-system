# Faiza Masjid Attendance — v2.3.2

Faiza Masjid is a Quran class attendance portal for one teacher. Use the Weekly Register to review attendance and Guardian Follow-ups to prepare individual WhatsApp messages in English or Urdu.

## Messaging a guardian

1. Tap **A** or **A✓** in the Weekly Register, or choose a date and select **Message** in Guardian Follow-ups.
2. Check the student, date and absence summary. Pick a language and **Message purpose**. Review the guardian's number and edit the draft. Changing language or purpose asks before replacing a draft you edited.
3. Choose **Open WhatsApp** and send the message yourself, or use **Copy message**.
4. Tick **Mark messaged** when you have contacted the guardian. The tick is reversible and applies only to the selected student and date, even if the message mentions several dates.
5. Choose **Next pending student** when ready. It keeps your language, loads the next student's number and draft, skips checked students and wraps around the same day's class list. You can skip a student and leave their checkmark empty. The window stays on the current student until you choose Next or close it.

Opening WhatsApp, copying text and moving to the next student never set the checkmark. **A✓** means you marked the guardian as contacted. Calls remain in Contact Log.

### Nine message purposes

| Purpose | Draft |
| --- | --- |
| Today's Absence | Uses the selected date, including when reviewing an older register |
| Repeated Absence | Includes only the count and dates of saved absences in the previous completed week |
| Study Progress | Invites the guardian to discuss the student's progress |
| Graduation / Congratulations | Celebrates an achievement |
| Class Holiday | Announces a break. Add the dates before sending |
| Lesson Preparation | Requests help with preparation and revision |
| Behaviour & Discipline | Requests a conversation about classroom behaviour |
| Late Arrival | Encourages punctuality |
| Custom Message | Starts with a blank message |

The same purposes are available through **More → WhatsApp templates**. Urdu drafts use right-to-left text.

### How the portal selects a draft

The register week runs Monday through Sunday. For an absence on Wednesday 16 December 2026, the previous week is **7–13 December 2026**. Two or more eligible absences during that week suggest **Repeated Absence**. Otherwise the portal selects the single absence for the date you opened. You can change either suggestion. If you manually select Repeated Absence with no eligible dates, the draft stays blank.

The summary shows last week's absences, week and month totals through the selected date, consecutive recorded absences and the last recorded attendance. Only last week's dates enter the repeated absence draft. Holidays, approved leave, missing marks and future dates are excluded. A recorded present or leave day ends the consecutive absence count.

The Weekly Register and Follow-ups retain their scroll position and filters during checkmark updates and live refreshes. This includes sideways scrolling on phones. Position is held while the page remains open.

## Database

No new Firebase project, collection or migration is required in the application. Existing configuration, authentication mapping, collection paths, student IDs and attendance data are retained. For each attendance date, the existing document may acquire an optional Boolean map:

```json
{
  "date": "2026-12-11",
  "records": { "example-student-id": "A" },
  "messaged": { "example-student-id": true }
}
```

Only the selected student's nested Boolean is updated in a Firestore transaction, which verifies that the saved mark is still absent. A missing flag or false means not marked messaged. Unchecking stores false. Other students' flags, attendance marks and reasons are preserved. If attendance is corrected to a non-absence, the old checkmark is hidden. If corrected back to absence, its prior checkmark is retained.

Live snapshots synchronize updates. Offline or cached views display the last available state but disable checkmark writes. Failed writes are reported, not treated as success. No actual WhatsApp message, guardian response, contact method or timestamp is stored by the follow-up feature.

**Firebase access**

The deployed Firestore rules must allow the authorized teacher to read attendance and update the optional `messaged` map. Rules were not retrieved or modified. The existing anonymous Firebase authentication and client-side login do not independently establish secure teacher authorization. Do not loosen rules to make this work. Review the existing rules and authentication before production use.

## Running v2.3.2

Keep [index.html](index.html) and the entire [assets](assets/) folder together, including [guardian.mjs](assets/guardian.mjs). No build step is needed. From the project root, run `python -m http.server 8000` and open [the local portal](http://localhost:8000). This uses the existing live Firebase project, including when served locally. Back up your data before changing deployments.

Run `node --test tests/guardian.test.mjs` for the offline tests. They use synthetic records. For a live check, verify the same student's manual tick and undo on two authorized devices and confirm the other dates stay unchanged.

## Backup compatibility

The existing JSON backup already exports complete attendance documents, including the optional `messaged` map. Restore validates Boolean checkmarks and imports them with missing attendance documents. As before, restore does not overwrite existing cloud documents. It will not restore a checkmark into an already-existing date. Older backups without `messaged` remain compatible.

## Existing functionality

Home dashboard, Weekly and Follow-ups navigation, categorized Class Management, enrollment and archive, daily/weekly/monthly attendance, leave and holidays, certificates and corrections, student and annual reports, Excel and print/PDF, attendance alerts, general WhatsApp templates, contact directory, activity history, theme, Hijri date and backup reminders remain available.

See [CHANGELOG.md](CHANGELOG.md) for earlier versions. Only one active README is maintained.

Designed by HR Apex Studio.
