#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

ENV_FILE=".env.local"
TARGET_HOST="softfinn.net"
TARGET_PORT=3000
POLL_INTERVAL=5
MAX_WAIT_SECONDS=420

log() {
  printf '[deploy] %s\n' "$*"
}

fail() {
  printf '[deploy] ERROR: %s\n' "$*" >&2
  exit 1
}

# 1. Verify .gitignore and ensure .env.local is never tracked by Git
for pattern in '.env' '.env.local' '.env.*.local'; do
  grep -qxF "$pattern" .gitignore || printf '%s\n' "$pattern" >> .gitignore
done

if git ls-files --error-unmatch "$ENV_FILE" >/dev/null 2>&1; then
  fail "$ENV_FILE is tracked by Git! Remove it from the index before deploying."
fi

git check-ignore -q "$ENV_FILE" || fail "$ENV_FILE is NOT ignored by .gitignore."
[[ -f "$ENV_FILE" ]] || fail "Missing $ENV_FILE with DOKPLOY_URL and DOKPLOY_API_KEY."

set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

[[ -n "${DOKPLOY_URL:-}" ]] || fail "DOKPLOY_URL is not set in $ENV_FILE"
[[ -n "${DOKPLOY_API_KEY:-}" ]] || fail "DOKPLOY_API_KEY is not set in $ENV_FILE"
DOKPLOY_URL="${DOKPLOY_URL%/}"

# 2. Build & TypeScript check
log "Running npm run build (vite build && tsc --noEmit)..."
npm run build

# 3. Git commit (only if there are changes) & push to origin main
git add .
if ! git diff --cached --quiet; then
  COMMIT_MSG="${1:-chore: deploy production build to softfinn.net}"
  log "Committing staged changes: $COMMIT_MSG"
  git commit -m "$COMMIT_MSG"
else
  log "No local changes to commit; continuing with current HEAD."
fi

HEAD_SHA="$(git rev-parse --short HEAD)"
log "Pushing main ($HEAD_SHA) to origin..."
git push origin main

# Helper to resolve DOKPLOY_APP_ID from /api/project.all
resolve_app_id() {
  curl -fsS "$DOKPLOY_URL/api/project.all" \
    -H "x-api-key: $DOKPLOY_API_KEY" | node -e "
      const data = JSON.parse(require('fs').readFileSync(0, 'utf8'));
      for (const p of data) {
        for (const env of (p.environments || [])) {
          for (const app of (env.applications || [])) {
            if (app.name === 'Finnisimo-Platform' || (app.appName || '').toLowerCase().includes('finnisimo')) {
              process.stdout.write(app.applicationId);
              process.exit(0);
            }
          }
        }
        for (const app of (p.applications || [])) {
          if (app.name === 'Finnisimo-Platform' || (app.appName || '').toLowerCase().includes('finnisimo')) {
            process.stdout.write(app.applicationId);
            process.exit(0);
          }
        }
      }
      process.exit(1);
    "
}

save_app_id() {
  local new_id="$1"
  if grep -q '^DOKPLOY_APP_ID=' "$ENV_FILE"; then
    node -e "
      const fs = require('fs');
      const p = process.argv[1];
      const id = process.argv[2];
      const text = fs.readFileSync(p, 'utf8').replace(/^DOKPLOY_APP_ID=.*$/m, 'DOKPLOY_APP_ID=' + id);
      fs.writeFileSync(p, text);
    " "$ENV_FILE" "$new_id"
  else
    printf 'DOKPLOY_APP_ID=%s\n' "$new_id" >> "$ENV_FILE"
  fi
}

# Verify or resolve DOKPLOY_APP_ID
APP_JSON=""
if [[ -n "${DOKPLOY_APP_ID:-}" ]]; then
  APP_JSON="$(curl -sS "$DOKPLOY_URL/api/application.one?applicationId=$DOKPLOY_APP_ID" \
    -H "x-api-key: $DOKPLOY_API_KEY" || true)"
  if ! printf '%s' "$APP_JSON" | node -e "const d = JSON.parse(require('fs').readFileSync(0,'utf8')); process.exit(d && d.applicationId ? 0 : 1)" 2>/dev/null; then
    log "Stored DOKPLOY_APP_ID is no longer valid; re-resolving from Dokploy..."
    DOKPLOY_APP_ID=""
  fi
fi

if [[ -z "${DOKPLOY_APP_ID:-}" ]]; then
  DOKPLOY_APP_ID="$(resolve_app_id)" || fail "Could not find Finnisimo-Platform in Dokploy."
  save_app_id "$DOKPLOY_APP_ID"
  log "Saved DOKPLOY_APP_ID=$DOKPLOY_APP_ID in $ENV_FILE"
  APP_JSON="$(curl -fsS "$DOKPLOY_URL/api/application.one?applicationId=$DOKPLOY_APP_ID" \
    -H "x-api-key: $DOKPLOY_API_KEY")"
fi

