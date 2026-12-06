# Usage Counter Standard (protocol v1)

How a public app reports its visits, so the Project Dashboard can show each week **who other
than me used it, how and when**. One shared counter of our own, not a hosted analytics
service: no cookies, no IP addresses, no third parties.

- **The counter:** `POST https://project-dashboard-bonv.onrender.com/usage/hit`, in
  project-dashboard's `usage.py`.
- **The numbers:** the **Usage** section at the top of the dashboard (behind its login).
- **Apps that report today:** Music Discovery's friends page, Domino Coach, Domino Tracker
  and Photomosaic.

---

## The hit

One hit per page load: per route change in a single-page app. It's sent with
`navigator.sendBeacon(url, JSON.stringify(body))`. A string body goes out as
`text/plain;charset=UTF-8`, a CORS simple request: no preflight, and the page never reads
the answer.

```json
{"app": "music-discovery", "path": "/weeks/2026-11-29", "visitor": "0b6f6c1e-3c1a-4c55-9a43-7d0a2f6e9b1d", "who": "ana", "ref": "mail.google.com"}
```

| Field | What | Rule |
|---|---|---|
| `app` | the project's id in `projects_config.py` | must be a project with `usage_origins` |
| `path` | `location.pathname`, with no query and no hash | cut at 200 characters |
| `visitor` | a random id kept in the browser (`localStorage`) | `^[a-z0-9-]{8,40}$`, else the hit is refused (`crypto.randomUUID()` fits) |
| `who` | the name from a personal link, or `""` | lowercased, accents folded (José → jose), kept to `[a-z0-9 ._-]{0,40}` |
| `ref` | `document.referrer`'s host, or `""` | a bare host, else dropped |

## What the counter does with it

- **Always answers `204`, with no body,** to hits it keeps and to hits it refuses alike.
  Refusals are logged on Render as `usage: refused hit (<reason>)`, so a misconfigured app
  shows up there.
- **Keeps a hit only if:**
  - `app` is a known project id;
  - the request's `Origin` header is one of that project's `usage_origins` (exact match,
    scheme and host, no path);
  - the body is at most 1 KB of JSON whose fields are strings;
  - `visitor` matches the pattern.
- **Rate limit,** in memory: about 60 hits a minute from one address, and 600 a minute from
  everyone. The address is held only as a salted hash, for one minute.
- **Stores:** app, time (UTC), path, visitor, who, **device** (`mobile` / `tablet` /
  `desktop`) and **browser family** worked out from the User-Agent, and the referrer host.
  **Never the IP address or the User-Agent string.**
- Table `usage_hits` in the dashboard's Neon Postgres (`DATABASE_URL`), created if missing.

## Personal links and my own browsers

The server needs nothing for these: the client handles both.

- **`?f=<name>`**: a personal link (`…/?f=ana`). The client stores the name, and that browser
  reports as `who: "ana"` from then on. Give each person their own link.
- **`?me=1`**: open each app once with it on each of my devices. That browser never reports
  again.
- After storing either one, the client should **remove it from the address bar**
  (`history.replaceState`), so a link someone copies doesn't carry the name on to someone else.

## Reference client

About 25 lines. Put it in each page, or in the single-page app's router so it runs on every
route change.

```js
// Usage counter (USAGE.md). Change APP to the project's id in projects_config.py.
(function () {
  const APP = 'music-discovery';
  const URL_ = 'https://project-dashboard-bonv.onrender.com/usage/hit';
  try {
    const q = new URLSearchParams(location.search), ls = localStorage;
    if (q.get('me') === '1') ls.setItem('usage.me', '1');
    if (q.has('f')) ls.setItem('usage.who', q.get('f').trim().toLowerCase().slice(0, 40));
    if (q.has('me') || q.has('f')) {
      q.delete('me'); q.delete('f');
      const rest = q.toString();
      history.replaceState(history.state, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
    }
    if (ls.getItem('usage.me') === '1' || !navigator.sendBeacon) return;
    let visitor = ls.getItem('usage.visitor');
    if (!/^[a-z0-9-]{8,40}$/.test(visitor || '')) {
      visitor = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36);
      ls.setItem('usage.visitor', visitor);
    }
    let ref = '';
    try { ref = document.referrer ? new URL(document.referrer).host : ''; } catch (e) {}
    navigator.sendBeacon(URL_, JSON.stringify({
      app: APP, path: location.pathname, visitor, who: ls.getItem('usage.who') || '', ref }));
  } catch (e) { /* never break the page over a count */ }
})();
```

**Notes for app code**
- **Don't set `Referrer-Policy: no-referrer` or `same-origin`** on the page (header or
  `<meta name="referrer">`). With those, browsers send `Origin: null` on the beacon, and
  every hit is refused.
- Pages opened from `localhost` or `file://` aren't allowed origins, so development visits
  are never counted. That's deliberate.
- A Content-Security-Policy needs `connect-src https://project-dashboard-bonv.onrender.com`.
- The beacon waits if the dashboard is asleep on Render. Nothing on the page waits for it.

## Adding an app

1. In project-dashboard's `projects_config.py`, give the project
   `"usage_origins": ["https://its.origin"]` (scheme and host, no trailing slash). Deploy
   the dashboard.
2. Add the reference client to the app with its `app` id. Deploy the app.
3. Open the app once with `?me=1` on each of your devices. Then open it in a private window
   with `?f=test`, check that the dashboard's Usage section shows "Test", and close the
   window.
4. Optional: to count a feature apart, give the project `"usage_features"`: a label and the
   pages that stand for it, each with what it means. For Domino Coach:
   `[{"label": "Play with friends", "pages": {"/domino-advisor/friends/create": "created",
   "/domino-advisor/friends/join": "joined"}}]`. The app reports those paths itself, still one
   hit per page load (Domino Coach reports a room's first visit that way).

## What the dashboard shows

For the last 7 days, today included, in US Eastern time, with the 7 days before them for
comparison:
- **People:** named people plus browsers that never gave a name ("someone else"). A
  named person on two devices counts once. An unnamed person on two devices counts twice.
- **Visits:** hits.
- When: visits by day and by hour.
- Devices and browsers: per browser, not per hit.
- Top pages.
- Where visits came from: referrer hosts other than the app's own.
- Features (`usage_features`): how often each was done, by whom (named people, then
  "someone else"), and the total the week before.

Crawlers (a `bot` browser) are left out of every count and only noted.

The section loads when you press **Show**, and its numbers are kept for 10 minutes. Every
read wakes the Neon database for 5 minutes, and those minutes count against its monthly
quota.

## Changing the protocol

This is v1. A change must keep every deployed client working, because each app carries its
own copy of the client. So: add fields, never rename or tighten. Record any change here and
in the dashboard's CHANGELOG.
