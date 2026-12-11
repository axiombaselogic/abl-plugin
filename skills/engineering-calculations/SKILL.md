---
name: engineering-calculations
description: Run AxiomBaseLogic geotechnical, tunneling, structural, and plotting apps on local files or inline tables via MCP.
---

# AxiomBaseLogic Engineering Calculations

1. Call `list_apps` to verify which AxiomBaseLogic apps are available in the user's plan.
2. Call `get_app_schema(app="<slug>")` before creating or validating input files so column names, units, and options match exactly.
3. Run the calculation:
   - **Local MCP (`abl`)**: call `run_app(app="<slug>", ...)` on local folder files, then `inspect_zip` and `extract_zip_file` for CSVs, plots, and HTML memos.
   - **Remote HTTP MCP (`https://app.axiombaselogic.com/mcp`)**: call `run_table_app` for inline JSON/CSV calculations or `run_file_app` for cloud AxiomBaseLogic Project files.
4. Present a clear engineering summary: key outputs, governing checks/utilizations, warnings, and generated output files.
