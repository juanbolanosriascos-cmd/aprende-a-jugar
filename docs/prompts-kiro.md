# Prompts para Kiro

Antes de abrir el chat, comprueben con `git branch --show-current` que están en su [rama personal](../CONTRIBUTING.md). Abran la carpeta completa `aprende-a-jugar` para que Kiro lea las [reglas compartidas](../.kiro/steering/aprende-a-jugar.md).

## 1. Preparar dos especificaciones en paralelo

Una **spec** describe qué debe ocurrir, cómo se va a construir y qué tareas faltan. En el panel de Kiro, cada uno crea una [Feature Spec con Requirements-First](https://kiro.dev/docs/specs/feature-specs/requirements-first/). Elijan **Specs → + → Feature → Requirements-First** y peguen solo el bloque que les corresponda. Si la interfaz varía, busquen la creación de una Feature Spec en la paleta de comandos.

### Juan · Portada

```text
Crea la spec «inicio» en .kiro/specs/inicio/ para Aprende a Jugar.
Lee README.md y las instrucciones de steering del proyecto.
Redacta en español los requisitos de una portada web para niños con
dificultades de aprendizaje. Presenta una sola actividad, «Encuentra
la pareja», con una instrucción breve, un ejemplo que se pueda repetir
y un botón «Jugar». Prevé el estado «Próximamente» si el juego todavía
no está integrado. Cuando esté disponible, debe abrir
./juegos/parejas/index.html desde index.html.
Incluye criterios observables para teléfono, teclado, foco visible
y ampliación del texto. Indica qué decisiones faltan por acordar.
Limítate a los requisitos y espera mi revisión. No programes el juego.
```

### Jorge · Encuentra la pareja

```text
Crea la spec «parejas» en .kiro/specs/parejas/ para Aprende a Jugar.
Lee README.md y las instrucciones de steering del proyecto.
Redacta en español los requisitos de una ronda para practicar la
asociación visual. Presenta cuatro tarjetas visibles, dos círculos
y dos triángulos, con nombres accesibles. Se eligen dos tarjetas
distintas. Si coinciden, conserva la pareja. Si son diferentes,
ofrece una pista y otro intento sin borrar las parejas encontradas.
Incluye un ejemplo repetible, una pista a petición, reinicio y
«Volver al inicio» hacia ../../index.html desde juegos/parejas/index.html.
Define qué pasa al elegir dos veces la misma tarjeta, al intentar
usar una pareja resuelta y al terminar. Sin reloj ni penalizaciones.
Escribe criterios comprobables con teclado y tacto. Limítate a los
requisitos y espera mi revisión. No cambies la portada.
```

## 2. Revisar el plan antes de escribir código

Lean `requirements.md` y prueben los ejemplos en papel. Cuando estén de acuerdo, avancen en la misma spec a diseño y después a tareas. Usen cada bloque en su fase.

**Para el diseño**

```text
Diseña solo mi parte de la spec aprobada. Para la primera versión
propón HTML semántico, CSS y JavaScript sin dependencias ni servidor
de aplicación. Describe archivos, estados, navegación, gestión del
foco y pruebas manuales. Respeta las rutas del README y explica cómo
probar mi parte mientras la otra aún no existe. Detente en design.md.
```

**Para la lista de tareas**

```text
Divide el diseño en tareas pequeñas en tasks.md. Vincula cada tarea
con sus requisitos e indica cómo verificarla y de qué depende.
Separa la integración con la otra pantalla de las tareas que ya
puedo hacer. No implementes nada todavía.
```

Cada uno sube **solo su carpeta de spec** y abre su [primer PR](../CONTRIBUTING.md). Si Kiro generó una carpeta con otro nombre, revisen la ruta con `git status -uall` y ajusten el comando de Git. Revisen que coincidan las rutas y que ambos entiendan qué ocurre tras un error y al completar la ronda.

## 3. Programar una tarea cada vez

Cuando ambos planes estén en `main`, actualicen sus ramas. Abran su `tasks.md` en Kiro y ejecuten una tarea individual. Si usan el chat, seleccionen la spec con `#spec` y sustituyan el texto entre corchetes. Eviten **Run all Tasks** si solo van a trabajar en una parte.

```text
Implementa solo [número y nombre de tarea] de mi spec.
Lee sus requisitos y diseño. Enumera los archivos que vas a tocar.
Conserva los cambios existentes. Haz la modificación mínima y prueba
los criterios de esta tarea. Resume lo que cambió, cómo abrirlo en
el navegador y qué no pudiste comprobar. No hagas commit ni push.
```

## 4. Unir las pantallas y probar

Cuando las dos pantallas estén en `main`, Juan actualiza su rama y usa este prompt para el PR de integración.

```text
Comprueba que existen index.html y juegos/parejas/index.html.
Activa «Jugar» en la portada con la ruta relativa del README.
Verifica que se pueda entrar, pedir una pista, equivocarse, acertar,
terminar, reiniciar y volver al inicio sin recargar manualmente.
Si hay un problema dentro del juego, descríbelo para Jorge.
Explica qué comprobaste realmente y qué requiere una prueba manual.
```

| Prueba | Resultado esperado |
| --- | --- |
| Elegir dos veces la misma tarjeta | No se cuenta como pareja. |
| Elegir un círculo y un triángulo | Se permite reintentar y se explica qué buscar. |
| Acertar una pareja y volver a seleccionarla | No se suma otra vez. |
| Completar la ronda y reiniciar | Se anuncian los dos aciertos y la nueva ronda empieza desde cero. |
| Jugar solo con Tab, Enter o Espacio | Se distingue el foco y se puede terminar y salir. |
| Probar en un móvil y ampliar el texto en el navegador | Se leen las instrucciones y se alcanzan todos los controles. |

## 5. Pedir una revisión antes del PR

Después de `git fetch origin` y de guardar los cambios en commits locales, usen este prompt. La revisión de Kiro complementa la del compañero.

```text
Revisa git diff origin/main...HEAD con la spec de mi parte y la
plantilla .github/pull_request_template.md. Consulta también git status
para avisarme si faltan archivos por incluir. No modifiques nada.
Para cada fallo indica archivo, pasos para reproducirlo y resultado
esperado. Revisa accesibilidad y datos personales. Propón un título
y una descripción breve de PR. No marques pruebas que no se ejecutaron.
```

Más información sobre [trabajo con specs](https://kiro.dev/docs/specs/best-practices/) e [instrucciones compartidas de Kiro](https://kiro.dev/docs/steering/).
