#!/usr/bin/env bash
# leftovers: list work left behind in any git repo on this computer, whichever
# Claude Code or Codex session left it.
# From Alex Tong's Toolkit by Alex Tong. Updates at github.com/alextongme/alex-tong-toolkit
#
#   leftovers.sh            the repos Claude Code and Codex sessions have run in, from their session history
#   leftovers.sh <folder>   the repos inside <folder> instead, up to three levels down
#
# Read-only. It runs git commands that only read, and prints what it finds.
# From the session history it reads one field, the folder each session ran in,
# and nothing else from your conversations.

set -u
export LC_ALL=C
now=$(date +%s)

ago() {
  local s=$((now - $1))
  if [ "$s" -lt 3600 ]; then echo "$((s / 60)) min ago"
  elif [ "$s" -lt 172800 ]; then echo "$(count $((s / 3600)) hour) ago"
  else echo "$((s / 86400)) days ago"
  fi
}

# "1 file", "2 files".
count() { if [ "$1" -eq 1 ]; then echo "1 $2"; else echo "$1 ${3:-$2s}"; fi; }

# Every git call goes through gt. A repo's own config can name commands for
# git to run, and this script checks repos nobody opened in a while, or ever:
# a folder unpacked from an archive can carry its own .git/config.
# core.fsmonitor would run on every status, so it is switched off here;
# log.showSignature would run the repo's gpg.program on every log, so it is
# switched off too;
# --no-optional-locks keeps status from writing the index; submodules are
# never entered. Filter drivers are the other way status runs a command, and
# a repo whose own config sets one is not run through status at all
# (runs_commands below).
gt() {
  git --no-pager --no-optional-locks -c core.fsmonitor=false -c core.hooksPath=/dev/null -c log.showSignature=false "$@"
}

runs_commands() {
  { gt -C "$1" config --local --includes --get-regexp '^filter\..*\.(clean|smudge|process)$'
    gt -C "$1" config --worktree --includes --get-regexp '^filter\..*\.(clean|smudge|process)$'
  } 2>/dev/null | grep -q .
}

mtime() { stat -c %Y "$1" 2>/dev/null || stat -f %m "$1" 2>/dev/null; }

# Folders that are never scanned: temp and scratch folders, the trash, the
# Library, photos, and the plugin copies Claude Code and Codex manage themselves.
skipped() {
  case "$1" in
    /tmp | /tmp/* | /private/tmp | /private/tmp/* | /var/folders/* | /private/var/folders/*) return 0 ;;
    "$HOME"/.Trash* | "$HOME"/Library* | "$HOME"/Pictures* | "$HOME"/Photos*) return 0 ;;
    "${CLAUDE_CONFIG_DIR:-$HOME/.claude}"/plugins/*) return 0 ;;
    "${CODEX_HOME:-$HOME/.codex}"/plugins/* | "${CODEX_HOME:-$HOME/.codex}"/.tmp/*) return 0 ;;
  esac
  return 1
}

codex_home="${CODEX_HOME:-$HOME/.codex}"
codex_db=""

# Codex keeps an index of its sessions, state_<n>.sqlite in its folder, with
# the folder each session ran in. This prints a read-only address for the
# newest one when sqlite3 can read that column, and nothing otherwise.
# immutable=1 opens it with no lock and no side file; a plain read-only open
# fails on it.
codex_index() {
  local f n best=-1 db=""
  command -v sqlite3 >/dev/null 2>&1 || return 0
  for f in "$codex_home"/state_*.sqlite; do
    [ -f "$f" ] || continue
    n=${f##*/state_}
    n=${n%.sqlite}
    case "$n" in '' | *[!0-9]*) continue ;; esac
    if [ "$n" -gt "$best" ]; then best=$n db=$f; fi
  done
  [ -n "$db" ] || return 0
  db="file:$(printf '%s' "$db" | sed 's/%/%25/g; s/?/%3f/g; s/#/%23/g')?mode=ro&immutable=1"
  sqlite3 "$db" "select cwd from threads limit 1" >/dev/null 2>&1 && echo "$db"
}

