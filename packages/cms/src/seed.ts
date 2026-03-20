import path from 'path'
import { fileURLToPath } from 'url'
import { config } from 'dotenv'
import { getPayload } from 'payload'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { multiTenantPlugin } from '@payloadcms/plugin-multi-tenant'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Tenants } from './collections/Tenants'
import { SiteConfig } from './collections/SiteConfig'
import { Nodos } from './collections/Nodos'
import { Proyectos } from './collections/Proyectos'
import { Convocatorias } from './collections/Convocatorias'
import { Pages } from './collections/Pages'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
config({ path: path.resolve(__dirname, '../.env') })

const payloadConfig = buildConfig({
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI,
    },
  }),
  secret: process.env.PAYLOAD_SECRET || 'fallback-secret-change-in-production',
  editor: lexicalEditor(),
  admin: {
    user: Users.slug,
  },
  collections: [Users, Media, Tenants, SiteConfig, Nodos, Proyectos, Convocatorias, Pages],
  plugins: [
    multiTenantPlugin({
      tenantsSlug: 'tenants',
      collections: {
        proyectos: {},
        nodos: {},
        convocatorias: {},
        pages: {},
        siteConfig: {
          isGlobal: true,
        },
      },
      userHasAccessToAllTenants: (user) => user.role === 'superadmin',
    }),
  ],
})

