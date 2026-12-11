---
name: borehole-pdf-to-eda
description: Convert geotechnical borehole log PDFs into validated AxiomBaseLogic .ax files and run Borehole EDA using deterministic coordinate-aligned column tracks.
---

# Borehole PDF → `.ax` → Borehole EDA

Follow this exact deterministic workflow whenever converting borehole log PDFs into `.ax` files:

1. **Check authentication**
   - Call `status` on the `abl` MCP server. If not signed in, call `login` to give the user a browser verification link, then call `login(confirm=true)` once approved.
2. **Extract coordinate-aligned column tracks**
   - Never transcribe borehole depth tables manually from PDFs or Markdown.
   - Call `run_app(app="mark-it-up", files=[...pdfs...], options={"mode": "borehole"})`.
3. **Inspect compact column catalogs**
   - Call `inspect_zip` on `mark-it-up-results.zip` to list entries, then read each borehole's `<stem>/borehole_summary.json`.
4. **Build validated `.ax` files deterministically**
   - For each borehole, call `build_ax_from_tracks` with:
     - `tracks_source`: `"mark-it-up-results.zip/<stem>/borehole_tracks.json"`
     - `output`: `"<stem>.ax"`
     - `mapping`: compact JSON with `metadata` and `columns`, copying every `column_id` verbatim from that specific borehole's `borehole_summary.json`.
   - Keep identical section and field names across all boreholes in the folder.
   - Never borrow an example EPSG code; rely on the validated coordinates in `borehole_tracks.json` (or `x=0, y=0, coord=EPSG:4326` with `x_printed`, `y_printed`, `coord_printed` when CRS is unknown).
5. **Validate and run Borehole EDA**
   - Call `validate_ax` across all generated `.ax` files.
   - Call `run_app(app="borehole-eda")`, then inspect `borehole-eda-results.zip` and summarize formations, depth coverage, recovery/RQD/rock-mass statistics, and output files.
