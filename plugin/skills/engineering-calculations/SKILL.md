---
name: engineering-calculations
description: Run AxiomBaseLogic geotechnical, tunneling, structural, and plotting calculations with schema validation via MCP.
---

# AxiomBaseLogic Engineering Calculations

1. Call `list_apps` to check which engineering apps are included in the user's AxiomBaseLogic plan.
2. Call `get_app_schema` for the chosen app before constructing inputs so every column name, unit, default, and option matches the app specification.
3. For tabular and plotting apps (such as `q-system`, `q-tbm`, `hoek-brown`, `shallow-foundation`, `sgs-pc-lining`, `liquefaction-analysis`, and `plotter`), call `run_table_app` with JSON payload or CSV text.
4. For file-based apps (`borehole-eda`, `mark-it-up`, `ags-parser`, `cpt-processor`, `data-mapper`), locate saved files with `list_projects` and `list_project_files` or provide inline files to `run_file_app`.
5. Present a clear engineering summary with governing design checks, utilizations, units, and warnings.

## Q-System and Q(TBM)

- For `q-system`, report the edition and review rating ranges. Use `source_1_1` for original records and `ngi_2025` for the revised handbook. Keep downhole depth separate from vertical cover. Treat support chart regions as approximate.
- For `q-tbm`, label every rate comparison as research only. Obtain directional `RQDo` separately. Keep quartz percentage `q` distinct from rock quality. Use conventional `Q_ground` only with `mb_2022_table`. Never infer it from directional Qo. State that rates need calibration against observed project data.
- Use a unique `case_id` for each batch row. Check failed rows and the validation table, and include the selected method and units in summaries.