# The folder each past session started in, one per line. A Claude Code
# transcript records its folder on every line; the first one is enough, and
# reading only the start keeps this to seconds on a large history. For Codex
# only the folder column of its session index is read, plus the first line of
# each session file not yet compressed, which the index may not have yet.
# Without the index, the first line of every session file is read; Codex
# compresses older ones with zstd, so those need zstd, and unread_sessions
# counts them when it is missing.
history_folders() {
  local projects="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/projects"
  local pattern='rollout-*.jsonl*'
  [ -n "$codex_db" ] && pattern='rollout-*.jsonl'
  {
    {
      [ -d "$projects" ] && find "$projects" -maxdepth 2 -name '*.jsonl' -print0 2>/dev/null |
        xargs -0 -n 100 sh -c 'for f; do head -n 50 "$f" | grep -m1 -o "\"cwd\":\"[^\"]*\""; done' _ 2>/dev/null
      [ -d "$codex_home" ] && find "$codex_home/sessions" "$codex_home/archived_sessions" -maxdepth 4 -name "$pattern" -print0 2>/dev/null |
        xargs -0 -n 100 sh -c 'for f; do case "$f" in
            *.jsonl) head -n 1 "$f" ;;
            *.jsonl.zst) command -v zstd >/dev/null && zstd -dcq "$f" | head -n 1 ;;
          esac | grep -m1 -o "\"cwd\":\"[^\"]*\""; done' _ 2>/dev/null
    } | sed 's/^"cwd":"//; s/"$//'
    [ -n "$codex_db" ] && sqlite3 "$codex_db" "select cwd from threads" 2>/dev/null
  } | grep -v '^$' | sort -u
}

unread_sessions() {
  if [ -n "$codex_db" ] || command -v zstd >/dev/null 2>&1; then
    echo 0
    return
  fi
  find "$codex_home/sessions" "$codex_home/archived_sessions" -maxdepth 4 -name 'rollout-*.jsonl.zst' 2>/dev/null | wc -l | tr -d ' '
}

# The shared .git folder of the repo a folder is in, which is the same for
# every worktree of one repo, so each repo is checked once.
repo_of() {
  local common
  common=$(gt -C "$1" rev-parse --git-common-dir 2>/dev/null) || return 1
  (cd "$1" && cd "$common" && pwd -P)
}

repos_under() {
  find "$1" -maxdepth "${2:-4}" \( -name node_modules -o -name Library -o -name '.Trash' -o -name '*.photoslibrary' \) -prune \
    -o -name .git -print 2>/dev/null |
    while IFS= read -r g; do repo_of "$(dirname "$g")"; done
}

# ---- which repos ----------------------------------------------------------

