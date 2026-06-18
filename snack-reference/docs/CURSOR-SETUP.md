# Cursor AI setup (Snack)

Project-level Cursor configuration derived from the snack codebase.

## File map

| Path | Purpose |
|------|---------|
| [AGENTS.md](../AGENTS.md) | Main agent context |
| [CLAUDE.md](../CLAUDE.md) | Short Claude-oriented summary |
| `.cursor/skills/*/SKILL.md` | Task-specific agent skills |
| `.cursor/rules/*.mdc` | Coding rules (globs / alwaysApply) |
| `.cursor/agents/*.md` | Custom subagents (Task tool) |
| `.cursor/hooks.json` | Hook wiring |
| `.cursor/plugins/` | Team plugin manifest + MCP example |

## Skills

| Skill | Use when |
|-------|----------|
| `snack` | Features in `apps/web` or `apps/api` |
| `snack-deploy` | Render, EC2, env, cookies, `/api` proxy |

## Subagents

| Agent | Use when |
|-------|----------|
| `snack-explore` | Broad codebase search |
| `snack-api` | NestJS, Prisma, auth |
| `snack-web` | Next.js, middleware, UI |
| `snack-deploy` | Deployment troubleshooting |

## Hooks (optional)

After clone:

```bash
chmod +x .cursor/hooks/*.sh
```

## MCP (optional)

```bash
cp .cursor/mcp.json.example .cursor/mcp.json
# Edit with your tokens — do not commit secrets
```

Add `.cursor/mcp.json` to personal gitignore if needed.
