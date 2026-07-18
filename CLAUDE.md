# Grid Analysis & Power Flow Dashboard — Agent Context

## Who this is for
Owner: Fati (Fatiha Sheikh), EE student, NUST SEECS. This project is a Fiverr
portfolio piece. Purpose of this file: give any AI coding agent (Antigravity,
Claude Code, etc.) full context to continue building without re-explaining
anything.

## What this project is
A web app that replicates ETAP-style power system analysis using only free/
open-source tools. User builds or loads an electrical network (buses, lines,
transformers, loads, generators), runs power flow analysis, and sees bus
voltages, line/transformer loading %, and system losses on a dashboard.

Positioning line for the gig: "Power flow & load analysis dashboards — the
kind of study ETAP does, delivered as a live web app, no license required."

Related project: `load-scheduler` (separate repo) — demand-side home
automation. This project covers the utility/grid-analysis side. Same
backend/frontend/deployment patterns as that project and `EchoMind`, so no
new tooling is being learned here — just the pandapower domain library.

## Tech stack (100% free/open-source — never suggest licensed tools)
- Power engine: pandapower (Python ≥3.10) — power flow, short-circuit, OPF, state estimation
- Backend: FastAPI, deployed on Render (free tier)
- DB: Supabase (PostgreSQL)
- Frontend: Next.js, deployed on Vercel
- Charts: Recharts
- Network diagram: React Flow (or custom SVG fallback)
- Graph analysis (optional): NetworkX

## Repo layout
```
grid-analysis-dashboard/
├── backend/
│   ├── main.py                  # FastAPI entrypoint, mounts routers, CORS
│   ├── models/schemas.py        # Pydantic models (NetworkConfig, results, SavedNetwork)
│   ├── core/
│   │   ├── network_builder.py   # JSON config -> pandapower net object
│   │   ├── simulator.py         # runs pp.runpp(), extracts result tables
│   │   └── templates.py         # preset network loader (pandapower.networks)
│   ├── db/
│   │   ├── supabase_client.py   # save/load networks & sim results
│   │   └── schema.sql           # Supabase table definitions
│   ├── routers/
│   │   ├── simulate.py          # POST /simulate, GET /templates, GET /templates/{name}
│   │   └── networks.py          # CRUD for saved networks
│   ├── requirements.txt
│   └── .env.example             # SUPABASE_URL, SUPABASE_KEY
└── frontend/
    ├── pages/
    │   ├── index.js              # dashboard: saved networks + Load Template / New Network
    │   ├── templates.js          # browse/load preset networks
    │   ├── builder.js            # custom network builder forms
    │   └── results/[id].js       # results view: tables, charts, diagram
    ├── components/
    │   ├── NetworkForm.jsx
    │   ├── NetworkDiagram.jsx        # React Flow, nodes colored by voltage status
    │   ├── ResultsTable.jsx
    │   ├── VoltageProfileChart.jsx   # Recharts, 0.95–1.05 p.u. limit lines
    │   ├── LoadingBarChart.jsx       # green <70%, yellow 70-90%, red >90%
    │   └── RunSimulationButton.jsx
    ├── package.json
    └── .env.local.example        # NEXT_PUBLIC_API_BASE_URL
```

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /templates | list preset networks |
| GET | /templates/{name} | run + return results for a preset |
| POST | /simulate | accepts NetworkConfig JSON, returns power flow results |
| POST | /networks | save a custom network |
| GET | /networks | list saved networks |
| GET | /networks/{id} | get one saved network |
| DELETE | /networks/{id} | delete saved network |

## Build order (do NOT reorder — each phase is a working demo checkpoint)
1. **Backend core**: install deps, confirm `/simulate` + `/templates` work locally
   with hardcoded preset (`simple_mv_open_ring_net`), test via curl/Postman,
   deploy to Render.
2. **Frontend results view**: Next.js skeleton hits deployed backend, renders
   `/templates` results as a table (no diagram yet), add Recharts. Deploy to
   Vercel. **This is the first shareable demo.**
3. **Network diagram**: add React Flow, color-code by loading %/voltage.
4. **Custom builder + persistence**: builder forms, JSON→pandapower conversion
   (already implemented in `network_builder.py`), Supabase save/load.
5. **Polish for gig**: CSV export, UI pass, demo video, update Fiverr gallery.

## Known gotchas
- CORS: FastAPI must allow the Vercel frontend domain (same issue hit on
  Load Scheduler — currently `main.py` allows `*`, tighten before prod).
- Env vars (Supabase URL/key) go in Render dashboard, never hardcoded.
- No auth/users table in MVP — single-user, open. Add auth only in v2.
- MVP explicitly excludes: short-circuit analysis, OPF, state estimation,
  time-series simulation, multi-user auth, PDF reports, ESP32 hardware
  integration. Don't build these unless asked.

## Setup commands
```bash
# backend
cd backend
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt --break-system-packages
cp .env.example .env   # fill in Supabase URL/key
uvicorn main:app --reload

# sanity check pandapower works before anything else
python -c "import pandapower as pp; import pandapower.networks as pn; net = pn.simple_mv_open_ring_net(); pp.runpp(net); print(net.res_bus)"

# frontend
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

## Next action for whoever picks this up
Backend Phase 1 files are already scaffolded and functionally complete
(`network_builder.py`, `simulator.py`, `templates.py`, routers, `main.py`).
Immediate next step: run the setup commands above, verify `GET /templates`
and `GET /templates/simple_mv_open_ring` return valid JSON locally, then
deploy backend to Render. Frontend files are empty placeholders — Phase 2
starts by building `pages/templates.js` to call the deployed `/templates`
endpoint and render a results table.
