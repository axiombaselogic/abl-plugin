# AxiomBaseLogic Plugin for Claude

Connect Claude directly to [AxiomBaseLogic](https://axiombaselogic.com) geotechnical, tunneling, and structural engineering apps with bundled workflow skills.

## What is included

- **Remote MCP Server**: Streamable HTTP with OAuth 2.1 (PKCE S256) browser sign-in.
  - Discover entitled apps and exact schemas (`status`, `list_apps`, `get_app_schema`)
  - Run tabular engineering calculations and plots (`run_table_app`)
  - Browse saved company Projects and run file processors (`list_projects`, `list_project_files`, `run_file_app`, `validate_ax`)
- **Engineering Skills**:
  - `borehole-eda`: Validate AX borehole files and run Borehole EDA or borehole document extraction.
  - `engineering-calculations`: Schema-first workflow for Q-System, research-only Q(TBM), Hoek-Brown, rock kinematic analysis, shallow foundation, liquefaction, and technical plotting.

## Security & Governance

- Users authenticate with their AxiomBaseLogic account via OAuth 2.1 (PKCE S256).
- Each connection can be revoked at any time from Account settings and enforces app entitlements, company tenant isolation, network policies, and monthly plan limits.
- [Privacy policy](https://axiombaselogic.com/privacy)
- [Terms of service](https://axiombaselogic.com/terms)
- [Support](https://github.com/axiombaselogic/abl-plugin/issues)
