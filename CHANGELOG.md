# v2.3 — Daily Workflow & Communication Update (review branch)

- Preserve the existing application, Firebase configuration, collections and legacy views.
- Dashboard quick access, four-tab bottom navigation and categorized Class Management.
- Weekly date selection and attendance filters; contact guardians directly from recorded absence cells. Holidays, approved leave and unrecorded marks are not actionable absences.
- Guardian follow-up list, bilingual messages, calls, manually confirmed outcomes and student history. History is device-local pending secure Firebase integration; not included in existing cloud backups.
- Attendance-save summary links to weekly register and follow-ups for the saved date.
- JavaScript syntax and eight simulated logic checks passed. Browser navigation and real Firebase operations not tested. No historical WhatsApp data imported; no database rules or collections changed.

# v2.2.1 — login hotfix

- Fix dashboard date string incorrectly called as a function after login.
- Preserve all v2.2 features and existing authentication/data configuration.
- Chromium mock-data login and navigation smoke test passed.

# v2.2 — Professional Teaching Management Edition

Additive upgrade of the uploaded v2.1 project.

- Certificate category and optional multiline additional achievements are independent. Custom Achievement category; Enter in the textarea creates a new line. Active or archived students may receive achievement certificates for a date in an enrollment period. New certificates have hidden internal references only, no printed numbering. Legacy certificates retain their original format and number.
- Certificate centre with search, issuance, reprinting, corrections (void old and issue replacement), and void reasons. Existing records remain in the same student document.
- Individual attendance/performance reports with optional manual ratings, remarks and print/PDF.
- Dashboard alerts for consecutive recorded absence, extended absence, monthly attendance and ended approved leave. Thresholds adjustable.
- Annual teaching reports with departure breakdown, certificate counts, holiday calendar days, monthly attendance, print/PDF and Excel download.
- Device-local backup reminders, bilingual editable WhatsApp templates, activity history, calculated Hijri date with adjustment, theme settings, and optional signature image.
- No new student registration numbers or printed certificate numbers. Original roll fields, Firebase IDs, authentication, configuration, collections and attendance behavior remain.
- Unit and syntax checks passed; browser navigation blocked by environment policy, so integrated browser, print, Excel, and real Firebase testing are not verified.
