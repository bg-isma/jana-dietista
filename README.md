# Jana Dietista — web (Astro)

## Arrancar
```
npm install
npm run dev      # http://localhost:4321
npm run build    # genera /dist para subir a Netlify, Vercel, Hostinger…
```

## Antes de publicar (todo en `src/data/site.ts`, marcado con ⚠️)
- Número de WhatsApp real (`whatsapp` y `whatsappDisplay`)
- Email
- Nº de colegiada
- Precios de las tarifas
- Nombre completo, NIF y dirección del titular (textos legales)
- Sustituir las fotos de ejemplo (Unsplash) por fotos reales de Janira y su consulta

## Páginas
- `/` inicio (enfoque, servicios, sobre mí, proceso, consultas, tarifas, Instagram, FAQ, reserva por WhatsApp)
- `/sobre-mi` trayectoria
- `/aviso-legal`, `/privacidad`, `/cookies`

## Publicación (GitHub Pages)
Web: https://bg-isma.github.io/jana-dietista/

Para actualizarla tras hacer cambios:
```
npm run build
cd dist && echo. > .nojekyll && git init -b gh-pages && git add -A && git commit -m "Deploy" && git push -f https://github.com/bg-isma/jana-dietista.git gh-pages
```
(Luego borra la carpeta `dist/.git`.)
