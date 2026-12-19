# Requirements Document

## Introduction

Aprende a Jugar es una plataforma web de juegos didácticos en español para niños de 6 a 10 años con dificultades de aprendizaje. Pueden jugar solos o con un adulto al lado. La plataforma se construirá con React, TypeScript, Vite y Tailwind CSS, y se desplegará más adelante en AWS.

Esta primera spec cubre solo la primera versión jugable que propone el README: una portada y el juego **Encuentra la pareja**. En su primera ronda se ven cuatro tarjetas boca arriba con dos pares de figuras (dos círculos y dos triángulos). Así se practica la asociación visual sin tener que recordar dónde está cada figura.

Quedan fuera de esta spec, y se tratarán en specs posteriores:

- Más pares o tarjetas boca abajo (juego de memoria).
- Juegos de letras y de matemáticas básicas.
- Voz o sonido, y cualquier forma de guardar progreso de manera persistente.

Acuerdos tomados con el equipo:

- Público: niños de 6 a 10 años, solos o acompañados.
- Accesibilidad: WCAG 2.2 nivel AA, con lector de pantalla.
- Idioma: solo español, con instrucciones solo en texto.
- Dispositivos: móvil, tableta y escritorio, desde 320 px de ancho.
- Datos: no se guarda nada en el dispositivo. La Ronda solo se conserva en la memoria de la pestaña abierta.
- AWS: se trata como requisito no funcional y se detalla en el diseño.

Decisiones técnicas aprobadas:

- La pantalla del juego usa la ruta interna `#/parejas` con `HashRouter`, en lugar de `./juegos/parejas/index.html` del README.
- Los controles miden al menos 44 × 44 px y se separan al menos 8 px.
- La tecnología es React, TypeScript, Vite y Tailwind CSS.
- El README, que hoy propone HTML, CSS y JavaScript, se actualiza en la tarea 11.2.

## Glossary

- **Plataforma**: aplicación web Aprende a Jugar, formada por la Portada y los juegos.
- **Portada**: pantalla inicial de la Plataforma, desde la que se entra al Juego.
- **Juego**: la actividad «Encuentra la pareja».
- **Ronda**: una partida del Juego, desde que empieza hasta que se encuentran todas las parejas.
- **Tarjeta**: elemento seleccionable del Juego que muestra una figura.
- **Figura**: dibujo de una Tarjeta. En esta versión hay dos tipos: círculo y triángulo.
- **Pareja**: dos Tarjetas con el mismo tipo de Figura.
- **Pareja Resuelta**: Pareja ya encontrada en la Ronda actual.
- **Intento**: selección de dos Tarjetas distintas que no estén resueltas.
- **Pista**: mensaje breve que orienta al jugador sin resolver la Ronda completa.
- **Ejemplo**: demostración breve y repetible de cómo se juega.
- **Mensaje de Estado**: texto visible que el lector de pantalla anuncia sin mover el foco.
- **Jugador**: niño o adulto que usa la Plataforma.
- **Preferencia de Movimiento Reducido**: ajuste del sistema operativo o del navegador que pide limitar las animaciones.
- **Paquete Estático**: conjunto de archivos HTML, CSS, JavaScript y recursos que se sirve sin servidor de aplicación.
- **Memoria de Sesión**: estado de la Ronda que la Plataforma guarda solo en la memoria de la pestaña abierta. Se pierde al recargar o cerrar la pestaña y nunca se escribe en el dispositivo.

## Requirements

### Requirement 1: Portada con una sola actividad

**User Story:** Como jugador, quiero ver una portada clara con una sola actividad, para entender qué hacer sin leer mucho.

#### Acceptance Criteria

1. THE Portada SHALL mostrar el nombre «Aprende a Jugar» y una única actividad llamada «Encuentra la pareja».
2. THE Portada SHALL mostrar una instrucción de una sola frase para la actividad.
3. THE Portada SHALL mostrar un botón con el texto «Jugar».
4. WHEN el Jugador activa el botón «Jugar», THE Plataforma SHALL abrir la pantalla del Juego sin recargar la página.
5. THE Portada SHALL evitar cuentas, formularios de registro, anuncios y comparaciones entre jugadores.

### Requirement 2: Ejemplo repetible en la portada

**User Story:** Como jugador, quiero ver un ejemplo que pueda repetir, para recordar cómo se juega.

#### Acceptance Criteria

