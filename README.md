# Aprende a Jugar

Juegos didácticos en español para que los niños con dificultades de aprendizaje puedan practicar a su ritmo, pedir una pista y volver a intentar.

**Primera meta propuesta** · Abrir la portada, entrar en **Encuentra la pareja**, completar una ronda y elegir entre volver a jugar o regresar al inicio. En la primera ronda se muestran cuatro tarjetas boca arriba con dos pares de figuras. Así se puede practicar la asociación visual sin tener que recordar dónde está cada figura.

El repositorio comienza con la planificación y las instrucciones del equipo. La primera versión jugable queda por construir en Kiro.

## Cómo empezar hoy

1. Abran esta carpeta en Kiro, cada uno en su equipo. Sigan la [guía de Git y GitHub](CONTRIBUTING.md) para cambiar a su rama personal.
2. Acuerden a quién va dirigida la primera ronda, qué habilidad se quiere practicar y cómo sabrán que se puede jugar sin ayuda. Usen ejemplos ficticios.
3. En [Prompts para Kiro](docs/prompts-kiro.md), copien el prompt de su parte. Revisen el plan del otro mediante una pull request (PR) antes de programar.

## Reparto propuesto

| Persona y rama | Primer trabajo en Kiro | Archivos previstos |
| --- | --- | --- |
| `juanbolanosriascos-cmd` | Portada e instrucciones para empezar | `.kiro/specs/inicio/`, después `index.html` y `inicio/` |
| `jorgealejolopezzuluaga-sudo` | Ronda de parejas, pistas y reintentos | `.kiro/specs/parejas/`, después `juegos/parejas/` |

Para este prototipo proponemos HTML, CSS y JavaScript sin servidor de aplicación. La portada enlazará a `./juegos/parejas/index.html` y el juego volverá a `../../index.html`. Si la portada llega primero a `main`, se mostrará «Próximamente» hasta que exista el juego. Juan activará el enlace en un cambio pequeño cuando ambas partes estén listas.

## Cómo sabremos que funciona

- Se entiende qué hacer con una frase breve y un ejemplo que se puede volver a ver.
- La partida se puede completar con teclado y también con pantalla táctil. Las figuras se distinguen sin depender del color.
- Al elegir dos figuras distintas se puede volver a intentar sin perder avances. Una pista orienta sin resolver toda la ronda.
- Al completar las dos parejas se puede reiniciar o volver al inicio. No hay reloj, registro ni datos personales.

Después de probar esta ronda, decidan si conviene ajustar la dificultad o crear otro juego, por ejemplo, ordenar una secuencia de tres imágenes.

Las [instrucciones compartidas de Kiro](.kiro/steering/aprende-a-jugar.md) y la [plantilla de PR](.github/pull_request_template.md) ayudan a revisar estos puntos en cada cambio.
