# Design Document

## Overview

Este diseño cubre la primera versión jugable de Aprende a Jugar: una **Portada** y el juego **Encuentra la pareja**, como una aplicación de una sola página (SPA) con React, TypeScript, Vite y Tailwind CSS. El resultado de la construcción es un Paquete Estático que se publicará en AWS.

### Decisiones clave

| Decisión | Elección | Motivo |
| --- | --- | --- |
| Lógica del juego | Módulo TypeScript puro con un reductor, sin dependencias de React | Se puede probar con pruebas basadas en propiedades y sin navegador. |
| Estado de la ronda | `useReducer` dentro de un `RondaProvider` (contexto de React) montado en `App` | La Ronda sobrevive al paso entre Portada y Juego solo en la Memoria de Sesión. No hace falta una librería de estado ni almacenamiento (Req. 9.6 a 9.8, 15.2). |
| Botones de navegación | «Jugar», «Volver al inicio» y «Volver a jugar» son `<button>` nativos y navegan con `useNavigate` | Un enlace `<a>` no se activa con la barra espaciadora. Con `<button>` funcionan Enter y espacio (Req. 10.7). |
| Enrutado | `HashRouter` de React Router (`#/` y `#/parejas`) | Recargar una ruta funciona en cualquier alojamiento estático (Requisito 16.5) sin reglas de reescritura en S3 o CloudFront. |
| Orden de las tarjetas | Fijo: círculo, triángulo, círculo, triángulo | La ronda es repetible, como pide el README. No hay aleatoriedad que probar. |
| Reintento | La selección se limpia al instante, sin temporizadores | Evita presión de tiempo y estados intermedios que confundan al lector de pantalla. |
| Mensajes | La lógica produce un tipo de mensaje con datos. La interfaz lo convierte en texto | Separa la regla del idioma y permite probar la regla sin comparar frases. |
| Estilos | Tailwind con variantes `motion-reduce:` y `focus-visible:` y una paleta propia con contraste comprobado | Cubre movimiento reducido, foco y contraste desde un solo lugar. |
| Tipografía | Fredoka y Nunito incluidas en el paquete, con fuentes del sistema de respaldo | Cumple el requisito 15.3 sin solicitudes a terceros. |
| Almacenamiento | Ninguno | Cumple el Requisito 15.2. |
| Despliegue en AWS | Amazon S3 privado + CloudFront con Origin Access Control y una política de cabeceras de seguridad | Sitio estático, sin servidor. La infraestructura como código se tratará en una spec posterior. |

### Decisiones aprobadas

- Ruta interna `#/parejas` con `HashRouter`.
- Área mínima de 44 × 44 px y separación mínima de 8 px.
- React, TypeScript, Vite y Tailwind CSS.
- El README se actualiza en la tarea 11.2.

## Architecture

```mermaid
flowchart TD
  Navegador --> Main[main.tsx]
  Main --> App[App: HashRouter + RondaProvider]
  App -->|"#/"| Portada
  App -->|"#/parejas"| PantallaJuego
  Portada --> Ejemplo
  PantallaJuego --> Contexto[RondaProvider: useReducer en memoria]
  Contexto --> Reductor[logica/ronda.ts: reductor puro]
  PantallaJuego --> Tablero
  Tablero --> TarjetaFigura
  TarjetaFigura --> FiguraSvg
  PantallaJuego --> MensajeEstado
  PantallaJuego --> Mensajes[logica/mensajes.ts: tipo de mensaje a texto]
  Portada --> FocoEncabezado[hook useFocoEncabezado]
  PantallaJuego --> FocoEncabezado
```

Estructura de carpetas prevista:

```text
src/
  main.tsx
  App.tsx
  index.css                  # directivas de Tailwind y tokens de color
  logica/
    ronda.ts                 # tipos, estado inicial, reductor, nombres accesibles
    mensajes.ts              # tipo de mensaje a texto en español
  componentes/
    Portada.tsx
    Ejemplo.tsx
    PantallaJuego.tsx
    Tablero.tsx
    TarjetaFigura.tsx
    FiguraSvg.tsx
    MensajeEstado.tsx
    BotonAccion.tsx
  hooks/
    useFocoEncabezado.ts
  contexto/
    RondaContext.tsx         # RondaProvider y hook useRonda
index.html                   # lang="es", sin recursos externos
```

