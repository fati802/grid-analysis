from pydantic import BaseModel
from typing import Optional


class Bus(BaseModel):
    id: str
    name: str
    vn_kv: float


class ExtGrid(BaseModel):
    bus_id: str


class Line(BaseModel):
    from_bus: str
    to_bus: str
    length_km: float
    std_type: Optional[str] = "NAYY 4x50 SE"


class Load(BaseModel):
    bus_id: str
    p_kw: float
    q_kvar: float
    name: Optional[str] = None


class Transformer(BaseModel):
    hv_bus: str
    lv_bus: str
    std_type: Optional[str] = "0.4 MVA 20/0.4 kV"


class Sgen(BaseModel):
    bus_id: str
    p_kw: float
    q_kvar: Optional[float] = 0


class NetworkConfig(BaseModel):
    buses: list[Bus]
    ext_grid: ExtGrid
    lines: list[Line]
    loads: list[Load]
    transformers: Optional[list[Transformer]] = []
    sgens: Optional[list[Sgen]] = []


class SimulationResult(BaseModel):
    buses: list[dict]
    lines: list[dict]
    transformers: list[dict]
    losses_mw: float
    converged: bool


class SavedNetwork(BaseModel):
    id: Optional[str] = None
    name: str
    description: Optional[str] = None
    config_json: dict
    is_template: Optional[bool] = False
