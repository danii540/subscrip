# Web de Subscrip

Web estática (HTML, CSS y JavaScript, sin instalar nada) para GitHub Pages.

## Publicarla

1. En GitHub (usuario `danii540`), crea un repositorio **público** llamado `subscrip`.
2. Sube el **contenido** de esta carpeta (que `index.html` quede en la raíz).
3. En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch**, rama `main`, carpeta `/ (root)`.
4. En un par de minutos estará en <https://danii540.github.io/subscrip/>.

Si cambias el nombre del repositorio o pones un dominio propio, actualiza
`og:url` y `og:image` en `index.html`.

## Cuando tengas la fecha

Edita solo `config.js`:

```js
fechaLanzamiento: "2027-03-15T10:00:00+01:00",
enlacePlayStore: "https://play.google.com/store/apps/details?id=com.daniellorenzo.suscrip",
```

| Lo que pongas | Lo que se ve |
| --- | --- |
| Nada | «Próximamente disponible en Android» |
| Fecha futura | Contador |
| Fecha y enlace, antes de la fecha | Contador (el botón sale al llegar a cero) |
| Fecha pasada y enlace | «Ya disponible» y botón de Google Play |
| Solo enlace | «Ya disponible» y botón de Google Play |
| Fecha pasada sin enlace | «Próximamente disponible en Android» |

El contador no sabe si Google ya ha publicado la app: pon una fecha en la que
estés seguro de que estará visible.
