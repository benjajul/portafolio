/*
  Proyectos del portafolio.
  Para agregar uno nuevo: copia un bloque { ... }, cambia los textos
  y deja sus capturas en assets/img/proyectos/ (formato WebP o JPG, 1200x750).
  Categorías (tema) válidas: "movilidad", "territorio", "educacion", "datos", "emprendimiento".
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
    leyendas: ["Demanda en el tiempo: entradas por estación según la hora del día, con línea de tiempo", "Accesibilidad de la red: ascensores y escaleras críticos según cuántas personas dependen de ellos"],
    tipo: "prototipo",
    estado: "En desarrollo activo",
    problema: "¿Cuánto tarda realmente una persona en llegar desde la calle hasta el andén, y qué estaciones dejan sin ruta a quien no puede usar escaleras?",
    aportacion: "Proyecto personal. Nace de mi trabajo en TransApp, donde armé un sistema de grafos para visualizar los datos a medida que se ingresaban al sistema GTFS. Aquí lo desarrollé por mi cuenta con más funciones, y seguirá creciendo.",
    limites: ["Combina datos observados con datos modelados; cada dato indica su origen", "Los tiempos son estimaciones del modelo, no mediciones en terreno", "La demanda es de abril de 2026 y se muestra solo agregada por estación y media hora"],
    titulo: "Cururo · Redes, accesibilidad y simulación del Metro de Santiago",
    resumen: "Cururo: plataforma de análisis del Metro de Santiago a partir del feed GTFS y sus pathways, con modelo 3D de estaciones, demanda bip!, tiempos puerta a puerta y accesibilidad.",
    descripcion: "Modela en 3D las 126 estaciones del Metro de Santiago a partir del feed GTFS (incluida la extensión Pathways) y lo cruza con la demanda real de la tarjeta bip!. Muestra cómo se mueve la gente según la hora, el día y el público, y qué ascensores o escaleras dejan sin ruta a más personas si fallan. Se puede recorrer con una guía de nueve capítulos o explorar libremente.",
    funciones: [
      "Mapa de la red con buscador de estaciones y tiempos puerta a puerta desde cualquier origen",
      "Explorar la demanda: entradas y salidas por media hora, en día laboral, sábado o domingo, para todo público, adultos mayores o estudiantes",
      "Accesibilidad de la red: 468 equipos críticos ordenados por cuántas personas usan los andenes que dependen de ellos",
      "Modelo 3D navegable de cada estación, con inspector de niveles, accesos, ascensores y escaleras",
      "Tiempo hasta el tren, combinaciones y buses por período",
      "Panel de calidad del feed que ubica cada observación en el modelo"
    ],
    datos: "Feed GTFS del Metro de Santiago (6.149 nodos, 7.388 arcos, 385 ascensores, 443 escaleras mecánicas), tablas de viajes DTPM de abril de 2026 (transacciones bip!, solo agregados) y datos modelados, cada uno etiquetado según su origen.",
    etiquetas: ["GTFS", "3D", "Accesibilidad", "Demanda bip!"],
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
    alcance: "Más de 31 mil avisos de vivienda y 24 mil de autos de varios portales, cada semana",
    leyendas: ["Portada de Radar Queltehue: elegir entre viviendas y vehículos, con el conteo de avisos de cada sección", "Buscador de arriendos en Santiago con avisos en el mapa, filtros y avisos nuevos desde la última visita"],
    tipo: "prototipo",
    estado: "En uso · se actualiza cada semana",
    problema: "Buscar arriendo, casa o auto obliga a revisar varios portales por separado, y casi ninguno deja comparar precios ni filtrar por cercanía al metro.",
    aportacion: "Proyecto personal, hecho por mí de principio a fin: recolección y limpieza semanal de los avisos, base histórica de precios, cruce con estaciones de metro, diseño de la interfaz y programación del sitio.",
    limites: ["El precio y la disponibilidad deben confirmarse en el aviso original", "Muchos avisos no traen ubicación: aparecen en la lista pero no en el mapa", "Varias secciones (V Región, temporada, terrenos, bicicletas y motos) están marcadas como próximamente", "Solo lee las páginas que cada portal permite en su robots.txt"],
    titulo: "Radar Queltehue · Arriendos, ventas y autos",
    resumen: "Reúne avisos de arriendo, venta de viviendas y autos de varios portales en un solo buscador, actualizado cada semana y con historial de precios.",
    descripcion: "Empezó como un buscador de arriendos en Santiago y creció a Radar Queltehue: un solo lugar para viviendas (arriendo y compra) y vehículos, con avisos de varios portales que se actualizan cada semana y enlazan siempre al aviso original. Guarda una base histórica con el precio de cada aviso por fecha.",
    funciones: [
      "Arriendo de departamentos en el Gran Santiago con distancia al metro, gastos comunes y equipamiento",
      "Compra de casas y departamentos en la RM y la V Región, con precio en UF y UF/m²",
      "Autos y camionetas nuevos, seminuevos y usados, con precio de referencia y costo de transferencia",
      "Vista en lista, en mapa o dividida, con aviso de los avisos nuevos desde la última visita",
      "Base histórica: precio de cada aviso por fecha, altas y bajas, y serie semanal por comuna y tipo",
      "Guardados en el propio navegador, sin cuentas"
    ],
    datos: "Avisos de portales inmobiliarios y de vehículos recolectados cada semana, estaciones de metro y cartografía de OpenStreetMap.",
    etiquetas: ["Recolección de datos", "Mapas web", "Series de precios", "GitHub Pages"],
    categorias: ["datos", "movilidad"],
    enlace: "https://benjajul.github.io/arriendo-santiago/",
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
    leyendas: ["Portada con las cifras de la plataforma: 52 carreras, 5 universidades y 7 áreas", "Explorador de carreras por área, con buscador y filtros"],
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
    id: "gse-peliculas",
    rol: "Proyecto personal, de principio a fin",
    alcance: "472 personajes de 140 películas ubicados en las 34 comunas del Gran Santiago",
    leyendas: ["Portada de Vecinos de película: ¿dónde vivirían tus personajes favoritos?", "Catálogo de 140 películas con filtros por género, temática, época, país, premios y grupo socioeconómico"],
    tipo: "prototipo",
    estado: "En línea",
    problema: "¿Cómo acercar el grupo socioeconómico y las diferencias entre comunas a personas que no leen informes técnicos?",
    aportacion: "Proyecto personal, hecho por mí de principio a fin: modelo para estimar el grupo socioeconómico, cruce con datos por comuna y zona censal, ilustraciones, diseño y programación del sitio.",
    limites: ["Es un juego con método, no un dato oficial: el grupo de cada personaje se infiere de la trama", "El pin cae en una zona censal donde su grupo pesa, nunca en una manzana ni en una casa"],
    titulo: "Vecinos de película",
    resumen: "Si los personajes del cine vivieran en Santiago, ¿en qué comuna caerían? Divulgación sobre grupos socioeconómicos y territorio, con humor.",
    descripcion: "Toma personajes de películas conocidas, estima su grupo socioeconómico a partir de su historia (estudios, trabajo, ingreso y tamaño del hogar) y les busca comuna en Santiago cruzando ese grupo con datos de 2024 por comuna y zona censal, más sus gustos de vida. Se entra por película, por personaje o por comuna.",
    funciones: [
      "Ficha de cada personaje con su comuna, su sector y por qué quedó ahí; también se le puede cambiar la vida",
      "Catálogo de películas y personajes con filtros por género, temática, época, país, premios y grupo",
      "Mapa de las 34 comunas: quiénes vivirían ahí y qué grupos conviven",
      "Colecciones temáticas y comparación de dos personajes",
      "Explicación abierta de cómo se calcula y descarga de la tabla"
    ],
    datos: "Matriz GSE del modelo AIM 2023, GSE estimado 2024 por comuna y por 1.640 zonas censales, y límites comunales simplificados.",
    etiquetas: ["Divulgación", "GSE", "Zonas censales", "JavaScript"],
    categorias: ["territorio", "datos"],
    enlace: "https://benjajul.github.io/gse-peliculas/",
    codigo: "https://github.com/benjajul/gse-peliculas",
    imagenes: ["assets/img/proyectos/gse-peliculas-0.webp", "assets/img/proyectos/gse-peliculas-1.webp"],
    destacado: false
  },
  {
    id: "chaka-web",
    rol: "Emprendimiento propio: marca, sitio y herramientas",
    alcance: "Tienda de regalos personalizados y tierra de composta, con pedidos por WhatsApp",
    leyendas: ["Portada de CHAKA · Vidas Conectadas, marca chilena de tierra de composta y regalos gráficos", "Catálogo de regalos personalizados: poleras, tazas, chapitas y más, con filtros por tipo"],
    tipo: "prototipo",
    estado: "En desarrollo",
    problema: "¿Cómo puede un emprendimiento pequeño mostrar y cotizar productos personalizados sin pagar una plataforma de comercio?",
    aportacion: "Es mi emprendimiento. Diseñé y programé el sitio, que sigue en desarrollo.",
    limites: ["En desarrollo: los precios están por confirmar y las imágenes son provisorias hasta tener las fotos reales", "Los pedidos se cierran por WhatsApp, no hay pago en línea"],
    titulo: "CHAKA · Vidas Conectadas",
    resumen: "Sitio de mi emprendimiento: regalos con identidad chilena y tierra de composta, con un estudio 3D para ver tu diseño sobre cada producto.",
    descripcion: "CHAKA (puente, en quechua) une dos líneas: tierra de composta para cultivar incluso en un departamento y regalos gráficos personalizados. El sitio presenta ambas, muestra el catálogo y permite armar un pedido.",
    funciones: [
      "Catálogo de regalos personalizables (poleras, tazas, chapitas, stickers, imanes, llaveros y mousepads) con filtros",
      "Estudio 3D «Visualiza tu diseño»: subes tu imagen y la ves sobre 13 productos, con aviso de resolución de impresión",
      "Pedido guiado que llega armado a WhatsApp",
      "Sección de tierra de composta y presentación del packaging de entrega"
    ],
    datos: "Catálogo y precios propios, modelos 3D de los productos y renders generados en Blender.",
    etiquetas: ["Emprendimiento", "three.js", "3D", "GitHub Pages"],
    categorias: ["emprendimiento"],
    enlace: "https://benjajul.github.io/chaka-web/",
    codigo: "",
    imagenes: ["assets/img/proyectos/chaka-web-0.webp", "assets/img/proyectos/chaka-web-1.webp"],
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
