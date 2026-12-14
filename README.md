# Portafolio profesional

Portafolio web de desarrollo de software, análisis e ingeniería de datos. Presenta proyectos, experiencia, habilidades y servicios mediante una interfaz adaptable a escritorio y móvil.

## Stack tecnológico

- **Next.js 16** con App Router y **React 19**.
- **Tailwind CSS 3** para estilos responsivos.
- **Framer Motion** para transiciones y animaciones.
- **Swiper** para carruseles de proyectos.
- **Radix UI** para primitivas de interfaz, junto con `lucide-react` y `react-icons`.
- **Node.js 22** y **npm** para desarrollo y compilación.

## Arquitectura

La aplicación utiliza el App Router de Next.js. Las páginas viven en `app/`, los componentes reutilizables en `components/` y los datos de proyectos en `lib/data/projects.js`. Las imágenes, certificados y diagramas se sirven desde `public/`; el CV se descarga desde Google Drive mediante `NEXT_PUBLIC_CV_URL`.

```text
app/
  page.jsx             Inicio
  services/page.jsx    Servicios
  resume/page.jsx      Resumen, habilidades y certificados
  work/page.jsx        Proyectos y carruseles
  contact/page.jsx     Contacto
components/            Navegación, transiciones y UI reutilizable
lib/data/projects.js   Contenido estructurado de proyectos
public/                Imágenes y otros recursos estáticos
```

## Requisitos

- Node.js 22 (versión usada para validar el proyecto).
- npm, incluido con Node.js.

## Instalación y ejecución

```bash
git clone <URL_DEL_REPOSITORIO>
cd portfolio
npm ci
cp .env.example .env.local
npm run dev
```

Configura `NEXT_PUBLIC_CV_URL` en `.env.local` con el enlace compartido del PDF antes de ejecutar la aplicación. En Vercel, configura la misma variable para los entornos Preview y Production antes de compilar. Al tener el prefijo `NEXT_PUBLIC_`, la URL forma parte del JavaScript público del cliente y no debe usarse para guardar secretos.

Abre [http://localhost:3000](http://localhost:3000). Para validar localmente antes de proponer cambios:

```bash
npm run lint
npm run build
npm run start
```

`npm run start` sirve la compilación de producción y requiere ejecutar `npm run build` primero. `.env.local` está excluido de Git; `.env.example` contiene solo la plantilla sin enlaces privados ni credenciales. Si en el futuro se agregan integraciones con secretos, deben configurarse en el entorno de despliegue y nunca versionarse.

## Flujo de Continuous Deployment

La integración nativa de GitHub con Vercel está prevista para este repositorio. Una vez conectada:

1. Crea una rama para el cambio y publica un pull request hacia `main`.
2. Vercel genera un **Preview Deployment** para revisar el cambio antes de integrarlo.
3. Al integrar el pull request en `main`, Vercel crea el despliegue de producción.
4. Antes de cada publicación, ejecuta `npm run lint` y `npm run build` localmente.

Ejemplo de trabajo:

```bash
git switch -c feat/nombre-del-cambio
# Realiza y valida el cambio
npm run lint
npm run build
git add .
git commit -m "feat: describe el cambio"
git push -u origin feat/nombre-del-cambio
```

La rama `main` será la rama de producción. La conexión del repositorio con GitHub y Vercel aún requiere completar la publicación y configuración del proyecto.

## Licencia y contenido

El código y los recursos de este portafolio corresponden a un proyecto profesional personal. Contacta al autor antes de reutilizar materiales, imágenes o datos de proyectos.
