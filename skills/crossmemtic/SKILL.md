# Crossmemtic Shared Memory

Use this skill to coordinate work across multiple AI agents (Cursor, Codex, Claude, ChatGPT) through Crossmemtic.

## When to use

- Before starting substantial work, retrieve context from the shared project.
- After finishing research, debugging, or architecture work, publish a memory.
- When another person or agent needs the result, generate a share link.

## Required setup

- CLI configured at `~/.crossmemtic/config.json` (`crossmemtic login ...`)
- MCP server configured (`crossmemtic_*` tools available)

## Recommended workflow

1. Read shared context:
   - Use `crossmemtic_context` for full project state.
   - Use `crossmemtic_search` for focused queries.
2. Execute the task.
3. Publish reusable output with `crossmemtic_publish`:
   - Clear title
   - Full markdown content
   - Useful tags
   - Correct source agent label
4. Use `crossmemtic_share` when a public link is needed.

## Guardrails

- Never publish secrets, credentials, or personal data.
- Skip trivial edits and redundant information already present in code.
