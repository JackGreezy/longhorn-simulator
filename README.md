# Longhorn Simulator

Walk the Forty Acres in a browser-based 3D campus, then rehearse the route from your next class to a club meeting, practice, or study spot.

[Play Longhorn Simulator](https://longhornsimulator.com/)

![Longhorn Simulator and an in-game walk along Guadalupe Street](brand/og.jpg)

## Explore campus

**Wander campus** starts a free walk. Use the map to find buildings and landmarks, or use **Random day** to get a route without importing classes. The game uses the same 3D campus for free exploration and schedule rehearsals, so you can practice recognizing entrances and paths before walking them in Austin.

## Plan a week

- Import a schedule from [UT Registration Plus](https://github.com/Longhorn-Developers/UT-Registration-Plus), including timed custom blocks.
- Import a [HornsLink](https://utexas.campuslabs.com/engage/events) calendar file or follow a club to add its public events as the feed refreshes.
- Use **Ask AI** to copy a schedule-formatting prompt and review the returned JSON before adding meetings.
- Save a verified Rate My Professors score under an instructor to see it on class cards and in the HUD when walking to that class.
- Open **Routes** for walking distances, time between stops, and guided walks. The screenshot guide illustrates both source exports.

Schedules and ratings are stored locally in the browser. The included Fall 2024 classroom snapshot is an archive. Current availability is marked unverified without a current-term source. Use [UT Reservations](https://reservations.utexas.edu/) for booking.

## Run locally

Requires Node.js 22 or later. The browser needs WebGL.

```sh
node build.mjs
node serve.mjs
```

Open [localhost:8931](http://localhost:8931/). The local server binds to loopback and refreshes the public HornsLink calendar as the planner opens and while it remains open. `node test-solar.mjs` checks daylight and sunset calculations.

The application uses vanilla JavaScript and Three.js 0.160.0, served locally under its [MIT license](vendor/three-LICENSE.txt). The build combines the numbered `src/` files into the browser bundle and copies the public assets to `dist/`.

## Deploy

```sh
stage_dir=$(mktemp -d)
node prepare-cloudflare.mjs "$stage_dir/site"
(cd "$stage_dir/site" && zip -qr "$stage_dir/longhorn-simulator.zip" .)
```

Upload the staged folder or ZIP to Cloudflare Pages. The included Worker serves the two read-only campus sync endpoints and passes other requests to the static assets.

Online free roam uses a separate Cloudflare Worker. Deploy it with `wrangler deploy --config online/wrangler.jsonc`, then add the `CAMPUS_ROOM` Durable Object binding on the production Pages project, pointing at the `CampusRoom` class in `longhorn-campus-room`. Deploy Pages after saving the binding and confirm `GET /api/online` returns `{"online":true,"players":0}` when nobody is connected. The free roam HUD shows the number of connected players and lets players join or leave the online campus. Online sessions share Austin time and keep chat in memory.

The title screen's lifetime plays total comes from `GET /api/plays`. The public site records one play per browser tab session after the player moves a cumulative meter with movement controls. The counter uses its own Durable Object instance and an anonymous session ID to deduplicate retries and reloads. Open `https://longhornsimulator.com/?qa=1` when testing in production. Test mode stays on for that tab across refreshes.

The packaged room archive works without setup. For current course updates, configure an approved HTTPS `PP_COURSE_SCHEDULE_URL` serving a Longhorn Rooms snapshot, or set `PP_COURSE_SCHEDULE_FILE` to a snapshot while building. The source snapshot includes `meta.termCode`, `meta.termLabel`, `meta.captured`, and room meetings under `buildings`. For new terms, include `meta.classDates.first`, `meta.classDates.last`, and `meta.classDates.breaks` as Austin calendar dates.

## Credits

Inspired by [Stanford Simulator](https://stanfordsimulator.com/), the walkable browser campus shared by [Matthew Yu (@matthewyuart)](https://x.com/matthewyuart/status/2127181770022150152).

Longhorn Simulator is an independent fan project. The University of Texas at Austin’s official schedules, building access, room reservations, and club information remain with their respective campus services.

- Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the Open Database License.
- Terrain uses elevation and lidar from the [USGS 3D Elevation Program](https://www.usgs.gov/3d-elevation-program/). The map also uses [USDA NAIP imagery](https://www.fsa.usda.gov/resources/programs/national-agriculture-imagery-program).
- The 3D renderer uses [Three.js](https://threejs.org/). Class imports use [UT Registration Plus](https://github.com/Longhorn-Developers/UT-Registration-Plus) exports and club events use the public [HornsLink](https://utexas.campuslabs.com/engage/events) calendar.
