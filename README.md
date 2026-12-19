# Aprende a Jugar

Plataforma web de juegos didácticos en español para niños de 6 a 10 años con dificultades de aprendizaje. Pueden practicar a su ritmo, pedir una pista y volver a intentar, solos o con un adulto al lado.

## Estado actual

**Es una configuración inicial. Todavía no hay nada jugable.**

| Parte | Estado |
| --- | --- |
| Especificación de Kiro (`plataforma`): requisitos, diseño y tareas | Redactada y validada. Los cambios acordados con el equipo están incorporados. |
| Tarea 1.1: proyecto con React, TypeScript, Vite y Tailwind CSS | Completada. `npm run build` termina sin errores. |
| Tarea 1.2: `index.html`, tokens de estilo y foco visible | Pendiente. |
| Lógica del juego, Portada y «Encuentra la pareja» | Pendiente (tareas 2 a 7). |
| Pruebas de componentes, de propiedades y de extremo a extremo | Pendientes. Hoy no existe ninguna prueba. |
| Despliegue en AWS | Pendiente. |

`src/App.tsx` solo muestra el título «Aprende a Jugar». La lista completa de tareas está en [`.kiro/specs/plataforma/tasks.md`](.kiro/specs/plataforma/tasks.md).

## Objetivos

- Ofrecer una portada clara con una sola actividad y un ejemplo que se pueda repetir.
- Construir la primera versión de **Encuentra la pareja**: cuatro tarjetas boca arriba, dos círculos y dos triángulos, con reintentos, pista a petición y sin reloj.
- Cumplir WCAG 2.2 nivel AA: teclado (Enter y barra espaciadora), foco visible, controles de al menos 44 × 44 px con 8 px de separación, texto ampliable, movimiento reducido y lector de pantalla.
- No usar cuentas, rastreo, publicidad ni almacenamiento en el dispositivo. La ronda solo se conserva en la memoria de la pestaña.
- En el futuro, añadir juegos de memoria, letras y matemáticas básicas.

## Tecnologías

- React 19 y React Router (`HashRouter`, ruta interna `#/parejas`)
- TypeScript
- Vite
- Tailwind CSS 4
- Vitest, fast-check, React Testing Library y vitest-axe para las pruebas
- Playwright para las pruebas de extremo a extremo
- Despliegue previsto como sitio estático en AWS (S3 y CloudFront)

## Instalación

Necesitas Node.js 20.19 o superior (probado con Node 26 y npm 11) y Git.

```powershell
git clone https://github.com/juanbolanosriascos-cmd/aprende-a-jugar.git
Set-Location aprende-a-jugar
npm install
```

Si PowerShell bloquea `npm.ps1`, usa `npm.cmd` en su lugar.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Abre el servidor local en `http://localhost:5173`. |
| `npm run build` | Revisa los tipos y genera el paquete estático en `dist/`. |
| `npm run preview` | Sirve `dist/` en local. |
| `npm run test` | Ejecuta las pruebas con Vitest. Hoy informa que no hay pruebas. |
| `npm run test:e2e` | Ejecuta Playwright. Antes ejecuta una vez `npx playwright install`. |

## Cómo comprobar que funciona

1. Ejecuta `npm run build`. Debe terminar sin errores y crear `dist/`.
2. Ejecuta `npm run dev` y abre `http://localhost:5173`. Debe verse el título «Aprende a Jugar».

Estas dos comprobaciones corresponden a la configuración inicial. `npm run dev` y `test:e2e` no se han probado todavía en un navegador.

## Especificación de Kiro

Los documentos están en `.kiro/specs/plataforma/`:

- [`requirements.md`](.kiro/specs/plataforma/requirements.md): historias de usuario y criterios de aceptación.
- [`design.md`](.kiro/specs/plataforma/design.md): arquitectura, componentes y propiedades de corrección.
- [`tasks.md`](.kiro/specs/plataforma/tasks.md): plan de implementación con dependencias.

Las instrucciones compartidas están en [`.kiro/steering/aprende-a-jugar.md`](.kiro/steering/aprende-a-jugar.md).

## Trabajo en equipo

Cada persona trabaja en su rama y revisa los cambios del compañero mediante una pull request. Consulten la [guía de Git y GitHub](CONTRIBUTING.md) y la [plantilla de PR](.github/pull_request_template.md).

Actualmente hay un solo desarrollador activo. La spec `plataforma` sustituye al reparto anterior en dos specs (`inicio` y `parejas`) con HTML, CSS y JavaScript. La guía [Prompts para Kiro](docs/prompts-kiro.md) todavía describe ese plan anterior y está pendiente de actualizar.