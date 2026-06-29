# Jet Booking - Plan maestro operativo

Documento vivo del proyecto. Se actualiza cada vez que una decision cambie, una fase avance o quede una tarea completada.

Ultima actualizacion: 2026-06-29

## 1. Objetivo

Crear un sistema automatizado de captacion, cualificacion, retencion y derivacion afiliada para vuelos privados a traves de Villiers.

El objetivo no es solo publicar enlaces. El objetivo es construir una maquina que:

- capte demanda organica en redes, grupos, comunidades, buscadores y canales propios;
- reduzca friccion con un asistente conversacional profesional;
- muestre estimaciones antes de pedir confirmacion;
- derive solicitudes reales por el flujo afiliado correcto;
- guarde leads en Airtable;
- nutra contactos con newsletters, alertas y oportunidades empty-leg;
- automatice al maximo con Codex, n8n, Airtable, ManyChat, Telegram y WhatsApp.

## 2. Rol operativo

Codex se encarga de crear, editar, configurar, documentar y mantener el sistema paso a paso.

El usuario aporta:

- accesos;
- permisos;
- decisiones de negocio cuando haya opciones sensibles;
- aprobacion para publicar o conectar cuentas externas cuando sea necesario.

Todo lo tecnico, documental, estrategico y operativo se ira preparando desde aqui.

## 3. Marca

Nombre de trabajo: Jet Booking.

Posicionamiento:

- agencia independiente de private jet charter;
- comunicacion principal en ingles;
- asistente conversacional como primera capa de atencion;
- confianza apoyada en Villiers como partner/plataforma de charter;
- no comunicar como "afiliado amateur";
- explicar que trabajamos con Villiers/Villiers Jets para acceder a operadores certificados y disponibilidad global.

Comprobacion rapida de disponibilidad:

- `jetbooking.com` resuelve DNS, por tanto probablemente no esta libre.
- `jetbooking.co` resuelve DNS, por tanto probablemente no esta libre.
- `jetbooking.ai` no resolvio en comprobacion DNS rapida, pero esto no confirma disponibilidad comercial.
- `jet-booking.com` no resolvio en comprobacion DNS rapida, pero esto no confirma disponibilidad comercial.

Tarea pendiente: verificar disponibilidad real en registrador antes de comprar dominio.

## 4. Mercado inicial segun empty legs

Datos revisados mediante Villiers MCP el 2026-06-29.

Lectura principal:

- Americas tiene mas inventario visible de empty legs que Europa.
- Europa tiene menos volumen, pero rutas mas alineadas con una marca premium en ingles: Reino Unido, Londres Biggin Hill, Farnborough, Paris Le Bourget, Nice, Milan, Manchester.
- Asia no mostro inventario en la consulta actual.

Decision inicial:

- Comunicacion principal: ingles.
- Mercado organico inicial: UK/Europe.
- Mercado de oportunidad para contenido y alertas: Americas cuando el feed traiga ofertas fuertes.
- Enfoque de conversion: no vender solo "cheap empty legs"; vender "instant private jet estimate" y usar empty legs como gancho recurrente.

Rutas/zonas iniciales:

- London / Biggin Hill / Farnborough
- Paris Le Bourget
- Nice / Cannes / South of France
- Milan / Linate
- Manchester
- Ibiza / Mallorca / Mediterranean season
- USA opportunistic: Texas, Dallas, Houston, California, Florida, New York area

## 5. Capacidades Villiers que podemos explotar

### Automatizable por MCP

1. `get_jet_estimate`
   - Estimacion por ruta.
   - Rango por categoria de aeronave.
   - Base del chatbot, landing y paginas SEO.

2. `request_jet_confirmation`
   - Solicitud real de precio confirmado.
   - Solo despues de mostrar estimacion y obtener opt-in explicito.
   - Genera lead atribuible.

3. `search_empty_legs`
   - Listado de empty legs.
   - Base para posts, alertas, newsletter y paginas de ofertas.

### Captable por formulario, no totalmente automatizado aun

