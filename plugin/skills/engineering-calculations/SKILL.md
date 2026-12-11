---
name: engineering-calculations
description: Run AxiomBaseLogic geotechnical, tunneling, structural, and plotting calculations with schema validation via MCP.
---

# AxiomBaseLogic Engineering Calculations

1. Call `list_apps` to check which engineering apps are included in the user's AxiomBaseLogic plan.
2. Call `get_app_schema(app="<slug>")` before constructing inputs so every column name, unit, default, and option matches the app specification.
3. For tabular and plotting apps (such as `hoek-brown`, `shallow-foundation`, `sgs-pc-lining`, `liquefaction-analysis`, and `plotter`), call `run_table_app(app="<slug>", payload=...)` or pass `csv_text`.
4. For file-based apps (`borehole-eda`, `mark-it-up`, `ags-parser`, `cpt-processor`, `data-mapper`), locate saved files with `list_projects` / `list_project_files` or provide `inline_files` to `run_file_app`.
5. Present a clear engineering summary with governing design checks, utilizations, units, and warnings.
