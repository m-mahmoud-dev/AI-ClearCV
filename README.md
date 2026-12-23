# Resume Checker

Upload a CV and get AI feedback on how to improve it.

- `client/`: React + Vite + Tailwind CSS (port 5173)
- `server/`: Node.js + Express + MongoDB (port 5000)

## Run it

You need Node.js 22.12 or newer.

First time only:

1. In `server/`, run `npm install`, then copy `.env.example` to `.env` and fill it in.
2. In `client/`, run `npm install`.

Then use two terminals:

1. In `server/`, run `npm run dev`.
2. In `client/`, run `npm run dev` and open http://localhost:5173.

The server starts even if MongoDB is not running. Visitors still get their analysis, but it
is not saved. Check the database status at http://localhost:5000/api/health.

## Test it

In `server/`, run `npm test`. The tests do not need MongoDB or an API key.
