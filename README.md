# Oracle ERP Job Tracker | portfolio demo

A privacy-safe, standalone adaptation of a personal job tracker prototype developed in November 2026. It shows how role information can be searched and application stages tracked in a browser without a backend.

**Scope:** this is an original static browser demo, rebuilt from the existing prototype using fictional sample companies and example.com links. It does not scrape careers sites, use AI, validate live openings, send messages or apply for jobs. Never represent it as the user's automated production workflow.

## Architecture
```mermaid
flowchart LR
    A[Synthetic role records] --> B[HTML/JavaScript filters]
    Q[Search and location controls] --> B
    B --> C[Job cards]
    C --> D[Application stage]
    D --> E[(Browser localStorage)]
```

## Run locally
Open `index.html` in any modern browser. Search by term or choose Remote. Select a status such as Interview, refresh and confirm it persists in that browser. All data is fictional; links are illustrative. No account, key or dependency required.

## Test
Requires Node.js 18+. Run `node --test test.cjs`. Tests execute the actual inline JavaScript against minimal DOM/localStorage fixtures and validate rendering, filtering, stage persistence representation and synthetic links. This is not a live browser or recruitment-site integration test.

## Sample result
Search for PL/SQL; the fictional Oracle ERP Technical Lead card is displayed. Remote filter returns two sample records.

## Roadmap
- Editable/importable records and stable IDs.
- Optional offline CSV export and deduplication.
- Official careers-source adapters only with permission and verified API terms.
- Accessibility and browser-based end-to-end testing.

## Attribution
Adapted from Akshat Satsangi’s personal November 2026 job search prototype with AI assistance. No employer code or private job history is included. Release licensing is MIT for this example implementation only; third-party sites and trademarks are not included or licensed.

