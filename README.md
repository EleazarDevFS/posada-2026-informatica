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

La hora y la sede todavía no están definidas. En el sitio aparecen como
**"Por confirmar"** en:

- La nota debajo de la cuenta regresiva.
- Las tarjetas de **Hora** y **Sede** de la sección "Los detalles".
- El paso 1 y 2 del programa.
- La nota del pie de página.

Cuando la universidad confirme los datos, actualiza esos textos en
`index.html` (busca la frase "Por confirmar").

### Hora de la cuenta regresiva

La cuenta regresiva usa una fecha y hora de referencia en `script.js`:

```js
const EVENT = {
  start: "2026-12-18T18:00:00-06:00",
  ...
};
```

Cambia `start` por la hora real (Oaxaca usa UTC-6 todo el año). También puedes
editar ahí el título, la descripción y el lugar que se guardan en el archivo de
calendario (.ics).

### Botones del pie de página

- **Guardar la fecha** descarga un archivo `.ics` con el evento de todo el día.
- **Compartir invitación** usa el menú nativo del dispositivo o copia el enlace.
- **Romper la piñata** lanza confeti (se desactiva con "reducir movimiento").

## Estructura

```
index.html          Contenido y secciones de la invitación
styles.css          Diseño, animaciones y estilos responsive
script.js           Cuenta regresiva, confeti, calendario y compartir
vendor/lucide.min.js  Librería de iconos Lucide (ISC)
```

## Personalizar

- **Colores y tipografías:** variables al inicio de `styles.css` (`:root`).
- **Papel picado:** los colores de las banderas están en línea en `index.html`
  (`style="--c:#..."`).
- **Programa:** edita la lista `.timeline` en `index.html`.
- **Mapa:** el botón "Ver en Google Maps" apunta a una búsqueda de la UNSIS;
  cambia la URL cuando exista la ubicación exacta de la posada.

## Publicar

Al ser archivos estáticos, puedes subir la carpeta tal cual a:

- GitHub Pages (rama `gh-pages` o carpeta `/docs`).
- Netlify Drop (<https://app.netlify.com/drop>).
- Cualquier hosting con soporte para HTML.

No requiere configuración especial ni variables de entorno.

## Créditos

- Tipografías: Fraunces, Outfit y Caveat (Google Fonts).
- Iconos: [Lucide](https://lucide.dev), licencia ISC.
- Invitación hecha para la Licenciatura en Informática · UNSIS.