1. THE Portada SHALL mostrar un Ejemplo de dos Tarjetas con la misma Figura.
2. WHEN el Jugador activa el control «Ver ejemplo otra vez», THE Portada SHALL repetir el Ejemplo desde el principio.
3. THE Portada SHALL ofrecer el Ejemplo sin límite de repeticiones.
4. WHERE se activa la Preferencia de Movimiento Reducido, THE Portada SHALL mostrar el Ejemplo como una imagen fija con texto, sin animación.
5. THE Portada SHALL describir el Ejemplo con un texto que el lector de pantalla pueda leer.

### Requirement 3: Preparación de la ronda

**User Story:** Como jugador, quiero ver desde el principio cuatro tarjetas con figuras, para practicar la asociación visual sin tener que memorizar.

#### Acceptance Criteria

1. WHEN el Jugador abre el Juego y no hay una Ronda en la Memoria de Sesión, THE Juego SHALL iniciar una Ronda con cuatro Tarjetas boca arriba.
2. WHEN se inicia una Ronda, THE Juego SHALL mostrar dos Tarjetas con la Figura círculo y dos con la Figura triángulo.
3. THE Juego SHALL mostrar una instrucción de una sola frase junto a las Tarjetas.
4. THE Juego SHALL asignar a cada Tarjeta un nombre accesible que indique su Figura, por ejemplo «Círculo, primera tarjeta».
5. THE Juego SHALL mostrar los controles «Pista», «Reiniciar» y «Volver al inicio» con esos nombres.

### Requirement 4: Selección de tarjetas y parejas

**User Story:** Como jugador, quiero elegir dos tarjetas y que se conserven si son iguales, para ver mis aciertos.

#### Acceptance Criteria

1. WHEN el Jugador selecciona una Tarjeta no resuelta, THE Juego SHALL marcarla como seleccionada con un contorno y un texto, además del color.
2. WHEN el Jugador selecciona dos Tarjetas distintas con la misma Figura, THE Juego SHALL marcarlas como Pareja Resuelta y mantenerlas visibles.
3. WHEN se marca una Pareja Resuelta, THE Juego SHALL mostrar un Mensaje de Estado que indique la Figura encontrada y cuántas Parejas faltan.
4. THE Juego SHALL distinguir una Pareja Resuelta de una Tarjeta no resuelta con una marca visible y un texto, sin depender solo del color.

### Requirement 5: Intento fallido y reintento

**User Story:** Como jugador, quiero poder volver a intentarlo cuando me equivoco, para seguir jugando sin perder lo que ya encontré.

#### Acceptance Criteria

1. WHEN el Jugador selecciona dos Tarjetas distintas con Figuras diferentes, THE Juego SHALL mostrar un Mensaje de Estado que oriente la siguiente selección, por ejemplo «Busca otra figura con la misma forma».
2. WHEN el Jugador selecciona dos Tarjetas con Figuras diferentes, THE Juego SHALL quitar la marca de selección de ambas Tarjetas y permitir un nuevo Intento.
3. WHEN el Jugador hace un nuevo Intento, THE Juego SHALL conservar todas las Parejas Resueltas.
4. THE Juego SHALL permitir un número ilimitado de Intentos sin puntuación negativa ni mensajes que culpen al Jugador.

### Requirement 6: Selección repetida y tarjetas resueltas

**User Story:** Como jugador, quiero que el juego tolere selecciones repetidas, para no equivocarme por pulsar dos veces.

#### Acceptance Criteria

1. IF el Jugador selecciona dos veces la misma Tarjeta en un Intento, THEN THE Juego SHALL quitar su marca de selección y no contar el Intento como Pareja.
2. IF el Jugador selecciona dos veces la misma Tarjeta en un Intento, THEN THE Juego SHALL mostrar un Mensaje de Estado que le pida elegir otra Tarjeta.
3. IF el Jugador selecciona una Tarjeta de una Pareja Resuelta, THEN THE Juego SHALL mantener sin cambios la selección actual, las Parejas Resueltas y el recuento de Parejas.
4. IF el Jugador selecciona una Tarjeta de una Pareja Resuelta, THEN THE Juego SHALL mostrar un Mensaje de Estado que indique que esa Pareja ya está encontrada.

### Requirement 7: Pista a petición

**User Story:** Como jugador, quiero pedir una pista cuando no sé qué elegir, para avanzar sin que el juego resuelva todo por mí.

#### Acceptance Criteria

