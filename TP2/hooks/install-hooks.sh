#!/usr/bin/env bash
set -euo pipefail

# Install repository hooks into the local .git/hooks directory
# Run from the repository root: ./hooks/install-hooks.sh

HOOKS_DIR=".git/hooks"
if [ ! -d "$HOOKS_DIR" ]; then
  echo ".git/hooks not found. Are you in the repository root and is this a git repo?"
  exit 1
fi

cp hooks/pre-commit "$HOOKS_DIR/pre-commit"
chmod +x "$HOOKS_DIR/pre-commit"
echo "Installed pre-commit hook to $HOOKS_DIR/pre-commit"
