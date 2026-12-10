# Nuestra Carta de Navidad

Web estática en HTML, CSS y JavaScript, preparada para GitHub Pages.

## Personalizar los regalos

Edita `gifts.js`. Cada familiar ya tiene su lista independiente en `gifts: []`:

```js
{ name: "Manta suave", image: "images/manta.jpg", url: "https://tienda.example/producto", price: "29 €", description: "Para las tardes junto al fuego." }
```

`image` acepta una URL o una ruta relativa. Si se omite o la imagen no carga, aparece una ilustración de reserva. `url`, `price` y `description` son opcionales. Un regalo sin URL se muestra como tarjeta informativa sin enlace.

## Publicar en GitHub Pages

Sube `index.html`, `styles.css`, `script.js`, `gifts.js` y `README.md` a un repositorio. En **Settings → Pages**, elige la rama y la carpeta raíz. No requiere dependencias, compilación ni servidor.

La tipografía se descarga desde Google Fonts; si no hay conexión, se usan fuentes de sistema. La nieve puede apagarse con el botón de copo. El sonido ambiente, iniciado solo tras pulsar su interruptor, es opcional.
