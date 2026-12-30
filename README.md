# Guía de supervivencia ciudadana en una crisis · web interactiva

Página web estática para civiles en una crisis social o digital. Reúne tres capas de información:

1. **Guía base (guía ciudadana anónima, 2011):** síntesis en español de *«Survival Guide for Citizens in a Revolution»* (atribuida a un colectivo anónimo; v1.0, 15 páginas): preparación, seguridad, emergencias en la calle, robos, checklists y quiz.
2. **Capa de ciberseguridad ciudadana (2026):** recomendaciones de prevención de organismos oficiales (CISA, NIST, ENISA, FBI IC3, NCSC, OWASP, MITRE) con la fuente enlazada en cada tarjeta: contraseñas y 2FA, phishing, deepfakes, filtraciones masivas, ransomware, uso seguro de IA y privacidad del celular.
3. **Apocalipsis cibernético: guía de campo:** escenario extremo de caída de internet, electricidad y pagos, con base en guías oficiales de preparación (Canadian Centre for Cyber Security, Ready.gov/FEMA, CISA) y en análisis de ingenieros y expertos. Incluye citas de Jason Healey, Dmitri Alperovitch y Bruce Schneier. Terminator y Matrix se usan solo como referencia cultural.

La web incluye **modo día / modo noche**, imágenes de fondo decorativas por sección, buscador, checklists con progreso guardado, **diario de supervivencia** con exportación a `.txt`, **hobbies para los tiempos muertos**, quiz de 8 preguntas, bibliografía separada por tipo de fuente y **funcionamiento offline / instalable como app (PWA)**.

> **Demo:** la web publicada en GitHub Pages está en
> **https://martnmartnez14.github.io/guia-supervivencia-ciudadana/**

---

## Contenido de la web

| Sección | Qué encontrarás |
|---|---|
| Inicio | Presentación, buscador de consejos y acceso rápido |
| No apagues tu cerebro | Principios antes de cualquier decisión |
| Señales tempranas | Indicadores de una crisis en gestación |
| Preparación en casa | Comida, agua, reunión familiar, caja de evacuación, botiquín |
| Estrategias y seguridad | Escuadrones, comunicaciones, movilidad, documentar |
| Emergencias en la calle | Pestañas por situación: calle, agentes químicos, proyectiles de goma, disparos, multitudes, robos y riesgo personal |
| **Ciberseguridad ciudadana** | **Prevención digital con fuentes oficiales enlazadas** |
| **Apocalipsis cibernético** | **Guía de campo para caídas prolongadas de servicios, con fuentes oficiales y de expertos** |
| **Tiempo libre** | **Diario de supervivencia (se guarda en el navegador) y hobbies para la espera** |
| Checklists esenciales | Listas con progreso guardado en el navegador |
| Quiz | 8 preguntas con explicación y fuente |
| Fuentes | Bibliografía separada: guía base 2011, ciberseguridad, escenario ciberapocalíptico y bienestar |

### Funciones

- **Buscador** de consejos en tiempo real (sin acentos, insensible a mayúsculas).
- **Checklists** con progreso persistente en `localStorage` (clave `anon-checklists-v1`), incluidas las categorías **Seguridad digital**, **Kit ciberapocalipsis** y **Tiempo libre**.
- **Diario de supervivencia**: entradas con fecha y hora guardadas en `localStorage` (`anon-diario-v1`); permite borrar entradas, exportar todo a `diario-de-supervivencia.txt`, pedir una pregunta disparadora y guardar con `Ctrl/Cmd + Enter`.
- **Hobbies para la espera**: ideas para la cabeza, las manos, el cuerpo, la calma y los chicos, con fuentes de organismos de salud.
- **Modo offline / PWA**: `manifest.webmanifest` + `sw.js` cachean la página y las imágenes; se puede instalar como app en PC y en el celular y abrir sin conexión. Botón «Instalar app» cuando el navegador lo permite y aviso cuando no hay conexión.
- **Quiz** de 8 preguntas con corrección y explicación.
- **Modo noche / modo día** con botón en la navegación; recuerda la preferencia en `localStorage` (`anon-theme`) y, si no hay preferencia guardada, respeta `prefers-color-scheme`.
- **Imágenes de fondo** decorativas por sección (principios, señales, ciberseguridad y apocalipsis), con opacidad y máscaras para no afectar la lectura.
- **Pestañas accesibles** (teclado: flechas, Home/End), enlace «Saltar al contenido», foco visible y soporte de `prefers-reduced-motion`.
- **Botón para pausar animaciones** y preferencia recordada.
- **Sin dependencias**: no usa frameworks, CDN, fuentes remotas, analytics ni cookies. Los enlaces externos solo se abren cuando la persona los toca.

