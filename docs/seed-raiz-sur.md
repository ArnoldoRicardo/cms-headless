# Seed Data — Tenant "Raíz Sur"

Contenido actual del sitio raizsur.org extraído para carga inicial en Payload CMS. Este archivo sirve como referencia para el script de seed que poblará la base de datos del primer tenant.

---

## Tenant

| Campo | Valor |
|:---|:---|
| `name` | Raíz Sur |
| `slug` | `raiz-sur` |
| `domain` | `raizsur.org` |
| `siteUrl` | `https://raizsur.org` |
| `deployWebhookUrl` | (configurar al desplegar) |

---

## SiteConfig (Global)

| Campo | Valor |
|:---|:---|
| `siteName` | Raíz Sur |
| `tagline` | Cultura, territorio y tecnología para construir futuros más justos. |
| `logo` | `/images/logo-raizsur.svg` |
| `favicon` | `/favicon.svg` |
| `primaryColor` | `#C45A3C` (terracotta) |
| `secondaryColor` | `#2A5C5A` (teal) |
| `footerText` | © 2026 Raíz Sur. Todos los derechos reservados. |

---

## Nodos (6 registros)

### 1. Vida comunitaria y cuidados

| Campo | Valor |
|:---|:---|
| `name` | Vida comunitaria y cuidados |
| `slug` | `vida-comunitaria` |
| `icon` | `/images/nodos/vida-comunitaria.svg` |
| `description` | Acompañamos comunidades, barrios y personas en movilidad a través de procesos de memoria, escucha, mediación y cuidado mutuo. Este nodo impulsa iniciativas que tejen vínculos, resignifican espacios y fortalecen la participación colectiva como base para construir territorios más habitables y en paz. |
| `order` | 1 |

### 2. Alimentación, territorio y soberanía alimentaria

| Campo | Valor |
|:---|:---|
| `name` | Alimentación, territorio y soberanía alimentaria |
| `slug` | `alimentacion-soberania` |
| `icon` | `/images/nodos/alimentacion.svg` |
| `description` | Entendemos la alimentación como un acto cultural, político y territorial. Este nodo vincula comida, memoria, territorio y economías locales mediante recetarios, bazares agroecológicos, procesos comunitarios y alianzas con productoras y productores. |
| `order` | 2 |

### 3. Justicia climática y ecologías culturales

| Campo | Valor |
|:---|:---|
| `name` | Justicia climática y ecologías culturales |
| `slug` | `justicia-climatica` |
| `icon` | `/images/nodos/justicia-climatica.svg` |
| `description` | Asumimos la crisis climática como un desafío también cultural. Este nodo articula proyectos ecofeministas, jardines, polinizadores, pedagogías ambientales y narrativas territoriales que ponen la vida al centro. |
| `order` | 3 |

### 4. Innovación tecnológica y cultura digital

| Campo | Valor |
|:---|:---|
| `name` | Innovación tecnológica y cultura digital |
| `slug` | `innovacion-tech` |
| `icon` | `/images/nodos/innovacion-tech.svg` |
| `description` | La tecnología es una herramienta de inclusión, documentación, creación y articulación. Este nodo impulsa plataformas, proyectos digitales, festivales, archivos y metodologías que conectan cultura y tecnología desde una mirada crítica. |
| `order` | 4 |

### 5. Prácticas creativas y artísticas

| Campo | Valor |
|:---|:---|
| `name` | Prácticas creativas y artísticas |
| `slug` | `practicas-creativas` |
| `icon` | `/images/nodos/practicas-creativas.svg` |
| `description` | El arte atraviesa todo lo que hacemos. Este nodo impulsa talleres, laboratorios, residencias, curadurías y procesos de creación colectiva que permiten imaginar, narrar y transformar la realidad desde la potencia simbólica. |
| `order` | 5 |

### 6. Políticas culturales y derechos culturales

| Campo | Valor |
|:---|:---|
| `name` | Políticas culturales y derechos culturales |
| `slug` | `politicas-culturales` |
| `icon` | `/images/nodos/politicas-culturales.svg` |
| `description` | La cultura también se defiende en el espacio público. Este nodo promueve procesos de formación, investigación, incidencia y diálogo en torno a políticas culturales, legislación y derechos culturales, con perspectiva feminista y territorial. |
| `order` | 6 |

