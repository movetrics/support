#!/bin/bash
# Double click on a Mac: signs what is prepared for the FDT updates and opens a draft pull request.
# Nothing is live before that pull request is merged. Steps: fdt/README.md
# Everything stands in one function, because the branch (and with it this file) changes while it runs.
main() {
  cd "$(dirname "$0")/.." || exit 1
  # Ctrl+C ends the question, not this script: it still puts the folder back.
  trap : INT
  export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
  echo "FDT updates"
  echo
  for need in git node; do command -v "$need" >/dev/null || end "The program \"$need\" is missing on this Mac."; done
  node -e 'process.exit(parseInt(process.versions.node) >= 22 ? 0 : 1)' || end "Node is too old. Version 22 or newer is needed."
  [ -z "$(git status --porcelain)" ] || end "This folder has changes that are not saved in git. Nothing was done."
  before=$(git symbolic-ref --quiet --short HEAD || git rev-parse HEAD)
  git fetch --quiet origin main || end "GitHub does not answer. Is this Mac online?"
  branch="fdt-updates-$(date +%Y%m%d-%H%M%S)"
  git switch --quiet --no-track -c "$branch" origin/main || end "Could not start a new branch."

  if ! node fdt/release.mjs begin; then
    back
    end "Nothing was uploaded."
  fi
  git add public/fdt fdt/list-key.pub.pem fdt/history.json
  if ! git commit --quiet -F fdt/.work/message.txt; then
    git reset --quiet
    back
    end "Could not save the change. Nothing was uploaded."
  fi
  title=$(head -n 1 fdt/.work/message.txt)
  body=$(tail -n +3 fdt/.work/message.txt)
  rm -f fdt/.work/message.txt
  if ! git push --quiet -u origin "$branch"; then
    git switch --quiet "$before"
    end "Signed, but not uploaded. It is kept on this Mac in the branch $branch."
  fi
  git switch --quiet "$before"
  echo
  if command -v gh >/dev/null && gh pr create --draft --base main --head "$branch" --title "$title" --body "$body"; then
    end "Done. The draft pull request is open. It goes live when you merge it."
  fi
  end "Uploaded. Open the pull request here: https://github.com/movetrics/support/compare/main...$branch?expand=1"
}

# Puts the folder back as it was. It had no changes before, so only what begin wrote goes.
back() {
  git checkout --quiet -- public/fdt fdt
  git clean --quiet -fd public/fdt fdt
  git switch --quiet "$before" && git branch --quiet -D "$branch"
}

end() {
  echo
  echo "$1"
  echo
  read -r -p "Press Enter to close. " _
  exit
}

main
