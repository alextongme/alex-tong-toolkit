# shell-shortcuts: the short commands I use around Claude Code every day.
# From Alex Tong's Toolkit by Alex Tong. Updates at github.com/alextongme/alex-tong-toolkit
#
#   c [-w name] [args]  start claude; -w name starts it in a new git worktree
#   cz [name] [args]    pick a project folder matching name, start claude there
#   ports             list the processes listening on TCP ports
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
# cz needs zoxide and fzf; the rest need nothing extra.
#
# Turn any of them off by listing them before the line that loads this file:
#   SHORTCUTS_SKIP="clr ctrlc"
# c and cz are also left off on their own if you already have a command,
# alias or function with that name. Each other short name is an alias for a
# function with a long name, so an alias you already had with that name is
# replaced.
#
# cz settings, set before the line that loads this file:
#   CZ_CMD=my-wrapper   start your own wrapper instead of claude
#   CZ_NAME=cx          load cz under another name, for example when
#                       commitizen's cz is installed

__shortcuts_c() {
  if [ "${1-}" = "-w" ] && [ -n "${2-}" ]; then
    local name="$2"
    shift 2
    command claude --worktree "$name" "$@"
  else
    command claude "$@"
  fi
}

# cz: words before the first option are the folder search; everything from
# the first option on goes to claude, and -- marks the start of a first prompt.
# The picker is zoxide's (zi), which draws it with fzf.
__shortcuts_cz() {
  if ! type __zoxide_zi >/dev/null 2>&1; then
    echo 'cz: needs zoxide. Install it, then add eval "$(zoxide init zsh)" (or bash) to your shell config.' >&2
    return 1
  fi
  local query=()
  while [ $# -gt 0 ] && [ "${1#-}" = "$1" ]; do
    query+=("$1")
    shift
  done
  [ "${1-}" = "--" ] && shift
  # The +expansion keeps an empty search working under `set -u` in bash 3.2.
  __zoxide_zi ${query[@]+"${query[@]}"} || return
  "${CZ_CMD:-claude}" "$@"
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
  for name in c cz ports killports caf clr sz ctrlc; do
    case " $__shortcuts_on " in
      *" $name "*) ;;
      *) continue ;;
    esac
    case "$name" in
      c)          printf '%s\n' "  c                 start claude" \
                                "  c -w X            start claude in a new git worktree called X" ;;
      cz)         printf '  %-18s%s\n' "${CZ_NAME:-cz} X" "pick a folder matching X, start claude there" \
                                       "${CZ_NAME:-cz}" "pick from all your folders, start claude there" ;;
      ports)      printf '%s\n' "  ports             show what is listening on TCP ports" ;;
      killports)  printf '%s\n' "  killports 3000    kill whatever is listening on :3000" \
                                "  killports         list your listening processes, ask, then kill them" ;;
      caf)        printf '%s\n' "  caf               keep the Mac awake until Ctrl+C" ;;
      clr)        printf '%s\n' "  clr               clear the screen" ;;
      sz)         printf '%s\n' "  sz                reload ~/.zshrc" ;;
      ctrlc)      printf '%s\n' "  Ctrl+C Ctrl+C     clear the screen" ;;
    esac
  done
  for name in ${__shortcuts_taken-}; do
    echo "  ($name is off: you already had a command called $name)"
  done
}

# Which shortcuts are on. A c or cz defined before this file loads keeps
# winning; our own alias from an earlier load does not count.
__shortcuts_is_taken() {
  case "$(alias "$1" 2>/dev/null)" in
    *__shortcuts_*) return 1 ;;
  esac
  command -v "$1" >/dev/null 2>&1
}

__shortcuts_on=""
__shortcuts_taken=""
for __shortcuts_name in c cz ports killports caf clr sz cheatsheet; do
  case " ${SHORTCUTS_SKIP-} " in
    *" $__shortcuts_name "*) continue ;;
  esac
  __shortcuts_alias=$__shortcuts_name
  [ "$__shortcuts_name" = cz ] && __shortcuts_alias=${CZ_NAME:-cz}
  case "$__shortcuts_name" in
    c|cz)
      if __shortcuts_is_taken "$__shortcuts_alias"; then
        __shortcuts_taken="$__shortcuts_taken $__shortcuts_alias"
        continue
      fi
      ;;
  esac
  alias "$__shortcuts_alias=__shortcuts_$__shortcuts_name"
  __shortcuts_on="$__shortcuts_on $__shortcuts_name"
done
unset __shortcuts_name __shortcuts_alias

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