---

## Estructura del repositorio

```
.
├── index.html                 # Toda la web: HTML, CSS y JavaScript en un solo archivo
├── manifest.webmanifest       # Datos de la app instalable (nombre, íconos, colores)
├── sw.js                      # Service worker: caché offline de la página y las imágenes
├── assets/
│   ├── fondos/                # Imágenes de fondo optimizadas (WebP)
│   │   ├── crisis-mapa.webp
│   │   ├── matrix-codigo.webp
│   │   ├── romper-cadenas.webp
│   │   ├── terminator-ejercito.webp
│   │   └── terminator-rostro.webp
│   └── icons/                 # Íconos de la app (PNG)
│       ├── icon-192.png
│       └── icon-512.png
├── README.md                  # Este documento
└── .gitignore                 # Ignora archivos temporales y las capturas originales
```

No hay paso de build ni `package.json`: lo que ves en `index.html` más `assets/`, `manifest.webmanifest` y `sw.js` es lo que se publica. La carpeta `fondos e imagenes para fondear/` contiene las capturas originales de trabajo; no se publica y está ignorada por Git.

---

## Cómo verla en local

Abrí `index.html` directamente en el navegador, o levantá un servidor local:

```bash
python3 -m http.server 8000
# luego abrí http://localhost:8000
```

---

## Modo offline y PWA

La web se puede usar sin conexión de tres maneras:

1. **Instalarla como app (recomendado):** en Chrome o Edge de PC, tocá el ícono de instalar en la barra de direcciones; en Android, «Instalar app» o «Agregar a pantalla de inicio»; en iPhone, Compartir → «Agregar a pantalla de inicio». Cuando el navegador lo permite, aparece el botón **Instalar app** en el pie de la página.
2. **Service worker:** al abrir la página publicada (HTTPS, como GitHub Pages) se cachean `index.html`, `manifest.webmanifest`, las imágenes de fondo y los íconos. Después de esa primera visita, la web abre sin internet. Si el navegador pierde la conexión, el pie muestra el aviso «Sin conexión: estás viendo la copia guardada».
3. **Copia local:** cloná o descargá el repositorio y abrí `index.html`; funciona con `file://` (el service worker no se registra en `file://`, pero los archivos ya están en tu equipo).

Notas:

- El service worker solo guarda recursos del mismo origen; no descarga nada de terceros.
- Al modificar `index.html` o `assets/`, subí la versión de `CACHE` en `sw.js` (`guia-crisis-v1` → `guia-crisis-v2`) para que los navegadores actualicen la copia.
- El diario y los checklists se guardan por navegador; si instalás la app, usan el almacenamiento de la app instalada.

---

## Cómo publicarla en GitHub Pages

1. Creá un repositorio nuevo en GitHub (por ejemplo `guia-supervivencia-ciudadana`), público.
2. Desde la carpeta del proyecto:

   ```bash
   git init
   git add .
   git commit -m "Publicar guía de supervivencia ciudadana"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/NOMBRE-DEL-REPO.git
   git push -u origin main
   ```

3. En GitHub: **Settings → Pages → Build and deployment**.
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` · carpeta `/ (root)`
   - **Save**
4. En uno o dos minutos la web queda publicada en
   `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
