# Tennis Balls Company (SQLite)

A small Express/EJS inventory and order management app backed by SQLite.

## Overview

- Express web app with EJS views.
- Uses SQLite database initialized from `tlc.sql`.
- Supports customer login, product and promotion management, sale orders, and reporting.
- Admin-only pages are protected with middleware.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the app:
   ```bash
   npm start
   ```

3. Open the app in a browser:
   - `http://localhost:3000`

## Notes

- The app creates `database.db` automatically in the repository root.
- The schema is loaded from `tlc.sql` on startup.
- Session secret is configurable via `SESSION_SECRET` environment variable.

## Testing

- Run the existing test suite with:
  ```bash
  npm test
  ```

## Improvements

- Added safer database initialization and fatal error handling.
- Added utility docstrings and a missing error helper import.
- TODO: replace the fallback session secret with a secure production secret.
