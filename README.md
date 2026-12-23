# Woundtech Patient Visit Tracker

A small app for front desk staff to record patient visits, review visit history, and filter by patient or clinician. The React and TypeScript client uses a Node.js and Express API backed by SQLite.

## Run locally

Install Node.js 24 with npm. The API runs TypeScript directly and uses Node's built-in SQLite support. Tested with Node.js 24.15.0 and npm 11.12.1.

Make sure port 3000 is available. Open two terminals in the repository root and keep both running.

**Terminal 1 — API**

```sh
cd server
npm ci
npm start
```

The API listens on `http://127.0.0.1:3000`. On first startup it creates `server/data/woundtech.db` and the tables automatically. No separate database installation or seed step is needed.

**Terminal 2 — React client**

```sh
cd client
npm ci
npm run dev
```

Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). Vite forwards `/api` requests to port 3000, so leave the API on its default port.

## Try it

1. Add a patient under **Patients** and a clinician under **Clinicians**. Use fictional data.
2. Open **Visits** and select **Record Visit**. Choose both people, enter the date and time, and optionally add notes.
3. Save the visit. History appears newest first. Use **Filter** to narrow the list by patient, clinician, or both.

The database stays on your machine and is excluded from Git. Records persist across restarts.

## Checks

- In `client`, run `npm run lint` and `npm run build`.
- In `server`, run `npm run typecheck`.