5. Para actualizarla, alcanza con editar `index.html` (o las imágenes) y volver a hacer `git push` a `main`.

> No hace falta `.nojekyll` ni workflow de Actions: es HTML estático en la raíz.
> Si más adelante agregás archivos que empiecen con `_`, creá un archivo vacío `.nojekyll`.

---

## Fuentes

### Fuente base

- **Guía ciudadana anónima — *Survival Guide for Citizens in a Revolution*** (atribuida a un colectivo anónimo), versión 1.0 (15 páginas, febrero de 2011). Documento anónimo y colaborativo. Las referencias que citaba el PDF original están listadas dentro de la web (sección «De dónde sale esto»), con la advertencia de que muchos enlaces de 2011 pueden estar caídos.

### Fuentes oficiales de ciberseguridad (consulta: diciembre de 2026)

| Organismo | Documento |
|---|---|
| CISA (EE. UU.) | [Secure Our World](https://www.cisa.gov/secure-our-world/use-strong-passwords): contraseñas seguras, MFA, phishing y actualizaciones |
| CISA, NSA, FBI y MS-ISAC | [Phishing Guidance: Stopping the Attack Cycle at Phase One](https://www.cisa.gov/resources-tools/resources/phishing-guidance-stopping-attack-cycle-phase-one) (2023) |
| CISA | [#StopRansomware Guide](https://www.cisa.gov/stopransomware/ransomware-guide) (2023) |
| NIST (EE. UU.) | [SP 800-63B: Digital Identity Guidelines — Authentication and Authenticator Management](https://pages.nist.gov/800-63-4/sp800-63b.html) |
| ENISA (Unión Europea) | [Threat Landscape 2026](https://www.enisa.europa.eu/publications/enisa-threat-landscape-2026) (septiembre de 2026) |
| FBI IC3 (EE. UU.) | [Suplantación con mensajes y voces generadas por IA](https://www.ic3.gov/PSA/2025/PSA250515/) (mayo de 2025) y [actualización](https://www.ic3.gov/PSA/2025/PSA251219) (diciembre de 2025) |
| OWASP | [Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) (2025) |
| NIST (EE. UU.) | [AI 100-2e2025: Adversarial Machine Learning — Taxonomy and Terminology](https://csrc.nist.gov/pubs/ai/100/2/e2025/final) (marzo de 2025) |
| MITRE | [ATLAS: Adversarial Threat Landscape for AI Systems](https://atlas.mitre.org/) |
| CISA y NCSC (EE. UU. y Reino Unido) | [Guidelines for Secure AI System Development](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development) (2023) |
| Have I Been Pwned (Troy Hunt) | [haveibeenpwned.com](https://haveibeenpwned.com/) — fuente experta independiente |

### Fuentes del escenario ciberapocalíptico (consulta: diciembre de 2026)

| Organismo / autor | Documento |
|---|---|
| Canadian Centre for Cyber Security (Gobierno de Canadá) | [Preparing for a digital disruption (ITSAP.10.009)](https://www.cyber.gc.ca/en/guidance/preparing-digital-disruption-itsap10009) (diciembre de 2026) |
| Ready.gov (FEMA / DHS, EE. UU.) | [Cybersecurity](https://www.ready.gov/cybersecurity) y [Build A Kit](https://www.ready.gov/build-a-kit) (2026) |
| CISA (EE. UU.) | [NIAC · Surviving a Catastrophic Power Outage](https://www.cisa.gov/resources-tools/resources/niac-catastrophic-power-outage-study) (2020) y [Ten Steps of Resilient Power](https://www.cisa.gov/resources-tools/resources/ten-steps-resilient-power) (2024) |
| BBC Future (Thomas Germain) | [«The AI “hackpocalypse” is coming for you — here's how to get ready»](https://www.bbc.com/future/article/20261209-the-ai-hackpocalypse-is-coming-heres-how-to-get-ready) (10 de diciembre de 2026), con declaraciones de Jason Healey, Dmitri Alperovitch y Bruce Schneier |
| Engineered Preparedness (Daniel MacLeod) | [«The grid runs on software now»](https://engineeredprep.com/articles/cyberattack-on-infrastructure-an-outage-from-a-keyboard) (1 de abril de 2026) |
| N.C. Cooperative Extension (NC State University) | [«Digital Disruption: A Practical Guide»](https://cherokee.ces.ncsu.edu/news/digital-disruption-a-practical-guide) (24 de julio de 2026) |

### Fuentes de bienestar y tiempo libre (consulta: diciembre de 2026)

| Organismo | Documento |
|---|---|
| Organización Mundial de la Salud (OMS) | [Doing What Matters in Times of Stress: An Illustrated Guide](https://www.who.int/publications/i/item/9789240003927) (2020) |
| NHS (Reino Unido) | [5 steps to mental wellbeing](https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/five-steps-to-mental-wellbeing/) |
| U.S. Department of Veterans Affairs (PTSD) | [Self-Care After Disaster Events](https://www.ptsd.va.gov/disaster_events/for_everyone/selfcare_after_disaster.asp) |
| Ready.gov (FEMA / DHS, EE. UU.) | [Coping with Disaster](https://www.ready.gov/coping-disaster) (2026) |

Los documentos oficiales están en inglés; la web ofrece una síntesis en español y enlaza al original. Si hay diferencias, vale el documento oficial. Al actualizar una fuente, cambiá también la fecha de consulta en las secciones correspondientes y en **Fuentes**.

---

## Privacidad y datos

- Las tildes de los checklists, las entradas del diario y la preferencia de tema se guardan **solo en el navegador** de quien visita la página (`localStorage`). No se envían a ningún servidor.
- No hay cookies, analytics, píxeles de seguimiento ni pedidos de red al cargar la página. El service worker solo cachea archivos propios del sitio.
- El diario se exporta como archivo local (`diario-de-supervivencia.txt`) generado en el navegador; no pasa por ningún servidor.
- Los enlaces a fuentes externas se abren en pestaña nueva con `rel="noopener noreferrer"` únicamente si la persona hace clic.
- Las plantillas y datos de ejemplo son ficticios; no hay datos personales reales en el repositorio.

---

## Aviso importante (y una sonrisa)

Este proyecto nació del entusiasmo, del hobby y de las ganas de aprender: es una pieza de **entretenimiento y divulgación amateur**, no un manual de defensa civil ni una promesa de salvación. Conviene leerlo con la misma curiosidad con que se hojea una novela de ciencia ficción y no tomarse demasiado en serio sus advertencias.

¿Que si todo esto es pura ciencia ficción? Digamos que la parte de los robots hostiles, Matrix y el apocalipsis cibernético pertenece, efectivamente, al terreno de la ficción y del humor: no hay evidencia de que vayamos a ser perseguidos por androides. La parte de los apagones, el phishing y los respaldos, en cambio, es bastante terrenal y está citada con fuentes oficiales para quien quiera profundizar. Ante una emergencia real, siempre tienen la última palabra los servicios locales y las autoridades de tu país. :)

---

## Licencia

Todavía no se definió una licencia para el repositorio. Si querés que otras personas puedan reutilizar y adaptar el contenido, una opción habitual es **CC BY-SA 4.0** para los textos y **MIT** para el código. Hasta que se añada un archivo `LICENSE`, el contenido queda «todos los derechos reservados».

---

## Créditos

Hecho por **Polita Digital** · 2026. HTML, CSS y JavaScript en un solo archivo, sin dependencias externas.

Las imágenes de fondo provienen de las capturas aportadas por el autor del repositorio (recortadas y optimizadas a WebP). Se descartaron las que tenían marcas de agua visibles. Antes de publicar el repositorio, conviene confirmar que se cuenta con permiso para usar cada imagen o reemplazarlas por capturas propias.
