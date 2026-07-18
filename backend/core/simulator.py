import pandapower as pp


def run_simulation(net: pp.pandapowerNet) -> dict:
    """Run power flow on a pandapower network and return result tables as dict."""
    pp.runpp(net)

    has_trafo = len(net.trafo) > 0
    line_losses = net.res_line["pl_mw"].sum()
    trafo_losses = net.res_trafo["pl_mw"].sum() if has_trafo else 0

    return {
        "buses": net.res_bus.reset_index().to_dict(orient="records"),
        "lines": net.res_line.reset_index().to_dict(orient="records"),
        "transformers": net.res_trafo.reset_index().to_dict(orient="records") if has_trafo else [],
        "losses_mw": float(line_losses + trafo_losses),
        "converged": bool(net["converged"]),
    }
