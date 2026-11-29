# Latam Sistem — sitio Next.js

Landing corporativa migrada desde el prototipo HTML estático.

## Requisitos

- Node.js 20+

## Comandos

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
```

## Estructura

| Ruta | Descripción |
|------|-------------|
| `app/` | App Router (`layout.tsx`, `page.tsx`, estilos globales) |
| `components/landing/` | Markup de la landing y efectos de scroll |
| `public/` | Logo e imágenes de fondo |
| `legacy/index.html` | Referencia del HTML original |

Si editas `legacy/index.html`, puedes regenerar el JSX con `npm run regenerate:markup` (luego conviene ir partiendo en componentes).

## Próximos pasos sugeridos

- Partir `LandingMarkup.tsx` en secciones (`Header`, `Hero`, `Pillars`, etc.)
- Usar `next/image` en logos
- Variables de entorno para teléfono / WhatsApp
- Desplegar en Vercel o similar