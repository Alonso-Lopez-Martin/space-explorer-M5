# Space Explorer · Plataforma Abierta de Exploración Espacial

Misión M5 · Pixel Perfect (Tailwind CSS v4 · Diseño Responsive · Modo Oscuro · `@theme`) — Web Development I.

## Cómo probarlo
Para arrancar este proyecto necesitas tener Node.js instalado. Abre la terminal en la carpeta del proyecto y ejecuta:
1. `npm install` (para instalar las dependencias, incluyendo `tailwindcss`, `@tailwindcss/vite`, `clsx` y `tailwind-merge`).
2. `npm run dev` (para levantar el servidor de desarrollo de Vite).
3. `npm run build` (para comprobar que la compilación de TypeScript y Tailwind CSS v4 termina sin errores).

Abre el enlace de `localhost` en tu navegador. Desde la página principal de **Space Explorer** puedes alternar entre **modo claro y modo oscuro** con el botón del Sol/Luna, comprobar el diseño **mobile-first** en DevTools (**360px**, **768px** y **1280px**), leer las noticias de descubrimientos espaciales, acceder a la **página de suscripción privada** y navegar a los tres módulos interactivos: **Sistema Solar 3D**, **Buscador de Exoplanetas** (con guía divulgativa de detección) y **Red de Astrofotografía Ciudadana**.

*Nota importante:* El proyecto debe ejecutarse con `npm run dev` porque `vite.config.ts` incluye el proxy para la API de la NASA y dos middlewares locales: `/api/observations` (guarda y filtra `db.json`) y `/api/subscribers` (guarda las suscripciones de forma privada en `subscribers.json` aceptando únicamente `POST`).

## Estructura del proyecto

```
src/
├── main.tsx                     # QueryClientProvider de TanStack Query v5
├── index.css                    # Configuración CSS-first de Tailwind v4 (@import, @theme inline, @custom-variant dark, Bonus @keyframes)
├── App.tsx                      # Navegación entre vistas (home / solar / exo / citizen / subscribe) y estado del tema claro/oscuro
├── utils/
│   ├── cn.ts                    # Helper clsx + tailwind-merge para combinar clases sin conflictos
│   └── astro-calc.ts · jpl.ts
├── schemas/
│   ├── observationSchema.ts     # Esquema Zod de astrofotografía ciudadana (M4)
│   └── subscriptionSchema.ts    # Esquema Zod del formulario privado de suscripción
├── services/
│   ├── observationsService.ts   # Peticiones HTTP a /api/observations
│   └── subscribersService.ts    # Petición POST a /api/subscribers
└── components/
├── ui/
│   └── Button.tsx           # Botón reutilizable con variantes (primary / secondary / ghost) y cn()
├── landing/                 # Secciones de la página principal estilo editorial NASA
│   ├── Navbar.tsx           # Barra fija con Flexbox, menú móvil hamburguesa y botón Sol/Luna
│   ├── Hero.tsx             # Cabecera principal con Grid 12 cols y Bonus motion-safe:animate-fade-up
│   ├── ModulesGrid.tsx      # Cuadrícula responsive (1/2/3 cols) con acceso a los 3 módulos
│   ├── SpaceNewsSection.tsx # Noticias de descubrimientos (Lunas, Exoplanetas, Espacio Profundo, Planetas)
│   ├── NewsletterSection.tsx# Bloque compacto de llamada a la acción hacia la suscripción
│   └── Footer.tsx           # Pie de página responsive
├── views/                   # Vistas completas integradas en el sistema de diseño
│   ├── SolarView.tsx        # Protagonismo total para el mapa 3D del Sistema Solar
│   ├── ExoView.tsx          # Buscador de exoplanetas + guía divulgativa con 4 métodos de detección
│   ├── CitizenView.tsx      # Introducción a la ciencia ciudadana + formulario y galería
│   └── SubscribeView.tsx    # Formulario privado de suscripción con RHF + Zod + useMutation
├── solar/                   # Simulador 3D del Sistema Solar (React Three Fiber + JPL Horizons)
└── citizen/                 # Componentes del portal de Ciencia Ciudadana (M4)
```

## Uso de IA
Usé Gemini como consultor técnico para migrar los estilos a Tailwind CSS v4 (configuración CSS-first con `@theme inline` y `@custom-variant dark`), estructurar los layouts responsive con Flexbox y Grid, y depurar conflictos visuales entre las clases nuevas y los módulos heredados de misiones anteriores.
Ejemplo de prompt real: *"¿Cómo registro una animación de entrada con `@keyframes` dentro de `@theme` en Tailwind v4 para usarla como `motion-safe:animate-fade-up`?"* o *"Al migrar a Tailwind v4 los exoplanetas giran como una aguja de reloj y en modo claro las tarjetas blancas se funden con el fondo, ¿cómo lo corrijo desde los tokens de `@theme`?"*.
Verifiqué cada cambio probando todas las vistas en modo claro y oscuro, redimensionando el navegador a **360px**, **768px** y **1280px**, recorriendo la interfaz con teclado (`Tab`) para comprobar el anillo `focus-visible:ring-2` y probando el envío real del formulario de suscripción en `subscribers.json`.
Escribí a mano / decidí yo mismo: Descartar la propuesta inicial de planes de pago y de una sección aislada sobre una misión concreta porque rompían la coherencia del proyecto; basar la dirección visual en las páginas oficiales de la NASA (`nasa.gov/es/`, `science.nasa.gov/solar-system/`, `science.nasa.gov/exoplanets/` y `ciencia.nasa.gov`); añadir la guía divulgativa sobre cómo se descubren exoplanetas con mis propias infografías; diseñar la página de suscripción privada con datos útiles de perfil astronómico; y mantener una estética limpia sin adornos innecesarios, afinando el contraste del modo claro y la proximidad visual del bloque de suscripción.