1. WHEN el Jugador activa el control «Pista», THE Juego SHALL mostrar un Mensaje de Estado que oriente hacia una Figura con Pareja sin resolver.
2. WHEN el Jugador activa el control «Pista», THE Juego SHALL resaltar como máximo una Pareja sin resolver.
3. THE Juego SHALL conservar la selección actual y las Parejas Resueltas cuando se muestra una Pista.
4. THE Juego SHALL permitir pedir una Pista sin límite y sin penalización.
5. WHEN la Ronda no tiene Parejas sin resolver, THE Juego SHALL desactivar el control «Pista».
6. WHEN hay una Tarjeta seleccionada y el Jugador activa el control «Pista», THE Juego SHALL dirigir la Pista hacia la Figura de esa Tarjeta.

### Requirement 8: Finalizar la ronda

**User Story:** Como jugador, quiero que el juego me avise al completar la ronda y me deje elegir qué hacer, para decidir si sigo jugando.

#### Acceptance Criteria

1. WHEN el Jugador encuentra la última Pareja, THE Juego SHALL mostrar un Mensaje de Estado que indique que se encontraron las dos parejas y anunciarlo al lector de pantalla.
2. WHEN se completa la Ronda, THE Juego SHALL mostrar los controles «Volver a jugar» y «Volver al inicio».
3. WHEN se completa la Ronda, THE Juego SHALL mover el foco al botón «Volver a jugar».
4. WHEN se completa la Ronda, THE Juego SHALL mostrar el resultado sin puntuación ni comparación con otros jugadores.

### Requirement 9: Reiniciar y salir

**User Story:** Como jugador, quiero reiniciar la ronda o salir en cualquier momento, para no quedarme atrapado.

#### Acceptance Criteria

1. WHEN el Jugador activa «Reiniciar» o «Volver a jugar», THE Juego SHALL iniciar una nueva Ronda sin Parejas Resueltas ni selección.
2. WHEN se reinicia la Ronda, THE Juego SHALL mostrar un Mensaje de Estado que indique que empezó una nueva Ronda.
3. WHEN el Jugador activa «Volver al inicio», THE Plataforma SHALL mostrar la Portada sin recargar la página.
4. WHILE la Ronda está en curso, THE Juego SHALL mantener visibles y activos los controles «Reiniciar» y «Volver al inicio».
5. THE Juego SHALL evitar relojes y cuentas atrás.
6. WHEN el Jugador activa «Volver al inicio» y después activa «Jugar», THE Plataforma SHALL mostrar la Ronda con las mismas Parejas Resueltas y la misma selección que tenía al salir.
7. THE Plataforma SHALL conservar la Ronda solo en la Memoria de Sesión, sin cookies, almacenamiento local, almacenamiento de sesión ni datos personales.
8. IF el Jugador recarga la página o cierra la pestaña, THEN THE Plataforma SHALL iniciar una Ronda nueva sin recuperar la anterior.
9. WHEN el Jugador activa «Volver a jugar», THE Juego SHALL mover el foco a la primera Tarjeta de la nueva Ronda.

### Requirement 10: Navegación con teclado

**User Story:** Como jugador que no usa el ratón, quiero completar todo con el teclado, para poder jugar con mis herramientas.

#### Acceptance Criteria

1. THE Plataforma SHALL permitir llegar a todos los controles de la Portada y del Juego con la tecla Tab y volver con Mayús + Tab.
2. WHEN el foco está en una Tarjeta, THE Juego SHALL permitir seleccionarla con Enter o con la barra espaciadora.
3. WHEN el foco está en un control, THE Plataforma SHALL activarlo con Enter o con la barra espaciadora.
4. THE Plataforma SHALL seguir un orden de foco que coincide con el orden visual y de lectura.
5. THE Plataforma SHALL permitir completar la Ronda, reiniciarla y volver a la Portada usando solo el teclado.
6. WHEN se abre una pantalla nueva, THE Plataforma SHALL mover el foco al encabezado principal de esa pantalla.
7. WHEN el foco está en el botón «Jugar» o en el botón «Volver al inicio» y el Jugador pulsa Enter o la barra espaciadora, THE Plataforma SHALL navegar a la pantalla correspondiente.

### Requirement 11: Foco visible, tamaño y tacto

**User Story:** Como jugador que usa pantalla táctil o tiene dificultades motrices, quiero controles grandes y separados, para acertar al pulsar.

#### Acceptance Criteria

