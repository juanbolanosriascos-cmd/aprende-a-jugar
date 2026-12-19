# Continuar el juego en Kiro

Abre `aprende-a-jugar` en Kiro y comprueba tu [rama personal](../CONTRIBUTING.md) con `git branch --show-current`. En el chat de Kiro selecciona **Spec**. Para trabajar con la especificación existente, escribe `#spec` y elige **plataforma**. También puedes indicar la ruta `.kiro/specs/plataforma/` en el mensaje.

La misma spec cubre la portada y el juego en React. Consulta sus [requisitos](../.kiro/specs/plataforma/requirements.md), [diseño](../.kiro/specs/plataforma/design.md) y [tareas](../.kiro/specs/plataforma/tasks.md). Pega un bloque cada vez. El primer ejemplo propone una mejora futura que puedes cambiar por la tuya.

## 1. Acordar qué debe pasar

```text
Lee la spec plataforma y las instrucciones de .kiro/steering/.
Quiero poder repetir el ejemplo desde el juego sin perder la tarjeta
elegida ni las parejas encontradas. Comprueba si ya se puede hacer.
Si falta, propón criterios observables para teclado, pantalla táctil
y movimiento reducido. Incluye dónde quedaría el foco al terminar
el ejemplo. Explica qué cambiaría en el diseño actual. Por ahora
responde solo en el chat y deja los archivos intactos.
```

## 2. Planificar la mejora

```text
Incorpora la propuesta que acabamos de revisar en la spec plataforma.
Conserva los requisitos existentes y sus identificadores. Actualiza
el diseño y añade tareas pequeñas con sus pruebas en tasks.md.
Separa los cambios de interfaz de los de lógica, si hacen falta.
No implementes todavía ni ejecutes operaciones de escritura en Git.
```

## 3. Implementar una tarea

Sustituye el texto entre corchetes por el identificador y el nombre de la tarea elegida.

```text
Implementa solo [número y nombre] de .kiro/specs/plataforma/tasks.md.
Usa los componentes React y TypeScript existentes. Conserva la ruta
#/parejas, los reintentos sin penalización y la ronda solo en memoria.
Añade o ajusta las pruebas del comportamiento que cambies. Ejecuta
npm run test y npm run build. Si cambia la interacción, ejecuta también
npm run test:e2e. Explica qué pasó, cómo probarlo a mano y qué queda
pendiente. Conserva los cambios ajenos. No hagas commit, push ni merge.
```

## 4. Revisar antes de abrir una PR

Después de hacer el commit en tu rama y ejecutar `git fetch origin`, usa este prompt en el chat.

```text
Revisa git diff origin/main...HEAD y git status frente a la spec
plataforma. Comprueba que se pueda jugar con teclado, volver a intentar
y regresar a la portada sin perder la ronda. Revisa también si se
introdujo almacenamiento de datos o tráfico a terceros. Para cada fallo
indica el archivo, cómo reproducirlo y qué debería pasar. Propón un
título y una descripción según .github/pull_request_template.md.
Distingue las pruebas que viste ejecutarse de las pendientes.
No modifiques archivos ni publiques nada.
```
