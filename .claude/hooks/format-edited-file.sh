#!/bin/bash
# Format the file an Edit or Write just touched, and only that file.
#
# The path arrives in the hook's stdin JSON; Claude Code sets no TOOL_INPUT_*
# environment variables. Files outside the repo (memory, other checkouts) are
# left alone, and a file type oxfmt doesn't handle is not an error.
project="${CLAUDE_PROJECT_DIR:-$PWD}"
file=$(jq -r '.tool_input.file_path // empty')

case "$file" in
  "$project"/*) ;;
  *) exit 0 ;;
esac

cd "$project" || exit 0
exec "$project/.claude/hooks/with-node.sh" npm run --silent format -- --no-error-on-unmatched-pattern "$file"
