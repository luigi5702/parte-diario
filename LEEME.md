# CAJA CHICA · INCIMI S.A.C. — Versión instalable (GitHub Pages)

Página que abre la app de Google Apps Script a pantalla completa, con ícono propio,
pantalla de carga, aviso sin conexión y botón de instalación para Android e iPhone.

## Archivos
- `index.html` — página principal (aquí va la URL /exec de tu app)
- `manifest.webmanifest` — nombre, colores e íconos de la app instalada
- `sw.js` — service worker (necesario para que Android permita instalar)
- `logo-incimi.png` — logo de la pantalla de carga
- `favicon*.png`, `favicon.ico`, `icon-*.png`, `apple-touch-icon.png` — íconos de pestaña, Android e iPhone

**Todos los archivos van sueltos en la raíz del repositorio (sin carpetas).**

## Pasos
1. En Apps Script, reemplaza `Código.gs` y `appsscript.json` por las versiones nuevas e implementa
   una **Nueva versión** (Ejecutar como: Yo · Acceso: Cualquier usuario).
2. Copia la URL que termina en `/exec` y pégala en `index.html`, en `APP_URL`.
3. En GitHub crea un repositorio público, por ejemplo `caja-chica`, y sube TODOS los archivos
   (Add file → Upload files → arrastra los 17 archivos juntos).
4. Settings → Pages → Source: *Deploy from a branch* → Branch `main` / `(root)` → Save.
5. En 1–2 minutos queda en: `https://TU-USUARIO.github.io/caja-chica/`

## Instalar en el celular
- **Android (Chrome):** abre el enlace → botón **Instalar** (o menú ⋮ → *Instalar app*).
- **iPhone (Safari):** abre el enlace → **Compartir** → **Añadir a pantalla de inicio**.

## Al actualizar
- Cambios en la app (Apps Script): solo implementa una nueva versión; la URL /exec no cambia.
- Cambios en estos archivos: súbelos a GitHub y aumenta `VERSION` en `sw.js` (v1 → v2).

## Aviso de actualización
- **App (Apps Script):** antes de cada *Nueva versión*, sube `VERSION_APP` en `Código.gs` (1.0.0 → 1.0.1).
  Quien tenga la app abierta verá "Nueva versión disponible · Actualizar" en máximo 5 minutos
  (o al volver a abrirla desde segundo plano).
- **Esta página (GitHub):** al cambiar cualquier archivo, sube `VERSION` en `sw.js` (v2 → v3).
- Si hay un registro a medio llenar, el aviso espera a que se guarde o se cancele.
