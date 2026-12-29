#!/usr/bin/env bash
# Claude Code writes, Codex reviews, you approve.
# Usage: ./ai-team.sh "task description"
# Optional: TEST_CMD="npm test" ./ai-team.sh "task description"
set -euo pipefail

TASK="${1:-}"
REVIEW="docs/verify/AI-REVIEW.md"

fail() { echo "ERROR: $*" >&2; exit 1; }

approve() {
  local answer
  while true; do
    read -r -p ">> $1 (approve / stop): " answer || exit 1
    case "$answer" in
      approve) return 0 ;;
      stop) echo "Stopped. Your changes are still in the working tree."; exit 0 ;;
      *) echo "Type exactly: approve  or  stop" ;;
    esac
  done
}

run_tests() {
  if [ -z "${TEST_CMD:-}" ]; then
    echo "TEST_CMD is not set: tests were NOT run by this script."
  elif bash -c "$TEST_CMD"; then
    echo "Tests passed."
  else
    echo "WARNING: tests FAILED."
  fi
}

[ -n "$TASK" ] || fail 'Usage: ./ai-team.sh "task description"'
command -v claude >/dev/null || fail "Claude Code CLI not found."
command -v codex >/dev/null || fail "Codex CLI not found."
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || fail "Not a Git repository."
cd "$(git rev-parse --show-toplevel)"
[ -f AGENTS.md ] || fail "AGENTS.md not found."
[ -z "$(git status --porcelain -- . ':!ai-team.sh')" ] || fail "Commit your current changes first."
mkdir -p docs/verify

echo "Task: $TASK"
approve "Start"

echo "== 1/3 Claude Code: write code"
claude -p --permission-mode acceptEdits "Follow AGENTS.md. Task: $TASK
First claim a row for this task in TODO.md (status in-progress, add a CHORE- or BUG- row if none fits).
If the task needs a requirement that is not Approved, stop and explain. Do not commit, push or deploy."
[ -n "$(git status --porcelain -- . ':!ai-team.sh' ':!TODO.md')" ] || fail "No code changes. Read Claude's message above."
run_tests
git status --short
approve "Send to Codex for review"

echo "== 2/3 Codex: review"
rm -f "$REVIEW"
codex exec --sandbox read-only -o "$REVIEW" \
  "Act as the reviewer in docs/agents/ROLES.md. Task: $TASK
Review all uncommitted changes, including untracked files. Report bugs, security problems and missing tests
with severity, file, line and suggested fix. Do not edit files. Answer in Khmer."
[ -s "$REVIEW" ] || fail "Codex wrote no review."
cat "$REVIEW"
approve "Let Claude Code fix the findings"

echo "== 3/3 Claude Code: fix"
claude -p --permission-mode acceptEdits "Follow AGENTS.md. Task: $TASK
Read $REVIEW. Check each finding against the code, fix only the valid ones,
and say which you rejected and why. Do not commit, push or deploy."
run_tests
git status --short
echo "Done. Check 'git diff' and new files, then commit yourself."
