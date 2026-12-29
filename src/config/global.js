export default {
  global: {
    Name: 'Consideraciones para la manipulación y verificación del estado de los especímenes recolectados',
    Description:
      'Este componente formativo desarrolla los conocimientos y procedimientos necesarios para gestionar la información asociada a especímenes biológicos, aplicar métodos de preservación preliminar y mantener su integridad durante la recolección, identificación, embalaje y transporte hasta el laboratorio o la colección biológica. Asimismo, aborda la verificación de las condiciones de conservación y la trazabilidad del material recolectado.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Gestión de información de especímenes biológicos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo:
              'Fundamentos, fuentes y criterios de gestión de información',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Procedimientos de registro y documentación de especímenes',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo:
              'Herramientas, bases de datos y estándares de información biológica',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Trazabilidad y retroalimentación de la información',
            hash: 't_1_4',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Preservación, conservación e identificación de especímenes',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo:
              'Fundamentos y métodos de preservación y conservación preliminar',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo:
              'Preparación de insumos y aplicación de técnicas de preservación',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Rotulado, codificación e identificación de especímenes',
            hash: 't_2_3',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Almacenamiento y transporte de material biológico',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Materiales y protocolos de embalaje de especímenes',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Condiciones de almacenamiento y transporte',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo:
              'Requisitos normativos, control ambiental y estabilidad del material biológico',
            hash: 't_3_3',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Verificación de integridad y condiciones de preservación',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo:
              'Variables y criterios de integridad de especímenes y datos asociados',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo:
              'Monitoreo y verificación de las condiciones de preservación',
            hash: 't_4_2',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/222120_CF02_CFA.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Base de datos',
      significado:
        'Sistema organizado para almacenar, consultar y actualizar registros e información asociada.',
    },
    {
      termino: 'Cadena de frío',
      significado:
        'Mantenimiento de las condiciones de baja temperatura requeridas para determinadas muestras durante su almacenamiento y traslado.',
    },
    {
      termino: 'Código de identificación',
      significado:
        'Identificador asignado a una muestra o espécimen para relacionarlo con sus registros asociados.',
    },
    {
      termino: 'Colección biológica',
      significado:
        'Conjunto organizado de especímenes o muestras conservados con fines científicos y de investigación.',
    },
    {
      termino: 'Colecta',
      significado:
        'Actividad de obtención de especímenes o muestras biológicas para fines de investigación.',
    },
    {
      termino: 'Conservación',
      significado:
        'Mantenimiento de las condiciones del material biológico durante su almacenamiento y manejo.',
    },
    {
      termino: 'Contaminación cruzada',
      significado:
        'Transferencia no deseada de material entre muestras durante su manipulación.',
    },
    {
      termino: 'Datos asociados',
      significado:
        'Información que acompaña al espécimen, como identificación taxonómica, localidad, coordenadas, fecha y colector.',
    },
    {
      termino: 'Embalaje',
      significado:
        'Acondicionamiento y protección del material biológico para su movilización y transporte.',
    },
    {
      termino: 'Espécimen biológico',
      significado:
        'Organismo silvestre vivo o muerto, o cualquiera de sus partes, productos o derivados.',
    },
    {
      termino: 'Georreferenciación',
      significado:
        'Asignación de una ubicación espacial mediante coordenadas geográficas.',
    },
    {
      termino: 'Identificación taxonómica',
      significado:
        'Determinación de la clasificación biológica de un organismo según el nivel de conocimiento disponible.',
    },
    {
      termino: 'Integridad física',
      significado:
        'Condición estructural del espécimen, considerando la conservación de sus partes y características observables.',
    },
    {
      termino: 'Monitoreo',
      significado:
        'Seguimiento periódico de las condiciones del espécimen y de su medio de preservación.',
    },
    {
      termino: 'Muestra biológica',
      significado:
        'Material obtenido de un organismo para su documentación, preservación o análisis.',
    },
    {
      termino: 'Preservación',
      significado:
        'Aplicación de procedimientos para mantener las características del material biológico y reducir su deterioro.',
    },
    {
      termino: 'Registro de campo',
      significado:
        'Documento en el que se consignan los datos y observaciones obtenidos durante la recolección.',
    },
    {
      termino: 'Rotulado',
      significado:
        'Incorporación de información identificadora en el espécimen, recipiente o soporte que lo contiene.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'Relación entre un espécimen y sus registros durante las diferentes etapas de manejo.',
    },
    {
      termino: 'Variable nominal',
      significado:
        'Variable que clasifica elementos en categorías sin establecer un orden entre ellas.',
    },
  ],
  referencias: [
    {
      referencia:
        'Cadena Vargas, C. E., Sánchez Callejas, S. D., & Velásquez Niño, J. (2021). Colección Viva del Jardín Botánico de Bogotá, Colombia. Biota Colombiana, 22(2).',
      link: 'https://revistas.humboldt.org.co/index.php/biota/article/view/886',
    },
    {
      referencia:
        'Carreño, M. F., Castaño Rivera, A., Castiblanco, H. D., Lozano Flórez, J., Tobón, J. C., Cifuentes Acevedo, S., Gómez Rangel, S. Y., & Reyes-Amaya, N. (2026). Manual para la toma de muestras biológicas en mamíferos silvestres con fines de investigación y vigilancia de patógenos virales por laboratorio. Instituto de Investigación de Recursos Biológicos Alexander von Humboldt & Instituto Nacional de Salud.',
      link: '',
    },
    {
      referencia:
        'Chapman, A. D., & Wieczorek, J. R. (s. f.). Guía de buenas prácticas de georreferenciación. GBIF.',
      link: 'https://docs.gbif.org/georeferencing-best-practices/1.0/es/guia-de-buenas-practicas-de-georreferenciacion.es.pdf',
    },
    {
      referencia:
        'Córdoba, S. P., & Pérez, E. C. (2021). La Colección Entomológica del Instituto-Fundación Miguel Lillo, Tucumán, Argentina. Acta Zoológica Mexicana (nueva serie), 37(1), 1–19.',
      link: 'https://azm.ojs.inecol.mx/index.php/azm/es/article/view/2413/2848',
    },
    {
      referencia:
        'Gonzalez, M. A., & Arenas-Castro, H. (Eds.). (2017). Recolección de tejidos biológicos para análisis genéticos. Instituto de Investigación de Recursos Biológicos Alexander von Humboldt.',
      link: '',
    },
    {
      referencia:
        'Hernández, H. M., Alvarado, V., & Ibarra, R. (1993). Base de datos de colecciones de cactáceas de Norte y Centroamérica. Anales del Instituto de Biología, Serie Botánica, 64(2), 87–94.',
      link: 'https://anales.ib.unam.mx/index.php/SerBot/article/view/2332/2377',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (2013). Decreto 1376 de 2013, por el cual se reglamenta el permiso de recolección de especímenes de especies silvestres de la diversidad biológica con fines de investigación científica no comercial.',
      link: '',
    },
    {
      referencia:
        'Muñoz García, C. I., Rendón Franco, E., López Díaz, O., Ruiz Romero, R. A., Aréchiga Ceballos, N., Villanueva García, C., Rodas-Martínez, A. Z., Valle Lira, C., Trillanes, C., & Arellano Aguilar, O. (2017). Colecta y conservación de muestras de fauna silvestre en condiciones de campo. Universidad Autónoma Metropolitana, Unidad Xochimilco.',
      link: '',
    },
    {
      referencia:
        'Presidencia de la República de Colombia. (2015). Decreto 1076 de 2015: Por medio del cual se expide el Decreto Único Reglamentario del Sector Ambiente y Desarrollo Sostenible. Departamento Administrativo de la Función Pública.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?emergente=1&i=78153&utm',
    },
    {
      referencia:
        'Quintero Rodríguez, M. P., Montoya Arango, D., Restrepo Posada, D. C., & González Gil, D. M. (2023). Conservación de bacterias por liofilización en la Colección de Microorganismos CM-EM-UDEA, Medellín, Colombia. Biota Colombiana, 24(2).',
      link: 'https://revistas.humboldt.org.co/index.php/biota/article/view/1127',
    },
    {
      referencia:
        'Soto-Calderón, I. D., Salazar-Meneses, M. F., Maldonado, A. M., Mendoza, A. P., Valle-Useche, C. M., & Ussa-Pérez, D. A. (Eds.). (2023). Guía para la colecta de muestras biológicas de especies silvestres para análisis genéticos (Versión 1.0). Departamento del Interior de los Estados Unidos, Programa de Asistencia Técnica Internacional.',
      link: '',
    },
    {
      referencia:
        'Villarreal, H., Álvarez, M., Córdoba, S., Escobar, F., Fagua, G., Gast, F., Mendoza, H., Ospina, M., & Umaña, A. M. (2004). Manual de métodos para el desarrollo de inventarios de biodiversidad. Instituto de Investigación de Recursos Biológicos Alexander von Humboldt.',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel De Jesús Paredes Maestre',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Diana Zuleyi Cruz Gonzáles',
          cargo: 'Instructora G20',
          centro: 'Centro Biotecnológico del Caribe - Regional Cesar',
        },
        {
          nombre: 'Margarita Inés Viloria Villegas',
          cargo: 'Profesional G04',
          centro: 'Centro Biotecnológico del Caribe - Regional Cesar',
        },
        {
          nombre: 'Jhon Cesar Neita',
          cargo: 'Curador',
          centro: 'Instituto Alexander Von Humboldt',
        },
        {
          nombre: 'Daniel Jara Hurtado',
          cargo: 'Curador',
          centro: 'Instituto Alexander Von Humboldt',
        },
        {
          nombre: 'Jair Coll Gallardo',
          cargo: 'Evaluador instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Carmen Alicia Martínez Torres',
          cargo: 'Diseñadora web',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Álvaro Guillermo Araújo Angarita',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Zuleidy María Ruiz Torres',
          cargo: 'Guionista',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'Juan Felipe Cuenca Chacón',
          cargo: 'Guionista',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'María Carolina Tamayo López',
          cargo: 'Locutora',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramo',
          cargo: 'Locutor',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'José Eduardo Solano Rivero',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Karine Isabel Ospino Fritz',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Validadora y vinculadora de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Luis Gabriel Urueta',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
