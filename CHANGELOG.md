# Changelog

## v2.0.0 Preview — 11 November 2026

### Dashboard and UX
- Replaced the original dashboard layout with a clearer emerald/forest visual design.
- Added responsive two/four-column statistics and quick action cards.
- Added current day saved attendance indicators and last five saved register summaries.
- Added a pinned navigation bar to quickly move between the main sections.
- Improved wide-screen layout while preserving usable phone spacing.
- Updated designer signature to HR Apex Studio.

### Workflow and reliability
- Fixed search losing focus when the view rerenders.
- Date initialization now uses local device dates to avoid early-morning UTC date mismatch.
- Corrected weekly range month on weeks that span two months.
- The attendance save bar remains available at the bottom of its screen.
- Bundled Tailwind CSS rather than relying on the remote development CDN at runtime.

### Backup and restore
- Backups now include format version, teacher ID and export timestamp.
- Download filenames include the teacher ID and export date.
- Added JSON backup validation and compatibility with the original archive format.
- Added restore review before writes and requires explicit confirmation.
- Restores use Firestore transactions to insert missing records without overwriting existing records.
- Restore progress includes totals of added, already-existing, and failed records.
- Prevented logout/navigation away from the restore screen during an active restore.

### Compatibility
- Kept both teacher configurations and collection mapping intact.
- Kept attendance default status as Present.
- Kept all existing Firestore document paths and existing functionality.

### Verification
- Static JavaScript syntax check passed.
- Browser smoke tests and mock restoration tests passed.
- Real Firebase has not been accessed or modified by this development process.
