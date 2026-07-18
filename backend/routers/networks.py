from fastapi import APIRouter, HTTPException
from models.schemas import SavedNetwork
from db.supabase_client import save_network, list_networks, get_network, delete_network

router = APIRouter()


@router.post("/networks")
def create_network(network: SavedNetwork):
    return save_network(network.name, network.description, network.config_json, network.is_template)


@router.get("/networks")
def get_networks():
    return list_networks()


@router.get("/networks/{network_id}")
def get_one_network(network_id: str):
    result = get_network(network_id)
    if not result:
        raise HTTPException(status_code=404, detail="Network not found")
    return result


@router.delete("/networks/{network_id}")
def remove_network(network_id: str):
    delete_network(network_id)
    return {"status": "deleted"}
