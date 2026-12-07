# OAuth Setup — Google Sheets Sync (No Billing)

## Prerequisites
- A Google account
- The CRM deployed on a static host (GitHub Pages / Cloudflare Pages / Netlify) or localhost via `python -m http.server`

## Steps
1. Go to https://console.cloud.google.com → create a new Project (no billing required).
2. Enable "Google Sheets API": APIs & Services → Library → search "Google Sheets API" → Enable.
3. Configure OAuth Consent Screen: APIs & Services → OAuth consent screen → External → fill app name → add Test Users (your Gmail) → save.
4. Create OAuth Client ID: APIs & Services → Credentials → Create Credentials → OAuth client ID → Web application.
   - Authorized JavaScript Origins: add your origin(s), e.g. `https://youruser.github.io`, `http://localhost:8080`. (No redirect URIs needed for token client.)
5. Copy the Client ID.
6. In the CRM: Setup page → paste Client ID + Spreadsheet ID → choose Sheets-Sync mode → Sign in.

## Spreadsheet
- Create a new Google Sheet (or use existing). Copy its ID from the URL.
- On first run the CRM will create tabs + headers automatically (Bootstrap).

## Common errors
- `redirect_uri_mismatch` / origin mismatch: origin not registered in step 4.
- `access_blocked`: add your account as Test User in step 3.
- `429`: rate limit — the CRM uses token bucket (≤50 req/min) + backoff.
- Token expired (~1h): auto-refresh via `requestAccessToken({prompt:''})`.

## Security note
In-browser RBAC is "Simulation of Governance", not real security. Real access control = sharing the Spreadsheet with specific users only.
