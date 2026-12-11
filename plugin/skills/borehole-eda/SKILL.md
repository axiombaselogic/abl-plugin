---
name: borehole-eda
description: Validate AxiomBaseLogic .ax borehole files and run Borehole EDA or borehole project analysis using the AxiomBaseLogic MCP connector.
---

# Borehole Analysis with AxiomBaseLogic

1. Call `status` and `list_apps` on the `axiombaselogic` MCP server to confirm account access and entitled apps.
2. If analyzing borehole files saved in cloud storage, call `list_projects` and `list_project_files(project_id=...)` to find `.ax`, `.ags`, or PDF borehole logs.
3. For `.ax` borehole files:
   - Always call `validate_ax` first to verify `#general` metadata, monotonic `from`/`to` depth intervals, valid `EPSG:<code>` coordinates (using `x=0, y=0, coord=EPSG:4326` with `x_printed`/`y_printed`/`coord_printed` when CRS is unknown), and identical section/column headers across boreholes.
   - Fix any validation errors before running `borehole-eda`.
4. Call `run_file_app(app="borehole-eda", ...)` (or `run_file_app(app="mark-it-up", options={"mode": "borehole"}, ...)` for borehole PDFs) and summarize formations, depth coverage, recovery/RQD/rock-mass statistics, and any warnings.
