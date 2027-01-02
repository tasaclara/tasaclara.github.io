# TasaClara Bolivia · Comparador de productos financieros

WebApp responsive para comparar préstamos, tarjetas, DPF, cuentas de ahorro, créditos vehiculares e hipotecarios, SOAT, seguros y pensiones en **Bolivia**, con **datos reales**:

- **Tasas oficiales por entidad**: publicación semanal del Banco Central de Bolivia ("Información sobre el interés", tasas activas y pasivas efectivas). La versión incluida es la de la **semana del 16 al 22 de noviembre de 2026**.
- **Dólar oficial** del BCB (Bs 12,07 por USD, vigencia 4 de diciembre de 2026).
- **Entidades reales** (bancos, IFD, cooperativas, aseguradoras y la Gestora) con su web oficial y un botón **"Solicitar"** que lleva a esa web (o a la página exacta del producto cuando el actualizador la encuentra).
- **Actualización automática** (`scripts/update-data.js`): baja la nueva publicación del BCB, el dólar oficial y revisa las webs oficiales para detectar productos nuevos, que aparecen como "Nuevo" y generan alertas.

> Las tasas del BCB son **promedios ponderados** de lo que cada entidad operó en la semana, no la oferta final para una persona. Tarjetas y seguros no tienen una publicación oficial de precios por entidad: la app los lista con enlace a la web oficial, sin inventar cifras.

## 1. Qué incluye

| Requisito | Dónde está |
|---|---|
| Grid de 13 categorías con iconos de línea turquesa y CTAs coral | `js/views/pages.js` (Inicio), `js/data/categories.js` (iconos propios), `css/styles.css` |
| Atributos comparables (entidad, moneda, monto min/max, plazo, tasa, comisiones, requisitos, beneficios, condiciones) | `js/data/products.js` |
| **Cuadro numérico** para montos, ingreso, edad o días (sin slider), con botones − / +, flechas del teclado, montos rápidos y validación de mínimo y máximo | `TC.ui.numField` / `TC.ui.bindNum` en `js/ui.js` |
| Registro por correo con **dos casillas obligatorias y separadas** (Política de Privacidad y Política de Uso, cada una con enlace) | `js/account.js` |
| Alertas automáticas: categorías seguidas, detección de cambios de tasa y vista previa de correos | `TC.alerts` en `js/account.js`, vista en `js/views/pages.js` |
| El correo **no se pide en la primera visita**: solo una vez, a quien vuelve al menos un día después, o desde "Alertas"; nunca en búsquedas, filtros, comparaciones ni descargas | `js/app.js` |
| Comparación lado a lado de 2 a 4 productos, con el mejor valor resaltado | `js/views/compare.js` |
| **Descargar PDF** en cada búsqueda y en cada comparación (fecha y hora, filtros, monto, tabla y nota de educación financiera) | `js/pdf.js` (jsPDF + AutoTable incluidos en `vendor/`) |
| Recuadro de **Educación Financiera** que cambia según el producto: explicación, cuándo conviene y glosario en palabras simples | `js/data/education.js`, `TC.ui.eduBox` |
| Historial y persistencia local | `js/store.js` (`localStorage`) |
| Backend listo para conectar | `js/api.js` (contrato REST) y `server/server.js` (API sin dependencias, incluye /api/live) |

## 2. Estructura

```
tasaclara/
├── index.html              Página única (SPA con rutas #inicio, #cat-<id>, #comparar, #alertas, #educacion, #edu-<id>)
├── css/styles.css          Estilos, tema claro/oscuro y responsive (móvil con barra inferior)
├── js/
│   ├── config.js           Nombre, URL de la API, tipo de cambio, límites de comparación
│   ├── data/               categories.js · entities.js · products.js · education.js
│   ├── utils.js            Formato es-BO (Bs. 1.234,56), conversión Bs./USD, validaciones
│   ├── store.js            Estado global + localStorage
│   ├── api.js              Capa de datos (archivos locales o backend real)
│   ├── calc.js             Cuotas (sistema francés), rendimientos, primas, proyecciones
│   ├── ui.js               Componentes: modales, avisos, cuadro numérico, Educación Financiera
│   ├── account.js          Cuenta por correo, políticas y motor de alertas
│   ├── pdf.js              Reportes PDF
│   ├── views/              search.js · compare.js · pages.js (inicio, alertas, educación)
│   └── app.js              Enrutador y arranque
├── vendor/                 jsPDF 2.5.1 y jspdf-autotable 3.8.2 (funciona sin internet)
├── scripts/update-data.js  Actualizador automático (BCB + webs oficiales)
├── scripts/lib/            Lector del Excel del BCB y detector de productos
├── data/live-data.json     Copia JSON de los datos (para tu API o base de datos)
├── .github/workflows/      Programación diaria con GitHub Actions
└── server/server.js        Servidor estático + API REST (Node 18+, sin npm install)
```