El flujo de datos es de un solo sentido. La interfaz envía acciones al reductor. El reductor devuelve un estado nuevo. La interfaz dibuja ese estado y `MensajeEstado` anuncia el mensaje.

## Components and Interfaces

### Lógica (`logica/ronda.ts`)

```ts
export type Figura = 'circulo' | 'triangulo';

export interface Tarjeta {
  id: number;            // 0 a 3, también define la posición
  figura: Figura;
}

export type Mensaje =
  | { tipo: 'rondaNueva' }
  | { tipo: 'primeraElegida' }
  | { tipo: 'parejaEncontrada'; figura: Figura; faltan: number }
  | { tipo: 'noCoinciden' }
  | { tipo: 'mismaTarjeta' }
  | { tipo: 'yaEncontrada'; figura: Figura }
  | { tipo: 'pista'; figura: Figura; porSeleccion: boolean }
  | { tipo: 'rondaCompleta' };

export interface EstadoRonda {
  tarjetas: readonly Tarjeta[];
  seleccion: readonly number[];      // ids elegidos en el intento actual, 0 o 1 elementos
  resueltas: readonly Figura[];      // figuras con pareja encontrada
  pista: Figura | null;              // figura resaltada por la última pista
  mensaje: Mensaje;
}

export type Accion =
  | { tipo: 'seleccionar'; id: number }
  | { tipo: 'pedirPista' }
  | { tipo: 'reiniciar' };

export function estadoInicial(): EstadoRonda;
export function reducir(estado: EstadoRonda, accion: Accion): EstadoRonda;
export function estaCompleta(estado: EstadoRonda): boolean;
export function puedePedirPista(estado: EstadoRonda): boolean;
export function nombreAccesible(estado: EstadoRonda, id: number): string;
```

Reglas del reductor:

| Acción y condición | Resultado |
| --- | --- |
| `seleccionar` con una tarjeta de una figura resuelta | `seleccion`, `resueltas` y `pista` no cambian. Solo cambia `mensaje = yaEncontrada(figura)`. |
| `seleccionar` con `seleccion = []` y tarjeta no resuelta | `seleccion = [id]`, `pista = null`, `mensaje = primeraElegida`. |
| `seleccionar` con `seleccion = [id]` (misma tarjeta) | `seleccion = []`, `pista = null`, `mensaje = mismaTarjeta`. |
| `seleccionar` con otra tarjeta de la misma figura | La figura se añade a `resueltas`, `seleccion = []`, `pista = null`. El mensaje es `parejaEncontrada` o `rondaCompleta` si ya están todas. |
| `seleccionar` con otra tarjeta de otra figura | `seleccion = []`, `pista = null`, `mensaje = noCoinciden`. `resueltas` no cambia. |
| `pedirPista` con una tarjeta seleccionada | `pista` = figura de la tarjeta seleccionada, `mensaje = pista(figura, porSeleccion = true)`. `seleccion` y `resueltas` no cambian. |
| `pedirPista` sin tarjeta seleccionada y con figuras sin resolver | `pista` = primera figura sin resolver en el orden del tablero, `mensaje = pista(figura, porSeleccion = false)`. `seleccion` y `resueltas` no cambian. |
| `pedirPista` con la ronda completa | Estado sin cambios. |
| `reiniciar` | `estadoInicial()` con `mensaje = rondaNueva`. |

`estadoInicial()` construye las cuatro tarjetas en el orden círculo, triángulo, círculo, triángulo, con `mensaje = rondaNueva`.

### Mensajes (`logica/mensajes.ts`)

`textoMensaje(m: Mensaje): string` devuelve la frase en español. Ejemplos:

| Tipo | Texto |
| --- | --- |
| `primeraElegida` | «Elegiste una tarjeta. Busca otra con la misma forma.» |
| `parejaEncontrada` | «¡Encontraste los círculos! Falta 1 pareja.» |
| `noCoinciden` | «Busca otra figura con la misma forma.» |
| `mismaTarjeta` | «Esa es la misma tarjeta. Elige otra.» |
| `yaEncontrada` | «Esa pareja ya está encontrada.» |
| `pista` sin selección | «Mira los triángulos. Busca los dos iguales.» |
| `pista` con selección | «Busca otro triángulo, igual al que elegiste.» |
| `rondaCompleta` | «¡Encontraste las dos parejas!» |
| `rondaNueva` | «Empezó una ronda nueva.» |

