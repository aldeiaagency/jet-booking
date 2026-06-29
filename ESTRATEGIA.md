# Estrategia inicial - Alquiler de Jets Privados

## Capacidades disponibles en Villiers MCP

### `get_jet_estimate`

Devuelve una estimacion indicativa de precio para una ruta. Entrada minima:

- `origin`
- `destination`

Entradas opcionales:

- `passengers`
- `round_trip`

Salida util para marketing:

- rango por categoria de aeronave: Light Jet, Midsize Jet, Heavy Jet
- moneda
- confianza
- resumen de ruta
- siguiente paso recomendado

Uso obligatorio: mostrar este rango antes de pedir datos para precio confirmado.

### `request_jet_confirmation`

Solicita precio confirmado con disponibilidad real. Requiere:

- `origin`
- `destination`
- `email`
- `departure_date`

Datos opcionales valiosos:

- nombre y apellidos
- telefono
- categoria de aeronave preferida
- pasajeros
- ida y vuelta
- fecha de vuelta
- fechas flexibles
- equipaje, mascotas, silla de ruedas y peticiones especiales

Regla critica: no se debe llamar sin haber mostrado antes una estimacion y sin opt-in explicito del usuario.

### `search_empty_legs`

Busca vuelos empty-leg con descuento. Entradas opcionales:

- `destination`
- `region`: `europe`, `americas`, `asia` o `all`
- `limit`

Uso comercial: captar demanda sensible a precio y usuarios flexibles en fecha/ruta.

## Implicaciones para captacion

La estrategia no debe vender "presupuesto gratis" directamente. Debe vender primero una experiencia de estimacion instantanea, porque esa estimacion filtra curiosos y genera leads con mayor intencion.

La web, anuncios, chatbots y publicaciones deben llevar a uno de estos flujos:

- Estimar ruta privada: origen, destino, pasajeros, ida/vuelta.
- Ver oportunidades empty-leg: rutas con descuento y fecha cerrada.
- Consultar vuelo urgente: estimacion inmediata y despues confirmacion.

## Canales prioritarios

1. SEO transaccional

Crear paginas por ruta y por intencion:

- alquiler jet privado Madrid Ibiza
- jet privado Madrid Paris precio
- cuanto cuesta un jet privado a Ibiza
- empty leg jet privado Europa
- vuelo privado urgente Madrid

Cada pagina debe incluir formulario de estimacion, rangos aproximados mediante MCP y CTA a precio confirmado.

2. Google Ads de alta intencion

Campanas solo para keywords con intencion clara:

- "alquilar jet privado"
- "private jet charter madrid"
- "jet privado precio"
- "empty leg private jet"
- rutas premium concretas

Excluir busquedas informativas de baja calidad:

- gratis
- trabajo
- salario
- comprar avion
- simulador

3. LinkedIn outbound

Target:

- founders, CEOs, family offices, real estate luxury, eventos, M&A, deporte, touring, hospitality premium

Mensaje inicial recomendado:

- no vender lujo generico
- proponer estimacion rapida de una ruta habitual
- ofrecer empty legs cuando haya flexibilidad

4. Partnerships

Aliados con acceso a demanda:

- agencias de viajes lujo
- concierge
- inmobiliarias premium
- wedding planners de lujo
- clubs nauticos
- brokers de coches premium
- organizadores de eventos corporativos

Oferta: landing co-branded con atribucion y flujo de estimacion.

5. Redes sociales

Contenido que convierte mejor:

- rutas reales con rangos de precio
- oportunidades empty-leg destacadas
- comparativas: full charter vs empty leg
- casos de uso: reunion urgente, familia, evento, conexion dificil

Evitar contenido aspiracional vacio. El precio mostrado filtra y cualifica.

## Arquitectura recomendada

- Frontend publico: landing, paginas SEO, formularios y calculadora.
- Backend privado: guarda token MCP y llama a Villiers.
- CRM: cada usuario que ve precio y acepta continuar entra como lead cualificado.
- Automatizacion: email/WhatsApp de seguimiento despues de estimacion si no confirma.
- Analytics: medir ruta buscada, rango visto, CTA de confirmacion, confirmaciones reales.

## Primer MVP

1. Landing con estimador.
2. Backend `/api/estimate` conectado a `get_jet_estimate`.
3. Pantalla de resultados con rangos por categoria.
4. CTA "Solicitar precio confirmado".
5. Backend `/api/confirm` conectado a `request_jet_confirmation`.
6. Pagina `/empty-legs` conectada a `search_empty_legs`.
7. Primeras 20 paginas SEO por rutas premium.

## Reglas de seguridad

- No exponer el token MCP en el navegador.
- No llamar a `request_jet_confirmation` sin estimacion previa.
- No enviar solicitudes especulativas.
- Registrar consentimiento del usuario antes de solicitar precio confirmado.
- Usar modo `selftest` para pruebas tecnicas.
