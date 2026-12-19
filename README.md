# Aprende a Jugar

**Encuentra la pareja** es una actividad en español para niños de 6 a 10 años con dificultades de aprendizaje. La primera ronda usa dos círculos y dos triángulos visibles para practicar la asociación por forma. Se puede pedir una pista o volver a intentar sin reloj ni penalizaciones.

## Jugar sin instalar nada

1. Abre [Aprende-a-Jugar.html](entrega/Aprende-a-Jugar.html) en GitHub y pulsa **Download raw file** (flecha hacia abajo).
2. Abre el archivo descargado en tu navegador. Incluye el juego, las ilustraciones y las fuentes, y funciona sin conexión.
3. Pulsa **Jugar** y elige dos tarjetas con la misma figura. Cuando completes las dos parejas, usa **Volver a jugar** para repetir la ronda.

![Portada del juego con un gato que muestra dos círculos iguales](docs/portada.png)

## Controles y accesibilidad

- **Ver ejemplo otra vez** repite la demostración. En **Ajustes** puedes ampliar el texto, aumentar el contraste y reducir el movimiento.
- Con teclado, usa Tab y Mayús + Tab para desplazarte. Activa los botones con Enter o Espacio y cierra los ajustes con Escape.
- **Pista** señala una pareja pendiente. Si ya elegiste una tarjeta, la pista muestra figuras de esa misma forma.
- **Reiniciar** inicia otra ronda. **Volver al inicio** conserva la partida en memoria hasta que recargues o cierres la página.
- Cada tarjeta indica su figura y su estado con texto además de color. El juego anuncia los cambios mediante una región de estado y lleva el foco a **Volver a jugar** al completar la ronda.

No se solicitan cuentas ni datos personales. El juego no guarda partidas, no tiene analítica ni carga recursos de terceros.

## Desarrollo local

Esta versión usa React, TypeScript, Vite y Tailwind CSS. Para trabajar con el código instala Git y Node.js con npm. En Windows puedes ejecutar los siguientes comandos en PowerShell.

```powershell
git clone --branch juanbolanosriascos-cmd https://github.com/juanbolanosriascos-cmd/aprende-a-jugar.git
Set-Location aprende-a-jugar
npm.cmd ci
npm.cmd run dev
```

Abre la dirección que muestra Vite. La portada está en `#/` y el juego en `#/parejas`. En macOS o Linux usa `npm` y `npx` sin la extensión `.cmd`.

| Comando | Resultado |
| --- | --- |
| `npm run test` | Ejecuta Vitest, las propiedades de la ronda, las pruebas de componentes y las comprobaciones de axe. |
| `npx playwright install` | Instala los motores de navegador para las pruebas de extremo a extremo. |
| `npm run test:e2e` | Compila y prueba navegación, tacto emulado, ajustes, tamaño de pantalla, reinicio y privacidad en Chromium, Firefox y WebKit. |
| `npm run build` | Comprueba los tipos y genera la web estática en `dist/`. |
| `npm run preview` | Sirve la última compilación para verificarla localmente. |
| `npm run entrega` | Compila y regenera el archivo autónomo de `entrega/`. Hazlo antes de compartir cambios del juego. |

## Comprobaciones manuales pendientes

- Con NVDA o VoiceOver, recorrer las cuatro tarjetas, pedir una pista y confirmar que el lector anuncia el resultado y el botón para repetir.
- En un teléfono real, completar la ronda, girar la pantalla y comprobar que se conservan los aciertos y se leen las instrucciones con texto ampliado.
- Si se publica en AWS, servir los archivos de `dist/` desde el alojamiento estático y comprobar la entrada y recarga directa de `#/parejas`. El despliegue queda fuera de esta entrega.

## Proyecto en Kiro

La [especificación](.kiro/specs/plataforma/requirements.md), el [diseño](.kiro/specs/plataforma/design.md) y el [plan de tareas](.kiro/specs/plataforma/tasks.md) documentan esta primera versión. Para continuar, consulta los [prompts de Kiro](docs/prompts-kiro.md) y la [guía de colaboración](CONTRIBUTING.md).

Las ilustraciones son propias del proyecto. Las fuentes Fredoka y Nunito se distribuyen localmente bajo la licencia SIL Open Font License. El archivo de entrega incluye los avisos de licencia.