const seed = async () => {
  console.log('Starting seed process...')

  const payload = await getPayload({ config: payloadConfig })

  console.log('Payload initialized')

  const existingTenant = await payload.find({
    collection: 'tenants',
    where: {
      slug: {
        equals: 'raiz-sur',
      },
    },
    limit: 1,
  }).then((res) => res.docs[0] || null).catch(() => null)

  if (existingTenant) {
    console.log('Tenant already exists, skipping seed')
    process.exit(0)
  }

  console.log('Creating tenant: Raíz Sur')
  const tenant = await payload.create({
    collection: 'tenants',
    data: {
      name: 'Raíz Sur',
      slug: 'raiz-sur',
      domain: 'raizsur.org',
      siteUrl: 'https://raizsur.org',
    },
  })

  console.log('Creating superadmin user')
  const superadmin = await payload.create({
    collection: 'users',
    data: {
      email: 'admin@raizsur.org',
      password: 'admin123',
      name: 'Admin Raíz Sur',
      role: 'superadmin',
    },
  })
  console.log('Superadmin created:', superadmin.email)

  console.log('Creating admin user')
  const admin = await payload.create({
    collection: 'users',
    data: {
      email: 'solmarena@raizsur.org',
      password: 'solmarena123',
      name: 'Solmarena Torres Aguilar',
      role: 'admin',
    },
  })
  console.log('Admin created:', admin.email)

  console.log('Creating SiteConfig')
  await payload.create({
    collection: 'site-config',
    data: {
      siteName: 'Raíz Sur',
      tagline: 'Cultura, territorio y tecnología para construir futuros más justos.',
      primaryColor: '#C45A3C',
      secondaryColor: '#2A5C5A',
      footerText: '© 2026 Raíz Sur. Todos los derechos reservados.',
      tenant: tenant.id,
    },
  })

  console.log('Creating Nodos')
  const nodosData = [
    {
      name: 'Vida comunitaria y cuidados',
      slug: 'vida-comunitaria',
      description: 'Acompañamos comunidades, barrios y personas en movilidad a través de procesos de memoria, escucha, mediación y cuidado mutuo. Este nodo impulsa iniciativas que tejen vínculos, resignifican espacios y fortalecen la participación colectiva como base para construir territorios más habitables y en paz.',
      order: 1,
    },
    {
      name: 'Alimentación, territorio y soberanía alimentaria',
      slug: 'alimentacion-soberania',
      description: 'Entendemos la alimentación como un acto cultural, político y territorial. Este nodo vincula comida, memoria, territorio y economías locales mediante recetarios, bazares agroecológicos, procesos comunitarios y alianzas con productoras y productores.',
      order: 2,
    },
    {
      name: 'Justicia climática y ecologías culturales',
      slug: 'justicia-climatica',
      description: 'Asumimos la crisis climática como un desafío también cultural. Este nodo articula proyectos ecofeministas, jardines, polinizadores, pedagogías ambientales y narrativas territoriales que ponen la vida al centro.',
      order: 3,
    },
    {
      name: 'Innovación tecnológica y cultura digital',
      slug: 'innovacion-tech',
      description: 'La tecnología es una herramienta de inclusión, documentación, creación y articulación. Este nodo impulsa plataformas, proyectos digitales, festivales, archivos y metodologías que conectan cultura y tecnología desde una mirada crítica.',
      order: 4,
    },
    {
      name: 'Prácticas creativas y artísticas',
      slug: 'practicas-creativas',
      description: 'El arte atraviesa todo lo que hacemos. Este nodo impulsa talleres, laboratorios, residencias, curadurías y procesos de creación colectiva que permiten imaginar, narrar y transformar la realidad desde la potencia simbólica.',
      order: 5,
    },
    {
      name: 'Políticas culturales y derechos culturales',
      slug: 'politicas-culturales',
      description: 'La cultura también se defiende en el espacio público. Este nodo promueve procesos de formación, investigación, incidencia y diálogo en torno a políticas culturales, legislación y derechos culturales, con perspectiva feminista y territorial.',
      order: 6,
    },
  ]

  const nodos = []
  for (const nodo of nodosData) {
    const created = await payload.create({
      collection: 'nodos',
      data: {
        ...nodo,
        tenant: tenant.id,
      },
    })
    nodos.push(created)
    console.log(`Created nodo: ${created.name}`)
  }

  console.log('Creating Pages')
  await payload.create({
    collection: 'pages',
    data: {
      title: 'Inicio',
      slug: 'inicio',
      pageType: 'hero',
      content: [
        {
          blockType: 'hero',
          title: 'Cultura, territorio y tecnología para construir futuros más justos.',
          subtitle: 'Raíz Sur es una plataforma situada en el sur de México que articula arte, comunidad e innovación crítica para impulsar proyectos con enfoque feminista e impacto social.',
          ctaText: 'Explora nuestros proyectos',
          ctaLink: '#proyectos',
        },
      ],
      tenant: tenant.id,
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      title: 'Acerca de',
      slug: 'acerca-de',
      pageType: 'about',
      content: [
        {
          blockType: 'about',
          heading: 'Acerca de Raíz Sur',
          body: {
            root: {
              children: [
                {
                  children: [
                    {
                      text: 'Raíz Sur es una plataforma de cultura desde el territorio que articula arte, comunidad y tecnología para impulsar proyectos con enfoque feminista e impacto social. Desde el sur de México, diseñamos y acompañamos procesos que conectan memoria, justicia climática, soberanía alimentaria, derechos culturales e innovación crítica, fortaleciendo vínculos, capacidades y redes en el territorio.',
                    },
                  ],
                  type: 'paragraph',
                },
              ],
              type: 'root',
            },
          },
          quote: 'Cultura, territorio y comunidad para construir futuros más justos.',
          personName: 'Solmarena Torres Aguilar',
          personRole: 'Fundadora, gestora cultural y creadora interdisciplinaria',
          personBio: 'Gestora cultural y creadora interdisciplinaria con experiencia en proyectos culturales, comunitarios y de base territorial en México y Sudamérica. Su trabajo articula memoria, territorio, justicia climática, soberanía alimentaria y creación colectiva desde una perspectiva feminista y de impacto social.',
          redesAlianzas: 'Nuestro trabajo se teje en diálogo con comunidades, colectivas, instituciones, organizaciones y agentes culturales que hacen posible procesos situados, colaborativos y con impacto en el territorio.',
        },
      ],
      tenant: tenant.id,
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      title: 'Contacto',
      slug: 'contacto',
      pageType: 'contact',
      content: [
        {
          blockType: 'contact',
          heading: 'Hablemos',
          body: 'Si quieres colaborar con Raíz Sur, impulsar un proyecto, abrir una alianza o sumar tu espacio a uno de nuestros procesos, conversemos.',
          whatsappNumber: '529612203998',
          location: 'Tuxtla Gutiérrez, Chiapas, México',
          socialLinks: [
            { platform: 'instagram', url: 'https://www.instagram.com/raizsur.cultura/' },
            { platform: 'facebook', url: 'https://www.facebook.com/raizsurcultura' },
          ],
        },
      ],
      tenant: tenant.id,
    },
  })

  await payload.create({
    collection: 'pages',
    data: {
      title: 'Recursos',
      slug: 'recursos',
      pageType: 'resources',
      content: [
        {
          blockType: 'resources',
          heading: 'Recursos',
          description: 'Herramientas, catálogos y materiales abiertos para compartir aprendizajes y fortalecer procesos colectivos.',
        },
      ],
      tenant: tenant.id,
    },
  })

  console.log('Creating Convocatoria')
  await payload.create({
    collection: 'convocatorias',
    data: {
      title: 'Polinizadoras del Barrio',
      slug: 'polinizadoras-del-barrio',
      description: 'Convocatoria abierta! Red viva de jardines y justicia climática desde lo cotidiano. Participa en Polinizadoras del Barrio.',
      externalLink: 'https://drive.google.com/file/d/17aIts8NwpTGWRFqI-U5PfsNb9fPMB54j/view?usp=sharing',
      convocatoriaStatus: 'abierta',
      tenant: tenant.id,
    },
  })

  console.log('Creating Proyectos')
  const proyectosData = [
    {
      title: 'Grabado Vivo',
      slug: 'grabado-vivo',
      description: 'Proceso de creación gráfica y acompañamiento comunitario que activa memoria, expresión y cuidado a través de prácticas artísticas colectivas con mujeres, niñas y adolescentes.',
      longDescription: 'Grabado Vivo es un proyecto de intervención cultural comunitaria que utiliza el grabado y el estampado como herramientas de expresión, cuidado y construcción simbólica de paz. Se desarrolla con mujeres, adolescentes y niñas en situación de resguardo, generando espacios de creación colectiva y resignificación del territorio habitado.',
      location: 'Tuxtla Gutiérrez, Chiapas',
      year: '2025',
      projectStatus: 'activo',
      queBusca: [
        { item: 'Abrir espacios de creación artística accesibles y colectivos.' },
        { item: 'Fortalecer la expresión simbólica y el cuidado en contextos de resguardo.' },
        { item: 'Resignificar el espacio a través de la creación colectiva.' },
        { item: 'Construir narrativas visuales centradas en la vida, el cuidado y la comunidad.' },
        { item: 'Generar vínculos entre el proceso interno y el entorno social.' },
      ],
      queActiva: [
        { item: 'Talleres de grabado y estampado con mujeres, adolescentes y niñas.' },
        { item: 'Producción de piezas gráficas individuales y colectivas.' },
        { item: 'Circulación de piezas en otros espacios culturales de la ciudad.' },
      ],
      textoNarrativo: {
        root: {
          children: [
            {
              children: [
                {
                  text: 'Grabado Vivo parte de entender el arte como una práctica social vinculada a la vida cotidiana. En contextos de resguardo, el grabado se convierte en una herramienta para reconstruir vínculos, afirmar la identidad y generar espacios de pertenencia. El proyecto no se centra en el dolor, sino en aquello que sostiene: la calma, la fuerza, la protección y la posibilidad de habitar el presente desde lo colectivo.',
                },
              ],
              type: 'paragraph',
            },
          ],
          type: 'root',
        },
      },
      recursosVinculados: [
        { item: 'Archivo gráfico del proceso' },
        { item: 'Memoria visual' },
        { item: 'Piezas impresas y materiales derivados' },
      ],
      aliadas: 'DIF Estatal · ITAC',
      llamadoFinal: 'Si quieres colaborar, acompañar una nueva edición o abrir una alianza en torno a arte, cuidado y comunidad, hablemos.',
      nodos: [nodos[4].id, nodos[0].id, nodos[5].id],
    },
    {
      title: 'Laboratorios para Habitar la Cultura',
      slug: 'laboratorios-habitar-cultura',
      description: 'Espacios de formación, reflexión crítica y acción colectiva sobre gestión cultural, memoria, territorio, derechos culturales y mediación comunitaria.',
      longDescription: 'Laboratorios para Habitar la Cultura es una serie de espacios de formación, reflexión crítica y acción colectiva sobre gestión cultural, memoria, territorio, derechos culturales y mediación comunitaria desde una perspectiva feminista y situada.',
      location: 'Chiapas y colaboraciones en red',
      year: '2025–2026',
      projectStatus: 'activo',
      queBusca: [
        { item: 'Abrir espacios de formación crítica sobre cultura, territorio y políticas culturales.' },
        { item: 'Compartir herramientas metodológicas para la mediación, la gestión y la acción colectiva.' },
        { item: 'Fortalecer capacidades de agentes culturales, comunidades, colectivas e instituciones.' },
        { item: 'Impulsar procesos de reflexión situada que conecten teoría, práctica y territorio.' },
      ],
      queActiva: [
        { item: 'Talleres, laboratorios y encuentros formativos.' },
        { item: 'Producción de metodologías, materiales pedagógicos y herramientas compartibles.' },
        { item: 'Cruce entre formación, incidencia, memoria y prácticas culturales comunitarias.' },
        { item: 'Posibilidad de articulación en red entre participantes, iniciativas y territorios.' },
      ],
      textoNarrativo: {
        root: {
          children: [
            {
              children: [
                {
                  text: 'Los Laboratorios para Habitar la Cultura surgen de la necesidad de pensar la gestión cultural más allá de la administración de actividades. Son espacios para preguntarnos cómo habitamos la cultura, cómo se cruza con el territorio, con los derechos, con la memoria y con los cuidados. Desde ahí, buscan abrir herramientas críticas y prácticas para acompañar procesos más conscientes, más situados y más transformadores.',
                },
              ],
              type: 'paragraph',
            },
          ],
          type: 'root',
        },
      },
      recursosVinculados: [
        { item: 'Cartas descriptivas' },
        { item: 'Materiales metodológicos' },
        { item: 'Convocatorias' },
        { item: 'Memorias de laboratorio' },
      ],
      aliadas: 'Por definir según cada edición, sede o alianza.',
      llamadoFinal: 'Si te interesa llevar un laboratorio a tu espacio o construir una edición en alianza, conversemos.',
      nodos: [nodos[5].id, nodos[0].id, nodos[4].id],
    },
    {
      title: 'Metadatos',
      slug: 'metadatos',
      description: 'Plataforma de cruce entre arte, tecnología, territorio y cultura digital desde el sur.',
      longDescription: 'Metadatos es una plataforma de arte, tecnología, territorio y cultura digital nacida en Chiapas, actualmente en proceso de室友. Surge como un espacio para el encuentro, la experimentación y la reflexión crítica en torno al arte digital, el post-internet, la música 8 bits y otras prácticas contemporáneas situadas en el sur.',
      location: 'Tuxtla Gutiérrez, Chiapas / Sur de México',
      year: '2016–2019 · Reactivación 2026',
      projectStatus: 'en-reactivacion',
      queBusca: [
        { item: 'Reactivar una plataforma de cruce entre arte, tecnología y territorio desde el sur de México.' },
        { item: 'Abrir espacios de encuentro, formación, exhibición y experimentación en torno a la cultura digital y las prácticas contemporáneas.' },
        { item: 'Conectar creadoras, creadores, públicos y agentes culturales en torno a nuevos lenguajes artísticos.' },
        { item: 'Fortalecer una comunidad interesada en los cruces entre innovación crítica, arte y contexto local.' },
      ],
      queActiva: [
        { item: 'Reactivación conceptual y programática del proyecto.' },
        { item: 'Diseño de nuevas ediciones, formatos y líneas de trabajo.' },
        { item: 'Posible desarrollo de encuentros, actividades, archivo y materiales derivados.' },
        { item: 'Articulación de redes entre artistas, gestoras, iniciativas y espacios culturales.' },
      ],
      textoNarrativo: {
        root: {
          children: [
            {
              children: [
                {
                  text: 'Metadatos nació como un festival de arte digital y post-internet en Tuxtla Gutiérrez, abriendo una conversación poco común en el contexto local sobre creación contemporánea, cultura digital y nuevos lenguajes artísticos. Su trayectoria previa incluyó actividades, exhibiciones, conversatorios, talleres e intervenciones en distintos espacios de la ciudad, con una primera edición en 2016, una segunda etapa proyectada en 2017 y actividades musicales de formato más pequeño en 2018. Hoy se plantea como una plataforma en reactivación que busca retomar ese impulso desde una visión más madura, crítica y situada.',
                },
              ],
              type: 'paragraph',
            },
          ],
          type: 'root',
        },
      },
      recursosVinculados: [
        { item: 'Archivo de ediciones y actividades previas' },
        { item: 'Memorias, registros y materiales visuales' },
        { item: 'Convocatorias y publicaciones futuras' },
      ],
      aliadas: 'Format.Df, Tequio Creación Colectiva, La Botika, PigoStudios, Museo de la Ciudad Tuxtla Gutiérrez, Artes UNICACH, Universidad del Sur, CONECULTA Chiapas y otras redes aliadas.',
      llamadoFinal: 'Si quieres colaborar en la reactivación de Metadatos o abrir una conversación entre arte, tecnología y territorio, hablemos.',
      nodos: [nodos[3].id, nodos[4].id],
    },
    {
      title: 'Polinizadoras del Barrio',
      slug: 'polinizadoras-del-barrio',
      description: 'Proyecto de justicia climática desde lo cotidiano que impulsa una red viva de jardines comunitarios, vinculando biodiversidad, cuidado, aprendizaje colectivo y participación territorial desde una mirada ecofeminista.',
      longDescription: 'Polinizadoras del Barrio es un proyecto de justicia climática desde lo cotidiano que impulsa una red viva de jardines comunitarios y procesos de aprendizaje territorial. Vincula biodiversidad, cuidado, participación comunitaria, alimentación y cultura desde una mirada ecofeminista situada.',
      location: 'Tuxtla Gutiérrez, Chiapas',
      year: '2025–2026',
      projectStatus: 'activo',
      queBusca: [
        { item: 'Fortalecer una red de jardines comunitarios como espacios de cuidado, aprendizaje y organización.' },
        { item: 'Vincular cultura, biodiversidad y justicia climática a partir de prácticas cotidianas y territoriales.' },
        { item: 'Activar procesos colectivos que fortalezcan la participación comunitaria y el arraigo barrial.' },
        { item: 'Generar herramientas, metodologías y materiales que puedan compartirse y replicarse.' },
      ],
      queActiva: [
        { item: 'Creación y acompañamiento de jardines comunitarios.' },
        { item: 'Procesos de formación y encuentro entre participantes, vecinas y colaboradoras.' },
        { item: 'Producción de recursos derivados, como el Recetario de Polinizadoras 2025 y la plataforma Red Viva de Jardines.' },
        { item: 'Documentación de aprendizajes, vínculos y saberes que nacen del trabajo cotidiano en el territorio.' },
      ],
      textoNarrativo: {
        root: {
          children: [
            {
              children: [
                {
                  text: 'Este proyecto parte de la convicción de que la acción climática también se construye desde prácticas pequeñas, sostenidas y colectivas. Polinizadoras del Barrio entiende el jardín no solo como espacio verde, sino como punto de encuentro entre cuidado, memoria, biodiversidad, alimentación y comunidad. Desde ahí, el proyecto impulsa una red viva que siembra vínculos y fortalece formas más habitables de vivir el territorio.',
                },
              ],
              type: 'paragraph',
            },
          ],
          type: 'root',
        },
      },
      recursosVinculados: [
        { item: 'Red Viva de Jardines' },
        { item: 'Recetario de Polinizadoras 2025' },
      ],
      aliadas: 'British Council, HSBC, FONCENT, Suelo Vivo, Polinizadores Urbanos',
      llamadoFinal: 'Si quieres conocer más, colaborar o sumar una alianza en torno a jardines, cuidados y justicia climática, conversemos.',
      nodos: [nodos[2].id, nodos[0].id, nodos[1].id],
    },
    {
      title: 'Re:',
      slug: 're',
      description: 'Proyecto de diseño y circulación de piezas impresas y colaborativas que vincula arte, producción local y apoyo a causas sociales, explorando formas de sostenibilidad económica con sentido comunitario.',
      longDescription: 'Re: es una línea de creación y producción colaborativa que vincula diseño, gráfica y circulación de piezas impresas con sentido comunitario y artístico. A través de objetos, colecciones y colaboraciones, explora formas de sostenibilidad cultural desde la práctica creativa.',
      location: 'Chiapas',
      year: '2025–2026',
      projectStatus: 'fase-inicial',
      queBusca: [
        { item: 'Explorar formatos de creación y circulación material vinculados con arte y colaboración.' },
        { item: 'Generar piezas impresas y objetos con narrativa propia.' },
        { item: 'Construir una línea de sostenibilidad cultural dentro del ecosistema de Raíz Sur.' },
        { item: 'Abrir colaboraciones con artistas, talleres y causas afines.' },
      ],
      queActiva: [
        { item: 'Producción y circulación de playeras y piezas impresas.' },
        { item: 'Participación en bazares y espacios de venta cultural.' },
        { item: 'Desarrollo de una identidad propia dentro del ecosistema de Raíz Sur.' },
        { item: 'Exploración de futuras colecciones y colaboraciones.' },
      ],
      textoNarrativo: {
        root: {
          children: [
            {
              children: [
                {
                  text: 'Re: surge del interés por explorar otras formas de circulación para el arte y la creación colectiva. Más que una línea de productos, es un espacio para pensar cómo los objetos y las piezas impresas pueden activar conversaciones, sostener procesos creativos y abrir otras formas de vínculo entre práctica artística, economía cultural y comunidad.',
                },
              ],
              type: 'paragraph',
            },
          ],
          type: 'root',
        },
      },
      aliadas: 'Por definir según artistas, talleres y causas vinculadas.',
      llamadoFinal: 'Si quieres colaborar en una colección, proponer una alianza o sumar una pieza a circulación, escríbenos.',
      nodos: [nodos[4].id],
    },
    {
      title: 'Recetas al Vuelo',
      slug: 'recetas-al-vuelo',
      description: 'Proyecto que cruza migración, memoria, cocina y narrativas comunitarias para resguardar saberes, afectos y relatos como archivo vivo.',
      longDescription: 'Recetas al Vuelo es un proyecto en desarrollo que cruza migración, memoria, cocina y narrativas comunitarias para resguardar saberes, afectos y relatos como archivo vivo. A través de recetas, conversaciones y procesos colectivos, propone explorar lo que viaja con las personas y permanece en la memoria.',
      location: 'Chiapas / Sur de México',
      year: '2025–2026',
      projectStatus: 'en-desarrollo',
      queBusca: [
        { item: 'Resguardar memorias, recetas y relatos vinculados con la movilidad humana.' },
        { item: 'Entender la cocina como espacio de cuidado, identidad, territorio y transmisión cultural.' },
        { item: 'Construir un archivo vivo que conecte alimentación, memoria y comunidad.' },
        { item: 'Desarrollar procesos, materiales y publicaciones que fortalezcan vínculos y memoria colectiva.' },
      ],
      queActiva: [
        { item: 'Investigación y diseño conceptual del proyecto.' },
        { item: 'Desarrollo de una metodología de trabajo vinculada a memoria, cocina y territorio.' },
        { item: 'Posible recopilación de recetas, relatos y materiales visuales.' },
        { item: 'Proyección de recetarios, archivos, talleres y laboratorios asociados.' },
      ],
      textoNarrativo: {
        root: {
          children: [
            {
              children: [
                {
                  text: 'Recetas al Vuelo parte de una pregunta sencilla y profunda: qué llevamos con nosotras cuando nos movemos. En esa búsqueda, la cocina aparece como archivo afectivo, territorio portátil y espacio de cuidado. El proyecto se encuentra en desarrollo como una línea de trabajo que busca reunir recetas, historias y memorias para construir un archivo vivo donde la alimentación también se entienda como identidad, vínculo y resistencia.',
                },
              ],
              type: 'paragraph',
            },
          ],
          type: 'root',
        },
      },
      recursosVinculados: [
        { item: 'Recetarios en desarrollo' },
        { item: 'Archivo de relatos y memorias' },
        { item: 'Materiales pedagógicos y visuales' },
        { item: 'Posibles laboratorios y convocatorias asociadas' },
      ],
      aliadas: 'Por definir según las fases y territorios de implementación.',
      llamadoFinal: 'Si quieres sumar una colaboración, compartir una memoria culinaria o abrir un proceso vinculado a migración, cocina y territorio, hablemos.',
      nodos: [nodos[1].id, nodos[0].id],
    },
  ]

  for (const proyecto of proyectosData) {
    const created = await payload.create({
      collection: 'proyectos',
      data: {
        ...proyecto,
        tenant: tenant.id,
      },
    })
    console.log(`Created proyecto: ${created.title}`)
  }

  console.log('\n=== Seed completed successfully ===')
  console.log('\nLogin credentials:')
  console.log('Superadmin: admin@raizsur.org / admin123')
  console.log('Admin: solmarena@raizsur.org / solmarena123')
}

seed()
