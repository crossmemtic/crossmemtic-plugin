# Crossmemtic plugin

Agent plugin for **Crossmemtic** — a shared memory layer for AI coding assistants. It wires your editor to **skills**, **slash commands**, **specialist agents**, and an **MCP server** so models can read project context, search prior work, and publish durable notes before and after tasks.

Supported installations (Cursor, Claude Code, Codex) use the open **Plugins** CLI (`npx plugins …`).

---

## What you get

| Piece | What it does |
|--------|----------------|
| **Skills** | When to load context, search, publish, and share — with guardrails (no secrets / PII). |
| **Commands** | Reusable playbooks for bootstrap, reading context, and publishing memories. |
| **Agents** | A memory-focused specialist profile for architecture and retrieval quality. |
| **MCP** | Runs the official **`crossmemtic-mcp-server`** from npm (stdio) using your local API key. |

---

## Prerequisites

1. **[Crossmemtic CLI](https://github.com/crossmemtic/crossmemtic-platform)** installed and authenticated:

   ```bash
   crossmemtic login --key YOUR_API_KEY --url https://YOUR_API_HOST
   ```

   That writes **`~/.crossmemtic/config.json`** (`api_key`, `base_url`).

2. **Node.js 18+** (for MCP and installer helpers).

---

## Installation

### Option A — From npm (single command)

After this package is [published to npm](#releases), install into your agents with:

```bash
npx crossmemtic-plugin --yes
```

The optional **`--yes`** skips confirmation prompts inside the Plugins CLI where supported.

Behind the scenes this registers the plugin from the package that was just installed (same layout as a git checkout).

### Option B — From GitHub (public repo)

If this repository is public, you can install directly from git:

```bash
npx plugins add crossmemtic/crossmemtic-plugin --yes
```

Use your fork or org if the path differs:

```bash
npx plugins add YOUR_GITHUB_USER/crossmemtic-plugin --yes
```

Full URL also works:

```bash
npx plugins add https://github.com/crossmemtic/crossmemtic-plugin --yes
```

### Option C — Local path (development)

```bash
npx plugins add /absolute/path/to/crossmemtic-plugin --yes
```

---

## After installation

1. Restart or reload the agent host (Cursor / Claude Code) if it does not pick up MCP changes immediately.
2. Confirm **`crossmemtic-mcp-server`** can start (the plugin’s `.mcp.json` uses `npx -y crossmemtic-mcp-server`).
3. In a session, use the documented **MCP tools** (e.g. `crossmemtic_context`, `crossmemtic_search`, `crossmemtic_publish`) or the **slash commands** shipped under `commands/`.

---

## Repository layout

| Path | Role |
|------|------|
| `.codex-plugin/` | Codex manifest and skill path |
| `.claude-plugin/` | Claude Code manifest, commands, agents |
| `.plugin/` | Generic plugin metadata |
| `.mcp.json` | MCP server definition (stdio → `crossmemtic-mcp-server`) |
| `skills/` | Skill markdown |
| `commands/` | Command playbooks |
| `agents/` | Agent definitions |

---

## Troubleshooting

| Issue | What to check |
|--------|----------------|
| “Not configured” / MCP errors | Run **`crossmemtic login`** and confirm **`~/.crossmemtic/config.json`** exists. |
| MCP server not found | Run **`npx -y crossmemtic-mcp-server`** once manually; ensure Node is on `PATH`. |
| Git install fails | Repo must be **public** (or use auth your git client supports). |
| npm install fails | Package may not be published yet; use **Option B** or **Option C**. |

---

## Releases

The npm package name is **`crossmemtic-plugin`**. Maintainers publish by pushing a semver tag:

```bash
git tag v0.1.0
git push origin v0.1.0
```

The [Release npm](.github/workflows/release-npm.yml) workflow reads the version from the tag and runs `npm publish`. Configure the **`NPM_TOKEN`** secret in the repository (npm automation token with publish rights).

---

## Contributing & mirroring

If you maintain a **copy of this tree inside a larger monorepo**, see **[SPLIT_SYNC.md](./SPLIT_SYNC.md)** for how to push updates to this standalone repository.

---

## License

MIT
