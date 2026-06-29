# Hostinger - publicacion landing Fase 1

Objetivo: publicar una landing temporal de Jet Booking sin usar GitHub.

## Archivos a subir

Subir estos elementos desde `alquiler-jets-privados/`:

- `index.html`
- `styles.css`
- `script.js`
- `public/images/private-jet-hero.svg`

Tambien hay un ZIP listo para subir/descomprimir:

- `dist/jet-booking-hostinger.zip`

No hace falta subir:

- `PLAN_MAESTRO.md`
- `ESTRATEGIA.md`
- `operaciones/`

## Pasos en Hostinger

1. Entrar en hPanel.
2. Seleccionar dominio o subdominio.
3. Abrir File Manager.
4. Entrar en `public_html`.
5. Subir `index.html`, `styles.css`, `script.js` y carpeta `public`.
6. Comprobar que la web carga.
7. Probar formulario.
8. Probar enlaces internos.

## Configuracion temporal

Mientras no haya backend:

- el formulario no envia solicitudes reales;
- sirve como landing de confianza y captura manual/asistida;
- los posts pueden llevar a esta landing o al enlace afiliado directo;
- cuando se conecte backend, el formulario llamara primero a `get_jet_estimate`.

## Cuando haya dominio

Actualizar:

- UTM templates;
- enlaces de publicaciones;
- perfiles sociales;
- canal Telegram;
- canal WhatsApp;
- Airtable campaigns.

## Acceso que necesito

Cuando quieras que lo publique yo:

- acceso Hostinger o invitacion con permisos;
- dominio/subdominio donde publicarlo;
- confirmacion de si se publica como landing temporal o web principal.

## Estado API Hostinger

Fecha: 2026-06-29

Con el token API se pudo:

- listar hosting activo;
- listar dominios;
- generar subdominio temporal;
- crear website temporal en el hosting activo.

Website temporal creado:

- `lightpink-kingfisher-677361.hostingersite.com`
- usuario hosting: `u733669088`
- root esperado: `/home/u733669088/domains/lightpink-kingfisher-677361.hostingersite.com/public_html`

Limitacion encontrada:

- la API oficial no expone un endpoint de File Manager para subir HTML/CSS/JS estatico;
- el endpoint NodeJS `builds/from-archive` existe, pero al subir el ZIP desde este entorno Hostinger/Cloudflare devuelve challenge 403;
- el endpoint Hostinger Horizons existe, pero la cuenta responde `No available credits left`;
- por tanto, para publicar la landing exacta necesitamos File Manager/hPanel o FTP/SFTP.

Siguiente acceso necesario:

- hPanel con File Manager, o
- credenciales FTP/SFTP del hosting, o
- creditos Hostinger Horizons si preferimos que Hostinger genere una web editable alli.
