#!/usr/bin/env bash
# Runs scripts/screenshot-baseline.mjs inside Playwright's official Docker image,
# so screenshots match what CI (Linux) renders. Requires Docker Desktop running.
#
# Usage: bash scripts/screenshot-baseline.sh [outDir] [baseUrl]
set -euo pipefail

PW_VERSION="1.66.1"   # keep in sync with the playwright package once it's installed (Step 7)
OUT_DIR="${1:-tests/visual/baseline-old}"
BASE_URL="${2:-https://www.houseofwrthy.com}"
REPO="$(cd "$(dirname "$0")/.." && pwd -W 2>/dev/null || pwd)"

# MSYS_NO_PATHCONV stops Git Bash on Windows from rewriting the container paths.
MSYS_NO_PATHCONV=1 docker run --rm --ipc=host \
  -v "$REPO:/work" \
  -w /tmp/shots \
  "mcr.microsoft.com/playwright:v${PW_VERSION}-noble" \
  bash -c "npm init -y >/dev/null && npm install --silent playwright@${PW_VERSION} \
    && cp /work/scripts/screenshot-baseline.mjs . \
    && node screenshot-baseline.mjs /work/${OUT_DIR} ${BASE_URL}"