- Multi-leg complejo.
- Shared seats.
- Bitcoin payment.
- Grupos grandes.
- Casos VIP con necesidades especiales.
- Itinerarios con varios dias, eventos o concierge.

Estos casos se pueden captar y derivar, pero no prometer como automatizacion completa salvo que Villiers exponga mas herramientas.

## 6. Flujo obligatorio de conversion

No se debe llamar a `request_jet_confirmation` sin estimacion previa.

Flujo correcto:

1. Lead llega desde red, grupo, buscador, WhatsApp, Telegram o enlace.
2. Asistente pide ruta, fecha aproximada, pasajeros e ida/vuelta.
3. Backend llama a `get_jet_estimate`.
4. Web/chat muestra rango estimado.
5. Lead acepta continuar.
6. Se piden email y datos necesarios.
7. Backend llama a `request_jet_confirmation`.
8. Lead entra en Airtable.
9. n8n activa seguimiento y newsletter.

## 7. Canales a trabajar

### Prioridad A - empezar cuanto antes

1. Facebook grupos
   - Objetivo: publicar oportunidades, responder demandas existentes y dirigir a link afiliado/landing.
   - Automatizacion permitida inicialmente: generacion de copies, calendario, enlaces UTM, respuesta sugerida y registro manual/asistido.
   - Riesgo: automatizar publicacion directa desde perfil personal puede poner en riesgo cuenta.
   - Enfoque: semi-automatico al principio, con publicacion humana asistida.

2. Telegram grupo/canal
   - Objetivo: alertas de empty legs y oportunidades.
   - Automatizacion alta via bot y n8n.
   - Contenido: ofertas, rutas, alertas, CTA a estimar o consultar.

3. WhatsApp canal
   - Objetivo: retencion, autoridad y alertas.
   - Automatizacion: depende de WhatsApp Business/API o herramienta intermedia.
   - Enfoque inicial: canal broadcast con contenido preparado; despues automatizacion.

4. Instagram/Facebook pages
   - Objetivo: presencia, prueba social, captacion por DM.
   - Herramienta futura: ManyChat.
   - CTA: comment/DM keyword -> asistente -> landing/cotizador.

### Prioridad B - construir activo propio

5. Web/landing con asistente
   - Centro de conversion.
   - Debe incluir cotizador, empty legs, preguntas frecuentes, trust layer y newsletter.

6. Newsletter
   - Retencion de demanda futura.
   - Contenido: weekly empty legs, route price insights, private jet tips, seasonal routes.

7. SEO organico
   - Piezas evergreen por rutas y por intencion.
   - Requiere dominio, estructura y contenido programatico.

### Prioridad C - escala

8. LinkedIn
   - CEOs, founders, family offices, luxury real estate, events, sports, touring.
   - Outreach semi-asistido, no spam.

9. Partnerships
   - Concierge, luxury travel, yacht brokers, real estate premium, event planners.
   - Landing o enlace tracking por partner.

10. Google Business / directorios
   - Cuando exista dominio y marca cerrada.

## 8. Stack propuesto

### Propio

- Web Jet Booking.
- Backend seguro para Villiers MCP.
- Airtable como CRM.
- n8n como automatizador central.
- Email/newsletter: por decidir entre Brevo, MailerLite, Beehiiv, ConvertKit o Airtable+n8n al inicio.

### Conversacional

- Chatbot web propio conectado al backend.
- ManyChat para Instagram/Facebook/WhatsApp si encaja con cuentas disponibles.
- Telegram Bot para canal/grupo y alertas.

### Tracking

- UTM por canal.
- UTM por grupo/red/post.
- ID de campaña interno en Airtable.
- Enlaces afiliados de Villiers cuando correspondan.

## 9. Roadmap por fases

### Fase 0 - Base estrategica y control

Estado: en progreso.

Objetivo: dejar claro que vamos a construir, que canales se trabajan, que riesgos hay y como se mide.

Tareas:

- [x] Revisar capacidades MCP de Villiers.
- [x] Confirmar flujo obligatorio estimacion -> opt-in -> confirmacion.
- [x] Revisar empty legs actuales para orientar mercado.
- [x] Definir marca de trabajo: Jet Booking.
- [x] Crear este plan maestro.
- [ ] Confirmar disponibilidad de dominio.
- [ ] Documentar enlaces afiliados disponibles dentro de Villiers.
- [ ] Definir naming final de marca/dominio.

Entregable: plan maestro, estrategia inicial y lista de accesos necesarios.

### Fase 1 - Arranque minimo de captacion organica

Estado: en progreso.

Objetivo: empezar a trabajar ya con publicaciones y enlaces, sin esperar a tener todo el sistema completo.

Tareas:

- [x] Crear banco de copies en ingles para grupos y redes.
- [x] Crear calendario de publicaciones semanal.
- [x] Crear plantilla de post para empty legs.
- [x] Crear plantilla de post para charter estimate.
- [x] Crear respuestas rapidas para preguntas en grupos.
- [x] Crear enlaces UTM por canal/grupo.
- [x] Crear registro Airtable simple de publicaciones.
- [ ] Publicar manual/asistido en grupos prioritarios.
- [ ] Documentar reglas por grupo para evitar bloqueos.

Definicion de hecho:

- Tenemos textos listos.
- Tenemos enlaces rastreables.
- Sabemos donde publicar.
- Podemos empezar a generar clicks y leads aun antes de la automatizacion completa.

### Fase 2 - Landing/web de conversion

Estado: pendiente.

Objetivo: crear el activo propio donde convertir trafico en leads.

Tareas:

- [ ] Comprar/configurar dominio.
- [ ] Convertir prototipo actual en web profesional Jet Booking.
- [ ] Crear landing principal en ingles.
- [ ] Crear pagina de empty legs.
- [ ] Crear pagina "Private Jet Charter".
- [ ] Crear pagina "How it works".
- [ ] Crear pagina "About / Powered by Villiers".
- [ ] Crear newsletter opt-in.
- [ ] Instalar analytics.
- [ ] Crear politica de privacidad y cookies basica.

Definicion de hecho:

- Cualquier post/red puede enviar trafico a una web creible.
- El usuario entiende que trabaja con una agencia independiente apoyada por Villiers.
- Hay CTA claro para estimar o ver empty legs.

### Fase 3 - Backend + Villiers MCP + Airtable

Estado: pendiente.

Objetivo: automatizar cotizacion y registro de leads.

Tareas:

- [ ] Crear backend seguro.
- [ ] Guardar token Villiers en variable de entorno.
- [ ] Crear endpoint `/api/estimate`.
- [ ] Crear endpoint `/api/confirm`.
- [ ] Crear endpoint `/api/empty-legs`.
- [ ] Crear base Airtable.
- [ ] Crear tablas: Leads, Estimates, Confirmations, Campaigns, Posts, Newsletter, EmptyLegs.
- [ ] Registrar cada interaccion con canal, UTM, ruta, idioma y estado.
- [ ] Evitar confirmaciones sin estimacion previa.

Definicion de hecho:

- El visitante puede ver precio estimado.
- El visitante puede pedir precio confirmado.
- Todo queda guardado en Airtable.
- No se expone el token.

### Fase 4 - Asistente conversacional web

Estado: pendiente.

Objetivo: reducir friccion y dar imagen profesional.

Tareas:

- [ ] Definir personalidad del asistente en ingles.
- [ ] Crear flujo conversacional de cotizacion.
- [ ] Crear flujo de preguntas frecuentes.
- [ ] Crear flujo de empty legs.
- [ ] Crear escalado a confirmacion.
- [ ] Crear guardrails: no prometer precio final sin confirmacion.
- [ ] Integrar con Airtable y backend.

Definicion de hecho:

- El usuario no rellena un formulario frio.
- El asistente conversa, cualifica y guia al siguiente paso.

### Fase 5 - n8n automatizacion central

