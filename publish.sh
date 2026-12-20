#!/usr/bin/env bash
# Publish by pushing the source. GitHub Actions builds the export and deploys the
# Pages artifact, so no local build is needed and no build has to fit inside a
# single command's time limit. Requires GH_TOKEN.
set -euo pipefail
OWNER="ayanpoonawala98"
REPO="parvarish"
API="https://api.github.com"
[ -n "${GH_TOKEN:-}" ] || { echo "GH_TOKEN missing" >&2; exit 1; }
auth=(-H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json")

echo "commit source:"
git add -A
if ! git diff --cached --quiet; then
  git -c user.email="instinct@local" -c user.name="Instinct" commit -qm "Visual conversion: bands, mind, evidence, today, ask; build moved to Actions"
  echo "  committed"
else
  echo "  nothing new to commit"
fi

echo "push main:"
git remote remove origin 2>/dev/null || true
git remote add origin "https://x-access-token:$GH_TOKEN@github.com/$OWNER/$REPO.git"
git branch -M main
git push -q origin main --force
echo "  pushed $(git rev-parse --short HEAD)"

echo "pages source: actions workflow"
curl -sS -X PUT "${auth[@]}" "$API/repos/$OWNER/$REPO/pages" -d '{"build_type":"workflow"}' >/tmp/pages.json 2>/dev/null || \
curl -sS -X POST "${auth[@]}" "$API/repos/$OWNER/$REPO/pages" -d '{"build_type":"workflow"}' >/tmp/pages.json 2>/dev/null || true
grep -o '"build_type":"[a-z]*"' /tmp/pages.json 2>/dev/null || true

echo "workflow run:"
sleep 5
run=$(curl -sS "${auth[@]}" "$API/repos/$OWNER/$REPO/actions/runs?per_page=1" | grep -o '"id":[0-9]*' | head -1 | cut -d: -f2)
echo "  run $run"
for i in $(seq 1 40); do
  st=$(curl -sS "${auth[@]}" "$API/repos/$OWNER/$REPO/actions/runs/$run" | grep -o '"status":"[a-z]*"' | head -1 | cut -d'"' -f4)
  cc=$(curl -sS "${auth[@]}" "$API/repos/$OWNER/$REPO/actions/runs/$run" | grep -o '"conclusion":"[a-z]*"' | head -1 | cut -d'"' -f4)
  echo "  $st ${cc:-}"
  [ "$st" = "completed" ] && break
  sleep 6
done
if [ "${cc:-}" != "success" ]; then
  echo "WORKFLOW DID NOT SUCCEED: ${cc:-unknown}" >&2
  exit 1
fi
echo "deployed: https://$OWNER.github.io/$REPO/"
