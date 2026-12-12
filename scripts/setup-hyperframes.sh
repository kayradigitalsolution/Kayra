#!/usr/bin/env bash
# Installs FFmpeg and the HyperFrames Claude skills for this machine.
#
# Safe to run any number of times: FFmpeg is only installed when missing, and
# `hyperframes skills update` refreshes the core skills without duplicating them.
# The skills go into ~/.claude/skills (user-level), never into this repository.
#
# Self-contained on purpose, so it can also be pasted into a cloud
# environment's setup script.
#
# Env:
#   HYPERFRAMES_VERSION   npm version of the hyperframes CLI to use (default: latest)
set -euo pipefail

HYPERFRAMES_VERSION="${HYPERFRAMES_VERSION:-latest}"
MIN_NODE="22.19.0"

log()  { printf '[setup-hyperframes] %s\n' "$*"; }
fail() { printf '[setup-hyperframes] ERROR: %s\n' "$*" >&2; exit 1; }

# --- Node.js (HyperFrames needs 22.19+) -------------------------------------
command -v node >/dev/null 2>&1 || fail "Node.js is not installed. Install Node.js ${MIN_NODE} or newer, then re-run."
NODE_VERSION="$(node -p 'process.versions.node')"
if [ "$(printf '%s\n%s\n' "$MIN_NODE" "$NODE_VERSION" | sort -V | head -n1)" != "$MIN_NODE" ]; then
  fail "Node.js ${NODE_VERSION} is too old. HyperFrames needs ${MIN_NODE} or newer."
fi
log "Node.js ${NODE_VERSION} OK"

# --- FFmpeg -----------------------------------------------------------------
if command -v ffmpeg >/dev/null 2>&1; then
  log "FFmpeg already installed: $(ffmpeg -version | head -n1)"
else
  log "Installing FFmpeg..."
  if command -v apt-get >/dev/null 2>&1; then
    SUDO=""
    if [ "$(id -u)" -ne 0 ]; then
      command -v sudo >/dev/null 2>&1 || fail "Need root or sudo to install FFmpeg with apt-get."
      SUDO="sudo"
    fi
    $SUDO apt-get update -qq
    DEBIAN_FRONTEND=noninteractive $SUDO apt-get install -y -qq --no-install-recommends ffmpeg
  elif command -v brew >/dev/null 2>&1; then
    brew install ffmpeg
  else
    fail "No supported package manager (apt-get or brew). Install FFmpeg manually, then re-run."
  fi
  command -v ffmpeg >/dev/null 2>&1 || fail "FFmpeg install finished but 'ffmpeg' is still not on PATH."
  log "FFmpeg installed: $(ffmpeg -version | head -n1)"
fi

# --- HyperFrames skills -----------------------------------------------------
# Run from $HOME so the install is user-level, never project-local.
log "Installing/updating HyperFrames core skills (hyperframes@${HYPERFRAMES_VERSION})..."
( cd "$HOME" && npx -y "hyperframes@${HYPERFRAMES_VERSION}" skills update ) \
  || fail "'hyperframes skills update' failed (see output above)."

# Verify: no core skill may be missing afterwards.
CHECK_JSON="$(cd "$HOME" && npx -y "hyperframes@${HYPERFRAMES_VERSION}" skills check --json 2>/dev/null)" \
  || fail "'hyperframes skills check' failed."
CORE_MISSING="$(printf '%s' "$CHECK_JSON" | node -e '
  let s = ""; process.stdin.on("data", d => s += d).on("end", () => {
    const start = s.indexOf("{");
    if (start < 0) { console.log("unparseable"); return; }
    try { console.log(JSON.parse(s.slice(start)).summary.coreMissing); }
    catch { console.log("unparseable"); }
  });')"
[ "$CORE_MISSING" = "0" ] || fail "HyperFrames core skills still missing after install (coreMissing=${CORE_MISSING})."

log "Done. HyperFrames skills are in ${HOME}/.claude/skills (start a new Claude session to load them)."