## 3. Cómo ejecutarlo

**Opción A, sin instalar nada:** abre `index.html` con doble clic en Chrome, Edge o Firefox. Todo funciona con los datos incluidos (la tipografía Manrope se carga de Google Fonts si hay internet; si no, usa la del sistema).

**Opción B, con el servidor incluido (recomendado):**

```bash
cd tasaclara
node server/server.js            # http://localhost:8080
# otro puerto: PORT=3000 node server/server.js
```

Para que la app lea los productos desde esa API en lugar de los archivos locales, edita `js/config.js`:

```js
apiBaseUrl: '/api'
```

Los registros de correo enviados a la API se guardan en `server/subscriptions.json`.

## 4. Cómo probar la descarga de PDF

1. Entra a cualquier categoría, por ejemplo **Préstamos Personales**.
2. Escribe un monto en el cuadro (p. ej. `75000`) y, si quieres, tu ingreso mensual.
3. Pulsa **Descargar PDF** (arriba en el formulario o junto a los resultados). Se descarga `tasaclara-prestamos-personales-AAAA-MM-DD.pdf` con fecha y hora, filtros, tabla de resultados y la nota de educación financiera.
4. Marca **Comparar** en 2 a 4 productos, pulsa **Comparar ahora** y luego **Descargar PDF** para el reporte comparativo.

Ninguno de estos pasos pide tu correo. Si la descarga no aparece, revisa que el navegador no esté bloqueando descargas automáticas del sitio.

## 5. Datos reales y actualización automática

| Archivo | Qué contiene |
|---|---|
| `js/data/entities.js` | Entidades reales: nombre, `bcbKey` (nombre en la publicación del BCB), regulador y `website` oficial. `crawl: true` activa la búsqueda de productos nuevos en su web. |
| `js/data/live-data.js` | **Generado automáticamente**: tasas del BCB por entidad, dólar oficial, catálogo de productos encontrados en las webs y novedades. |
| `js/data/products.js` | Arma los productos a partir de lo anterior (crédito de consumo, vivienda, microcrédito, PYME, DPF por plazo, caja de ahorro, tarjetas, seguros, SOAT, pensiones). |
| `scripts/update-data.js` | El actualizador. |

**Ejecutar el actualizador a mano**

```bash
node scripts/update-data.js            # tasas BCB + dólar + productos nuevos en webs oficiales
node scripts/update-data.js --no-crawl # solo tasas y dólar
```

**Dejarlo automático** (elige una):

1. **GitHub Actions + GitHub Pages** (lo que usa la web publicada, ver sección 7).
2. **Tu servidor**: `UPDATE_EVERY_HOURS=12 node server/server.js` ejecuta el actualizador al iniciar y cada 12 horas, y después el validador.
3. **cron**: `0 7,15 * * * cd /ruta/tasaclara && node scripts/update-data.js`.

**Cómo detecta productos nuevos**: lee los enlaces de la web oficial de cada entidad, se queda con los del mismo dominio y los clasifica por palabras clave (`scripts/lib/crawl.js`). La primera revisión sirve de base; desde la segunda, todo enlace de producto que no existía se marca "Nuevo" durante 30 días, aparece en su categoría con el botón "Solicitar" hacia esa página y genera una alerta para quienes siguen la categoría. También avisa cuando la tasa de consumo, vivienda o DPF a 360 días de una entidad cambia 0,25 puntos o más.

