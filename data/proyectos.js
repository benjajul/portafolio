/*
  Proyectos del portafolio.
  Para agregar uno nuevo: copia un bloque { ... }, cambia los textos
  y deja sus capturas en assets/img/proyectos/ (formato WebP o JPG, 1200x750).
  Categorías (tema) válidas: "movilidad", "territorio", "educacion", "datos".
  Tipos válidos: ver window.TIPOS al final. "estado" es texto libre.
  "aportacion" describe qué hiciste tú; si queda vacío, la ficha no muestra esa sección.
  "rol" y "alcance" son frases cortas que se ven en la tarjeta, sin abrir la ficha.
  "leyendas" describe cada captura (mismo orden que "imagenes"): se usa como texto alternativo y leyenda.
*/
window.PROYECTOS = [
  {
    id: "visor-gtfs",
    rol: "Proyecto personal: datos, modelo y desarrollo web",
    alcance: "126 estaciones del Metro de Santiago; combina datos observados y modelados",
    leyendas: ["Mapa de la red de Metro con las 126 estaciones y el panel de cifras del feed GTFS", "Modelo 3D de la estación Baquedano con sus niveles, accesos y paraderos de buses cercanos"],
    tipo: "prototipo",
    estado: "En desarrollo activo",
    problema: "¿Cuánto tarda realmente una persona en llegar desde la calle hasta el andén, y qué estaciones dejan sin ruta a quien no puede usar escaleras?",
    aportacion: "Proyecto personal. Nace de mi trabajo en TransApp, donde armé un sistema de grafos para visualizar los datos a medida que se ingresaban al sistema GTFS. Aquí lo desarrollé por mi cuenta con más funciones, y seguirá creciendo.",
    limites: ["Combina datos del feed GTFS con datos modelados y simulaciones ilustrativas; cada dato indica su origen", "Los tiempos son estimaciones del modelo, no mediciones en terreno"],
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
    rol: "Miembro del directorio: monté la plataforma y dirijo sus dos visores",
    alcance: "Comuna de San Ramón: 117 servicios municipales y 16 hechos históricos",
    leyendas: ["Portada del Colaboratorio Territorial Popular con su propuesta de trabajo", "Mapa de las sedes de servicios municipales de San Ramón, coloreadas por tema"],
    tipo: "caso",
    estado: "En uso",
    problema: "¿Cómo pueden las organizaciones de San Ramón consultar la historia de su territorio y los servicios municipales disponibles sin depender de herramientas técnicas?",
    aportacion: "Formo parte del directorio del Colaboratorio Territorial Popular. Monté la plataforma y dirijo los dos proyectos que se muestran en ella: Memoria Histórica de San Ramón y Servicios Municipales.",
    limites: ["Cubre solo la comuna de San Ramón", "El catálogo de servicios depende de la información publicada por el municipio y puede quedar desactualizado"],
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
    rol: "Proyecto personal, de principio a fin",
    alcance: "Avisos de 3 portales inmobiliarios, actualizados cada semana",
    leyendas: ["Vista de mapa con los avisos agrupados y coloreados por rango de precio", "Vista de lista con filtros de presupuesto, comuna y metro"],
    tipo: "prototipo",
    estado: "En uso · se actualiza cada semana",
    problema: "Buscar arriendo obliga a revisar varios portales por separado y casi ninguno permite filtrar por cercanía al metro.",
    aportacion: "Proyecto personal, hecho por mí de principio a fin: recolección y limpieza semanal de los avisos, cruce con estaciones de metro, diseño de la interfaz y programación del sitio.",
    limites: ["El precio y la disponibilidad deben confirmarse en el aviso original", "La mayoría de los avisos no trae ubicación, así que solo aparece en la lista y no en el mapa", "Depende de lo que publiquen los portales de origen"],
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
    rol: "Proyecto personal, de principio a fin",
    alcance: "Direcciones y coordenadas de todo Chile, con los datums oficiales",
    leyendas: ["Portada con las dos herramientas: geocodificador de direcciones y georreferenciador de coordenadas", "Geocodificador: carga del archivo y elección de los servicios de geocodificación"],
    tipo: "prototipo",
    estado: "En uso",
    problema: "Muchos equipos reciben planillas con direcciones o coordenadas en distintos datums y no tienen cómo llevarlas a un SIG sin programar.",
    aportacion: "Proyecto personal, hecho por mí de principio a fin: limpieza de direcciones, conexión con los servicios de geocodificación, transformación de coordenadas y datums, y la aplicación web.",
    limites: ["La geocodificación depende de servicios gratuitos (Nominatim, Photon) y de su límite de consultas", "Las direcciones ambiguas requieren revisión manual en el mapa"],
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
    rol: "Proyecto personal, de principio a fin",
    alcance: "52 carreras de ingeniería en 5 universidades de Santiago",
    leyendas: ["Portada con las cifras de la plataforma: 52 carreras, 5 universidades y 7 áreas", "Explorador de carreras por área, con vacantes y puntajes de corte"],
    tipo: "prototipo",
    estado: "Terminado",
    problema: "La información para elegir y postular a ingeniería está repartida entre muchas fuentes y es difícil de comparar.",
    aportacion: "Proyecto personal, hecho por mí de principio a fin: recopilación y ordenamiento de los datos públicos, cuestionario, simulador y diseño del sitio.",
    limites: ["No reemplaza la información oficial del DEMRE ni de cada universidad", "Los puntajes de corte de años anteriores son referencias, no requisitos", "Cubre 52 carreras en 5 universidades de Santiago"],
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
    rol: "Diseño del material y docencia de la clase",
    alcance: "Gran Santiago con datos del Censo 2024, en una sesión de 120 minutos",
    leyendas: ["Mapas del ejercicio: porcentaje de personas mayores por manzana y mapa bivariado con escolaridad", "Portada de la clase con la pregunta guía"],
    tipo: "caso",
    estado: "Dictada el 21 de octubre de 2026",
    problema: "¿Dónde se concentran las personas de 60 años o más en el Gran Santiago y qué patrón territorial muestran?",
    aportacion: "Diseñé y dicté la clase de principio a fin: preparación de los datos del Censo 2024, notebooks en Python (con código de referencia en R), mapas y sitio del material.",
    limites: ["Cubre el Gran Santiago (32 comunas de la Provincia de Santiago, Puente Alto y San Bernardo)", "Pensada para una sesión de 120 minutos sin experiencia previa en SIG"],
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

/* Tipos de trabajo: los filtros y la leyenda se generan solo con los tipos que estén en uso */
window.TIPOS = {
  caso: { nombre: "Caso aplicado", plural: "Casos aplicados", descripcion: "Responde a una necesidad o pregunta real y tiene un uso concreto." },
  prototipo: { nombre: "Proyecto funcional", plural: "Proyectos funcionales", descripcion: "Está en línea y funciona, con mejoras pendientes para profesionalizarlo." },
  demostracion: { nombre: "Demostración técnica", plural: "Demostraciones técnicas", descripcion: "Ejemplo acotado de una técnica o visualización." },
  exploracion: { nombre: "Exploración", plural: "Exploraciones", descripcion: "Prueba o aprendizaje personal, sin despliegue ni validación." }
};