APP_NAME="$(printf '%s' "$APP_JSON" | node -e "const d = JSON.parse(require('fs').readFileSync(0,'utf8')); process.stdout.write(d.appName || '');")"
PREV_DEPLOY_ID="$(printf '%s' "$APP_JSON" | node -e "const d = JSON.parse(require('fs').readFileSync(0,'utf8')); const list = d.deployments || []; process.stdout.write(list[0]?.deploymentId || '');")"

log "Application: Finnisimo-Platform (id=$DOKPLOY_APP_ID, appName=$APP_NAME)"

# 4. Ensure softfinn.net domain points to port 3000 with HTTPS Let's Encrypt
DOMAIN_ACTION="$(printf '%s' "$APP_JSON" | node -e "
  const app = JSON.parse(require('fs').readFileSync(0, 'utf8'));
  const host = process.argv[1];
  const targetPort = Number(process.argv[2]);
  const dom = (app.domains || []).find((d) => d.host === host);
  if (!dom) {
    console.log(JSON.stringify({ action: 'create' }));
  } else if (dom.port !== targetPort || !dom.https || dom.certificateType !== 'letsencrypt') {
    console.log(JSON.stringify({
      action: 'update',
      payload: {
        domainId: dom.domainId,
        host: dom.host,
        path: dom.path || '/',
        port: targetPort,
        https: true,
        certificateType: 'letsencrypt',
        domainType: dom.domainType || 'application',
      },
    }));
  } else {
    console.log(JSON.stringify({ action: 'ok', port: dom.port }));
  }
" "$TARGET_HOST" "$TARGET_PORT")"

ACTION_TYPE="$(printf '%s' "$DOMAIN_ACTION" | node -e "console.log(JSON.parse(require('fs').readFileSync(0,'utf8')).action)")"

if [[ "$ACTION_TYPE" == "create" ]]; then
  log "Creating domain $TARGET_HOST on port $TARGET_PORT (HTTPS Let's Encrypt)..."
  CREATE_PAYLOAD="$(node -e "console.log(JSON.stringify({ host: process.argv[1], path: '/', port: Number(process.argv[2]), https: true, applicationId: process.argv[3], certificateType: 'letsencrypt', domainType: 'application' }))" "$TARGET_HOST" "$TARGET_PORT" "$DOKPLOY_APP_ID")"
  HTTP_CODE="$(curl -sS -o /tmp/dokploy_domain_resp.json -w '%{http_code}' -X POST "$DOKPLOY_URL/api/domain.create" \
    -H "Content-Type: application/json" \
    -H "x-api-key: $DOKPLOY_API_KEY" \
    -d "$CREATE_PAYLOAD")"
  [[ "$HTTP_CODE" -ge 200 && "$HTTP_CODE" -lt 300 ]] || fail "domain.create failed ($HTTP_CODE): $(cat /tmp/dokploy_domain_resp.json)"
  rm -f /tmp/dokploy_domain_resp.json
elif [[ "$ACTION_TYPE" == "update" ]]; then
  log "Updating domain $TARGET_HOST to port $TARGET_PORT (HTTPS Let's Encrypt)..."
  UPDATE_PAYLOAD="$(printf '%s' "$DOMAIN_ACTION" | node -e "console.log(JSON.stringify(JSON.parse(require('fs').readFileSync(0,'utf8')).payload))")"
  HTTP_CODE="$(curl -sS -o /tmp/dokploy_domain_resp.json -w '%{http_code}' -X POST "$DOKPLOY_URL/api/domain.update" \
    -H "Content-Type: application/json" \
    -H "x-api-key: $DOKPLOY_API_KEY" \
    -d "$UPDATE_PAYLOAD")"
  [[ "$HTTP_CODE" -ge 200 && "$HTTP_CODE" -lt 300 ]] || fail "domain.update failed ($HTTP_CODE): $(cat /tmp/dokploy_domain_resp.json)"
  rm -f /tmp/dokploy_domain_resp.json
else
  log "Domain $TARGET_HOST already configured on port $TARGET_PORT with HTTPS Let's Encrypt."
fi

# 5. Trigger Dokploy deployment
log "Triggering Dokploy deployment..."
DEPLOY_HTTP="$(curl -sS -o /tmp/dokploy_deploy_resp.json -w '%{http_code}' -X POST "$DOKPLOY_URL/api/application.deploy" \
  -H "Content-Type: application/json" \
  -H "x-api-key: $DOKPLOY_API_KEY" \
  -d "{\"applicationId\": \"$DOKPLOY_APP_ID\"}")"
DEPLOY_BODY="$(cat /tmp/dokploy_deploy_resp.json)"
rm -f /tmp/dokploy_deploy_resp.json
[[ "$DEPLOY_HTTP" -ge 200 && "$DEPLOY_HTTP" -lt 300 ]] || fail "application.deploy failed ($DEPLOY_HTTP): $DEPLOY_BODY"
log "Deploy triggered (HTTP $DEPLOY_HTTP)."

# 6. Poll deployment status until done/running or error
ELAPSED=0
SEEN_NEW_OR_RUNNING=0
FINAL_STATUS=""

