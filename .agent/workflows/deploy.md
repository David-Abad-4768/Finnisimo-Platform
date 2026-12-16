---
description: Compila, sube cambios a GitHub (main) y dispara el despliegue automático en Dokploy para softfinn.net
---

# Workflow `/deploy` — Despliegue a Producción en Dokploy

Ejecuta los siguientes pasos de forma secuencial para publicar **SoftFinn (`Finnisimo-Platform`)** en `https://softfinn.net`:

## Paso 1: Verificar `.gitignore` y variables locales
```bash
grep -qxF '.env.local' .gitignore || echo '.env.local' >> .gitignore
test -f .env.local && echo "OK: .env.local encontrado" || echo "ERROR: falta .env.local"
```

## Paso 2: Compilar y verificar TypeScript
```bash
npm run build
```
*Detente y corrige cualquier error si el código de salida es distinto de `0`.*

## Paso 3: Commit y Push a GitHub (`main`)
```bash
git status
git add .
git commit -m "chore: deploy production build to softfinn.net"
git push origin main
```
*(Si no hay cambios nuevos que commitear, continúa directamente al Paso 4).*

## Paso 4: Resolver `DOKPLOY_APP_ID` (si falta) y disparar despliegue en Dokploy
```bash
set -a
source .env.local
set +a

if [ -z "$DOKPLOY_APP_ID" ]; then
  DOKPLOY_APP_ID=$(curl -s "$DOKPLOY_URL/api/project.all" \
    -H "x-api-key: $DOKPLOY_API_KEY" | node -e "
      const data = JSON.parse(require('fs').readFileSync(0, 'utf8'));
      for (const p of data) {
        for (const env of (p.environments || [])) {
          for (const app of (env.applications || [])) {
            if (app.name === 'Finnisimo-Platform' || (app.appName || '').includes('finnisimoplatform')) {
              console.log(app.applicationId);
              process.exit(0);
            }
          }
        }
        for (const app of (p.applications || [])) {
          if (app.name === 'Finnisimo-Platform' || (app.appName || '').includes('finnisimoplatform')) {
            console.log(app.applicationId);
            process.exit(0);
          }
        }
      }
    ")
  if [ -n "$DOKPLOY_APP_ID" ]; then
    echo "DOKPLOY_APP_ID=$DOKPLOY_APP_ID" >> .env.local
    echo "Guardado DOKPLOY_APP_ID=$DOKPLOY_APP_ID en .env.local"
  else
    echo "ERROR: No se encontró applicationId de Finnisimo-Platform en Dokploy"
    exit 1
  fi
fi

curl -s -w "\nHTTP_STATUS:%{http_code}\n" -X POST "$DOKPLOY_URL/api/application.deploy" \
  -H "Content-Type: application/json" \
  -H "x-api-key: $DOKPLOY_API_KEY" \
  -d "{\"applicationId\": \"$DOKPLOY_APP_ID\"}"
```

## Paso 5: Confirmar estado del despliegue y sitio público
```bash
set -a
source .env.local
set +a

curl -s "$DOKPLOY_URL/api/application.one?applicationId=$DOKPLOY_APP_ID" \
  -H "x-api-key: $DOKPLOY_API_KEY" | node -e "
    const app = JSON.parse(require('fs').readFileSync(0, 'utf8'));
    console.log('App:', app.name, '| Status:', app.applicationStatus);
  "

curl -I --max-time 10 https://softfinn.net | head -n 5
```

Reporta el resultado del build, el hash del commit en `main`, la respuesta de Dokploy y el estado HTTP de `https://softfinn.net`.