---

## Pages — Bloques de sección

### Hero

| Campo | Valor |
|:---|:---|
| `title` | Cultura, territorio y tecnología para construir futuros más justos. |
| `subtitle` | Raíz Sur es una plataforma situada en el sur de México que articula arte, comunidad e innovación crítica para impulsar proyectos con enfoque feminista e impacto social. |
| `backgroundImage` | `/images/hero/hero-bg.webp` |
| `ctaText` | Explora nuestros proyectos |
| `ctaLink` | `#proyectos` |

### About

| Campo | Valor |
|:---|:---|
| `heading` | Acerca de Raíz Sur |
| `body` | Raíz Sur es una plataforma de cultura desde el territorio que articula arte, comunidad y tecnología para impulsar proyectos con enfoque feminista e impacto social. Desde el sur de México, diseñamos y acompañamos procesos que conectan memoria, justicia climática, soberanía alimentaria, derechos culturales e innovación crítica, fortaleciendo vínculos, capacidades y redes en el territorio. |
| `quote` | Cultura, territorio y comunidad para construir futuros más justos. |
| `photo` | `/images/solmarena-torres.webp` |
| `personName` | Solmarena Torres Aguilar |
| `personRole` | Fundadora, gestora cultural y creadora interdisciplinaria |
| `personBio` | Gestora cultural y creadora interdisciplinaria con experiencia en proyectos culturales, comunitarios y de base territorial en México y Sudamérica. Su trabajo articula memoria, territorio, justicia climática, soberanía alimentaria y creación colectiva desde una perspectiva feminista y de impacto social. |
| `redesAlianzas` | Nuestro trabajo se teje en diálogo con comunidades, colectivas, instituciones, organizaciones y agentes culturales que hacen posible procesos situados, colaborativos y con impacto en el territorio. |

### Contact

| Campo | Valor |
|:---|:---|
| `heading` | Hablemos |
| `body` | Si quieres colaborar con Raíz Sur, impulsar un proyecto, abrir una alianza o sumar tu espacio a uno de nuestros procesos, conversemos. |
| `whatsappNumber` | `529612203998` |
| `whatsappMessage` | (default) |
| `email` | (no configurado actualmente) |
| `location` | Tuxtla Gutiérrez, Chiapas, México |
| `socialLinks` | `[{ platform: "instagram", url: "https://www.instagram.com/raizsur.cultura/" }, { platform: "facebook", url: "https://www.facebook.com/raizsurcultura" }]` |

### Resources

| Campo | Valor |
|:---|:---|
| `heading` | Recursos |
| `description` | Herramientas, catálogos y materiales abiertos para compartir aprendizajes y fortalecer procesos colectivos. |
| `items` | (ver tabla abajo) |

#### Items de Resources

| title | description | location | link | image | nodos |
|:---|:---|:---|:---|:---|:---|
| Red Viva de Jardines | Plataforma vinculada a Polinizadoras del Barrio para documentar, conectar y dar seguimiento a la red de jardines, aprendizajes y procesos comunitarios del proyecto. | Tuxtla Gutiérrez, Chiapas · 2026 | https://red-viva-jardines.vercel.app | `/images/polinizadoras/polinizadoras2.webp` | justicia-climatica, innovacion-tech |
| Recetario de Polinizadoras 2025 | Recetario comunitario derivado de Polinizadoras del Barrio que reúne recetas, saberes y memorias sobre alimentación, cuidado y vida colectiva en el territorio. | Tuxtla Gutiérrez, Chiapas · 2025 | https://drive.google.com/file/d/16cgiqt5MjVBVkXGsnVatJM6Q3qXf0M-B/view?usp=sharing | `/images/polinizadoras/polinizadoras6.webp` | alimentacion-soberania, vida-comunitaria |

---

## Convocatorias (1 registro)

### Polinizadoras del Barrio

