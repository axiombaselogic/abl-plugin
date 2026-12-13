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

## Q-System and Q(TBM)

- For `q-system`, report the edition and review rating ranges. Use `source_1_1` for original records and `ngi_2025` for the revised handbook. Keep downhole depth separate from vertical cover. Treat support chart regions as approximate.
- For `q-tbm`, label every rate comparison as research only. Obtain directional `RQDo` separately. Keep quartz percentage `q` distinct from rock quality. Use conventional `Q_ground` only with `mb_2022_table`. Never infer it from directional Qo. State that rates need calibration against observed project data.
- Use a unique `case_id` for each batch row. Check failed rows and the validation table, and include the selected method and units in summaries.