Los textos usan oraciones cortas y evitan culpar al jugador (Requisitos 5.4 y 12.6).

### Componentes de interfaz

| Componente | Responsabilidad | Requisitos |
| --- | --- | --- |
| `App` | Define las rutas `#/` y `#/parejas` con `HashRouter` y monta el `RondaProvider` por encima de las rutas. | 1.4, 9.3, 9.6, 16.5 |
| `RondaProvider` y `useRonda` | Guardan `EstadoRonda` con `useReducer(reducir, estadoInicial())` en memoria y exponen `estado` y `enviar(accion)`. No leen ni escriben `localStorage`, `sessionStorage` ni cookies. Recargar la página crea una Ronda nueva. | 9.6, 9.7, 9.8, 15.2 |
| `Portada` | Título, actividad única, frase de instrucción, `Ejemplo` y botón «Jugar». Es un `<button>` que navega a `#/parejas` con `useNavigate`. | 1.1 a 1.5, 10.7 |
| `Ejemplo` | Dos tarjetas iguales con una animación breve y el botón «Ver ejemplo otra vez». Al activarlo cambia su `key` para reiniciar la animación. Con `motion-reduce` muestra una imagen fija con texto. Incluye texto descriptivo. | 2.1 a 2.5 |
| `PantallaJuego` | Lee el estado con `useRonda` y envía acciones. Muestra instrucción, `Tablero`, controles y `MensajeEstado`. Cuando la Ronda pasa de incompleta a completa mientras la pantalla está abierta, mueve el foco al botón «Volver a jugar». Tras «Volver a jugar», enfoca la primera tarjeta. | 3.x, 7.x, 8.x, 9.x |
| `Tablero` | Cuadrícula de dos columnas con las cuatro tarjetas, con separación mínima de 8 px. | 3.1, 11.3, 14.1 |
| `TarjetaFigura` | `<button>` con `aria-label` de `nombreAccesible`. Muestra `FiguraSvg` y el nombre escrito de la figura. Estado: contorno grueso y texto «Seleccionada», o marca y texto «Pareja encontrada». No usa `disabled`, para poder anunciar «ya encontrada». | 3.4, 4.1, 4.4, 6.x, 10.2, 11.x, 12.1, 13.2 |
| `FiguraSvg` | Dibuja círculo o triángulo con SVG decorativo (`aria-hidden`). | 12.1 |
| `MensajeEstado` | Región `role="status"` (`aria-live="polite"`) que está siempre en el DOM. Muestra el texto del mensaje actual. | 4.3, 5.1, 13.3 |
| `BotonAccion` | Botón con área mínima de 44 × 44 px y estilo de foco visible. Se usa para «Pista», «Reiniciar», «Volver al inicio» y «Volver a jugar». | 3.5, 11.1, 11.2 |
| `useFocoEncabezado` | Al montar una pantalla, enfoca su `<h1>` (con `tabIndex={-1}`). | 10.6 |

Detalles de comportamiento:

- «Pista» se desactiva con el atributo `disabled` cuando `estaCompleta` es verdadero (Requisito 7.5). En ese estado aparecen «Volver a jugar» y «Volver al inicio» (Requisito 8.2). «Reiniciar» y «Volver al inicio» siguen visibles durante toda la ronda (Requisito 9.4).
- Con `pista` distinta de `null`, las dos tarjetas de esa figura muestran un contorno punteado y la palabra «Pista». Así no depende del color.
- Todos los controles activables son elementos `<button>` nativos, incluidos «Jugar», «Volver al inicio» y «Volver a jugar». No se usan `<a>` ni `div` con `role="button"`. La navegación se hace con `useNavigate` desde `onClick`. Así Enter y la barra espaciadora funcionan sin código extra, y la acción se ejecuta al soltar (Requisitos 10.2, 10.3, 10.7, 11.6).
- Al completar la Ronda, `MensajeEstado` anuncia «¡Encontraste las dos parejas!» y, en el mismo cambio, el foco pasa a «Volver a jugar» (Requisitos 8.1, 8.3). Como el cambio de foco puede interrumpir un anuncio cortés, se comprueba a mano con lector de pantalla. Si se pierde el anuncio, se evaluará `aria-live="assertive"` solo para este mensaje.
- Al activar «Volver a jugar», el botón desaparece, así que el foco pasa a la primera tarjeta (Requisito 9.9).
- Al volver a la Portada y entrar otra vez en el Juego, `PantallaJuego` muestra el estado guardado en el `RondaProvider`. El foco va al `<h1>` y no al botón «Volver a jugar», aunque la Ronda esté completa (Requisitos 9.6, 10.6).
- El orden del DOM es: encabezado, instrucción, tarjetas, controles, mensaje de estado. Es el mismo orden visual y de lectura (Requisito 10.4).
- Tarjetas y controles usan `min-h-11 min-w-11` (44 px) y `gap-2` (8 px) como mínimo, y en móvil las tarjetas son bastante más grandes.
- Colores: una paleta de tokens en `index.css` con texto sobre fondo de al menos 4,5:1 y contorno de foco de al menos 3:1. Se usa `rem` para que el texto crezca con la ampliación (Requisito 12.3).
- No hay `setTimeout`, relojes ni animaciones que parpadeen (Requisitos 9.5, 12.5).

