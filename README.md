This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.jsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Desarrollo y despliegue

Ejecuta las validaciones antes de publicar cambios:

```bash
npm run lint
npm run build
```

Usa `main` como rama de producción. Para trabajar en una mejora, crea una rama y abre un pull request hacia `main`. Vercel genera un Preview Deployment para revisar el cambio. Al integrar el pull request en `main`, Vercel publica la versión de producción.

```bash
git switch -c feature/nombre-del-cambio
git add .
git commit -m "Describe el cambio"
git push -u origin feature/nombre-del-cambio
```

No hay variables de entorno referenciadas por el código actual. Si se agregan en el futuro, configura sus valores en Vercel y guárdalos localmente en `.env.local`; los archivos `.env*` están excluidos de Git.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
