# DC Reports

Static field operations workspace. Serve this directory over HTTPS or localhost. Firebase Authentication and Cloud Firestore use the existing sandeepreport project. No build step is required.

## Workflows

- Open the workspace search with Ctrl+K or the search button. Use My profile for account settings.
- Dashboard charts show 7, 30 or 90 days. Log visits, plan trips, track attendance and manage contacts from the sidebar.
- Excel studio exports a date range with selected sections and a summary. Use Custom spreadsheet to type or paste a rectangular selection. Formula text stays literal. Export before closing the dialog.
- Quotations support items, taxes, terms, draft saving, PDF and XLSX.
- Tender tools extract selectable PDF or text content in the browser. Clause search works locally. Scanned documents need separate OCR. Review extracted text before explicitly sending content to Groq.
- Enter a personal Groq key in Settings for the current browser tab. It is excluded from new backups and cloud writes. The daily report tool can also format notes locally.

## Data and deployment

Each user reads corporateOperationsData/{uid}. Cloud saves use Firestore transactions and a dcRevision counter. Cloud conflicts stop automatic writes. Use the sync button to download pending edits, reload the latest cloud copy and review before merging. Do not keep editing in older versions of the app. Local copies and notes use browser storage and are not encrypted. Avoid shared devices. New visit drafts and notes are scoped to the current user. Earlier unscoped drafts and notes remain in legacy browser storage. Use trusted JSON backup files only.

Keep the existing Firebase project and verify deployed rules limit data access to the account owner. This repository does not deploy Firestore rules. The public web config is separate from server credentials. Never commit provider secrets. Revoke historical Groq and GoldAPI credentials. Review historical recovery data and old client caches separately. Third-party libraries, authentication, maps and online AI need connectivity.