**Límites a tener en cuenta**
- Algunas webs bancarias cargan su menú con JavaScript o bloquean robots. Si una entidad no muestra productos detectados, agrega en `entities.js` `productPages: ['https://…/personas/creditos', …]` con sus páginas de listado.
- Las entidades con `website: null` (bancos PYME, EFV, cooperativas e IFD) tienen tasas oficiales, pero su web aún no fue verificada: el botón lleva a ASFI. Completa el dominio oficial para activar "Solicitar".
- Revisa de vez en cuando los productos detectados: la clasificación automática puede equivocarse con algún enlace.
- Si el BCB cambia el formato de su Excel, el actualizador conserva los datos anteriores y avisa en la consola.

## 6. Notas de cálculo

- Créditos: cuota fija (sistema francés) con la tasa efectiva anual convertida a mensual.
- DPF: las tasas del BCB son efectivas anuales, así que la ganancia es `monto × ((1 + tasa)^(días/360) − 1)`, antes de impuestos. Ahorro a 12 meses: `monto × tasa`. Se comprueba con `node scripts/probar-calculos.js`.
- Cuentas de ahorro: capitalización mensual durante 12 meses menos mantenimiento.
- Tasas usadas: efectivas promedio ponderadas del BCB. La cuota no incluye seguros ni otros cargos que sume cada entidad.

Todas las cifras son estimaciones y se rotulan así en la app y en los PDF, con la fuente y la semana del dato.

## 7. Publicación en GitHub Pages, fechas y validación

**Tres flujos de GitHub Actions** (`.github/workflows/`):

| Flujo | Cuándo corre | Qué hace |
|---|---|---|
| `validar.yml` | En cada cambio y antes de cada publicación | Revisa la sintaxis de todo el JavaScript, ejecuta el validador financiero, comprueba el orden de los resultados y prueba la seguridad del servidor local. |
| `actualizar-datos.yml` | 7:00 y 15:00 de Bolivia (11:00 y 19:00 UTC) o a mano | Ejecuta el actualizador, valida contra la versión anterior y **solo si pasa** guarda los datos y llama a la publicación. Si falla, no guarda nada y abre un aviso en *Issues* (etiqueta `falla-automatica`). |
| `publicar.yml` | En cada cambio en `main` y tras cada actualización | Valida, arma la versión de producción (solo archivos públicos), la publica en GitHub Pages y comprueba que la web responde con los datos recién guardados. |

Requisito único en GitHub: **Settings → Pages → Source = GitHub Actions**. Las acciones externas están fijadas por SHA, cada trabajo tiene solo los permisos que necesita y `concurrency` impide dos actualizaciones o publicaciones a la vez.

**Validador financiero** (`node scripts/validate-data.js [--prev anterior.json]`): bloquea tasas imposibles o negativas, datos incompletos, entidades o productos duplicados, menos entidades que antes (error de lectura del Excel), dólar fuera de rango o con un salto mayor a 15 %, tasas que cambian sin publicación nueva y fechas en el futuro. Avisa (sin bloquear) tasas muy altas, saltos de 5 puntos en una semana, tasas de hace más de 21 días y fuentes que llevan días fallando. Los umbrales están en `LIMITS`.

**Fechas**: todo se calcula en hora de Bolivia (UTC-4, `scripts/lib/dates.js`), también en la web aunque el navegador esté en otra zona. `live-data.js` guarda:
- `rates.validFrom` / `rates.validTo`: vigencia de la semana publicada por el BCB.
- `status.sources.{rates,exchange,catalog}`: `checkedAt` (última revisión), `updatedAt` (cuándo llegó un dato nuevo), `lastSuccessAt`, `status` (`ok` o `error`) y el error.

Si una fuente falla (código de salida 2) se conservan sus datos anteriores, pero su estado queda en `error` y la web lo dice en el pie de página y en Alertas («La última revisión de tasas del BCB falló… se muestran los datos anteriores»). Si la semana del BCB tiene más de 21 días, también lo avisa. Así nunca se presentan como recientes datos que no se renovaron.

**Producción y demostración**: `js/config.js` trae `mode: 'produccion'`. En producción no aparecen el botón «Simular un cambio», la vista previa de «Correos que se enviarían» ni las tasas simuladas. Para verlas, abre la web con `?demo=1` (por ejemplo `https://…/index.html?demo=1#alertas`) o pon `mode: 'demo'`. El flujo de publicación se niega a publicar si `config.js` no está en modo producción.

