# Simbología · Propaganda anti-estadounidense en Irán

Sitio web interactivo que presenta el análisis semiótico de un cartel de propaganda iraní instalado en la **Plaza de la Revolución (Enqelab Square)** de Teherán. Incluye las imágenes del documento original, las denotaciones y connotaciones del cartel, su contexto histórico y un **mapa interactivo** (Leaflet + OpenStreetMap) con la ubicación física.

## Ver el sitio localmente

Es un sitio estático (HTML/CSS/JS, sin build). Sírvelo con cualquier servidor estático:

```bash
python3 -m http.server 8000
```

Luego abre <http://localhost:8000>.

> Conviene usar un servidor (en vez de abrir el archivo directamente) para que Leaflet cargue las teselas del mapa sin problemas de CORS.

## Estructura

```
index.html         # contenido y secciones
css/styles.css     # estilos (scrollytelling, responsive, lightbox)
js/main.js         # animaciones, lightbox y mapa Leaflet
images/            # 10 imágenes extraídas del documento
.github/workflows/deploy.yml  # despliegue a GitHub Pages
```

## Desplegar en GitHub Pages

1. Crea un repositorio en GitHub y añade el remoto:
   ```bash
   git remote add origin git@github.com:<usuario>/<repo>.git
   git push -u origin main
   ```
2. En el repo, ve a **Settings → Pages → Build and deployment → Source: GitHub Actions** (solo la primera vez).
3. Cada push a `main` ejecuta el workflow y publica el sitio en
   `https://<usuario>.github.io/<repo>/`.

Las rutas de los assets son relativas, así que el sitio funciona tanto en local como bajo el subdirectorio del proyecto en GitHub Pages.
