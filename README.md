# AxiomBaseLogic MCP Plugin (`abl`)

Connect **Claude Code**, **OpenAI Codex CLI**, **Cursor**, **Antigravity**, **Windsurf**, **VS Code Copilot**, **Claude Desktop**, **ChatGPT Web Connectors**, **Claude.ai Web**, and **Grok** directly to your [AxiomBaseLogic](https://axiombaselogic.com) engineering apps.

---

## 1. Web & Zero-Install Remote MCP (ChatGPT, Claude.ai, Grok, Claude Code, Codex, Cursor, Antigravity)

Use the hosted Streamable HTTP MCP endpoint with OAuth 2.1 browser login:

```text
https://app.axiombaselogic.com/mcp
```

- **Claude.ai (Web & Mobile):** Settings → Connectors → Add custom connector → paste `https://app.axiombaselogic.com/mcp` → click **Connect**.
- **ChatGPT (Web Connectors / Developer Mode):** Settings → Connectors → New MCP Connector → URL `https://app.axiombaselogic.com/mcp` → sign in with AxiomBaseLogic.
- **Claude Code (remote OAuth):**
  ```bash
  claude mcp add --transport http abl https://app.axiombaselogic.com/mcp
  ```
  Then type `/mcp` inside Claude Code → **Authenticate**.
- **OpenAI Codex CLI (remote OAuth):**
  ```bash
  codex mcp add abl --url https://app.axiombaselogic.com/mcp
  ```
- **Cursor / Antigravity / Grok / generic HTTP MCP clients:** Add `https://app.axiombaselogic.com/mcp` (Streamable HTTP + OAuth 2.1).

Best for inline tabular engineering calculations (`hoek-brown`, `shallow-foundation`, `sgs-pc-lining`, `liquefaction-analysis`, `plotter`) and files saved in your cloud **AxiomBaseLogic Projects**.

---

## 2. Local Folder Automation (PDFs, `.ax`, `.ags`, `.csv`, `.zip` on disk)

### Claude Code (`/plugin` — one command, zero manual install)
Inside Claude Code (2.1.275+):
```text
/plugin install abl --marketplace axiombaselogic/abl-plugin
```
Or in two steps on older Claude Code versions:
```text
/plugin marketplace add axiombaselogic/abl-plugin
/plugin install abl
```
The bundled launcher automatically downloads and SHA-256-verifies the `abl` binary on first run. If you haven't signed in yet, just ask Claude to *"sign in to AxiomBaseLogic"* (`login` tool).

### Native CLI Auto-Installer (All Local Agents)
```bash
# Mac / Linux
curl -fsSL https://axiombaselogic.com/install.sh | sh
abl login
abl mcp install
```
```powershell
# Windows (PowerShell)
irm https://axiombaselogic.com/install.ps1 | iex
abl login
abl mcp install
```

Supports **Claude Code**, **OpenAI Codex CLI**, **Claude Desktop**, **Cursor**, **Windsurf**, **VS Code Copilot**, **Gemini CLI**, and **Antigravity**.

### Via `npx` (Cursor, VS Code, Windsurf, Claude Desktop, Antigravity)
```json
{
  "mcpServers": {
    "abl": {
      "command": "npx",
      "args": ["-y", "@axiombaselogic/mcp"]
    }
  }
}
```

## Security
- Credentials never appear in agent config files or model tool outputs.
- Remote OAuth 2.1 tokens and local `abl login` keys are individual revocable keys under **Account → API keys**, subject to your company's network IP rules, app entitlements, and plan limits.
- This repository contains only the public plugin manifests, workflow skills, and thin launcher that fetches verified public `abl` binaries from `https://axiombaselogic.com/abl/`.

## License
MIT