Estado: pendiente.

Objetivo: conectar el sistema completo.

Workflows:

- [ ] Nuevo lead -> Airtable -> email interno -> seguimiento.
- [ ] Estimacion sin confirmacion -> reminder.
- [ ] Confirmacion solicitada -> registrar y etiquetar.
- [ ] Empty legs diario -> guardar -> crear posts sugeridos.
- [ ] Newsletter semanal -> generar borrador.
- [ ] Publicacion social asistida -> registrar URL/canal.
- [ ] Telegram alert -> enviar oportunidad.
- [ ] ManyChat lead -> Airtable -> cotizador.

Definicion de hecho:

- n8n coordina datos, alertas, contenido y seguimiento.

### Fase 6 - Redes y comunidades

Estado: pendiente.

Objetivo: escalar captacion organica.

Tareas:

- [ ] Inventario de grupos Facebook.
- [ ] Clasificar grupos por calidad, reglas y frecuencia.
- [ ] Crear sistema de publicaciones asistidas.
- [ ] Crear sistema de respuestas a posts de cotizacion.
- [ ] Configurar Telegram bot/canal.
- [ ] Configurar WhatsApp canal.
- [ ] Configurar Instagram/Facebook con ManyChat.
- [ ] Crear libreria de piezas visuales.

Definicion de hecho:

- Tenemos presencia recurrente sin depender de improvisacion diaria.

### Fase 7 - SEO/GEO y contenido programatico

Estado: pendiente.

Objetivo: crear trafico organico compuesto.

Arquitectura inicial:

- `/private-jet-charter/`
- `/empty-legs/`
- `/routes/london-to-nice-private-jet/`
- `/routes/london-to-ibiza-private-jet/`
- `/routes/paris-to-ibiza-private-jet/`
- `/routes/farnborough-to-nice-private-jet/`
- `/routes/milan-to-london-private-jet/`
- `/guides/how-much-does-a-private-jet-cost/`
- `/guides/empty-leg-flights/`
- `/guides/private-jet-vs-first-class/`

Tareas:

- [ ] Keyword map.
- [ ] Plantilla SEO por ruta.
- [ ] Schema markup.
- [ ] FAQs.
- [ ] Enlazado interno.
- [ ] Sitemap.
- [ ] Open Graph.
- [ ] Contenido para sistemas de IA.

Definicion de hecho:

- La web puede captar busquedas de alta intencion.

### Fase 8 - Optimizacion y escala

Estado: pendiente.

Objetivo: mejorar conversion, retencion e ingresos.

Tareas:

- [ ] Dashboard de canales.
- [ ] Conversion por canal.
- [ ] Conversion por ruta.
- [ ] Test de copy.
- [ ] Test de CTA.
- [ ] Segmentacion newsletter.
- [ ] Partners.
- [ ] Ads solo si organico demuestra conversion.

## 10. Airtable - estructura inicial

### Tabla Leads

- Lead ID
- Created at
- Name
- Email
- Phone
- Language
- Source channel
- Source detail
- UTM campaign
- Route requested
- Passenger count
- Travel date
- Status
- Consent newsletter
- Notes

### Tabla Estimates

- Estimate ID
- Lead ID
- Origin
- Destination
- Round trip
- Passengers
- Estimated low
- Estimated high
- Aircraft categories
- Currency
- MCP response date

### Tabla Confirmations

- Confirmation ID
- Lead ID
- Origin
- Destination
- Email
- Departure date
- Trip ID
- Status
- Villiers response

### Tabla EmptyLegs

- Empty leg ID
- Date
- From
- To
- Aircraft
- Seats
- Price
- Currency
- Region
- URL
- Published status

### Tabla Posts

- Post ID
- Channel
- Group/page
- Copy
- Link
- UTM
- Status
- Published URL
- Date
- Notes

### Tabla Campaigns

- Campaign ID
- Channel
- Objective
- Offer
- CTA
- Start date
- Status

## 11. Mensajes base

### Oferta principal

