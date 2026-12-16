---
trigger: manual
description: Regla de despliegue automático a producción en Dokploy para SoftFinn (Finnisimo-Platform)
---

# Regla de Despliegue a Producción — SoftFinn (`Finnisimo-Platform`)

Cada vez que se solicite desplegar cambios a producción (o al concluir una tarea de desarrollo marcada para publicar en `https://softfinn.net`), ejecuta este flujo en orden estricto sin saltarte pasos.

## 1. Seguridad de Credenciales (Obligatorio)
- Nunca escribas ni hagas commit de `DOKPLOY_API_KEY` o `.env.local` en archivos versionados por Git.
- Antes de hacer `git add`, verifica que `.env.local` aparezca en `.gitignore` y no figure en `git status`.

## 2. Validación de Compilación
- Ejecuta `npm run build` (`vite build && tsc --noEmit`).
- Si existen errores de TypeScript o de Vite, corrígelos y vuelve a compilar hasta que el comando termine con código `0`.
- Nunca subas código roto a `main`.

## 3. Publicación en GitHub (`main`)
- Revisa `git status` para confirmar que solo se incluyan archivos del proyecto (sin `node_modules/`, `dist/`, `.env.local` ni archivos `.zip`).
- Haz `git add .`, genera un commit descriptivo en formato Conventional Commits (`feat:`, `fix:`, `style:`, `chore:`) y ejecuta `git push origin main`.

## 4. Disparo y Verificación en Dokploy
- Carga las variables locales desde `.env.local` (`DOKPLOY_URL`, `DOKPLOY_API_KEY`, `DOKPLOY_APP_ID`).
- Si `DOKPLOY_APP_ID` aún no está definido en `.env.local`, consúltalo automáticamente en `GET $DOKPLOY_URL/api/project.all` buscando la aplicación `Finnisimo-Platform` y guárdalo en `.env.local`.
- Dispara el despliegue mediante `POST $DOKPLOY_URL/api/application.deploy` con cabecera `x-api-key: $DOKPLOY_API_KEY` y body `{"applicationId": "$DOKPLOY_APP_ID"}`.
- Consulta `GET $DOKPLOY_URL/api/application.one?applicationId=$DOKPLOY_APP_ID` y verifica que `https://softfinn.net` responda HTTP `200`.