## Data Models

### `EstadoRonda`

Definido arriba. Invariantes del modelo:

1. `tarjetas` siempre tiene 4 elementos: 2 círculos y 2 triángulos.
2. `seleccion` tiene como máximo 1 elemento y nunca contiene una tarjeta de una figura resuelta.
3. `resueltas` no tiene figuras repetidas.
4. No hay contador de intentos, puntuación, tiempo ni nombre de jugador (Requisitos 5.4, 8.4, 15.1).

### Nombre accesible de una tarjeta

`nombreAccesible(estado, id)` conserva el texto visible de la figura y del estado en orden, añade «pista» cuando corresponde y termina con la posición.

| Estado de la tarjeta | Ejemplo |
| --- | --- |
| Sin elegir | «Círculo, primera tarjeta» |
| Seleccionada | «Círculo, seleccionada, primera tarjeta» |
| Pareja resuelta | «Círculo, pareja encontrada, primera tarjeta» |

Las posiciones son «primera», «segunda», «tercera» y «cuarta».

## Error Handling

La aplicación no tiene red ni entrada de texto, así que los errores relevantes son de uso y de entorno.

| Situación | Tratamiento |
| --- | --- |
| Seleccionar dos veces la misma tarjeta | Se limpia la selección y se anuncia «Esa es la misma tarjeta. Elige otra.» (Req. 6.1, 6.2). |
| Seleccionar una tarjeta resuelta | La selección actual y las parejas no cambian, y se anuncia que ya está encontrada (Req. 6.3, 6.4). |
| Recargar o cerrar la pestaña | Se pierde la Memoria de Sesión y empieza una Ronda nueva. No se recupera nada (Req. 9.8). |
| Elegir dos figuras distintas | Se limpia la selección, se conservan las parejas y se anuncia una orientación (Req. 5.x). |
| Pedir una pista con la ronda completa | El botón está desactivado y el reductor ignora la acción (Req. 7.5). |
| `id` de tarjeta inexistente en el reductor | Se devuelve el mismo estado, sin lanzar excepción. Es una defensa de programación y la interfaz no lo produce. |
| Ruta desconocida | `App` redirige a `#/` (Portada). |
| Error de renderizado de React | Un `ErrorBoundary` en `App` muestra el mensaje «Algo salió mal» y un botón «Volver al inicio» que restablece el error y navega a `#/`. No registra ni envía datos. |
| JavaScript desactivado | `index.html` incluye un `<noscript>` con un mensaje breve en español. |

## Testing Strategy

Se combinan pruebas basadas en propiedades para la lógica con pruebas de ejemplo y de integración para la interfaz. Las propiedades solo se aplican al módulo `logica/`, porque el resto es presentación, navegación y configuración.

**Herramientas**

- **Vitest** como ejecutor de pruebas.
- **fast-check** para propiedades, con al menos 100 iteraciones por propiedad (`numRuns: 100` o más).
- **React Testing Library** y **@testing-library/user-event** para componentes.
- **vitest-axe** (o `axe-core`) para auditoría de accesibilidad.
- **Playwright** para pruebas e2e en Chromium, Firefox y WebKit, con emulación de móvil, de `prefers-reduced-motion` y de zoom.

**Generadores de fast-check**

- `arbAccion`: acción `seleccionar` con `id` entre 0 y 3, `pedirPista` o `reiniciar`.
- `arbSecuencia`: lista de 0 a 30 acciones.
- `arbEstado`: resultado de aplicar `arbSecuencia` a `estadoInicial()`. Solo genera estados alcanzables.

