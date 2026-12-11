---
name: borehole-eda
description: Validate AxiomBaseLogic AX borehole files and run Borehole EDA or borehole project analysis using the AxiomBaseLogic MCP connector.
---

# Borehole Analysis with AxiomBaseLogic

1. Call `status` and `list_apps` on the `axiombaselogic` MCP server to confirm account access and entitled apps.
2. When analyzing borehole files saved in AxiomBaseLogic Projects, call `list_projects` and `list_project_files` to locate AX, AGS, or PDF borehole logs.
3. Before running Borehole EDA on AX borehole files:
   - Call `validate_ax` first to verify general metadata, monotonic depth intervals, valid EPSG coordinates (using zero coordinates with EPSG:4326 and printed coordinate metadata when CRS is unknown), and consistent section headers across boreholes.
   - Resolve any validation errors before calling `run_file_app`.
4. Call `run_file_app` with `borehole-eda` (or `mark-it-up` with borehole mode enabled for borehole PDFs) and summarize formations, depth coverage, recovery, RQD, rock-mass statistics, and any warnings.