| Campo | Valor |
|:---|:---|
| `title` | Polinizadoras del Barrio |
| `slug` | `polinizadoras-del-barrio` |
| `description` | Convocatoria abierta! Red viva de jardines y justicia climática desde lo cotidiano. Participa en Polinizadoras del Barrio. |
| `image` | `/images/convocatorias/polinizadoras-barrio.webp` |
| `externalLink` | https://drive.google.com/file/d/17aIts8NwpTGWRFqI-U5PfsNb9fPMB54j/view?usp=sharing |
| `status` | `abierta` |
| `deadline` | (no especificada) |

---

## Proyectos (6 registros)

### 1. Grabado Vivo

| Campo | Valor |
|:---|:---|
| `title` | Grabado Vivo |
| `slug` | `grabado-vivo` |
| `description` | Proceso de creación gráfica y acompañamiento comunitario que activa memoria, expresión y cuidado a través de prácticas artísticas colectivas con mujeres, niñas y adolescentes. |
| `longDescription` | Grabado Vivo es un proyecto de intervención cultural comunitaria que utiliza el grabado y el estampado como herramientas de expresión, cuidado y construcción simbólica de paz. Se desarrolla con mujeres, adolescentes y niñas en situación de resguardo, generando espacios de creación colectiva y resignificación del territorio habitado. |
| `location` | Tuxtla Gutiérrez, Chiapas |
| `year` | 2025 |
| `status` | `activo` |
| `nodos` | `practicas-creativas`, `vida-comunitaria`, `politicas-culturales` |
| `image` | `/images/grabado-vivo/grabadovivo1.webp` |
| `gallery` | `grabadovivo2.webp`, `grabadovivo3.webp`, `grabadovivo4.webp`, `grabadovivo5.webp`, `grabadovivo6.webp` |
| `queBusca` | Abrir espacios de creación artística accesibles y colectivos. / Fortalecer la expresión simbólica y el cuidado en contextos de resguardo. / Resignificar el espacio a través de la creación colectiva. / Construir narrativas visuales centradas en la vida, el cuidado y la comunidad. / Generar vínculos entre el proceso interno y el entorno social. |
| `queActiva` | Talleres de grabado y estampado con mujeres, adolescentes y niñas. / Producción de piezas gráficas individuales y colectivas. / Circulación de piezas en otros espacios culturales de la ciudad. |
| `textoNarrativo` | Grabado Vivo parte de entender el arte como una práctica social vinculada a la vida cotidiana. En contextos de resguardo, el grabado se convierte en una herramienta para reconstruir vínculos, afirmar la identidad y generar espacios de pertenencia. El proyecto no se centra en el dolor, sino en aquello que sostiene: la calma, la fuerza, la protección y la posibilidad de habitar el presente desde lo colectivo. |
| `recursosVinculados` | Archivo gráfico del proceso / Memoria visual / Piezas impresas y materiales derivados |
| `aliadas` | DIF Estatal · ITAC |
| `llamadoFinal` | Si quieres colaborar, acompañar una nueva edición o abrir una alianza en torno a arte, cuidado y comunidad, hablemos. |

### 2. Laboratorios para Habitar la Cultura

| Campo | Valor |
|:---|:---|
| `title` | Laboratorios para Habitar la Cultura |
| `slug` | `laboratorios-habitar-cultura` |
| `description` | Espacios de formación, reflexión crítica y acción colectiva sobre gestión cultural, memoria, territorio, derechos culturales y mediación comunitaria. |
| `longDescription` | Laboratorios para Habitar la Cultura es una serie de espacios de formación, reflexión crítica y acción colectiva sobre gestión cultural, memoria, territorio, derechos culturales y mediación comunitaria desde una perspectiva feminista y situada. |
| `location` | Chiapas y colaboraciones en red |
| `year` | 2025–2026 |
| `status` | `activo` |
| `nodos` | `politicas-culturales`, `vida-comunitaria`, `practicas-creativas` |
| `image` | `/images/habitar/habitar4.webp` |
| `gallery` | `habitar.webp`, `habitar1.webp`, `habitar2.webp`, `habitar5.webp` |
| `queBusca` | Abrir espacios de formación crítica sobre cultura, territorio y políticas culturales. / Compartir herramientas metodológicas para la mediación, la gestión y la acción colectiva. / Fortalecer capacidades de agentes culturales, comunidades, colectivas e instituciones. / Impulsar procesos de reflexión situada que conecten teoría, práctica y territorio. |
| `queActiva` | Talleres, laboratorios y encuentros formativos. / Producción de metodologías, materiales pedagógicos y herramientas compartibles. / Cruce entre formación, incidencia, memoria y prácticas culturales comunitarias. / Posibilidad de articulación en red entre participantes, iniciativas y territorios. |
| `textoNarrativo` | Los Laboratorios para Habitar la Cultura surgen de la necesidad de pensar la gestión cultural más allá de la administración de actividades. Son espacios para preguntarnos cómo habitamos la cultura, cómo se cruza con el territorio, con los derechos, con la memoria y con los cuidados. Desde ahí, buscan abrir herramientas críticas y prácticas para acompañar procesos más conscientes, más situados y más transformadores. |
| `recursosVinculados` | Cartas descriptivas / Materiales metodológicos / Convocatorias / Memorias de laboratorio |
| `aliadas` | Por definir según cada edición, sede o alianza. |
| `llamadoFinal` | Si te interesa llevar un laboratorio a tu espacio o construir una edición en alianza, conversemos. |

