import pandapower as pp


def run_simulation(net: pp.pandapowerNet) -> dict:
    """Run power flow on a pandapower network and return result tables as dict."""
    pp.runpp(net)

    has_trafo = len(net.trafo) > 0
    line_losses = net.res_line["pl_mw"].sum()
    trafo_losses = net.res_trafo["pl_mw"].sum() if has_trafo else 0

    res_bus = net.res_bus.copy()
    res_bus["name"] = net.bus["name"]

    res_line = net.res_line.copy()
    res_line["from_bus"] = net.line["from_bus"]
    res_line["to_bus"] = net.line["to_bus"]

    res_trafo = net.res_trafo.copy()
    if has_trafo:
        res_trafo["hv_bus"] = net.trafo["hv_bus"]
        res_trafo["lv_bus"] = net.trafo["lv_bus"]

    return {
        "buses": res_bus.reset_index().to_dict(orient="records"),
        "lines": res_line.reset_index().to_dict(orient="records"),
        "transformers": res_trafo.reset_index().to_dict(orient="records") if has_trafo else [],
        "losses_mw": float(line_losses + trafo_losses),
        "converged": bool(net["converged"]),
    }
