import pandapower as pp


def build_network(config: dict) -> pp.pandapowerNet:
    """Convert a JSON network config into a pandapower network object."""
    net = pp.create_empty_network()
    bus_map = {}

    for bus in config["buses"]:
        bus_map[bus["id"]] = pp.create_bus(
            net, vn_kv=bus["vn_kv"], name=bus["name"]
        )

    # slack / external grid
    pp.create_ext_grid(net, bus=bus_map[config["ext_grid"]["bus_id"]])

    for line in config.get("lines", []):
        pp.create_line(
            net,
            from_bus=bus_map[line["from_bus"]],
            to_bus=bus_map[line["to_bus"]],
            length_km=line["length_km"],
            std_type=line.get("std_type", "NAYY 4x50 SE"),
        )

    for load in config.get("loads", []):
        pp.create_load(
            net,
            bus=bus_map[load["bus_id"]],
            p_mw=load["p_kw"] / 1000,
            q_mvar=load["q_kvar"] / 1000,
            name=load.get("name"),
        )

    for trafo in config.get("transformers", []):
        pp.create_transformer(
            net,
            hv_bus=bus_map[trafo["hv_bus"]],
            lv_bus=bus_map[trafo["lv_bus"]],
            std_type=trafo.get("std_type", "0.4 MVA 20/0.4 kV"),
        )

    for sgen in config.get("sgens", []):
        pp.create_sgen(
            net,
            bus=bus_map[sgen["bus_id"]],
            p_mw=sgen["p_kw"] / 1000,
            q_mvar=sgen.get("q_kvar", 0) / 1000,
        )

    return net