### 3. Metadatos

| Campo | Valor |
|:---|:---|
| `title` | Metadatos |
| `slug` | `metadatos` |
| `description` | Plataforma de cruce entre arte, tecnología, territorio y cultura digital desde el sur. |
| `longDescription` | Metadatos es una plataforma de arte, tecnología, territorio y cultura digital nacida en Chiapas, actualmente en proceso de reactivación. Surge como un espacio para el encuentro, la experimentación y la reflexión crítica en torno al arte digital, el post-internet, la música 8 bits y otras prácticas contemporáneas situadas en el sur. |
| `location` | Tuxtla Gutiérrez, Chiapas / Sur de México |
| `year` | 2016–2019 · Reactivación 2026 |
| `status` | `en-reactivacion` |
| `nodos` | `innovacion-tech`, `practicas-creativas` |
| `image` | `/images/metadatos/metadatos.webp` |
| `gallery` | `metadatos2.webp`, `metadatos3.webp`, `metadatos4.webp` |
| `queBusca` | Reactivar una plataforma de cruce entre arte, tecnología y territorio desde el sur de México. / Abrir espacios de encuentro, formación, exhibición y experimentación en torno a la cultura digital y las prácticas contemporáneas. / Conectar creadoras, creadores, públicos y agentes culturales en torno a nuevos lenguajes artísticos. / Fortalecer una comunidad interesada en los cruces entre innovación crítica, arte y contexto local. |
| `queActiva` | Reactivación conceptual y programática del proyecto. / Diseño de nuevas ediciones, formatos y líneas de trabajo. / Posible desarrollo de encuentros, actividades, archivo y materiales derivados. / Articulación de redes entre artistas, gestoras, iniciativas y espacios culturales. |
| `textoNarrativo` | Metadatos nació como un festival de arte digital y post-internet en Tuxtla Gutiérrez, abriendo una conversación poco común en el contexto local sobre creación contemporánea, cultura digital y nuevos lenguajes artísticos. Su trayectoria previa incluyó actividades, exhibiciones, conversatorios, talleres e intervenciones en distintos espacios de la ciudad, con una primera edición en 2016, una segunda etapa proyectada en 2017 y actividades musicales de formato más pequeño en 2018. Hoy se plantea como una plataforma en reactivación que busca retomar ese impulso desde una visión más madura, crítica y situada. |
| `recursosVinculados` | Archivo de ediciones y actividades previas / Memorias, registros y materiales visuales / Convocatorias y publicaciones futuras |
| `aliadas` | Format.Df, Tequio Creación Colectiva, La Botika, PigoStudios, Museo de la Ciudad Tuxtla Gutiérrez, Artes UNICACH, Universidad del Sur, CONECULTA Chiapas y otras redes aliadas. |
| `llamadoFinal` | Si quieres colaborar en la reactivación de Metadatos o abrir una conversación entre arte, tecnología y territorio, hablemos. |

### 4. Polinizadoras del Barrio