**Cada propiedad lleva una etiqueta** en un comentario: `Feature: plataforma, Property N: <texto>`. Hay una prueba por propiedad.

**Pruebas de ejemplo y de componente (Vitest + Testing Library)**

- Portada: título, actividad única, frase, botón «Jugar», ejemplo y «Ver ejemplo otra vez» (Req. 1.1 a 1.3, 1.5, 2.1, 2.2, 2.5).
- Juego: cuatro tarjetas, dos círculos y dos triángulos, controles presentes y mensaje de estado (Req. 3.1 a 3.5, 9.4).
- Estado completo: aparecen «Volver a jugar» y «Volver al inicio», el mensaje final está en la región viva, el foco va a «Volver a jugar» y no hay puntuación (Req. 8.1 a 8.4).
- «Volver a jugar» reinicia la ronda y enfoca la primera tarjeta (Req. 9.1, 9.9).
- Memoria de sesión: se juega parte de una ronda, se pulsa «Volver al inicio» y «Jugar», y se comprueba que se conservan selección y parejas. Se espía `Storage` para comprobar que no se escribe nada (Req. 9.6, 9.7).
- Teclado con `user-event`: Enter y espacio sobre tarjetas y botones, incluidos «Jugar» y «Volver al inicio» (Req. 10.2, 10.3, 10.7).
- Pista con tarjeta seleccionada: el mensaje y el resaltado apuntan a la figura de esa tarjeta (Req. 7.6).
- Región viva persistente y anuncio sin mover el foco (Req. 13.3).
- Auditoría con axe de Portada, Juego en curso y Juego completo (Req. 13.1, 12.2).
- `index.html` declara `lang="es"` (Req. 13.4).

**Pruebas e2e (Playwright)**

- Recorrido completo solo con teclado, usando Enter y la barra espaciadora en «Jugar» y en los demás botones: Portada, Jugar, errar, pista, acertar, terminar, reiniciar y volver (Req. 10.1, 10.4, 10.5, 10.6, 10.7, 1.4, 9.3).
- Ronda en memoria: jugar parte de la ronda, volver al inicio, entrar de nuevo y comprobar el estado. Recargar la página debe mostrar una ronda nueva (Req. 9.6, 9.8).
- Tamaño y separación medidos con `boundingBox` de tarjetas y botones (Req. 11.2, 11.3).
- Emulación táctil con `tap` (Req. 11.4).
- Viewport de 320 px, cambio de orientación y zoom al 200 % sin desplazamiento horizontal (Req. 12.3, 14.1, 14.2).
- `prefers-reduced-motion: reduce` sin animaciones en el ejemplo (Req. 2.4, 12.4).
- Tras jugar, `localStorage`, `sessionStorage` y cookies están vacíos, y todas las solicitudes de red son del mismo origen (Req. 15.2, 15.3).
- Recarga en `#/parejas` sobre el servidor de vista previa de Vite (Req. 16.5).
- Ejecución en Chromium, Firefox y WebKit (Req. 14.3).

**Pruebas de humo**

- `package.json` contiene React, TypeScript, Vite y Tailwind (Req. 16.1).
- `npm run build` genera `dist/` y se sirve con un servidor de archivos estáticos (Req. 16.2, 16.3).
- `.gitignore` excluye `.env*` y se ejecuta un escaneo de secretos antes de cada PR (Req. 16.4, 15.1).

**Pruebas manuales (pendientes hasta que exista el código)**

- Lector de pantalla (NVDA con Firefox o Chrome en Windows, VoiceOver en iOS): anuncios, nombres y estados de las tarjetas (Req. 13.2, 13.3).
- Móvil real: toque, tamaño de controles y ampliación del texto del sistema (Req. 11.x, 12.3).
- Revisión en escala de grises de las figuras y los estados (Req. 4.4, 12.1).
- Revisión del texto por una persona del equipo: frases breves y sin culpa (Req. 12.6, 12.5).
- Revisión de licencias de recursos y de datos ficticios (Req. 15.4, 15.5).
- Prueba de recarga de la Portada y el Juego en el despliegue de AWS (Req. 16.5).

## Correctness Properties

*Una propiedad es una característica que se cumple en todas las ejecuciones válidas del sistema. Es una declaración formal de lo que el sistema debe hacer.* Las propiedades se aplican al reductor y a las funciones puras de `logica/`.

