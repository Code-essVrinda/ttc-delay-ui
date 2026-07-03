# ttc-delay-ui

This is the frontend for my TTC subway delay predictor. It is a React + Vite
single page app that talks to the `ttc-delay-api` backend and shows how long a
delay will probably last.

There are two parts on the page:

1. **Live alerts.** The current subway delays for Line 1, 2 and 4, each with a
   predicted range and a rough "should be over by" time. If nothing is going on
   it just says the lines are running fine.
2. **Manual tool.** Pick a line, station, direction, date, time and a reason,
   and it predicts a range for that delay. Good for when you are already stuck
   and your delay is not listed above yet.

## Some things it does

- Station and direction dropdowns change based on the line you pick, so you
  only see stations that actually exist on that line.
- The reason dropdown uses plain English (like "signal problem" or "someone on
  the tracks") instead of the raw TTC codes, grouped into categories.
- A "Now (Toronto)" button fills in the current Toronto date and time.
- Live alert times are based on when the delay actually started, so the range
  counts down as time passes.

## Run it

You need Node 18+ and the backend running first (see `../ttc-delay-api`):

```bash
# in ../ttc-delay-api
uvicorn app:app --reload          # serves on http://127.0.0.1:8000
```

Then start the frontend:

```bash
npm install        # first time only
npm run dev        # serves on http://localhost:5173
```

Open http://localhost:5173 and try it.

## Run the tests

```bash
npm test
```

Uses Vitest and React Testing Library. Covers the small helper functions
(time parsing, reason grouping), the form, and the live alerts panel with the
API mocked out so nothing hits the network.

## Point it at a deployed backend

By default it calls `http://127.0.0.1:8000`. To use a different backend, make a
`.env` file in this folder:

```
VITE_API_BASE=https://your-deployed-backend-url
```

Then restart the dev server. Remember to also add your frontend's deployed URL
to the `allow_origins` list in the backend's `app.py`, or the browser will block
the calls.

## Build for production

```bash
npm run build      # outputs static files to dist/
npm run preview    # preview that build locally
```

The `dist/` folder is plain static files, so you can host it on Netlify, Vercel,
GitHub Pages, Cloudflare Pages, or anywhere really.

## Project layout

```
src/
├── App.jsx          # the page: live alerts + the manual form + result
├── LiveAlerts.jsx   # the live alerts panel
├── api.js           # all the calls to the backend
├── delayCodes.js    # the TTC reason codes grouped into plain english
├── App.css          # styles (theme, the little train, alert cards)
├── index.css        # theme colours and fonts
└── __tests__/       # the Vitest tests
```

## Notes

- Only Line 1, 2 and 4 are covered, same as the backend model.
- The theme is a dark cherry red with gold buttons and a little Toronto skyline
  the train slides through, just for fun.