| Campo | Valor |
|:---|:---|
| `title` | Polinizadoras del Barrio |
| `slug` | `polinizadoras-del-barrio` |
| `description` | Proyecto de justicia climática desde lo cotidiano que impulsa una red viva de jardines comunitarios, vinculando biodiversidad, cuidado, aprendizaje colectivo y participación territorial desde una mirada ecofeminista. |
| `longDescription` | Polinizadoras del Barrio es un proyecto de justicia climática desde lo cotidiano que impulsa una red viva de jardines comunitarios y procesos de aprendizaje territorial. Vincula biodiversidad, cuidado, participación comunitaria, alimentación y cultura desde una mirada ecofeminista situada. |
| `location` | Tuxtla Gutiérrez, Chiapas |
| `year` | 2025–2026 |
| `status` | `activo` |
| `nodos` | `justicia-climatica`, `vida-comunitaria`, `alimentacion-soberania` |
| `image` | `/images/polinizadoras/polinizadoras.webp` |
| `gallery` | `polinizadoras2.webp`, `polinizadoras3.webp`, `polinizadoras4.webp`, `polinizadoras6.webp` |
| `queBusca` | Fortalecer una red de jardines comunitarios como espacios de cuidado, aprendizaje y organización. / Vincular cultura, biodiversidad y justicia climática a partir de prácticas cotidianas y territoriales. / Activar procesos colectivos que fortalezcan la participación comunitaria y el arraigo barrial. / Generar herramientas, metodologías y materiales que puedan compartirse y replicarse. |
| `queActiva` | Creación y acompañamiento de jardines comunitarios. / Procesos de formación y encuentro entre participantes, vecinas y colaboradoras. / Producción de recursos derivados, como el Recetario de Polinizadoras 2025 y la plataforma Red Viva de Jardines. / Documentación de aprendizajes, vínculos y saberes que nacen del trabajo cotidiano en el territorio. |
| `textoNarrativo` | Este proyecto parte de la convicción de que la acción climática también se construye desde prácticas pequeñas, sostenidas y colectivas. Polinizadoras del Barrio entiende el jardín no solo como espacio verde, sino como punto de encuentro entre cuidado, memoria, biodiversidad, alimentación y comunidad. Desde ahí, el proyecto impulsa una red viva que siembra vínculos y fortalece formas más habitables de vivir el territorio. |
| `recursosVinculados` | Red Viva de Jardines / Recetario de Polinizadoras 2025 |
| `aliadas` | British Council, HSBC, FONCENT, Suelo Vivo, Polinizadores Urbanos |
| `llamadoFinal` | Si quieres conocer más, colaborar o sumar una alianza en torno a jardines, cuidados y justicia climática, conversemos. |

### 5. Re:

| Campo | Valor |
|:---|:---|
| `title` | Re: |
| `slug` | `re` |
| `description` | Proyecto de diseño y circulación de piezas impresas y colaborativas que vincula arte, producción local y apoyo a causas sociales, explorando formas de sostenibilidad económica con sentido comunitario. |
| `longDescription` | Re: es una línea de creación y producción colaborativa que vincula diseño, gráfica y circulación de piezas impresas con sentido comunitario y artístico. A través de objetos, colecciones y colaboraciones, explora formas de sostenibilidad cultural desde la práctica creativa. |
| `location` | Chiapas |
| `year` | 2025–2026 |
| `status` | `fase-inicial` |
| `nodos` | `practicas-creativas` |
| `image` | `/images/grabado-vivo/grabadovivo6.webp` |
| `queBusca` | Explorar formatos de creación y circulación material vinculados con arte y colaboración. / Generar piezas impresas y objetos con narrativa propia. / Construir una línea de sostenibilidad cultural dentro del ecosistema de Raíz Sur. / Abrir colaboraciones con artistas, talleres y causas afines. |
| `queActiva` | Producción y circulación de playeras y piezas impresas. / Participación en bazares y espacios de venta cultural. / Desarrollo de una identidad propia dentro del ecosistema de Raíz Sur. / Exploración de futuras colecciones y colaboraciones. |
| `textoNarrativo` | Re: surge del interés por explorar otras formas de circulación para el arte y la creación colectiva. Más que una línea de productos, es un espacio para pensar cómo los objetos y las piezas impresas pueden activar conversaciones, sostener procesos creativos y abrir otras formas de vínculo entre práctica artística, economía cultural y comunidad. |
| `aliadas` | Por definir según artistas, talleres y causas vinculadas. |
| `llamadoFinal` | Si quieres colaborar en una colección, proponer una alianza o sumar una pieza a circulación, escríbenos. |

