/*
  Proyectos del portafolio.
  Para agregar uno nuevo: copia un bloque { ... }, cambia los textos
  y deja sus capturas en assets/img/proyectos/ (formato WebP o JPG, 1200x750).
  Categorías válidas: "movilidad", "territorio", "educacion", "datos".
*/
window.PROYECTOS = [
  {
    id: "visor-gtfs",
    titulo: "Metro de Santiago · Pathways 3D",
    resumen: "Visor 3D de las estaciones del Metro de Santiago construido desde el feed GTFS Pathways, con tiempos puerta a puerta y accesibilidad.",
    descripcion: "Modela en 3D las 126 estaciones del Metro de Santiago a partir del feed GTFS (incluida la extensión Pathways) y muestra cómo se mueven las personas según la hora, el día y el tipo de usuario. Se puede recorrer con una guía o explorar libremente.",
    funciones: [
      "Mapa de la red con buscador de estaciones y tiempos puerta a puerta desde cualquier origen",
      "Modelo 3D navegable de cada estación, con inspector de niveles, accesos, ascensores y escaleras",
      "Ruta más rápida, matriz de accesibilidad y equipos críticos sin respaldo",
      "Tiempo hasta el tren, combinaciones y buses por período",
      "Panel de calidad del feed que ubica cada observación en el modelo"
    ],
    datos: "Feed GTFS del Metro de Santiago (6.149 nodos, 7.388 arcos, 385 ascensores), datos modelados y demanda observada BIP!, cada uno etiquetado según su origen.",
    etiquetas: ["GTFS", "3D", "Accesibilidad", "Transporte público"],
    categorias: ["movilidad"],
    enlace: "https://benjajul.github.io/visor-gtfs/",
    codigo: "",
    imagenes: ["assets/img/proyectos/visor-gtfs-0.webp", "assets/img/proyectos/visor-gtfs-1.webp"],
    destacado: true
  },
  {
    id: "visores-colaboratorio",
    titulo: "Colaboratorio Territorial Popular · Visores",
    resumen: "Portal de visores geoespaciales para San Ramón: memoria histórica de La Bandera y buscador de servicios municipales.",
    descripcion: "Plataforma del Colaboratorio Territorial Popular, un espacio de trabajo entre la universidad y las organizaciones de San Ramón. Convierte censos, encuestas y registros en mapas y fichas que cualquier persona puede leer y usar.",
    funciones: [
      "Memoria Histórica de San Ramón: 16 hechos entre 1821 y 2025, con lugares, participantes, 31 fuentes y nivel de confiabilidad de cada dato",
      "Servicios Municipales: 117 servicios y 103 sedes en mapa, en 10 temas",
      "Búsqueda por tema, edad, horario o cercanía a un punto",
      "Resumen de calidad del catálogo y descarga de datos abiertos",
      "Manual de uso para organizaciones y vecinos"
    ],
    datos: "Catálogo de servicios municipales (OLN San Ramón), archivo de memorias populares y fuentes comunitarias.",
    etiquetas: ["Streamlit", "Python", "Leaflet", "Investigación colectiva"],
    categorias: ["territorio"],
    enlace: "https://visores-colaboratorio.streamlit.app",
    codigo: "",
    imagenes: ["assets/img/proyectos/visores-colaboratorio-0.webp", "assets/img/proyectos/visores-colaboratorio-1.webp"],
    streamlit: true,
    destacado: true
  },
  {
    id: "arriendo-santiago",
    titulo: "Arriendo Santiago",
    resumen: "Buscador que reúne más de 27 mil avisos de arriendo de tres portales, con filtros por metro, precio y características.",
    descripcion: "Reúne en un solo lugar los avisos de arriendo de departamentos de Portal Inmobiliario, Yapo y Chilepropiedades, actualizados cada semana, para no tener que revisar los portales uno por uno.",
    funciones: [
      "Filtros por presupuesto (con gastos comunes), comuna, línea, estación y distancia al metro",
      "Filtros del departamento y del edificio: dormitorios, m², terraza, mascotas, ascensor, piscina y más",
      "Vista en lista, en mapa o dividida, con clases de precio por color",
      "Comparador de avisos y búsquedas guardadas que avisan cuando hay avisos nuevos",
      "Atajos como 'bajo la mediana de su comuna' o 'solo dueños directos'"
    ],
    datos: "Avisos de portales inmobiliarios recolectados semanalmente, estaciones de metro y cartografía de OpenStreetMap.",
    etiquetas: ["Recolección de datos", "Mapas web", "OpenStreetMap", "GitHub Pages"],
    categorias: ["datos", "movilidad"],
    enlace: "https://benjajul.github.io/arriendo-santiago/#vista=dividida",
    codigo: "https://github.com/benjajul/arriendo-santiago",
    imagenes: ["assets/img/proyectos/arriendo-santiago-0.webp", "assets/img/proyectos/arriendo-santiago-1.webp"],
    destacado: false
  },
  {
    id: "geochile-coding",
    titulo: "GeoChile-Coding",
    resumen: "Herramientas para convertir tablas de direcciones o coordenadas en capas geográficas listas para QGIS, ArcGIS y Google Earth.",
    descripcion: "Aplicación web que transforma tablas en información geográfica de Chile. Pensada para equipos que reciben planillas con direcciones o coordenadas y necesitan llevarlas a un SIG sin programar.",
    funciones: [
      "Geocodificador: limpia abreviaturas, ordinales, depto/oficina y esquinas, y consulta varios servicios gratuitos validando contra la comuna",
      "Revisión en mapa con autocompletado de calles y exportación GPKG/CSV con región, comuna, manzana y zona censal",
      "Georreferenciador: coordenadas UTM o en grados a puntos, líneas y polígonos",
      "Datums chilenos WGS84, SIRGAS-Chile, PSAD56 y SAD69, incluso mezclados",
      "Corrección de geometrías, editor de vértices y exportación a GPKG, Shapefile, GeoJSON, KML o CSV"
    ],
    datos: "Nominatim y Photon (OpenStreetMap), Overpass para esquinas y cartografía censal del INE.",
    etiquetas: ["Streamlit", "Python", "Geocodificación", "SIG"],
    categorias: ["datos"],
    enlace: "https://geocoder-chile.streamlit.app",
    codigo: "",
    imagenes: ["assets/img/proyectos/geochile-coding-0.webp", "assets/img/proyectos/geochile-coding-1.webp"],
    streamlit: true,
    destacado: false
  },
  {
    id: "plataforma-vocacional",
    titulo: "Plataforma Vocacional · Ingeniería",
    resumen: "Orientación vocacional para comparar 52 carreras de ingeniería en 5 universidades de Santiago y simular el puntaje de postulación.",
    descripcion: "Ayuda a estudiantes a descubrir, entender y comparar carreras de ingeniería e Ingeniería Comercial con datos oficiales de admisión, empleabilidad y planes de estudio.",
    funciones: [
      "Buscador de carreras con filtros por universidad y área, y comparador de hasta tres",
      "Cuestionario vocacional de 17 preguntas y análisis de habilidades de los perfiles de egreso",
      "Rutas de ingreso y simulador de puntaje contra los cortes del año anterior",
      "Empleabilidad, ingresos, magíster, doble título, intercambios y prácticas",
      "Exploración por siete áreas de la ingeniería según el tipo de problema que resuelven"
    ],
    datos: "Fuentes públicas de admisión y empleabilidad. Lo que no está publicado se marca como 'Sin información publicada' en vez de estimarse.",
    etiquetas: ["Educación", "Visualización de datos", "JavaScript", "GitHub Pages"],
    categorias: ["educacion"],
    enlace: "https://benjajul.github.io/plataforma-vocacional/",
    codigo: "",
    imagenes: ["assets/img/proyectos/plataforma-vocacional-0.webp", "assets/img/proyectos/plataforma-vocacional-1.webp"],
    destacado: false
  },
  {
    id: "clase-mapeo-censo",
    titulo: "Mapeo de variables censales en el Gran Santiago",
    resumen: "Clase de análisis espacial cuantitativo con datos del Censo 2024, para el Magíster en Metodologías Críticas de la USACH.",
    descripcion: "Material docente que enseña a usar mapas como herramienta de análisis en ciencias sociales, sin experiencia previa en SIG ni programación. Pregunta guía: ¿dónde se concentran las personas de 60 años o más en el Gran Santiago y qué patrón territorial muestran?",
    funciones: [
      "Clase de 120 minutos en cuatro bloques: conceptos, ejercicio, cartografía y tarea",
      "Notebooks guiados en Google Colab para calcular tasas, agregar por comuna y construir mapas",
      "Mapas interactivos, estáticos y bivariados (envejecimiento y escolaridad)",
      "Exportación a HTML, PNG, Shapefile, GeoPackage y KMZ",
      "Ejercicio de lectura crítica: cómo puede engañar un mapa"
    ],
    datos: "Censo 2024 (INE) a nivel de manzana y comuna.",
    etiquetas: ["Quarto", "Python", "R", "Google Colab", "Docencia"],
    categorias: ["educacion", "territorio"],
    enlace: "https://benjajul.github.io/clase-mapeo-censo/",
    codigo: "",
    imagenes: ["assets/img/proyectos/clase-mapeo-censo-0.webp", "assets/img/proyectos/clase-mapeo-censo-1.webp"],
    destacado: false
  }
];