while (( ELAPSED < MAX_WAIT_SECONDS )); do
  sleep "$POLL_INTERVAL"
  ELAPSED=$((ELAPSED + POLL_INTERVAL))

  STATE_JSON="$(curl -fsS "$DOKPLOY_URL/api/application.one?applicationId=$DOKPLOY_APP_ID" \
    -H "x-api-key: $DOKPLOY_API_KEY")"

  STATUS_LINE="$(printf '%s' "$STATE_JSON" | node -e "
    const app = JSON.parse(require('fs').readFileSync(0, 'utf8'));
    const list = app.deployments || [];
    const latest = list[0] || {};
    console.log([
      app.applicationStatus || 'unknown',
      latest.deploymentId || '',
      latest.status || '',
      latest.errorMessage || '',
      latest.logPath || ''
    ].join('|'));
  ")"

  IFS='|' read -r APP_STATUS LATEST_ID LATEST_STATUS ERR_MSG LOG_PATH <<< "$STATUS_LINE"
  log "Status (${ELAPSED}s): app=$APP_STATUS latestDeploy=${LATEST_STATUS:-none} (${LATEST_ID:-none})"

  if [[ -n "$LATEST_ID" && "$LATEST_ID" != "$PREV_DEPLOY_ID" ]]; then
    SEEN_NEW_OR_RUNNING=1
  fi
  if [[ "$APP_STATUS" == "running" || "$LATEST_STATUS" == "running" ]]; then
    SEEN_NEW_OR_RUNNING=1
  fi

  if [[ "$SEEN_NEW_OR_RUNNING" -eq 1 ]]; then
    if [[ "$LATEST_STATUS" == "error" || "$APP_STATUS" == "error" ]]; then
      printf '[deploy] Deployment failed. errorMessage=%s logPath=%s\n' "${ERR_MSG:-none}" "${LOG_PATH:-none}" >&2
      exit 1
    fi
    if [[ "$LATEST_STATUS" == "done" && ( "$APP_STATUS" == "done" || "$APP_STATUS" == "running" ) ]]; then
      FINAL_STATUS="$APP_STATUS"
      break
    fi
  elif (( ELAPSED >= 20 )) && [[ "$APP_STATUS" == "done" && "$LATEST_STATUS" == "done" ]]; then
    FINAL_STATUS="$APP_STATUS"
    break
  fi
done

[[ -n "$FINAL_STATUS" ]] || fail "Timed out waiting for Dokploy deployment after ${MAX_WAIT_SECONDS}s."
log "Dokploy build finished with status: $FINAL_STATUS"

# 7. Verify live routes (and reload Traefik if 502 Bad Gateway)
check_route() {
  local url="$1"
  local body_file="/tmp/softfinn_check.html"
  local code
  code="$(curl -sS -L --max-time 15 -o "$body_file" -w '%{http_code}' "$url" || echo "000")"
  local body=""
  [[ -f "$body_file" ]] && body="$(cat "$body_file")"
  rm -f "$body_file"

  if [[ "$code" != "200" ]]; then
    printf '%s|BAD_CODE' "$code"
    return 1
  fi
  if grep -qiE 'bad gateway|hostinger|404 not found' <<< "$body"; then
    printf '%s|BAD_BODY' "$code"
    return 1
  fi
  if ! grep -qiE 'finnisimo-platform|SoftFinn' <<< "$body"; then
    printf '%s|MISSING_APP_SIGNATURE' "$code"
    return 1
  fi
  printf '%s|OK' "$code"
  return 0
}

verify_all_routes() {
  local all_ok=0
  local routes=(
    "https://$TARGET_HOST"
    "https://$TARGET_HOST/architecture"
    "https://$TARGET_HOST/research"
  )
  for route in "${routes[@]}"; do
    local result=""
    if result="$(check_route "$route")"; then
      log "PASS $route -> $result"
    else
      log "FAIL $route -> $result"
      all_ok=1
    fi
  done
  return "$all_ok"
}

# Wait briefly for Traefik/container readiness
sleep 4

if ! verify_all_routes; then
  log "Initial verification failed; reloading application in Dokploy to refresh Traefik..."
  RELOAD_CODE="$(curl -sS -o /tmp/dokploy_reload_resp.json -w '%{http_code}' -X POST "$DOKPLOY_URL/api/application.reload" \
    -H "Content-Type: application/json" \
    -H "x-api-key: $DOKPLOY_API_KEY" \
    -d "{\"applicationId\": \"$DOKPLOY_APP_ID\", \"appName\": \"$APP_NAME\"}")"
  log "application.reload responded HTTP $RELOAD_CODE"
  rm -f /tmp/dokploy_reload_resp.json

  # Retry verification up to 6 times (allow TLS cert provisioning & container warmup)
  VERIFIED=0
  for attempt in 1 2 3 4 5 6; do
    sleep 6
    log "Verification retry $attempt/6..."
    if verify_all_routes; then
      VERIFIED=1
      break
    fi
  done
  [[ "$VERIFIED" -eq 1 ]] || fail "Production routes did not pass verification after reload."
fi

log "Production deployment verified cleanly (commit $HEAD_SHA, status $FINAL_STATUS, port $TARGET_PORT)."
