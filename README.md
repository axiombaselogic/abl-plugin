# AxiomBaseLogic MCP Server & Engineering CLI (`abl`)

[![M8ven Score](https://m8ven.ai/badge/mcp/axiombaselogic-abl-plugin-axp3hw?v=a26b97967abfb3b6e6c3bca99b94c76b)](https://m8ven.ai/mcp/axiombaselogic-abl-plugin-axp3hw?s=readme)

Connect **Claude.ai**, **Claude Code**, **OpenAI ChatGPT Connectors**, **OpenAI Codex CLI**, **Cursor**, **VS Code Copilot**, **Windsurf**, **Claude Desktop**, **Antigravity**, and **Grok** directly to [AxiomBaseLogic](https://axiombaselogic.com) — an auditable geotechnical, tunneling, and structural engineering computation platform.

- **Website:** https://axiombaselogic.com
- **Web App:** https://app.axiombaselogic.com
- **Remote MCP Endpoint (Streamable HTTP + OAuth 2.1):** `https://app.axiombaselogic.com/mcp`
- **Official MCP Registry ID:** [`com.axiombaselogic/abl`](https://registry.modelcontextprotocol.io/v0/servers?search=axiombaselogic)
- **AI-Readable Technical Index:** https://axiombaselogic.com/llms.txt

---

## Supported Engineering Workflows & Applications

AxiomBaseLogic runs engineering calculations on the server. Check each app’s schema and method, pass structured inputs, and report the returned results with their scope and limitations.

| Application | Slug | Scope & Engineering Standards | Landing Page |
| :--- | :--- | :--- | :--- |
| **Shallow Foundation** | `shallow-foundation` | Bearing capacity, sliding, overturning, eccentricity, and settlement checks to Eurocode 7 (EN 1997-1), Vesic, Meyerhof, Hansen, and Brinch Hansen. | [axiombaselogic.com/shallow-foundation](https://axiombaselogic.com/shallow-foundation/) |
| **Liquefaction Analysis** | `liquefaction-analysis` | Cyclic stress ratio (CSR), cyclic resistance ratio (CRR), factor of safety, and post-liquefaction settlement (Idriss & Boulanger 2008/2014; NCEER/Youd et al. 2001) for SPT and CPT data. | [axiombaselogic.com/liquefaction](https://axiombaselogic.com/liquefaction/) |
| **Borehole EDA** | `borehole-eda` | Multi-borehole exploratory data analysis for `.ax` and AGS4 (`.ags`) logs: stratigraphy, TCR/SCR/RQD core recovery, RMR/Q/GSI rock mass indices, geospatial EPSG projection, and statistical summaries. | [axiombaselogic.com/borehole-eda](https://axiombaselogic.com/borehole-eda/) |
| **CPT Processor** | `cpt-processor` | Cone Penetration Test (`.gef`, `.ags`, `.csv`) interpretation, Robertson Soil Behavior Type (SBTn), pore pressure normalization, and derived soil parameters. | [axiombaselogic.com/cpt-processor](https://axiombaselogic.com/cpt-processor/) |
| **AGS Parser** | `ags-parser` | Automated AGS4 geotechnical data validation, group parsing, table extraction, and QA/QC checks. | [axiombaselogic.com/ags-parser](https://axiombaselogic.com/ags-parser/) |
| **Data Mapper** | `data-mapper` | Puts CSV files together in two steps: Concat (files one under the other, same column names as one column) and Merge (columns added by key, and by a range such as a test depth within a log's From–To). | [axiombaselogic.com/data-mapper](https://axiombaselogic.com/data-mapper/) |
| **Plotter** | `plotter` | Publication-grade engineering figures (depth profiles, scatter, histograms, box plots, multi-panel SVG/PNG charts) from CSV or JSON payloads. | [axiombaselogic.com/plotter](https://axiombaselogic.com/plotter/) |
| **Q-System** | `q-system` | NGI 2025 classification, preliminary support, intervals and source compatibility. | [app.axiombaselogic.com](https://app.axiombaselogic.com) |
| **Q(TBM)** | `q-tbm` | Directional quality, machine inputs and research rate comparisons. | [app.axiombaselogic.com](https://app.axiombaselogic.com) |
| **Hoek–Brown** | `hoek-brown` | Generalized Hoek–Brown rock mass strength criterion, equivalent Mohr–Coulomb parameters (`c'`, `φ'`), rock mass deformation modulus, and tunnel/slope failure envelopes. | [app.axiombaselogic.com](https://app.axiombaselogic.com) |
| **Rock Kinematic Analysis** | `rock-kinematic-analysis` | Lower-hemisphere stereonet kinematic analysis for planar sliding (±Lp and no-limits), flexural toppling, wedge sliding (P2 two-plane / P1 one-plane), and direct/oblique toppling with spherical Fisher pole density. | [app.axiombaselogic.com](https://app.axiombaselogic.com) |
| **Mark It Up** | `mark-it-up` | Document and coordinate-aligned borehole log PDF extraction (`mode: "borehole"`) producing structured column tracks (`borehole_tracks.json`) for deterministic `.ax` generation. | [app.axiombaselogic.com](https://app.axiombaselogic.com) |

---

## 1. Zero-Install Remote MCP (Web & Cloud Clients)

Use the hosted Streamable HTTP MCP server with OAuth 2.1 (PKCE `S256` + RFC 7591 Dynamic Client Registration):

```text
https://app.axiombaselogic.com/mcp
```

- **Claude.ai (Web, Desktop & Mobile):** Available directly in the official **Claude Directory** (search **AxiomBaseLogic**), or add manually via Settings → Connectors → Add custom connector → `https://app.axiombaselogic.com/mcp`.
- **ChatGPT (Web Connectors / Developer Mode):** Settings → Connectors → New MCP Connector → URL `https://app.axiombaselogic.com/mcp` → sign in with your AxiomBaseLogic account.
- **Claude Code (remote OAuth):**
  ```bash
  claude mcp add --transport http abl https://app.axiombaselogic.com/mcp
  ```
  Then run `/mcp` inside Claude Code → **Authenticate**.
- **OpenAI Codex CLI (remote OAuth):**
  ```bash
  codex mcp add abl --url https://app.axiombaselogic.com/mcp
  ```
- **Cursor / VS Code Copilot / Antigravity / Grok:** Add remote Streamable HTTP server `https://app.axiombaselogic.com/mcp` (or use the one-click Cursor / VS Code links on [axiombaselogic.com](https://axiombaselogic.com)).

Best for inline tabular engineering calculations (`q-system`, `q-tbm`, `hoek-brown`, `rock-kinematic-analysis`, `shallow-foundation`, `liquefaction-analysis`, `plotter`), `.ax` validation, and files stored in your company's cloud **AxiomBaseLogic Projects**.

---

## 2. Local Folder Automation (`abl` CLI)

For engineering teams working directly on local directories of PDF borehole logs, `.ax`, `.ags`, `.gef`, `.csv`, and `.zip` files, install the zero-dependency static Go CLI (`abl`) and wire it into every detected AI coding agent on your machine:

### macOS / Linux
```bash
curl -fsSL https://axiombaselogic.com/install.sh | sh
abl login
abl mcp install
```

### Windows (PowerShell)
```powershell
irm https://axiombaselogic.com/install.ps1 | iex
abl login
abl mcp install
```

`abl mcp install` automatically detects and configures **Claude Code**, **OpenAI Codex CLI**, **Cursor**, **VS Code Copilot**, **Windsurf**, **Claude Desktop**, **Gemini CLI**, and **Antigravity**.

### Claude Code Marketplace Plugin
Inside Claude Code:
```text
/plugin marketplace add axiombaselogic/abl-plugin
/plugin install abl
```
The launcher automatically downloads and SHA-256-verifies the `abl` binary on first run. If you have not signed in yet, ask Claude to *"sign in to AxiomBaseLogic"* (`login` tool).

---

## MCP Tools Reference

| Tool | Mode | Description |
| :--- | :--- | :--- |
| `status` | Read-only | Show signed-in AxiomBaseLogic account, company, entitled app count, and cloud project count. |
| `list_apps` | Read-only | List all entitled engineering apps with slug, title, kind (`table`, `plots`, or `files`), and accepted file types. |
| `get_app_schema` | Read-only | Fetch exact input columns, units, defaults, options, and JSON/CSV examples for any entitled app. |
| `list_projects` | Read-only | List saved AxiomBaseLogic cloud Projects belonging to your company. |
| `list_project_files` | Read-only | List items and uploaded files in a specific AxiomBaseLogic Project. |
| `validate_ax` | Read-only | Validate one or more `.ax` borehole files (monotonic depths, EPSG CRS safety, cross-file schema consistency) before running Borehole EDA. |
| `run_table_app` | Compute | Execute tabular or plotting apps (`q-system`, `q-tbm`, `hoek-brown`, `rock-kinematic-analysis`, `shallow-foundation`, `liquefaction-analysis`, `plotter`) on JSON or CSV inputs. |
| `run_file_app` | Compute | Execute file-processing apps (`borehole-eda`, `mark-it-up`, `ags-parser`, `cpt-processor`, `data-mapper`) on Project files and/or inline files. |
| `login` *(local `abl` only)* | Auth | Open browser OAuth login to authenticate the local CLI without leaving the agent session. |

---

## Example Workflows (Inputs & Outputs)

### Q-System and Q(TBM)

Use `list_apps` to confirm access and `get_app_schema` to check units and fields. The examples below are arguments for remote MCP `run_table_app`.

**Q-System** uses the NGI 2025 method in this single-case example. For historical records, select `source_1_1`. Keep downhole depth separate from vertical cover. Treat chart regions as approximate and review any rating ranges before interpreting preliminary support.

```json
{"app":"q-system","payload":{"cases":[{"case_id":"BH-1","method":"ngi_2025","RQD":80,"Jn":9,"Jr":2,"Ja":1,"Jw":1,"SRF":1,"span_or_height":10,"ESR":"ESR_E"}]}}
```

**Q(TBM) is for research only.** This separate example uses conventional rock mass quality `Q_ground` for Salimi Table 4.15. Supply directional `RQDo` independently. Lowercase `q` is quartz content in percent.

```json
{"app":"q-tbm","payload":{"cases":[{"case_id":"drive-1","method":"mb_2022_table","Q_ground":0.1,"RQDo":10,"Jn":12,"Jr":1,"Ja":1,"Jw":1,"SRF":10,"gamma":27,"I50":12.56,"sigma_basis":"tm","F":15,"CLI":20,"D":5,"q":20,"sigma_theta":15,"T":720}]}}
```

For batches, add one object per case with a unique `case_id`. Check failed rows and the validation table before reporting results. Include the method, units and warnings. All three Q(TBM) methods require calibration against observed project data before using rates for planning.

### Rock Kinematic Analysis

Evaluate lower-hemisphere planar sliding, flexural toppling, wedge sliding (P2 two-plane vs P1 one-plane), and direct/oblique toppling on discontinuity dip/dip-direction measurements. Kinematic analysis evaluates geometric feasibility only and does not compute a limit-equilibrium Factor of Safety (FoS).

```json
{"app":"rock-kinematic-analysis","payload":{"cases":[{"case_id":"SLOPE-A","slope_dip":70,"slope_dip_direction":0,"friction_angle":30,"planar_lateral_limit":20,"toppling_lateral_limit":20,"projection":"equal_angle","discontinuities":[{"plane_id":"D-01","dip":48,"dip_direction":5,"set_id":"J1"},{"plane_id":"D-02","dip":76,"dip_direction":182,"set_id":"J2"}]}]}}
```

### 1. Generalized Hoek–Brown Rock Mass Calculation

**Prompt:**
> *"List my AxiomBaseLogic apps, inspect the `hoek-brown` schema, and run a tunnel case with gamma = 22 kN/m³, GSI = 27.5, UCS = 3.4 MPa, mi = 10, D = 0, sigma_v = 0.56 MPa."*

**Tool Call (`run_table_app`):**
```json
{
  "app": "hoek-brown",
  "payload": {
    "cases": [
      {
        "name": "Tunnel Case 1",
        "gamma": 22.0,
        "GSI": 27.5,
        "ucs": 3.4,
        "mi": 10.0,
        "D": 0.0,
        "sigma_v": 0.56
      }
    ]
  }
}
```

**Structured Output (excerpt):**
```json
{
  "app": "hoek-brown",
  "summary": {
    "cases_computed": 1
  },
  "results": [
    {
      "name": "Tunnel Case 1",
      "mb": 0.7518,
      "s": 0.000315,
      "a": 0.5266,
      "c_prime_MPa": 0.132,
      "phi_prime_deg": 24.8,
      "sigma_cm_MPa": 0.417,
      "E_rm_MPa": 498.6
    }
  ]
}
```

### 2. Borehole Log Validation & Multi-Borehole EDA

**Prompt:**
> *"Validate the `.ax` borehole files in my project for monotonic depths, CRS consistency, and schema alignment, then run `borehole-eda` and summarize lithology, RQD, RMR, and GSI statistics."*

1. `validate_ax` verifies `from < to` monotonic intervals, valid `EPSG:<code>` coordinate reference systems (preventing projected coordinates from being treated as WGS84 degrees), and matching section columns across boreholes.
2. `run_file_app` (`app: "borehole-eda"`) merges the validated borehole logs and returns stratigraphic summaries, rock mass quality distributions (TCR, SCR, RQD, RMR, Q, GSI), and geospatial coordinates.
3. For PDF borehole logs on disk, the local `abl` CLI runs `mark-it-up` in `mode: "borehole"` to extract coordinate-aligned depth tracks (`borehole_tracks.json`) and deterministically writes `.ax` files without LLM transcription of depth numbers.

### 3. Shallow Foundation (Eurocode 7) & Liquefaction Checks

- **Shallow Foundation:** *"Check `shallow-foundation` schema and evaluate bearing capacity, sliding, overturning, and settlement for a 2.5 m × 4.0 m pad footing at 1.5 m embedment on dense sand under Eurocode 7 DA1."*
- **Liquefaction Analysis:** *"Inspect `liquefaction-analysis` units and run an Idriss & Boulanger (2014) SPT liquefaction check for Mw = 6.8, PGA = 0.28g, GWT = 2.0 m."*

---

## Security & Enterprise Governance

- **No Static Secrets in Configs:** Credentials never appear in agent JSON/TOML configuration files or model tool outputs.
- **Individual Revocable Keys:** Every OAuth 2.1 (`PKCE S256`) connection and `abl login` session mints an individual revocable key visible under **Account → API keys** in [app.axiombaselogic.com](https://app.axiombaselogic.com).
- **Policy Enforcement:** All MCP requests enforce per-user app entitlements, company tenant isolation, company IP network allowlists, and monthly plan quotas. Request bodies are never stored in usage logs.
- **Public Plugin Scope:** This repository contains only public plugin manifests, engineering workflow skills, and the thin launcher that downloads SHA-256-verified `abl` release binaries from `https://axiombaselogic.com/abl/`.

---

## Documentation & Legal

- [AxiomBaseLogic Homepage](https://axiombaselogic.com)
- [Technical Specifications](https://axiombaselogic.com/technical/)
- [Privacy Policy](https://axiombaselogic.com/privacy/)
- [Terms of Service](https://axiombaselogic.com/terms/)
- [Support & Issues](https://github.com/axiombaselogic/abl-plugin/issues) · `contact@axiombaselogic.com`

## License

MIT
