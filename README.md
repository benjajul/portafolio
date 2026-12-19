# Portafolio · Benjamín Julio Vera

Sitio estático (HTML, CSS y JavaScript, sin compilación) para publicar en GitHub Pages en
`https://benjajul.github.io/portafolio/`.

## Ver el sitio en tu computador
Abre `index.html` con doble clic. Funciona sin servidor.

## Cambios frecuentes
| Quiero… | Archivo |
|---|---|
| Poner mi foto | Guarda una imagen cuadrada (mín. 600×600 px) como `assets/img/foto-perfil.jpg`. Mientras no exista, se muestran las iniciales. |
| Cambiar el CV | Reemplaza `assets/cv/CV_Benjamin_Julio_Vera.pdf` (mismo nombre). |
| Agregar o editar un proyecto | `data/proyectos.js` (copia un bloque) + capturas en `assets/img/proyectos/` (1200×750). |
| Textos de perfil, servicios, experiencia o contacto | `index.html` |
| Colores | Variables al inicio de `css/styles.css` |

## Publicar en GitHub Pages
1. En GitHub crea un repositorio público llamado `portafolio` en la cuenta `benjajul`.
2. Sube todo el contenido de esta carpeta (botón **Add file → Upload files**, o con `git`):
   ```
   git init
   git add .
   git commit -m "Primera versión del portafolio"
   git branch -M main
   git remote add origin https://github.com/benjajul/portafolio.git
   git push -u origin main
   ```
3. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   rama `main`, carpeta `/ (root)`, y **Save**.
4. En uno o dos minutos el sitio queda en `https://benjajul.github.io/portafolio/`.
5. Agrega ese enlace a tu LinkedIn (Información de contacto → Sitio web, y en la sección Destacados).

## Estructura
```
index.html
css/styles.css
js/main.js
data/proyectos.js
assets/cv/CV_Benjamin_Julio_Vera.pdf
assets/img/proyectos/*.webp
```
