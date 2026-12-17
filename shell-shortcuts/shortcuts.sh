# shell-shortcuts: the short commands I use around Claude Code every day.
# From Alex Tong's Toolkit by Alex Tong. Updates at github.com/alextongme/alex-tong-toolkit
#
#   c [-w name] [args]  start claude; -w name starts it in a new git worktree
#   wt [query]          pick a git worktree of this repo and cd into it (needs fzf)
#   ports               list the processes listening on TCP ports
#   killports 3000      kill whatever is listening on port 3000
#   killports           list everything of yours that is listening, ask, then kill it
#   caf                 keep the Mac awake until you press Ctrl+C (macOS only)
#   clr                 clear the screen
#   sz                  reload ~/.zshrc
#   cheatsheet          print the shortcuts that are on
#   Ctrl+C Ctrl+C       clear the screen (zsh only; its name below is ctrlc)
#
# Works in zsh and bash. It is plain shell, so you can also copy only the
# functions you want into your own config instead of loading this file.
#
# Turn any of them off by listing them before the line that loads this file:
#   SHORTCUTS_SKIP="clr ctrlc"
# c is also left off on its own if you already have a command, alias or
# function called c. Each other short name is an alias for a function with a
# long name, so an alias you already had with that name is replaced.

__shortcuts_c() {
  if [ "${1-}" = "-w" ] && [ -n "${2-}" ]; then
    local name="$2"
    shift 2
    command claude --worktree "$name" "$@"
  else
    command claude "$@"
  fi
}

__shortcuts_wt() {
  if ! git rev-parse --git-dir >/dev/null 2>&1; then
    echo "wt: not a git repo" >&2
    return 1
  fi
  if ! command -v fzf >/dev/null 2>&1; then
    echo "wt: needs fzf" >&2
    return 1
  fi
  local worktrees selected
  worktrees=$(git worktree list | tail -n +2)
  if [ -z "$worktrees" ]; then
    echo "wt: no worktrees in this repo" >&2
    return 1
  fi
  selected=$(printf '%s\n' "$worktrees" | awk '{print $1}' | fzf --prompt="worktree> " --query="${1-}" --select-1 --exit-0 --delimiter=/ --with-nth=-1)
  [ -n "$selected" ] && cd "$selected"
}

__shortcuts_ports() {
  lsof -iTCP -sTCP:LISTEN -nP
}

__shortcuts_killports() {
  local pids answer
  if [ -n "${1-}" ]; then
    pids=$(lsof -ti :"$1" -sTCP:LISTEN 2>/dev/null)
    if [ -z "$pids" ]; then
      echo "killports: nothing listening on :$1."
      return 0
    fi
  else
    # -a joins the filters. Without it lsof ORs them, and the list is every
    # process you own, not only the ones listening.
    pids=$(lsof -a -ti -iTCP -sTCP:LISTEN -u "$(id -u)" 2>/dev/null)
    if [ -z "$pids" ]; then
      echo "killports: none of your processes is listening."
      return 0
    fi
    lsof -a -iTCP -sTCP:LISTEN -u "$(id -u)" -nP
    printf 'killports: kill all of these? [y/N] '
    read -r answer
    case "$answer" in
      y|Y|yes|YES) ;;
      *) echo "killports: killed nothing."; return 0 ;;
    esac
  fi
  pids=$(printf '%s\n' "$pids" | sort -u)
  echo "killports: killing $(printf '%s' "$pids" | tr '\n' ' ')"
  printf '%s\n' "$pids" | xargs kill -9 2>/dev/null
  return 0
}

__shortcuts_caf() {
  if ! command -v caffeinate >/dev/null 2>&1; then
    echo "caf: needs caffeinate, which comes with macOS" >&2
    return 1
  fi
  echo "caf: keeping the Mac awake. Ctrl+C to stop."
  caffeinate -i
}

__shortcuts_clr() {
  clear
}

__shortcuts_sz() {
  source ~/.zshrc
}

__shortcuts_cheatsheet() {
  local name
  for name in c wt ports killports caf clr sz ctrlc; do
    case " $__shortcuts_on " in
      *" $name "*) ;;
      *) continue ;;
    esac
    case "$name" in
      c)          printf '%s\n' "  c                 start claude" \
                                "  c -w X            start claude in a new git worktree called X" ;;
      wt)         printf '%s\n' "  wt                pick a worktree of this repo and cd into it" \
                                "  wt <query>        same, with the list cut down to <query>" ;;
      ports)      printf '%s\n' "  ports             show what is listening on TCP ports" ;;
      killports)  printf '%s\n' "  killports 3000    kill whatever is listening on :3000" \
                                "  killports         list your listening processes, ask, then kill them" ;;
      caf)        printf '%s\n' "  caf               keep the Mac awake until Ctrl+C" ;;
      clr)        printf '%s\n' "  clr               clear the screen" ;;
      sz)         printf '%s\n' "  sz                reload ~/.zshrc" ;;
      ctrlc)      printf '%s\n' "  Ctrl+C Ctrl+C     clear the screen" ;;
    esac
  done
  if [ -n "${__shortcuts_c_taken-}" ]; then
    echo "  (c is off: you already had a command called c)"
  fi
}

# Which shortcuts are on. A c defined before this file loads keeps winning;
# our own alias from an earlier load does not count.
__shortcuts_on=""
__shortcuts_c_taken=""
case "$(alias c 2>/dev/null)" in
  *__shortcuts_c*) ;;
  *) command -v c >/dev/null 2>&1 && __shortcuts_c_taken=1 ;;
esac

for __shortcuts_name in c wt ports killports caf clr sz cheatsheet; do
  case " ${SHORTCUTS_SKIP-} " in
    *" $__shortcuts_name "*) continue ;;
  esac
  [ "$__shortcuts_name" = c ] && [ -n "$__shortcuts_c_taken" ] && continue
  alias "$__shortcuts_name=__shortcuts_$__shortcuts_name"
  __shortcuts_on="$__shortcuts_on $__shortcuts_name"
done
unset __shortcuts_name

# Double Ctrl+C at the prompt clears the screen; a single Ctrl+C behaves as
# usual. zsh only. The terminal turns Ctrl+C into an interrupt before the
# line editor sees the key, so this is a TRAPINT, not a key binding. It stays
# off if you already have a TRAPINT of your own.
if [ -n "${ZSH_VERSION-}" ]; then
  case " ${SHORTCUTS_SKIP-} " in
    *" ctrlc "*) ;;
    *)
      if [[ -o interactive ]] && { ! (( ${+functions[TRAPINT]} )) || [ -n "${__shortcuts_trapint-}" ]; }; then
        __shortcuts_trapint=1
        __shortcuts_last_ctrl_c=-10
        TRAPINT() {
          if zle; then
            if (( SECONDS - __shortcuts_last_ctrl_c <= 1 )); then
              __shortcuts_last_ctrl_c=-10
              zle kill-whole-line
              zle clear-screen
              return 0
            fi
            __shortcuts_last_ctrl_c=$SECONDS
          fi
          return $(( 128 + $1 ))
        }
        __shortcuts_on="$__shortcuts_on ctrlc"
      fi
      ;;
  esac
fi