if [ $# -gt 0 ] && [ ! -d "$1" ]; then
  echo "leftovers: no such folder: $1" >&2
  exit 2
fi
gone=0 unread=0
if [ $# -gt 0 ]; then
  repos=$({ repo_of "$1"; repos_under "$1"; } | sort -u)
else
  codex_db=$(codex_index)
  folders=$({ history_folders; pwd; } | sort -u)
  unread=$(unread_sessions)
  gone=$(printf '%s\n' "$folders" | while IFS= read -r f; do
    [ -n "$f" ] && ! skipped "$f" && [ ! -d "$f" ] && echo x; done | wc -l | tr -d ' ')
  found=$(printf '%s\n' "$folders" | while IFS= read -r f; do
    [ -n "$f" ] && [ -d "$f" ] || continue
    skipped "$f" && continue
    if repo_of "$f"; then :
    elif [ "$f" != "$HOME" ] && [ "$f" != "/" ]; then repos_under "$f"
    fi
  done | sort -u)
  # Projects usually sit side by side, and a session started in one often
  # works in its neighbour: also check the repos next to each one found.
  beside=$(printf '%s\n' "$found" | while IFS= read -r c; do
    [ -n "$c" ] && dirname "$(dirname "$c")"; done | sort -u | while IFS= read -r p; do
    { [ "$p" = "$HOME" ] || [ "$p" = / ] || skipped "$p"; } && continue
    repos_under "$p" 2
  done)
  repos=$(printf '%s\n%s\n' "$found" "$beside" | grep -v '^$' | sort -u |
    while IFS= read -r c; do skipped "$c" || echo "$c"; done)
fi

# ---- check each repo ------------------------------------------------------

nrepos=0 nworktrees=0 nwith=0
short() { case "$1" in "$HOME"/*) echo "~${1#"$HOME"}" ;; *) echo "$1" ;; esac; }

while IFS= read -r common; do
  [ -n "$common" ] || continue
  [ "$(gt --git-dir="$common" rev-parse --is-bare-repository 2>/dev/null)" = true ] && continue
  nrepos=$((nrepos + 1))

  wts=$(gt --git-dir="$common" worktree list --porcelain 2>/dev/null)
  main=$(printf '%s\n' "$wts" | sed -n 's/^worktree //p' | head -1)
  g() { gt -C "$main" "$@"; }
  remotes=$(g remote 2>/dev/null | tr '\n' ' ' | sed 's/ $//')
  default=$(g symbolic-ref --short refs/remotes/origin/HEAD 2>/dev/null)
  for c in origin/main origin/master main master; do
    [ -n "$default" ] && break
    g rev-parse -q --verify "$c" >/dev/null && default=$c
  done

  out=""
  add() { out="$out$1"$'\n'; }

  # Each worktree: uncommitted files, a paused operation, merged leftovers.
  path="" branch="" prunable=""
  while IFS= read -r line; do
    case "$line" in
      "worktree "*) path=${line#worktree } branch="" prunable="" ;;
      "branch "*) branch=${line#branch refs/heads/} ;;
      "prunable"*) prunable=1 ;;
      "")
        [ -n "$path" ] || continue
        nworktrees=$((nworktrees + 1))
        label="$(short "$path")${branch:+ [$branch]}"
        if [ -n "$prunable" ] || [ ! -d "$path" ]; then
          add "  MISSING-WORKTREE $label: the folder is gone but git still lists it (git worktree prune clears it)"
          path=""; continue
        fi
        if runs_commands "$path"; then
          add "  UNCHECKED $label: its own git config names commands for git to run (a filter driver), so its files were not checked"
          dirty="0 0" unchecked=1
        else
          unchecked=""
          dirty=$(gt -C "$path" status --porcelain -z --ignore-submodules=all 2>/dev/null | {
            n=0 newest=0
            while IFS= read -r -d '' e; do
              n=$((n + 1))
              case "${e:0:2}" in (R* | C*) IFS= read -r -d '' _ ;; esac
              t=$(mtime "$path/${e:3}") && [ "${t:-0}" -gt "$newest" ] && newest=$t
            done
            echo "$n $newest"
          })
        fi
        n=${dirty% *} newest=${dirty#* }
        if [ "$n" -gt 0 ]; then
          when=""; [ "$newest" -gt 0 ] && when=", newest change $(ago "$newest")"
          add "  UNCOMMITTED $label: $(count "$n" file)$when"
        fi
        gd=$(gt -C "$path" rev-parse --absolute-git-dir 2>/dev/null)
        for x in rebase-merge:rebase rebase-apply:rebase MERGE_HEAD:merge CHERRY_PICK_HEAD:cherry-pick REVERT_HEAD:revert BISECT_LOG:bisect; do
          [ -e "$gd/${x%%:*}" ] && add "  PAUSED $label: a ${x#*:} was started and never finished"
        done
        if [ -z "$branch" ] && [ -n "$remotes" ]; then
          k=$(gt -C "$path" rev-list --count HEAD --not --remotes --branches 2>/dev/null || echo 0)
          [ "$k" -gt 0 ] && add "  DETACHED $label: $(count "$k" commit) on no branch and no remote"
        fi
        if [ "$path" != "$main" ] && [ "$n" -eq 0 ] && [ -z "$unchecked" ] && [ -n "$default" ] &&
          gt -C "$path" merge-base --is-ancestor HEAD "$default" 2>/dev/null; then
          add "  MERGED-WORKTREE $label: clean, and everything in it is in $default, so it can be removed"
        fi
        path=""
        ;;
    esac
  done < <(printf '%s\n\n' "$wts")

  # Commits no remote has, per branch.
  if [ -n "$remotes" ]; then
    noremote=$(g log --format='%S %ct' --branches --not --remotes 2>/dev/null |
      awk '{ b = $1; sub("^refs/heads/", "", b); n[b]++; if ($2 > t[b]) t[b] = $2 }
           END { for (b in n) print b, n[b], t[b] }' | sort)
    while IFS=' ' read -r b k t; do
      [ -n "$b" ] || continue
      add "  NO-REMOTE branch $b: $(count "$k" commit) no remote has, newest $(ago "$t")"
    done < <(printf '%s\n' "$noremote")
  elif g rev-parse -q --verify HEAD >/dev/null; then
    add "  NO-REMOTE-REPO: this repo has no remote, so all of it is only on this computer"
  fi

  stashes=$(g stash list --format=%ct 2>/dev/null)
  if [ -n "$stashes" ]; then
    k=$(printf '%s\n' "$stashes" | wc -l | tr -d ' ')
    add "  STASH $(count "$k" stash stashes), newest $(ago "$(printf '%s\n' "$stashes" | head -1)")"
  fi

  if [ -n "$out" ]; then
    nwith=$((nwith + 1))
    echo "REPO $(short "$main") (remotes: ${remotes:-none}; default: ${default:-none})"
    printf '%s' "$out"
  fi
done < <(printf '%s\n' "$repos")

echo "SUMMARY $(count "$nrepos" repo), $(count "$nworktrees" worktree) checked; $nwith with something left; $(count "$gone" "past session folder") no longer exist"
if [ "$unread" -gt 0 ]; then
  echo "UNREAD $(count "$unread" "older Codex session") not read: they are compressed and zstd is not installed"
fi
