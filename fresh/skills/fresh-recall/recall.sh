#!/usr/bin/env bash
# fresh-recall: list the resume prompts /fresh has saved, newest first.
# From Alex Tong's Toolkit by Alex Tong. Updates at github.com/alextongme/alex-tong-toolkit
#
#   recall.sh                 the 10 newest prompts
#   recall.sh --from 10       the next 10, after the first 10
#   recall.sh <word>          the 10 newest prompts that contain <word>, any case
#
# Read-only. It reads the prompts in ~/.claude/fresh/ and prints, for each one,
# its number, its path and the first line of three sections: where, goal and next.

set -u
dir="$HOME/.claude/fresh"
from=0
if [ "${1:-}" = "--from" ]; then from="${2:-0}"; shift 2 2>/dev/null || shift; fi
case "$from" in ''|*[!0-9]*) from=0 ;; esac
word="${1:-}"
max=10

# Only the prompts, <date-time>.md: not the -plan.md files beside them.
prompts() {
  find "$dir" -maxdepth 1 -type f -name '*.md' 2>/dev/null |
    grep -E '/[0-9]{4}-[0-9]{2}-[0-9]{2}-[0-9]{6}\.md$' | sort -r |
    while IFS= read -r f; do
      if [ -z "$word" ] || grep -qiF -- "$word" "$f"; then printf '%s\n' "$f"; fi
    done
}

all=$(prompts)
if [ -z "$all" ]; then echo "NONE"; exit 0; fi
total=$(printf '%s\n' "$all" | wc -l | tr -d ' ')
shown=$(printf '%s\n' "$all" | tail -n +"$((from + 1))" | head -n "$max")
if [ -z "$shown" ]; then echo "NO MORE: all $total are listed already"; exit 0; fi
last=$((from + $(printf '%s\n' "$shown" | wc -l | tr -d ' ')))

echo "NOW $(date '+%Y-%m-%d %H:%M')"
echo "SHOWING $((from + 1)) to $last of $total, newest first"
i=$from
printf '%s\n' "$shown" | while IFS= read -r f; do
  i=$((i + 1))
  echo
  echo "$i. PROMPT $f"
  awk '
    /^## / { s = $0; next }
    !NF    { next }
    s == "## Where you are" && !w { print "where: " substr($0, 1, 240); w = 1 }
    s ~ /^## What we/       && !g { print "goal: "  substr($0, 1, 240); g = 1 }
    s == "## Next"          && !n { print "next: "  substr($0, 1, 240); n = 1 }
  ' "$f"
done