1. WHILE un control tiene el foco, THE Plataforma SHALL mostrar un contorno visible con contraste de al menos 3:1 frente al fondo contiguo.
2. THE Plataforma SHALL mostrar cada control con un área mínima de 44 × 44 píxeles CSS.
3. THE Plataforma SHALL separar los controles adyacentes al menos 8 píxeles CSS.
4. WHEN el Jugador toca una Tarjeta o un control con el dedo, THE Plataforma SHALL responder igual que con teclado o ratón.
5. THE Plataforma SHALL evitar acciones que dependan de gestos complejos, de mantener pulsado o de arrastrar.
6. WHEN el Jugador pulsa un control, THE Plataforma SHALL ejecutar la acción al soltarlo, de modo que pueda corregir la pulsación antes.

### Requirement 12: Legibilidad, color y movimiento

**User Story:** Como jugador, quiero textos legibles y figuras fáciles de distinguir, para jugar sin esfuerzo.

#### Acceptance Criteria

1. THE Plataforma SHALL distinguir las Figuras por su forma y su nombre escrito, sin depender del color.
2. THE Plataforma SHALL mostrar el texto con un contraste de al menos 4,5:1 frente al fondo.
3. WHEN el Jugador amplía el texto hasta el 200 %, THE Plataforma SHALL mostrar todo el contenido y los controles sin pérdida de información ni desplazamiento horizontal.
4. WHERE se activa la Preferencia de Movimiento Reducido, THE Plataforma SHALL sustituir las animaciones por cambios sin movimiento.
5. THE Plataforma SHALL evitar elementos que parpadeen o destellen.
6. THE Plataforma SHALL usar oraciones breves y vocabulario sencillo, con una instrucción por paso.

### Requirement 13: Compatibilidad con lector de pantalla

**User Story:** Como jugador con baja visión o ceguera, quiero que mi lector de pantalla me explique qué ocurre, para jugar con autonomía.

#### Acceptance Criteria

1. THE Plataforma SHALL usar elementos semánticos y nombres accesibles en encabezados, botones y regiones.
2. WHEN cambia el estado de una Tarjeta, THE Juego SHALL exponer ese estado al lector de pantalla, con valores como «seleccionada» o «pareja encontrada».
3. WHEN el Juego muestra un Mensaje de Estado, THE Juego SHALL anunciarlo al lector de pantalla sin mover el foco.
4. THE Plataforma SHALL declarar el idioma español en el documento.

### Requirement 14: Pantallas y dispositivos

**User Story:** Como jugador, quiero usar la plataforma en móvil, tableta o escritorio, para jugar con el dispositivo que tenga.

#### Acceptance Criteria

1. THE Plataforma SHALL mostrar la Portada y el Juego sin desplazamiento horizontal en ventanas desde 320 píxeles de ancho.
2. WHEN cambia la orientación del dispositivo, THE Plataforma SHALL mantener visibles todas las Tarjetas y controles sin perder el estado de la Ronda.
3. THE Plataforma SHALL funcionar en las versiones actuales de Chrome, Firefox, Safari y Edge.

### Requirement 15: Privacidad y contenido

**User Story:** Como adulto responsable, quiero que la plataforma no recoja datos de los niños, para jugar con tranquilidad.

#### Acceptance Criteria

1. THE Plataforma SHALL evitar cuentas, inicio de sesión, rastreo, analítica, publicidad y recopilación de datos personales.
2. THE Plataforma SHALL evitar guardar progreso o ajustes en el dispositivo, incluidos cookies, almacenamiento local y almacenamiento de sesión.
3. THE Plataforma SHALL evitar solicitudes de red a terceros durante el juego, salvo los recursos propios del sitio.
4. THE Plataforma SHALL usar solo recursos gráficos y textos originales o con licencia adecuada.
5. THE Plataforma SHALL usar datos ficticios en ejemplos y pruebas.

### Requirement 16: Tecnología y despliegue

**User Story:** Como desarrollador, quiero una base técnica definida y desplegable en AWS, para mantener el proyecto con poco esfuerzo.

#### Acceptance Criteria

1. THE Plataforma SHALL construirse con React, TypeScript, Vite y Tailwind CSS.
2. WHEN se ejecuta el comando de construcción, THE Plataforma SHALL generar un Paquete Estático.
3. THE Paquete Estático SHALL funcionar sin servidor de aplicación ni base de datos.
4. THE Plataforma SHALL mantener credenciales, claves y datos reales fuera del repositorio.
5. WHEN se publica el Paquete Estático en un alojamiento estático de AWS, THE Plataforma SHALL permitir abrir y recargar la Portada y el Juego.
