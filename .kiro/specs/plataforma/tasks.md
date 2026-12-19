# Implementation Plan: Plataforma Aprende a Jugar

## Overview

Plan para construir la Portada y el juego «Encuentra la pareja» con React, TypeScript, Vite y Tailwind CSS. El orden va de la base del proyecto a la lógica pura, después a la interfaz y por último a las pruebas de extremo a extremo y a la documentación. Las tareas marcadas con `*` son opcionales. Esta lista solo planifica: no hay que hacer commits, envíos a GitHub ni fusiones sin acuerdo del equipo.

## Tasks

- [x] 1. Preparar el proyecto base
  - [x] 1.1 Crear el proyecto Vite con React y TypeScript e instalar las dependencias
    - Añadir Tailwind CSS, React Router, Vitest, fast-check, React Testing Library, `@testing-library/user-event`, `vitest-axe` y Playwright.
    - Definir los scripts `dev`, `build`, `preview`, `test` y `test:e2e` en `package.json`.
    - Actualizar `.gitignore` para excluir `node_modules`, `dist` y `.env*`.
    - Hacer los cambios sin sobrescribir `README.md`, `CONTRIBUTING.md`, `docs/` ni `.kiro/`.
    - _Requirements: 16.1, 16.4_
  - [x] 1.2 Configurar `index.html`, Tailwind y los tokens de estilo
    - Declarar `lang="es"`, un título en español y un `<noscript>` breve, sin recursos externos.
    - Definir en `index.css` la paleta con contraste de texto de al menos 4,5:1 y de foco de al menos 3:1, fuentes locales con respaldo del sistema y tamaños en `rem`.
    - Definir el estilo base de foco visible con `focus-visible`.
    - _Requirements: 11.1, 12.1, 12.2, 12.3, 13.4, 15.3_

- [x] 2. Implementar la lógica pura del juego
  - [x] 2.1 Crear `logica/ronda.ts` con tipos, estado inicial y reductor
    - Definir `Figura`, `Tarjeta`, `Mensaje` (con `porSeleccion` en la pista), `EstadoRonda` y `Accion`.
    - Implementar `estadoInicial`, `reducir`, `estaCompleta` y `puedePedirPista` según la tabla de reglas del diseño.
    - Hacer que la pista priorice la figura de la tarjeta seleccionada y, sin selección, use la primera figura sin resolver.
    - Hacer que seleccionar una tarjeta resuelta conserve `seleccion`, `resueltas` y `pista`.
    - Devolver el mismo estado si el `id` de la tarjeta no existe.
    - Evitar contadores, puntuación y temporizadores.
    - _Requirements: 3.1, 3.2, 4.2, 4.3, 5.1, 5.2, 5.3, 5.4, 6.1, 6.2, 6.3, 6.4, 7.1, 7.2, 7.3, 7.5, 7.6, 8.1, 9.1, 9.2_
  - [x] 2.2 Crear `nombreAccesible` y `logica/mensajes.ts`
    - Generar nombres como «Círculo, seleccionada, primera tarjeta» o «pareja encontrada».
    - Convertir cada tipo de `Mensaje` en una frase corta en español, sin culpar al jugador.
    - _Requirements: 3.4, 5.1, 5.4, 12.6, 13.2_
  - [x]* 2.3 Escribir la prueba de propiedad de pareja correcta
    - **Property 1: Dos tarjetas con la misma figura forman una pareja**
    - Usar fast-check con `arbEstado` y al menos 100 iteraciones.
    - **Validates: Requirements 4.2, 4.3**
  - [x]* 2.4 Escribir la prueba de propiedad de intento fallido
    - **Property 2: Un intento fallido limpia la selección y conserva las parejas**
    - **Validates: Requirements 5.1, 5.2, 5.3**
  - [x]* 2.5 Escribir la prueba de propiedad de selección repetida
    - **Property 3: Elegir dos veces la misma tarjeta no cuenta como pareja**
    - **Validates: Requirements 6.1, 6.2**
  - [x]* 2.6 Escribir la prueba de propiedad de tarjeta resuelta
    - **Property 4: Seleccionar una tarjeta resuelta no cambia la ronda**
    - Generar estados con y sin tarjeta seleccionada.
    - **Validates: Requirements 6.3, 6.4**
  - [x]* 2.7 Escribir la prueba de propiedad de pista
    - **Property 5: La pista orienta sin resolver ni alterar la ronda y prioriza la figura seleccionada**
    - Incluir la prioridad de la figura seleccionada, la idempotencia y el caso de ronda completa.
    - **Validates: Requirements 7.1, 7.2, 7.3, 7.4, 7.5, 7.6**
  - [x]* 2.8 Escribir la prueba de propiedad de invariantes
    - **Property 6: Invariantes de la ronda en cualquier secuencia de acciones**
    - Usar `arbSecuencia` de 0 a 30 acciones.
    - **Validates: Requirements 5.3, 8.1**
  - [x]* 2.9 Escribir la prueba de propiedad de reinicio
    - **Property 7: Reiniciar devuelve la ronda al principio**
    - **Validates: Requirements 3.2, 9.1, 9.2**
  - [x]* 2.10 Escribir la prueba de propiedad de nombre accesible
    - **Property 8: El nombre accesible de cada tarjeta indica su figura, su posición y su estado**
    - **Validates: Requirements 3.4, 13.2**

