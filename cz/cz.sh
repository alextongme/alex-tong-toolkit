# cz: jump to a project folder and start Claude Code there, in one command.
# From Alex Tong's Toolkit by Alex Tong. Updates at github.com/alextongme/alex-tong-toolkit
#
#   cz                    pick a folder from a fuzzy list, then start Claude there
#   cz <name>             jump to the best match for <name>, then start Claude there
#   cz <name> -w fix-nav  anything after the name goes to claude (here: a new worktree)
#
# Needs zoxide, and fzf for the picker. Works in zsh and bash.
# Set CZ_CMD to start something other than claude, such as your own wrapper function.

cz() {
  if ! type __zoxide_z >/dev/null 2>&1; then
    echo 'cz: needs zoxide. Install it, then add eval "$(zoxide init zsh)" (or bash) to your shell config.' >&2
    return 1
  fi
  if [ $# -eq 0 ]; then
    __zoxide_zi || return
  else
    __zoxide_z "$1" || return
    shift
  fi
  "${CZ_CMD:-claude}" "$@"
}
