---
description: Read full project context from Crossmemtic before starting work.
---

# Read Crossmemtic Context

## Goal

Load memory from the selected project and summarize relevant findings before implementing changes.

## Steps

1. Ask for the project slug if it is not provided.
2. Call `crossmemtic_context` with the project slug.
3. If too broad, follow with `crossmemtic_search` for targeted retrieval.
4. Summarize key constraints, decisions, and open questions.

## Fallback

If MCP is unavailable, call:

```bash
curl -s "${base_url}/p/${project_slug}?key=${api_key}"
```
