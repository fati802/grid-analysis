from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import simulate, networks

app = FastAPI(title="Grid Analysis & Power Flow Dashboard API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # TODO: restrict to Vercel frontend domain before prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(simulate.router)
app.include_router(networks.router)


@app.get("/")
def root():
    return {"status": "ok", "service": "grid-analysis-dashboard-api"}
