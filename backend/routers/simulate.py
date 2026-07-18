from fastapi import APIRouter, HTTPException
from models.schemas import NetworkConfig
from core.network_builder import build_network
from core.simulator import run_simulation
from core.templates import list_templates, load_template

router = APIRouter()


@router.post("/simulate")
def simulate(config: NetworkConfig):
    try:
        net = build_network(config.model_dump())
        return run_simulation(net)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/templates")
def get_templates():
    return {"templates": list_templates()}


@router.get("/templates/{name}")
def get_template_result(name: str):
    try:
        net = load_template(name)
        return run_simulation(net)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
