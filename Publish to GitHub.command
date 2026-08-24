#!/bin/bash
cd "$(dirname "$0")"

GH="./.bin/gh"
if [ ! -x "$GH" ]; then
  mkdir -p .bin
  ARCH="$(uname -m)"
  if [ "$ARCH" = "arm64" ]; then
    URL="https://github.com/cli/cli/releases/download/v2.63.2/gh_2.63.2_macOS_arm64.zip"
    DIR="gh_2.63.2_macOS_arm64"
  else
    URL="https://github.com/cli/cli/releases/download/v2.63.2/gh_2.63.2_macOS_amd64.zip"
    DIR="gh_2.63.2_macOS_amd64"
  fi
  curl -sL "$URL" -o /tmp/gh.zip
  unzip -oq /tmp/gh.zip -d /tmp
  cp "/tmp/$DIR/bin/gh" "$GH"
  chmod +x "$GH"
fi

if ! "$GH" auth status >/dev/null 2>&1; then
  echo "Opening GitHub login in your browser..."
  "$GH" auth login --web --git-protocol https
fi

if git remote get-url origin >/dev/null 2>&1; then
  echo "Pushing latest changes to GitHub..."
  git push
  REPO_URL="$("$GH" repo view --json url -q .url 2>/dev/null || git remote get-url origin)"
else
  echo "Creating public GitHub repo and pushing..."
  "$GH" repo create hindu-god-quiz --public --source=. --remote=origin --push
  REPO_URL="$("$GH" repo view --json url -q .url)"
fi

echo ""
echo "Repo: $REPO_URL"
echo ""
echo "Turn on GitHub Pages:"
echo "1. Open Settings → Pages in your repo"
echo "2. Source: Deploy from a branch"
echo "3. Branch: main, folder: / (root) → Save"
echo ""
echo "After 1–2 minutes your quiz will be live at:"
USERNAME="$("$GH" api user -q .login 2>/dev/null || echo YOUR-GITHUB-USERNAME)"
echo "https://${USERNAME}.github.io/hindu-god-quiz/"
echo ""
open "${REPO_URL%/}/settings/pages" 2>/dev/null || open "https://github.com/${USERNAME}/hindu-god-quiz/settings/pages"
