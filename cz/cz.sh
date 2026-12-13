# cz: pick a project folder and start Claude Code there, in one command.
# From Alex Tong's Toolkit by Alex Tong. Updates at github.com/alextongme/alex-tong-toolkit
#
#   cz                       pick from all your folders, then start Claude there
#   cz <name>                pick from the folders matching <name>, then start Claude there
#   cz <name> -w fix-nav     everything from the first option on goes to claude
#   cz <name> -- "a prompt"  use -- before a first prompt for claude
#
# The picker is zoxide's (zi), so it needs zoxide and fzf. Works in zsh and bash.
# Set CZ_CMD to start something other than claude, such as your own wrapper function.
# Set CZ_NAME before sourcing this file to use another name than cz, for example
# when commitizen's cz is installed: CZ_NAME=cx

__cz() {
  if ! type __zoxide_zi >/dev/null 2>&1; then
    echo 'cz: needs zoxide. Install it, then add eval "$(zoxide init zsh)" (or bash) to your shell config.' >&2
    return 1
  fi
  # Words before the first option are the folder search; the rest go to claude.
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

# An alias, not a function named cz: defining a function over an existing
# alias is a parse error in zsh, and in bash it defines the function under
# the alias's target instead. This replaces any alias of the same name.
alias "${CZ_NAME:-cz}"=__cz
