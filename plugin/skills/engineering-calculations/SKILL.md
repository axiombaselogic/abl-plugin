---
name: engineering-calculations
description: Run AxiomBaseLogic geotechnical, tunneling, structural, and plotting calculations with schema validation via MCP.
---

# AxiomBaseLogic Engineering Calculations

1. Call `list_apps` to check which engineering apps are included in the user's AxiomBaseLogic plan.
2. Call `get_app_schema` for the chosen app before constructing inputs so every column name, unit, default, and option matches the app specification.
3. For tabular and plotting apps (such as `q-system`, `hoek-brown`, `rock-kinematic-analysis`, `shallow-foundation`, `liquefaction-analysis`, and `plotter`), call `run_table_app` with JSON payload or CSV text.
4. For file-based apps (`borehole-eda`, `mark-it-up`, `ags-parser`, `cpt-processor`, `data-mapper`), locate saved files with `list_projects` and `list_project_files` or provide inline files to `run_file_app`.
5. Present a clear engineering summary with governing design checks, utilizations, units, and warnings.

## Data Mapper

- The app's four steps: Files, Clean, Keys, Result. With no options the keys are suggested as in the app; call `get_app_schema` for the exact fields.
- Options: `order` (the files in order; the first file with a key sets the rows), `keys` (Key 1, Key 2 … in order: a column name or `{"same": column}`, or at most one `{"along": "From", "to": "To"}` for a depth or a date, without `"to"` for points), `clean`, `names`, `values` and `drop`.
- Clean writes dates (day first when either way fits), IDs (BH01, BH-01) and units typed in numbers one way. `summary.json` `clean` lists each choice with its key: report them, and change one with `"clean": {"<key>": "<choice>"}` (or `"clean": false` to read the files as sent). Dates in `merged.csv` are dd/mm/yyyy.
- Every row of the first file is kept; rows of one file at the same place are each kept on their own row. Report the warnings in `summary.json`, which name the values, per file, including the first file's rows that get nothing from a file.

## Q-System

- For `q-system`, report the edition and review rating ranges. Use `source_1_1` for original records and `ngi_2025` for the revised handbook. Keep downhole depth separate from vertical cover. Treat support chart regions as approximate.
- Use a unique `case_id` for each batch row. Check failed rows and the validation table, and include the selected method and units in summaries.

## Rock Kinematic Analysis

- For `rock-kinematic-analysis`, state clearly that results reflect geometric kinematic feasibility only and not a limit-equilibrium Factor of Safety (FoS).
- Report slope dip/dip direction, friction angle, lateral limits, projection (`equal_angle` or `equal_area`), and critical counts/percentages separately for planar (within lateral limits vs no-limits), flexural toppling, wedge sliding (`P2` two-plane vs `P1` one-plane), and direct vs oblique toppling.
- Note that direct-toppling base-plane pole zones are reported separately.
