import pandapower as pp
import pandapower.networks as pn

TEMPLATE_LOADERS = {
    "simple_mv_open_ring": pn.simple_mv_open_ring_net,
    "cigre_lv": pn.create_cigre_network_lv,
    "mv_oberrhein": pn.mv_oberrhein,
}


def list_templates() -> list[str]:
    return list(TEMPLATE_LOADERS.keys())


def load_template(name: str) -> pp.pandapowerNet:
    if name not in TEMPLATE_LOADERS:
        raise ValueError(f"Unknown template: {name}")
    return TEMPLATE_LOADERS[name]()