Get an instant private jet charter estimate before requesting confirmed aircraft availability.

### Oferta empty leg

Private jet empty-leg opportunities with up to 50-75% lower pricing when your dates and route are flexible.

### Confianza

Jet Booking works with Villiers to access a global network of certified private aircraft operators and request confirmed live pricing.

### CTA principal

Check your route estimate.

### CTA secundario

Get confirmed live pricing.

## 12. Riesgos y reglas

- No exponer tokens en frontend.
- No automatizar agresivamente perfiles personales de Facebook.
- No hacer scraping no permitido de grupos.
- No enviar solicitudes de confirmacion falsas.
- No prometer precio final sin confirmacion de Villiers.
- No construir marca que parezca Villiers oficial si no lo es.
- Incluir transparencia: independent agency working with Villiers.

## 13. Accesos que se pediran por fase

### Inmediato

- Enlaces afiliados disponibles en Villiers o acceso para revisarlos.
- Lista de grupos Facebook donde ya estas.
- Acceso o capturas de reglas de cada grupo.
- Acceso a Telegram canal/grupo.
- Acceso a WhatsApp canal.

### Fase web

- Dominio.
- Hosting o cuenta donde desplegar.
- Email de marca.

Estado Hostinger:

- Token API validado.
- Hosting activo detectado: Premium Web Hosting.
- Website temporal creado: `lightpink-kingfisher-677361.hostingersite.com`.
- Intento de despliegue NodeJS por archivo: bloqueado por Cloudflare 403 en el endpoint multipart.
- Intento de Hostinger Horizons por API: bloqueado por falta de creditos Horizons.
- Pendiente para publicar archivos: acceso hPanel/File Manager o FTP/SFTP, porque la API no permite subir landing estatica directamente desde este entorno.

Estado GitHub:

- Repositorio local inicializado en `alquiler-jets-privados`.
- Commit inicial creado: `6464815`.
- Workflow GitHub Pages creado en `.github/workflows/deploy-pages.yml`.
- Pendiente para publicar: autenticacion GitHub. `gh` no esta logueado y su login web falla por proxy local; la conexion GitHub por API funciona, por lo que se puede completar con un token GitHub con permisos de repo.

### Fase CRM/automatizacion

- Airtable.
- n8n.
- Cuenta email/newsletter.

### Fase redes

- Instagram/Facebook page.
- ManyChat.
- WhatsApp Business si se usa API.

## 14. Proximas tareas inmediatas

1. Documentar enlaces afiliados disponibles.
2. Crear banco de publicaciones iniciales en ingles.
3. Crear Airtable schema.
4. Preparar lista de grupos/canales.
5. Definir dominio final.
6. Convertir la web actual en Jet Booking profesional. Hecho como landing estatica inicial.
7. Crear flujo n8n minimo para guardar posts y leads.

## 15. Archivos operativos creados

Carpeta: `operaciones/fase-1-captacion/`

- `README.md`: definicion de Fase 1 y criterio de "proyecto en marcha".
- `01-accesos-necesarios.md`: accesos que se pediran por etapa.
- `02-publicaciones-iniciales-en.md`: banco inicial de posts en ingles.
- `03-respuestas-rapidas-en.md`: respuestas para comentarios y DMs.
- `04-airtable-estructura.md`: estructura inicial de Airtable.
- `05-utm-y-links.md`: convenciones de tracking.
- `06-checklist-publicacion-grupos.md`: checklist para publicar sin improvisar.
- `07-tareas-inmediatas.md`: tareas para cerrar Fase 1.
- `08-calendario-semanal.md`: cadencia inicial por canal.
- `09-hostinger-publicacion.md`: guia de publicacion en Hostinger.
- `import-posts.csv`: posts iniciales listos para Airtable.
- `import-groups-template.csv`: plantilla de grupos.
- `import-empty-legs-template.csv`: plantilla de empty legs.

Archivo de publicacion:

- `dist/jet-booking-hostinger.zip`: landing estatica lista para subir a Hostinger.
