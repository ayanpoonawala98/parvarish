#!/usr/bin/env bash
# Deploy Parvarish to GitHub Pages.
# Requires GH_TOKEN in the environment (a classic PAT with `repo` and `workflow`).
# Usage: GH_TOKEN=$(cat /path/to/token-file) ./deploy.sh
set -euo pipefail

REPO="parvarish"
OWNER="ayanpoonawala98"
BASE="/parvarish"
API="https://api.github.com"

if [ -z "${GH_TOKEN:-}" ]; then
  echo "GH_TOKEN is not set" >&2
  exit 1
fi

auth=(-H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json")

echo "1/6 build with base path $BASE"
NEXT_PUBLIC_BASE_PATH="$BASE" npx next build

echo "2/6 ensure the repo exists"
code=$(curl -sS -o /dev/null -w '%{http_code}' "${auth[@]}" "$API/repos/$OWNER/$REPO")
if [ "$code" = "404" ]; then
  curl -sS -X POST "${auth[@]}" "$API/user/repos" \
    -d "{\"name\":\"$REPO\",\"description\":\"Question-first parenting guidance for children 0 months to 10 years, cited to WHO, CDC, NHS, UNICEF and IAP sources\",\"private\":false}" \
    | head -c 400
  echo
elif [ "$code" = "200" ]; then
  echo "repo already exists"
else
  echo "unexpected status $code for repo lookup" >&2
  exit 1
fi

echo "3/6 push source to main"
git add -A
git -c user.email="instinct@local" -c user.name="Instinct" commit -qm "Deploy: build for GitHub Pages" || true
git branch -M main
git remote remove origin 2>/dev/null || true
git remote add origin "https://x-access-token:$GH_TOKEN@github.com/$OWNER/$REPO.git"
git push -q origin main --force

echo "4/6 publish the built site to gh-pages"
rm -rf /tmp/ghp && cp -r out /tmp/ghp
cd /tmp/ghp
touch .nojekyll
git init -q
git checkout -q -b gh-pages
git add -A
git -c user.email="instinct@local" -c user.name="Instinct" commit -qm "Publish site"
git remote add origin "https://x-access-token:$GH_TOKEN@github.com/$OWNER/$REPO.git"
git push -q origin gh-pages --force
cd - >/dev/null

echo "5/6 enable GitHub Pages from gh-pages"
curl -sS -X POST "${auth[@]}" "$API/repos/$OWNER/$REPO/pages" \
  -d '{"source":{"branch":"gh-pages","path":"/"}}' | head -c 300
echo
curl -sS -X PUT "${auth[@]}" "$API/repos/$OWNER/$REPO/pages" \
  -d '{"source":{"branch":"gh-pages","path":"/"}}' >/dev/null || true

echo "6/6 wait for the site"
for i in $(seq 1 30); do
  code=$(curl -sS -o /dev/null -w '%{http_code}' "https://$OWNER.github.io$BASE/" || true)
  echo "  attempt $i: HTTP $code"
  [ "$code" = "200" ] && break
  sleep 20
done

echo "Live: https://$OWNER.github.io$BASE/"
echo "Repo: https://github.com/$OWNER/$REPO"
