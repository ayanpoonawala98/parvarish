#!/usr/bin/env bash
# Push and publish using the already-built out/ directory. No rebuild.
# Requires GH_TOKEN in the environment.
set -euo pipefail

REPO="parvarish"
OWNER="ayanpoonawala98"
BASE="/parvarish"
API="https://api.github.com"

[ -n "${GH_TOKEN:-}" ] || { echo "GH_TOKEN missing" >&2; exit 1; }
[ -d out ] || { echo "out/ missing: run the build first" >&2; exit 1; }

auth=(-H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json")

echo "repo:"
code=$(curl -sS -o /dev/null -w '%{http_code}' "${auth[@]}" "$API/repos/$OWNER/$REPO")
if [ "$code" = "404" ]; then
  curl -sS -X POST "${auth[@]}" "$API/user/repos" \
    -d "{\"name\":\"$REPO\",\"description\":\"Question-first parenting guidance for children 0 months to 10 years, cited to WHO, CDC, NHS, UNICEF and IAP sources\",\"private\":false}" >/dev/null
  echo "  created"
else
  echo "  exists ($code)"
fi

echo "push source:"
git remote remove origin 2>/dev/null || true
git remote add origin "https://x-access-token:$GH_TOKEN@github.com/$OWNER/$REPO.git"
git branch -M main
git push -q origin main --force
echo "  done"

echo "publish gh-pages:"
rm -rf /tmp/ghp && mkdir -p /tmp/ghp && cp -r out/. /tmp/ghp/
touch /tmp/ghp/.nojekyll
cd /tmp/ghp
git init -q
git checkout -q -b gh-pages
git add -A
git -c user.email="instinct@local" -c user.name="Instinct" commit -qm "Publish site"
git remote add origin "https://x-access-token:$GH_TOKEN@github.com/$OWNER/$REPO.git"
git push -q origin gh-pages --force
cd - >/dev/null
echo "  done"

echo "enable pages:"
curl -sS -X POST "${auth[@]}" "$API/repos/$OWNER/$REPO/pages" \
  -d '{"source":{"branch":"gh-pages","path":"/"}}' >/dev/null 2>&1 || \
curl -sS -X PUT "${auth[@]}" "$API/repos/$OWNER/$REPO/pages" \
  -d '{"source":{"branch":"gh-pages","path":"/"}}' >/dev/null 2>&1 || true
echo "  requested"

echo "Live: https://$OWNER.github.io$BASE/"
echo "Repo: https://github.com/$OWNER/$REPO"