**Alertas por correo (MailerLite)**: completa `mailerlite.accountId`, `formId` y `groups` en `js/config.js` con los datos del formulario incrustado de tu cuenta (un grupo por categoría). Mientras estén vacíos, la web no promete correos: las alertas se ven solo dentro de la web.

**Servidor local seguro** (`server/server.js`): escucha solo en `127.0.0.1` (usa `HOST=0.0.0.0` para exponerlo), sirve únicamente `index.html`, `css/`, `js/`, `vendor/`, `data/` y `audio/` (nunca `.git`, `scripts`, `server` ni `package.json`), limita tamaño y frecuencia de las solicitudes, valida correo y categorías, exige un token para modificar o borrar una suscripción, añade cabeceras de seguridad (CSP, `nosniff`, `X-Frame-Options`), restringe CORS a `ALLOWED_ORIGINS` y no muestra detalles internos en los errores.

## Novedades (diciembre 2026)

- **Tarjetas de crédito y débito** (`js/data/cards.js`): 47 tarjetas de BCP, BISA, BMSC, Ganadero, Económico, Unión, Fortaleza, BancoSol y FIE, copiadas de sus webs o tarifarios oficiales el 07/12/2026. Cada tarjeta guarda su `url` de origen; lo que el banco no publica se muestra como "No publicado". La web del BNB no permite lectura automática y aparece solo con enlace. Para actualizar, revisa cada `url` y cambia los valores y `CHECKED`. El actualizador también detecta páginas nuevas de tarjetas de crédito, débito y prepago.
- **Créditos productivos del Estado** (`js/data/programs.js` → `productive`): Fideicomiso Impulso Productivo (DS 5720), FIREDIN, FOCREA, FOCREMI, garantía FOGACP y los topes de tasa del DS 5776. Se muestran dentro de Préstamos (`#productivos`).
- **Bonos** (`#bonos`): bonos de bancos en colocación según el Reporte de Oportunidades de Inversión de la BBV, prospectos de ASFI y bonos del Estado que se cobran en bancos. Incluye "Descargar PDF".
- **Invertir en la Bolsa** (`#invertir`): enlaces a https://www.bbv.com.bo/ y https://www.facebook.com/BolsaBBV/ (tomado de la web oficial de la BBV).
- **Idiomas** (`js/i18n.js`): selector arriba a la izquierda con Español, Aymara, Quechua y Guaraní. Las traducciones a lenguas originarias son un **borrador** que debe revisar un hablante nativo; la app lo avisa. Para corregirlas, edita el diccionario `D` de ese archivo.
- **Estética**: curvas de animación propias, botones con respuesta al presionar, entradas escalonadas solo al cambiar de página, hover solo con mouse, contraste AA en los botones principales y modo de movimiento reducido.

## Idiomas y audio (diciembre 2026)

- **Traducción de la interfaz:** `js/i18n-ui.js` tiene cada frase en español, aymara, quechua y guaraní (una línea por frase, separadas por `|`), más patrones para textos con números. `js/translate.js` cambia en pantalla todo texto que coincida y lo devuelve al español al volver. Las traducciones son un **borrador** que debe revisar un hablante nativo. Los datos de los bancos (nombres de productos, condiciones) y los textos largos de educación siguen en español.
- **Audio:** el botón con el parlante activa la lectura en voz alta. Con el audio activo, cada opción que tocas (o señalas con mouse o teclado) se lee en el idioma elegido, y al cambiar de página se lee el título.
  - Si existe una grabación en `audio/<idioma>/<id>.mp3`, se usa esa.
  - Si no, se usa la voz del navegador. Casi ningún navegador trae voces en aymara, quechua o guaraní, así que una voz en español lee el texto traducido: sirve de guía, pero no reemplaza a un hablante nativo.
- **Kit de grabación:** `node scripts/audio-kit.js` escribe `audio/frases.csv` (id y texto en los 4 idiomas) y `audio/manifest.json` (grabaciones que ya existen). Graba cada frase, guárdala con el nombre de la columna `archivo_<idioma>` y vuelve a correr el script.
- **Créditos para autos eléctricos o híbridos:** `green.loans` en `js/data/programs.js` (tasa publicada en la web del banco) y `green.reported` (línea confirmada, tasa tomada de redes oficiales o del concesionario, marcada "Por confirmar").