### Property 1: Dos tarjetas con la misma figura forman una pareja

*Para cualquier* estado alcanzable con una tarjeta no resuelta ya seleccionada, y *para cualquier* otra tarjeta distinta con la misma figura, seleccionarla debe añadir esa figura a `resueltas`, dejar `seleccion` vacía y producir un mensaje `parejaEncontrada` con `faltan` igual a las figuras aún sin resolver, o `rondaCompleta` si no queda ninguna.

**Validates: Requirements 4.2, 4.3**

### Property 2: Un intento fallido limpia la selección y conserva las parejas

*Para cualquier* estado alcanzable con una tarjeta no resuelta ya seleccionada, y *para cualquier* otra tarjeta sin resolver con una figura distinta, seleccionarla debe dejar `seleccion` vacía, mantener `resueltas` igual y producir el mensaje `noCoinciden`.

**Validates: Requirements 5.1, 5.2, 5.3**

### Property 3: Elegir dos veces la misma tarjeta no cuenta como pareja

*Para cualquier* estado alcanzable con `seleccion` vacía y *para cualquier* tarjeta no resuelta, seleccionarla dos veces seguidas debe dejar `seleccion` vacía, mantener `resueltas` igual y producir el mensaje `mismaTarjeta`.

**Validates: Requirements 6.1, 6.2**

### Property 4: Seleccionar una tarjeta resuelta no cambia la ronda

*Para cualquier* estado alcanzable, con o sin tarjeta seleccionada, y *para cualquier* tarjeta cuya figura está en `resueltas`, seleccionarla debe mantener `seleccion` y `resueltas` iguales y producir el mensaje `yaEncontrada` con esa figura.

**Validates: Requirements 6.3, 6.4**

### Property 5: La pista orienta sin resolver ni alterar la ronda y prioriza la figura seleccionada

*Para cualquier* estado alcanzable con al menos una figura sin resolver, pedir una pista debe dejar `seleccion` y `resueltas` iguales, fijar `pista` en una única figura que no está en `resueltas` y producir el mensaje `pista` con esa figura. Si hay una tarjeta seleccionada, esa figura debe ser la de la tarjeta seleccionada y `porSeleccion` debe ser verdadero. Si no la hay, debe ser la primera figura sin resolver en el orden del tablero. Pedir la pista una segunda vez debe producir el mismo estado que la primera. *Para cualquier* estado completo, pedir una pista debe devolver el mismo estado.

**Validates: Requirements 7.1, 7.2, 7.3, 7.4, 7.5, 7.6**

### Property 6: Invariantes de la ronda en cualquier secuencia de acciones

*Para cualquier* secuencia de acciones aplicada a `estadoInicial()`, en cada paso se cumple que: `seleccion` tiene como máximo un elemento y no contiene tarjetas resueltas; `resueltas` no tiene figuras repetidas; `resueltas` solo pierde elementos cuando la acción es `reiniciar`; y `estaCompleta` es verdadero si y solo si `resueltas` contiene las dos figuras, momento en el que el mensaje, tras la acción que completó la ronda, es `rondaCompleta`.

**Validates: Requirements 5.3, 8.1**

### Property 7: Reiniciar devuelve la ronda al principio

*Para cualquier* estado alcanzable, la acción `reiniciar` debe producir un estado con `seleccion` vacía, `resueltas` vacía, `pista` nula, las mismas cuatro tarjetas iniciales (dos círculos y dos triángulos) y el mensaje `rondaNueva`.

**Validates: Requirements 3.2, 9.1, 9.2**

### Property 8: El nombre accesible de cada tarjeta indica su figura, su posición y su estado

*Para cualquier* estado alcanzable y *para cualquier* tarjeta, `nombreAccesible` debe incluir el nombre de su figura y su posición. Debe incluir «seleccionada» si y solo si la tarjeta está en `seleccion`, y «pareja encontrada» si y solo si su figura está en `resueltas`.

**Validates: Requirements 3.4, 13.2**

## Requirements Coverage

Los criterios que no aparecen en una propiedad se cubren con pruebas de ejemplo, de integración, de humo o manuales, como se indica en la estrategia de pruebas. Los criterios sin prueba automática son 2.3, 11.5, 12.5, 12.6, 15.4 y 15.5, que se resuelven por diseño o por revisión del equipo.
