# Herramientas del sitio

Generador y verificaciones de flowautoma.com. Solo usan módulos que trae Node (versión 22 o superior). No hay `package.json`, `node_modules` ni dependencias. Vercel no publica esta carpeta (ver `.vercelignore`).

## Regla

**El HTML no se edita a mano.** Todas las páginas se generan desde aquí:

- Textos y secciones de cada página: `tools/content.js`
- Header, footer, sprite de íconos, `<head>` y JSON-LD: `tools/build.js`
- Estilos: `tools/src/site.base.css` + `tools/src/site.add.css` (se unen en `assets/site.css`)
- Texto legal: `tools/src/legal/privacidad.html` y `tools/src/legal/terminos.html` (se conserva su cuerpo y se cambia solo el header y el footer)

`assets/site.js` es la excepción: no se genera, se edita directamente.

Si editas un `.html` del repo a mano, la próxima vez que se genere el sitio se pierde el cambio.

## Volver a generar las páginas

Desde la raíz del repo:

```
node tools/build.js
```

Escribe los 9 HTML (`index`, `asesoria`, `soluciones`, `casos`, `precios`, `nosotros`, `404`, `privacidad`, `terminos`) y `assets/site.css`. Para generar una sola página: `node tools/build.js casos.html`, o `node tools/build.js legal` para las dos legales.

## Verificaciones

Correr las dos antes de cada commit:

```
node tools/check-shell.js
node tools/verify.js
```

- `check-shell.js` confirma que el header, el footer, el sprite y los botones fijos de WhatsApp son idénticos en todas las páginas. Lo único que puede cambiar es el enlace activo. Tarda un segundo.
- `verify.js` levanta un servidor local que imita las URLs limpias de Vercel y abre Chrome sin ventana. Revisa:
  - códigos de respuesta y desbordes horizontales a 360, 390, 768, 1024 y 1440 px
  - errores de consola
  - enlaces y anclas internas
  - el mensaje de WhatsApp de cada página
  - que la barra fija de WhatsApp esté oculta en la primera pantalla del celular en Inicio, Asesoría y Casos
  - las anclas del sitio anterior y las URLs `.html` viejas
  - que el modo oscuro forzado del navegador no oscurezca las páginas

  Tarda unos 5 minutos. Termina con `ALL GUARDS PASSED`, o con la lista de fallas y código de salida 1.
  - Si Chrome no está en la ruta habitual: `CHROME="ruta/a/chrome.exe" node tools/verify.js`
  - Para guardar las capturas del modo oscuro: `node tools/verify.js --shots <carpeta>`

Para ver el sitio en local: `node tools/serve.js` y abrir http://localhost:5179
