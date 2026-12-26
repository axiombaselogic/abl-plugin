---
name: engineering-calculations
description: Run AxiomBaseLogic geotechnical, tunneling, structural, and plotting calculations with schema validation via MCP.
---

# AxiomBaseLogic Engineering Calculations

1. Call `list_apps` to check which engineering apps are included in the user's AxiomBaseLogic plan.
2. Call `get_app_schema` for the chosen app before constructing inputs so every column name, unit, default, and option matches the app specification.
3. For tabular and plotting apps (such as `q-system`, `q-tbm`, `hoek-brown`, `rock-kinematic-analysis`, `shallow-foundation`, `liquefaction-analysis`, and `plotter`), call `run_table_app` with JSON payload or CSV text.
4. For file-based apps (`borehole-eda`, `mark-it-up`, `ags-parser`, `cpt-processor`, `data-mapper`), locate saved files with `list_projects` and `list_project_files` or provide inline files to `run_file_app`.
5. Present a clear engineering summary with governing design checks, utilizations, units, and warnings.

## Data Mapper

- Options follow the app's two steps: `concat` (files one under the other) and `merge` (files whose columns are added to those rows), with `keys` (a column in both, and at most one range `{"a": "Top depth (m)", "kind": "in", "b": "from_m", "b2": "to_m"}`), `how` (`left`, `inner`, `outer`), `comb` and `drop`. Call `get_app_schema` for the exact fields.
- Files are cleaned first, as the app's Clean tab does: dates read day first when either way fits, IDs written in several ways written one way, units typed in numbers taken off; repeated rows and text in number columns are kept. `summary.json` `clean` lists each problem with its key and choice: report them, and change one with `"clean": {"<key>": "<choice>"}` (or `"clean": false` to read the files as sent). Dates in `merged.csv` are dd/mm/yyyy.
- A row matching several Merge rows repeats, as in pandas. If `summary.json` shows `many` rows, add a range key (the depth within From and To) rather than accepting the repeats; report `none` (no match) and `past` (a sample running past the end of its layer).

## Q-System and Q(TBM)

- For `q-system`, report the edition and review rating ranges. Use `source_1_1` for original records and `ngi_2025` for the revised handbook. Keep downhole depth separate from vertical cover. Treat support chart regions as approximate.
- For `q-tbm`, label every rate comparison as research only. Obtain directional `RQDo` separately. Keep quartz percentage `q` distinct from rock quality. Use conventional `Q_ground` only with `mb_2022_table`. Never infer it from directional Qo. State that rates need calibration against observed project data.
- Use a unique `case_id` for each batch row. Check failed rows and the validation table, and include the selected method and units in summaries.

## Rock Kinematic Analysis

- For `rock-kinematic-analysis`, state clearly that results reflect geometric kinematic feasibility only and not a limit-equilibrium Factor of Safety (FoS).
- Report slope dip/dip direction, friction angle, lateral limits, projection (`equal_angle` or `equal_area`), and critical counts/percentages separately for planar (within lateral limits vs no-limits), flexural toppling, wedge sliding (`P2` two-plane vs `P1` one-plane), and direct vs oblique toppling.
- Note that direct-toppling base-plane pole zones are reported separately.