- [x] 3. Checkpoint: comprobar la lógica
  - Ejecutar `npm run test` y comprobar que pasan las pruebas de lógica. Si hay dudas, consultar al equipo.

- [x] 4. Crear los componentes base
  - [x] 4.1 Crear `FiguraSvg` y `BotonAccion`
    - Dibujar círculo y triángulo con SVG `aria-hidden`.
    - Hacer que `BotonAccion` use `<button>` nativo, área mínima de 44 × 44 px y foco visible.
    - _Requirements: 10.3, 11.1, 11.2, 11.6, 12.1_
  - [x] 4.2 Crear `MensajeEstado` y el hook `useFocoEncabezado`
    - Mantener `MensajeEstado` siempre en el DOM con `role="status"` y `aria-live="polite"`.
    - Enfocar el `<h1>` con `tabIndex={-1}` al montar cada pantalla.
    - _Requirements: 4.3, 5.1, 10.6, 13.3_
  - [x] 4.3 Crear `contexto/RondaContext.tsx` con `RondaProvider` y `useRonda`
    - Guardar `EstadoRonda` con `useReducer(reducir, estadoInicial())` y exponer `estado` y `enviar`.
    - Evitar `localStorage`, `sessionStorage`, cookies y cualquier dato personal.
    - _Requirements: 9.6, 9.7, 9.8, 15.1, 15.2_

- [x] 5. Construir la Portada
  - [x] 5.1 Crear el componente `Ejemplo`
    - Mostrar dos tarjetas iguales con una animación breve y el botón «Ver ejemplo otra vez», que reinicia la animación cambiando su `key`.
    - Con `motion-reduce`, mostrar una imagen fija con texto.
    - Incluir un texto descriptivo para lectores de pantalla.
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 12.4_
  - [x] 5.2 Crear el componente `Portada`
    - Mostrar «Aprende a Jugar», la actividad única «Encuentra la pareja», una frase de instrucción, el `Ejemplo` y el botón «Jugar».
    - Implementar «Jugar» como `<button>` que navega a `#/parejas` con `useNavigate`, para que funcione con Enter y con la barra espaciadora.
    - Evitar cuentas, anuncios y comparaciones.
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 10.7_

- [x] 6. Construir el juego
  - [x] 6.1 Crear `TarjetaFigura`
    - Usar `<button>` con `aria-label` de `nombreAccesible` y sin `disabled`.
    - Mostrar la forma y el nombre escrito de la figura, el contorno y el texto «Seleccionada», o la marca y el texto «Pareja encontrada».
    - Mostrar contorno punteado y la palabra «Pista» cuando la pista apunta a su figura.
    - _Requirements: 3.4, 4.1, 4.4, 6.3, 7.2, 10.2, 11.2, 12.1, 13.2_
  - [x] 6.2 Crear `Tablero` y `PantallaJuego`
    - Conectar `useRonda` con las tarjetas y los controles «Pista», «Reiniciar» y «Volver al inicio», este último como `<button>` con `useNavigate`.
    - Mostrar una instrucción de una frase y mantener el orden del DOM: encabezado, instrucción, tarjetas, controles, mensaje.
    - Desactivar «Pista» con `estaCompleta` y mostrar «Volver a jugar» y «Volver al inicio» al terminar.
    - Cuando la Ronda pase de incompleta a completa con la pantalla abierta, anunciar el resultado y mover el foco a «Volver a jugar». No mover el foco si se entra con una Ronda ya completa.
    - Tras «Volver a jugar», mover el foco a la primera tarjeta.
    - Usar separación de al menos 8 px entre controles, una cuadrícula adaptable desde 320 px y ningún reloj.
    - _Requirements: 3.1, 3.3, 3.5, 7.5, 8.1, 8.2, 8.3, 8.4, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.9, 10.4, 10.7, 11.3, 14.1, 14.2_

- [x] 7. Integrar la aplicación
  - [x] 7.1 Crear `App`, `ErrorBoundary` y `main.tsx`
    - Definir las rutas `#/` y `#/parejas` con `HashRouter`, montar el `RondaProvider` por encima de las rutas y redirigir las rutas desconocidas a `#/`.
    - Mostrar en el `ErrorBoundary` «Algo salió mal» y un botón «Volver al inicio», sin registrar datos.
    - Llamar a `useFocoEncabezado` en ambas pantallas.
    - _Requirements: 1.4, 9.3, 9.6, 10.6, 10.7, 15.1, 16.5_