### 6. Recetas al Vuelo

| Campo | Valor |
|:---|:---|
| `title` | Recetas al Vuelo |
| `slug` | `recetas-al-vuelo` |
| `description` | Proyecto que cruza migración, memoria, cocina y narrativas comunitarias para resguardar saberes, afectos y relatos como archivo vivo. |
| `longDescription` | Recetas al Vuelo es un proyecto en desarrollo que cruza migración, memoria, cocina y narrativas comunitarias para resguardar saberes, afectos y relatos como archivo vivo. A través de recetas, conversaciones y procesos colectivos, propone explorar lo que viaja con las personas y permanece en la memoria. |
| `location` | Chiapas / Sur de México |
| `year` | 2025–2026 |
| `status` | `en-desarrollo` |
| `nodos` | `alimentacion-soberania`, `vida-comunitaria` |
| `image` | `/images/recetas/recetasalvuelo.webp` |
| `queBusca` | Resguardar memorias, recetas y relatos vinculados con la movilidad humana. / Entender la cocina como espacio de cuidado, identidad, territorio y transmisión cultural. / Construir un archivo vivo que conecte alimentación, memoria y comunidad. / Desarrollar procesos, materiales y publicaciones que fortalezcan vínculos y memoria colectiva. |
| `queActiva` | Investigación y diseño conceptual del proyecto. / Desarrollo de una metodología de trabajo vinculada a memoria, cocina y territorio. / Posible recopilación de recetas, relatos y materiales visuales. / Proyección de recetarios, archivos, talleres y laboratorios asociados. |
| `textoNarrativo` | Recetas al Vuelo parte de una pregunta sencilla y profunda: qué llevamos con nosotras cuando nos movemos. En esa búsqueda, la cocina aparece como archivo afectivo, territorio portátil y espacio de cuidado. El proyecto se encuentra en desarrollo como una línea de trabajo que busca reunir recetas, historias y memorias para construir un archivo vivo donde la alimentación también se entienda como identidad, vínculo y resistencia. |
| `recursosVinculados` | Recetarios en desarrollo / Archivo de relatos y memorias / Materiales pedagógicos y visuales / Posibles laboratorios y convocatorias asociadas |
| `aliadas` | Por definir según las fases y territorios de implementación. |
| `llamadoFinal` | Si quieres sumar una colaboración, compartir una memoria culinaria o abrir un proceso vinculado a migración, cocina y territorio, hablemos. |

---

## Media (archivos a subir)

Todos los archivos de `public/images/` deben subirse a la colección Media en S3/R2, organizados bajo el prefix `/raiz-sur/`.

| Carpeta origen | Cantidad | Descripción |
|:---|:---|:---|
| `images/grabado-vivo/` | 6 webp | Fotos del proyecto Grabado Vivo |
| `images/habitar/` | 5 webp | Fotos de Laboratorios para Habitar la Cultura |
| `images/metadatos/` | 4 webp | Fotos de Metadatos |
| `images/polinizadoras/` | 5 webp | Fotos de Polinizadoras del Barrio |
| `images/recetas/` | 1 webp | Foto de Recetas al Vuelo |
| `images/convocatorias/` | 1 webp | Imagen de convocatoria |
| `images/hero/` | 1 webp | Background del hero |
| `images/nodos/` | 6 svg | Íconos de los nodos |
| `images/` | 2 archivos | Logo SVG + foto Solmarena |
| `favicons` | 4 archivos | favicon.svg, favicon.png, 16x16, 32x32, apple-touch |

**Total: ~35 archivos**

---

## Usuario inicial

| Campo | Valor |
|:---|:---|
| `email` | (configurar) |
| `name` | Solmarena Torres Aguilar |
| `role` | `admin` |
| `tenant` | raiz-sur |
