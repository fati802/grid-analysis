import os
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

_client: Client | None = None


def get_client() -> Client:
    global _client
    if _client is None:
        if not SUPABASE_URL or not SUPABASE_KEY:
            raise RuntimeError("SUPABASE_URL / SUPABASE_KEY not set in .env")
        _client = create_client(SUPABASE_URL, SUPABASE_KEY)
    return _client


def save_network(name: str, description: str | None, config_json: dict, is_template: bool = False) -> dict:
    client = get_client()
    result = client.table("networks").insert({
        "name": name,
        "description": description,
        "config_json": config_json,
        "is_template": is_template,
    }).execute()
    return result.data[0]


def list_networks() -> list[dict]:
    client = get_client()
    result = client.table("networks").select("*").execute()
    return result.data


def get_network(network_id: str) -> dict | None:
    client = get_client()
    result = client.table("networks").select("*").eq("id", network_id).execute()
    return result.data[0] if result.data else None


def delete_network(network_id: str) -> None:
    client = get_client()
    client.table("networks").delete().eq("id", network_id).execute()


def save_simulation_result(network_id: str, results_json: dict, converged: bool) -> dict:
    client = get_client()
    result = client.table("simulation_results").insert({
        "network_id": network_id,
        "results_json": results_json,
        "converged": converged,
    }).execute()
    return result.data[0]