- [x] 8. Escribir las pruebas de componentes
  - [x]* 8.1 Probar la Portada y el Ejemplo
    - Comprobar título, actividad única, frase, botón «Jugar» activado con Enter y con la barra espaciadora, ejemplo, repetición del ejemplo y ausencia de cuentas y anuncios.
    - _Requirements: 1.1, 1.2, 1.3, 1.5, 2.1, 2.2, 2.5, 10.7_
  - [x]* 8.2 Probar el juego en curso y completo
    - Comprobar tarjetas, controles, teclado con Enter y espacio (incluido «Volver al inicio»), región viva, anuncio y foco en «Volver a jugar» al finalizar, foco en la primera tarjeta tras «Volver a jugar» y ausencia de puntuación.
    - Comprobar que volver al inicio y entrar de nuevo conserva selección y parejas, que no se escribe en `Storage` y que la pista con una tarjeta seleccionada apunta a su figura.
    - _Requirements: 3.1, 3.2, 3.3, 3.5, 7.6, 8.1, 8.2, 8.3, 8.4, 9.4, 9.6, 9.7, 9.9, 10.2, 10.3, 10.7, 13.3_
  - [x]* 8.3 Auditar la accesibilidad con axe
    - Revisar Portada, juego en curso y juego completo, y comprobar `lang="es"` en `index.html`.
    - _Requirements: 12.2, 13.1, 13.4_

- [x] 9. Checkpoint: comprobar la interfaz
  - Ejecutar `npm run test` y `npm run build`. Abrir la aplicación con `npm run dev` y jugar una ronda con teclado y con ratón. Si hay dudas, consultar al equipo.

- [x] 10. Escribir las pruebas de extremo a extremo
  - [x]* 10.1 Probar el recorrido con teclado, el tacto y las medidas
    - Recorrer Portada, Jugar, errar, pista, acertar, terminar, reiniciar y volver solo con teclado.
    - Usar Enter y la barra espaciadora en «Jugar» y en los demás botones.
    - Comprobar que volver al inicio y entrar de nuevo conserva la ronda.
    - Repetir con emulación táctil y medir con `boundingBox` el área de 44 × 44 px y la separación de 8 px.
    - _Requirements: 1.4, 9.3, 9.6, 10.1, 10.4, 10.5, 10.6, 10.7, 11.2, 11.3, 11.4_
  - [x]* 10.2 Probar ventana pequeña, zoom y movimiento reducido
    - Comprobar 320 px, cambio de orientación con la ronda conservada, zoom al 200 % y `prefers-reduced-motion`, todo sin desplazamiento horizontal.
    - _Requirements: 2.4, 12.3, 12.4, 14.1, 14.2_
  - [x]* 10.3 Probar privacidad, red, recarga y navegadores
    - Comprobar que tras jugar `localStorage`, `sessionStorage` y cookies están vacíos y que no hay solicitudes a otros orígenes.
    - Recargar `#/parejas` en la vista previa, comprobar que empieza una ronda nueva y ejecutar en Chromium, Firefox y WebKit.
    - _Requirements: 9.8, 14.3, 15.2, 15.3, 16.5_

- [x] 11. Preparar la construcción y la documentación
  - [x] 11.1 Comprobar la construcción estática
    - Ejecutar `npm run build` y servir `dist/` con un servidor de archivos estáticos, sin servidor de aplicación.
    - Comprobar que `package.json` incluye React, TypeScript, Vite y Tailwind y que no hay secretos en el repositorio.
    - _Requirements: 15.1, 16.1, 16.2, 16.3, 16.4_
  - [x] 11.2 Actualizar la documentación del equipo
    - Actualizar `README.md` con el alcance de la entrega y las instrucciones de uso.
    - Reemplazar HTML, CSS y JavaScript por el stack acordado y la ruta `#/parejas`.
    - Documentar cómo ejecutar las pruebas y los pasos manuales de lector de pantalla, móvil real y publicación en AWS.
    - _Requirements: 16.1, 16.5_

- [ ] 12. Checkpoint final
  - Revisar con el equipo qué pruebas se ejecutaron y cuáles siguen pendientes, en especial las manuales. Dejar los commits y las fusiones al equipo.

## Notes

- Las tareas con `*` son opcionales, pero conviene hacerlas antes de dar por buena la primera versión.
- Los criterios 11.5, 12.5, 12.6, 15.4 y 15.5 se resuelven por diseño o por revisión del equipo, sin prueba automática.
- La compilación, las pruebas locales y el archivo sin conexión se han comprobado. Queda la revisión manual con lector de pantalla y móvil físico. El despliegue en AWS se hará por separado.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2", "2.1"] },
    { "id": 2, "tasks": ["2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8", "2.9", "4.1", "4.3"] },
    { "id": 3, "tasks": ["2.10", "4.2", "5.1"] },
    { "id": 4, "tasks": ["3", "5.2", "6.1"] },
    { "id": 5, "tasks": ["6.2"] },
    { "id": 6, "tasks": ["7.1"] },
    { "id": 7, "tasks": ["8.1", "8.2", "8.3", "11.1"] },
    { "id": 8, "tasks": ["9", "11.2"] },
    { "id": 9, "tasks": ["10.1", "10.2", "10.3"] },
    { "id": 10, "tasks": ["12"] }
  ]
}
```
