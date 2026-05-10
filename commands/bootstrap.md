---
description: Validate Crossmemtic plugin prerequisites and bootstrap local setup.
---

# Bootstrap Crossmemtic

Run these checks in order:

1. Verify CLI exists:
   - `crossmemtic --help`
2. Verify auth config exists:
   - `test -f ~/.crossmemtic/config.json`
3. Verify MCP is reachable (optional):
   - `npx --yes crossmemtic-mcp-server` exits only when invoked by an MCP host; skip if inconvenient.

If any check fails, stop and print an actionable fix.
