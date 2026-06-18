#!/usr/bin/env bash
# Inject Snack project reminders at session start.
set -euo pipefail

cat <<'EOF'
{
  "additional_context": "Snack monorepo: read AGENTS.md. Auth uses httpOnly cookies; Web JWT_SECRET must match API. Render onrender uses NEXT_PUBLIC_API_URL=/api. Never commit apps/*/env/.env.production."
}
EOF

exit 0