## Sistema de diseño y accesibilidad (Tailwind CSS v4)
Toda la configuración vive en `src/index.css` sin `tailwind.config.js`, usando `@import "tailwindcss";` y un bloque `@theme inline` conectado a variables CSS semánticas (`--color-brand`, `--color-surface`, `--color-surface-card`, `--color-surface-subtle`, `--color-border`, `--color-border-strong`, `--font-display`, `--radius-panel` y `--spacing-section`) que cambian automáticamente entre tema claro y oscuro.
El modo oscuro se controla manualmente mediante `@custom-variant dark (&:where(.dark, .dark *));` alternando la clase `.dark` en `<html>` (con un script inicial en `index.html` para evitar el destello claro al recargar) y guardando la preferencia en `localStorage`. En accesibilidad visual se ha auditado el contraste en ambos temas (cumpliendo WCAG AA ≥ 4.5:1), se mantienen objetivos táctiles mínimos de 44×44 px (`size-11` / `min-h-11`), foco visible por teclado (`focus-visible:ring-2`), `aria-label` en botones de icono y animaciones condicionadas con `motion-safe:`.

## Autopsia
A lo largo de la misión he tomado varias decisiones clave y corregido problemas reales que surgieron al integrar Tailwind v4 en el proyecto:

1. **Dirección visual coherente en lugar de una plantilla genérica:** La primera versión incluía tarjetas de planes de pago y una sección sobre una misión espacial concreta que no encajaban con el propósito de ciencia abierta de Space Explorer. Lo descarté y rediseñé la página principal alrededor de la exploración espacial (Hero, los 3 módulos interactivos con sus imágenes originales, actualidad de descubrimientos y acceso a suscripción), asegurando que en cada subpágina (`SolarView`, `ExoView` y `CitizenView`) la herramienta interactiva sea siempre el foco principal.
2. **Colisión de `@keyframes spin` y convivencia con los módulos previos:** Al migrar a Tailwind v4, su utilidad interna `@keyframes spin` sobrescribió la animación de rotación de los exoplanetas haciendo que girasen como un reloj. Lo corregí renombrándola a `@keyframes planet-rotate` y encapsulando los estilos de los módulos de M2/M3/M4 dentro de `@layer components` conectados a las variables de `@theme inline`.
3. **Contraste en modo claro y Leyes de Gestalt:** Inicialmente el fondo claro (`#f8fafc`) era casi idéntico a las tarjetas (`#ffffff`) y las líneas divisorias (`border-slate-200`) apenas se distinguían. Ajustando los tokens semánticos (`--color-surface: #e6edf5`, `--color-ink-muted: #334155`, `--color-brand: #0369a1`, `--color-border-strong: #94a3b8`), el modo claro ganó jerarquía sin alterar el modo oscuro. También compacté `NewsletterSection.tsx` aplicando la Ley de Proximidad de Gestalt y cambié `object-cover` por `object-contain` en `ExoView.tsx` para que las infografías científicas no se recortasen.
4. **Bonus de animación en `@theme`:** Registré `--animate-fade-up` junto con `@keyframes fade-up` dentro del bloque `@theme inline` de `src/index.css` y lo apliqué en `Hero.tsx` con `motion-safe:animate-fade-up` para respetar la preferencia `prefers-reduced-motion` del sistema operativo.
5. **Suscripción privada y mejora de UX en el mapa 3D:** Añadí la vista `SubscribeView.tsx` con validación Zod (`subscriptionSchema.ts`) y persistencia privada en `subscribers.json` (solo `POST`, sin listado público). Además, en `SolarSystemMap.tsx` eliminé `onPointerMissed={handleResetView}` para que fallar un clic en el espacio vacío no devolviera la cámara al inicio, y añadí una esfera invisible de colisión (*hitbox*) en `MoonBody.tsx` para poder seleccionar fácilmente todas las lunas pequeñas.
6. **Refinamiento tras la revisión de rúbrica (unificación total de tokens, FOUC y fluidez en 360px):**
   - Añadí un script inline en `index.html` para aplicar la clase `.dark` antes de que monte React y eliminar el destello de tema claro al recargar en modo oscuro.
   - Refactoricé `src/index.css`, `Button.tsx`, la landing y todas las vistas secundarias (`SolarView`, `CitizenView`, `ExoView`, `SubscribeView`) para usar un único juego de tokens semánticos (`bg-surface-card`, `bg-surface-subtle`, `border-border`, `border-border-strong`, `py-section`) y variables `--hud-*` en el visor 3D, eliminando colores `slate-*` sueltos, hexadecimales dispersos y clases `dark:` redundantes.
   - Hice fluidos los paneles del mapa 3D (`.solar-map-container` con `clamp()`, `.body-info-panel` adaptable en móvil y `.body-selector` centrado sin `translateX(-50%)`) y pasé las tarjetas de `ModulesGrid.tsx` a `<article>` semántico con botón accesible estirado.
   - Añadí identidad visual propia de misión espacial sin sobrecargar la interfaz: rotación orbital en el logo e indicador activo inferior en `Navbar.tsx`, visor de cámara orbital con escuadras de encuadre y altitud en `Hero.tsx`, y una distribución editorial asimétrica (1 noticia destacada + 3 apiladas en horizontal) en `SpaceNewsSection.tsx`.