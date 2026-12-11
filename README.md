# Posada Informática 2026 · UNSIS

Invitación web para la posada de la **Licenciatura en Informática** de la
Universidad de la Sierra Sur, el **viernes 18 de diciembre de 2026**, después de
la calenda por las calles de Miahuatlán de Porfirio Díaz.

Es un sitio estático (HTML, CSS y JavaScript) sin proceso de compilación. Los
iconos vienen de [Lucide](https://lucide.dev) y se sirven localmente desde
`vendor/lucide.min.js`, así que la página funciona sin depender de un CDN.

## Cómo verla

Abre `index.html` directamente en el navegador o levanta un servidor local:

```bash
python3 -m http.server 8000
```

Y visita <http://localhost:8000>.

## Contenido por confirmar

La sede todavía no está definida. En el sitio aparece como **"Por confirmar"**
en:

- La tarjeta de **Lugar** en "Los detalles".
- Los pasos 1 y 2 del programa ("Punto de reunión por confirmar" / "Sede por
  confirmar").

Cuando confirmen la ubicación, actualiza esos textos en `index.html` (busca la
frase "Por confirmar").

### Fecha y hora

La cuenta regresiva usa la fecha y hora configuradas en `script.js`:

```js
const EVENT = {
  start: "2026-12-18T21:00:00",
  ...
};
```

Si cambia la hora, actualízala ahí y también en los textos visibles de
`index.html` (nota de la cuenta regresiva, tarjeta de Hora y nota del pie).

### Botones del pie de página

- **Compartir invitación** usa el menú nativo del dispositivo o copia el enlace.
- **Romper la piñata** lanza confeti (se desactiva con "reducir movimiento").

## Estructura

```
index.html            Contenido y secciones de la invitación
styles.css            Diseño, animaciones y estilos responsive
script.js             Cuenta regresiva, confeti, calendario y compartir
vendor/lucide.min.js  Librería de iconos Lucide (ISC)
.github/workflows/deploy.yml  Publicación automática en GitHub Pages
.nojekyll             Evita el procesamiento con Jekyll (despliegue por rama)
```

## Personalizar

- **Colores y tipografías:** variables al inicio de `styles.css` (`:root`).
- **Papel picado:** los colores de las banderas están en línea en `index.html`
  (`style="--c:#..."`).
- **Programa:** edita la lista `.timeline` en `index.html`.

## Publicar en GitHub Pages

El repositorio incluye el flujo de trabajo
`.github/workflows/deploy.yml`, que publica el sitio con GitHub Actions cada
vez que se hace push a `main`.

1. En GitHub entra a **Settings → Pages**.
2. En **Build and deployment → Source**, elige **GitHub Actions**.
3. Haz push a `main` o ejecuta el flujo manualmente desde la pestaña
   **Actions** con **Run workflow**.
4. En unos segundos el sitio queda publicado en
   `https://eleazardevfs.github.io/posada-2026-informatica/`.

El flujo copia únicamente los archivos del sitio (`index.html`, `styles.css`,
`script.js` y `vendor/`) a un artefacto, así que no publica el README ni la
configuración del repositorio. Las rutas son relativas, por lo que funciona
igual en la raíz de un dominio propio o en una subcarpeta.

### Alternativa sin Actions

También puedes usar **Settings → Pages → Deploy from a branch** con la rama
`main` y la carpeta `/ (root)`. El archivo `.nojekyll` evita que Jekyll
procese el sitio. La publicación con Actions es la opción recomendada.

### Otros hostings

El sitio también funciona en Netlify Drop (<https://app.netlify.com/drop>) o
en cualquier hosting estático. En esos casos sube `index.html`, `styles.css`,
`script.js` y la carpeta `vendor/`.

## Créditos

- Tipografías: Fraunces, Outfit y Caveat (Google Fonts).
- Iconos: [Lucide](https://lucide.dev), licencia ISC.
- Invitación hecha para la Licenciatura en Informática · UNSIS.
