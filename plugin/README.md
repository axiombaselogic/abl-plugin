# AxiomBaseLogic Plugin for Claude

Connect Claude directly to [AxiomBaseLogic](https://axiombaselogic.com) geotechnical, tunneling, and structural engineering apps with bundled workflow skills.

## What is included

- **Remote MCP Server (`https://app.axiombaselogic.com/mcp`)**: Streamable HTTP with OAuth 2.1 (PKCE `S256`) browser sign-in.
  - Discover entitled apps and exact schemas (`status`, `list_apps`, `get_app_schema`)
  - Run tabular engineering calculations and plots (`run_table_app`)
  - Browse saved company Projects and run file processors (`list_projects`, `list_project_files`, `run_file_app`, `validate_ax`)
- **Engineering Skills**:
  - `borehole-eda`: Validate `.ax` borehole files and run Borehole EDA or borehole document extraction.
  - `engineering-calculations`: Schema-first workflow for Hoek-Brown, shallow foundation, tunnel lining, liquefaction, and technical plotting.

## Security & Governance

- Users authenticate with their AxiomBaseLogic account via OAuth 2.1 (`S256` PKCE).
- Each connection creates an individual revocable key under **Account > API keys** and enforces app entitlements, company tenant isolation, IP network policies, and monthly plan limits.
- Privacy policy: https://axiombaselogic.com/privacy
- Support: contact@axiombaselogic.com
