# Cambios

## 2.14.1

- **Actualizar desde cualquier versión**: los programas instalados desde la 2.1.0 pasan de una vez a la última, sin zip nuevo. `programa` vuelve a 1 en `version.json` y no debe subir.

## 2.14.0

- **Título en el estadio** (`gloria` en `cine3d/estadio.js`): carrera hacia la copa, estadio a oscuras con los móviles encendidos, redoble, el capitán la levanta y estallan confeti, petardos, llamas y fuegos. Tifos con el escudo. En Worlds la copa baja del techo. Contra el gran rival, su grada se vacía.
- **Después del título** (`cine3d/premio.js`): recuerdo del primer título, trofeo del MVP, rúa por la ciudad y fin de año en la oficina con las copas de la temporada. Todas las finales y todos los títulos van ya a un estadio.
- **Estatus de campeón** (`juego/campeon.js`): los títulos de tres años suben las ofertas hasta un 85 % y los contratos en vigor. Las rachas salen en noticias, buzón y redes. Una estrella en la camiseta por cada Worlds.
- **Narrador** (`serie.js`): neutral y pendiente de la partida, con 30 frases nuevas grabadas.
- **Carga de las cinemáticas**: los sombreadores se guardan entre escenas, se compilan a la vez y se preparan en ratos libres. Si la gráfica se reinicia, se reintenta con menos calidad.
- **Arreglado**: tras la última final del año el torneo ya estaba cerrado, la escena de victoria fallaba y no salía ni ella ni la del título (`finM`, `esF`).
- **Saltar**: solo con el botón o el teclado. Antes, un clic dado mientras cargaba se ejecutaba después y la saltaba. Al saltar se calla todo lo que sonaba.
- **Optimización**: público, estadios, personas y ciudades con menos detalle de lejos y sin dibujar lo que no se ve.
- Tambores con sonido, escudos con borde claro en las pantallas, campamentos de la jungla en su claro y protección en «Avanzar semana».
- **Música de las finales**: una pieza de orquesta y coro para la entrada, que cae justo con la ceremonia, la salida de cada equipo y la copa, y un himno de campeones que arranca al levantar el trofeo y sigue en la rúa.
- **Rúa** sin banderas en las fachadas.
- **Movimiento** (`cine3d/humano.js`): capturas sin temblor ni tirón al repetirse, paso suave de un gesto a otro, pie de apoyo fijo, parpadeo y respiración. El público agita los brazos. Pulso y desenfoque de cámara.
- **Público más ligero** (`lejos` y `trocea` en `base.js`, `mota` en `gente.js`): hasta cinco niveles de detalle, luz por vértice de lejos y dibujo de cerca a lejos. Entre un 18 y un 38 % menos de triángulos con la misma imagen.
- **Luces y sombras** (`base.js`, `post.js`, `estadio.js`): contraluz con el color del equipo, menos neblina, sombras nítidas al contacto y suaves de lejos, y pliegues en la ropa.
- **Revisión de fallos** con un robot que pulsa al azar por todo el juego, en los tres idiomas y desde cada tipo de partida:
  - Escala de la interfaz: por encima de lo que cabía, los botones se salían por la derecha y por abajo (`zoomFit`). Ahora se ajusta a la ventana.
  - «Empezar la partida» queda fija abajo tras el draft. Antes había que bajar a buscarla.
  - Países sin nombre ni bandera: Rumanía, Suiza, Finlandia, Ucrania y otros doce.
  - Error al editar una composición con un titular sin cubrir, al abrir Ajustes desde la portada y al salir con una ficha abierta o repitiendo un título.
  - Mensaje del vestuario con nombres vacíos cuando no quedaba plantilla.
  - Repetición: frases a medio traducir en catalán e inglés y signos de puntuación dobles.

## 2.13.0

- **Imagen de las cinemáticas** (`cine3d/post.js`, `base.js`): texturas con relieve, reflejos, sombras de contacto, brillo por niveles, luz volumétrica y corrección de color. Solo con calidad media y alta.
- **Personas** (`cine3d/humano.js`, `juego/personas.js`): cuerpos de MakeHuman (CC0), con pelo, barba, gafas, tono de piel y altura de cada ficha. Las caras son inventadas. Movimientos de la base de capturas de la Universidad Carnegie Mellon. Se cargan aparte. Con calidad baja siguen los muñecos.
- **Finales en estadios** (`cine3d/estadio.js`): 39, uno por ciudad de los roadtrips. Son dibujos propios inspirados en los reales y sin marcas. Gradas llenas, ceremonia de apertura, salida de los equipos y cara a cara. Las usan las ligas de primer nivel, EMEA Masters, First Stand, MSI y Worlds.
- **Reparto de sedes** (`sedesY` en `escena.js`): cada liga rota por las ciudades de su región; MSI y First Stand, por las de todas; Worlds, por 16 grandes estadios sin repetir. En un mismo año no coinciden dos torneos en la misma ciudad si quedan libres. Un mensaje anuncia la sede.
- **Luces con los colores de los finalistas**: la fachada, la cubierta y los focos empiezan apagados y se encienden mitad y mitad. Dentro, el estadio pasa al color de cada equipo en su salida. Si los dos colores se parecen, el rival usa su segundo color.
- **«Gran Final»** en las pantallas de cualquier final.
- Rasgos de los jugadores: el reparto fallaba en muchos nombres y repetía barba y tono de piel.

## 2.12.0

- **Narrador con voz grabada en español** (`voz1.js`, `voz2.js`, lógica en `serie.js`): 39 frases, los equipos, los jugadores reales y las combinaciones de apodos inventados, encadenadas en el partido y en la escena final. Voz sintética hecha con Piper y el corpus Sharvard (CC BY 3.0). Se carga solo cuando hace falta. En Ajustes se puede volver a la del ordenador, que es la que siguen usando el catalán y el inglés.
- **Nota y MVP de la temporada** (`mercado.js`): la misma fórmula en los partidos jugados y simulados, comparada con el rival directo y lo normal en cada puesto. Ganar pesa el doble. También afecta al quinteto y a la gala. Las partidas empezadas se corrigen al abrirlas.
- Textos sin traducir en el cuerpo técnico y en el draft.

## 2.11.1

- **Final de partida en 3D** (`cine3d/final.js`): victoria y derrota, con versión larga al acabar la serie. Cambia según la partida: remontada, paliza, robo decisivo, puerta trasera, derbi. Se salta con un clic y se quita en Ajustes. Sin 3D, sale dibujada.
- **Asedio al Nexo** (`match.js`): con un inhibidor abierto, el minuto siguiente el equipo entra junto, caen las dos torres del Nexo, hay una última pelea y cae el Nexo. La defensa puede aguantar. Las torres del Nexo vuelven a los 3 minutos. Pocas veces hay puerta trasera.
- **Movimiento**: desde el 15 se juega en grupo.
- **Cangrejos del río**: a los 2:55 y cada 2:30.
- **Dragones**: los tres tipos se fijan al empezar y se enseñan desde que salen.
- Arreglos: fila propia en las tablas, destello del draft y textos que se pisaban en su resumen.

## 2.11.0

- **Barón, alma y Dragón Anciano** (`momentos.js`): cuenta atrás con la cámara en el foso, momento de retransmisión que se puede saltar y desactivar, auras en el mapa y tiempo restante en el marcador.
- **Robos** de objetivos por el jungla. Cuentan para el mejor jugador, los récords, dos logros, las redes, la prensa y el vestuario.
- **Almas distintas**: infernal, montaña, océano, nubes, hextech y quimtech ayudan cada una en algo. En la simulación, el equipo con alma gana entre el 75 y el 80 % de las partidas con cualquiera de ellas.
- **Tiempos del juego actual**: primer dragón a los 5:00 y cada 5; Anciano 6 minutos después del alma y cada 6; larvas a los 8:00, Heraldo a los 15:00 y Barón a los 20:00 y cada 6. Mejora del Barón, 3:00; del Anciano, 2:30. Quien muere la pierde. Los inhibidores vuelven a los 5 minutos y hay que tirarlos otra vez.
- **Sonidos** (`sonidos.js`): grada, tensión, robo, impacto y fuegos artificiales. Hechos con IA (Adobe Firefly y ElevenLabs).
- **Mapa**: campamentos que se limpian y vuelven, torres según su estado, inhibidores y Nexos. Dibujos propios, que se cambian arrastrando iconos con el nombre de CommunityDragon.
- **Carpeta `sonidos`** junto al .exe para sustituir los sonidos y poner música.
- El programa cambia (`programa` 3): esta versión necesita descargar el zip.

## 2.10.0

- **Composiciones** (`planes.js`): hasta tres, con su plan. Se practican por semanas y el dominio sube, o baja si cambia un titular, si un parche toca a sus campeones o si no se usan. El draft guía para completarlas y propone recambios. Los rivales preparan las suyas.
- **Plan de partida por fases**: primeros minutos, mitad y partida larga. Se elige antes de jugar o entre mapas y se entrena. Un plan sin trabajar deja dudas. El resumen dice si se cumplió.
- **Dragón Anciano**: sale seis minutos después del alma y vuelve cada seis. Durante tres minutos da ventaja en peleas y al cerrar la partida.
- **Vestuario**: unas setenta frases que dependen del último mapa y del marcador. Repetir el mismo tono en una serie pierde efecto.
- **Calendario** (`calendario.js`) en Competiciones, con resultados, próximos partidos y fechas de eliminatorias.
- **Victoria en un roadtrip**: cinemática nueva en 3D, y otra dibujada si no hay 3D.
- **Imágenes junto al juego**: el programa de Windows las guarda en `imagenes`, al lado del .exe, también las que se arrastran. Copia las que hubiera en Documentos o en la carpeta anterior, sin borrarlas. Si no puede escribir ahí, sigue usando Documentos.
- El programa cambia (`programa` 2): esta versión necesita descargar el zip.

## 2.9.0

- **Ciudades reales** (`juego/mapas.js`, `cine3d/real.js`): calles, edificios, parques, agua y puentes de las 40 ciudades, con datos de OpenStreetMap. Si el mapa no trae la altura de un edificio, se estima. Donde faltan edificios se completan con otros inventados. Los monumentos siguen siendo modelos propios.
- Cada monumento está en su sitio y orientado como en la realidad. La cámara evita que un edificio lo tape.
- **Banderas** (`cine3d/banderas.js`): la del país junto al nombre de la ciudad y en las calles. Barcelona lleva la catalana.
- Si el mapa no se puede cargar, sale la ciudad de antes.
- `mapas.js` es una base de datos derivada de OpenStreetMap y se ofrece con licencia ODbL 1.0. Se genera con `herramientas/mapas.py`.

## 2.8.0

- **Campeones** (`kits.js`): habilidades, roles y dificultad de los 173, según el parche 26.24. El efecto de cada habilidad es un resumen propio. Akshan, Rell, Seraphine y Vex no traían dificultad en los datos y llevan una estimada. De las habilidades salen sinergias, problemas contra el rival, momento fuerte y forma de luchar. Influyen en el draft sin decidirlo.
- **Repetición** (`serie.js`): jugadas clave sobre el mapa y el momento en que se decidió. También en los mapas simulados.
- **Vestuario entre mapas**: charla, cambio de plan, jugar para alguien y suplentes.
- **Rivales que te estudian**: recuerdan tus campeones y tu plan.
- **Narrador** con las voces del ordenador, en los tres idiomas.
- **Camiseta** por temporada (`vitrina.js`): diez diseños. Sale en las cinemáticas, da ingresos y se guarda.
- **Sala de trofeos** en 3D (`cine3d/sala.js`), con versión sencilla si no hay 3D.
- **Situaciones de inicio**: números rojos, a cuatro jornadas y últimos, equipo de juveniles y última oportunidad. Con medallas.
- **Comparar jugadores**.
- **Ayuda al pasar el ratón** y **copias por temporada** (`ayuda.js`). Se guardan las tres últimas de cada partida.
- Arreglado: algunos escudos inventados salían sin forma. Los nombres propios marcados ya no se traducen.

## 2.7.0

- **Castellano, catalán e inglés** (`textos.js`, `traducir.js`). Se elige en la portada o en Ajustes; la primera vez usa el del sistema. El juego guarda siempre en castellano, así que una partida se puede abrir en cualquiera de los tres. Entiende lo que escribes en los tres. Si falta un texto, sale en castellano.
- **Aspecto nuevo** (`tema.js`): columna derecha fija con lo pendiente, noticias y el botón de avanzar. Tema oscuro y claro, con el color de cada club.
- **Mercado inicial**: la carrera empieza con la ventana abierta. Los demás clubes solo fichan para cubrir a quien les quitas. Cuenta atrás en la cabecera.
- **Idiomas de las personas** (`idiomas.js`): nivel de cada jugador y del mánager, clases, intérpretes, efecto en la sinergia y en las ofertas de otros países.
- **Dos presupuestos** (`gestion.js`): general y sueldos. Personal, instalaciones y dinero inicial van según el tamaño de cada club.
- **Escudo propio** con una imagen tuya, que da también los colores del equipo.
- **Datos** (`datos.js`): historia, fundación y leyendas de unos 55 clubes, títulos de jugadores con el club, 129 edades reales y muchos más países. Las edades que no se han podido comprobar llevan «edad estimada».
- **Golden Road** en Logros, con seguimiento del año y escena propia.
- Buzón: lo que necesita respuesta impide avanzar. Botón de rechazar en patrocinios.
- Las escenas de título, final perdida y eliminación salen al acabar la serie, antes del resumen.
- Respuestas sugeridas más variadas, según la pregunta y el momento (`respuestas.js`).
- Cuadros: nombres correctos en ganadores y perdedores.
- Ciudades 3D sin solares vacíos.
- Botón de menú principal. El botón de retroceder del ratón ya no deja la pantalla en gris.
- El guardado ya no detiene la pantalla.
- Arreglado: escribir «1.200.000» en una negociación se leía como 1,2.

## 2.6.0

- **Cinemáticas en 3D** (`juego/cine3d.js`, hecho desde `cine3d/` con three.js). Roadtrips: viaje, vuelo sobre la ciudad, calle, pabellón, presentación de los cinco jugadores y choque de escudos. Hay 39 ciudades con sus monumentos. Si repites ciudad sale una versión corta.
- **Finales en 3D**, solo las que juega tu equipo: ciudad sede, estadio, camino de los dos equipos con sus resultados, quintetos frente a frente y trofeo. Los Worlds tienen ceremonia de apertura. Al ganar: nexo, celebración, el capitán levanta la copa y foto de campeones. Al perder, una escena corta. Las sedes las elige el juego.
- Seis trofeos de diseño propio, según el torneo. Se puede cargar la foto de cada copa y de cada jugador, que solo se guardan en tu ordenador.
- Aspecto de cada jugador editable en su ficha. Son muñecos, no retratos.
- Ajustes: calidad alta, media, baja o las cinemáticas dibujadas de antes. Si el ordenador no puede con el 3D, salen las dibujadas.
- **Vestuario**: capitán, shotcaller y química por parejas. Afecta como mucho en torno a un punto de nivel.
- **Aprender campeones jugando**: en cada mapa, más cuanto menos se domina el campeón. También en los partidos simulados y en los rivales.
- **Récords, 43 logros y salón de la fama** en Carrera.
- **Carrera de mánager**: entrevistas de trabajo, contrato, renovación, paro tras un despido e historial por clubes.
- **Bootcamp** en Corea o China antes de los torneos internacionales, con duración, enfoque y scrims.
- **Relación con otros clubes** en Redes: felicitar, picarse, scrims y apuestas.
- **Palmarés histórico real** de 18 competiciones. Lo que no se ha podido comprobar sale como «sin confirmar».
- T1 Esports Academy, completa salvo el top (en partidas nuevas).

## 2.5.0

- **Movimiento por el mapa**: cada jugada tiene participantes y lugar. Un suceso espera a que lleguen quienes participan. Quien pierde una pelea se retira, con poca vida se vuelve a base, los equipos se colocan antes de cada objetivo y las oleadas avanzan según las torres en pie. Medido en 150 partidas: bajas a distancia del 55 % a menos del 1 %; torres sin atacantes del 51 % al 0 %; Barón con menos de dos jugadores del 52 % al 0 %.
- **Oro**: sale solo de súbditos, oro pasivo, bajas, asistencias, placas, torres y objetivos. Calibrado con 1.467 partidas profesionales de 2026 (registro de Oracle's Elixir): oro por minuto, diferencias, bajas, torres y duración. Con 3.000 de ventaja al minuto 15 gana en torno al 88 %. Marcador, bajas y oro cambian cuando la jugada ocurre en el mapa.
- **Plantilla**: pestañas Primer equipo, Filial y Juveniles. Comparación con el titular antes de subir a alguien. Los juveniles se pueden mandar al filial. Se quitan Club > Filial y Fichajes > Cantera.
- **Jugadores reales** en academias y ligas regionales (`plantillas.js`), solo en partidas nuevas. Los puestos sin confirmar siguen con jugadores inventados.
- **Escudos**: si se confunden con el fondo pasan a blanco o van sobre una placa clara.
- **Champ select**: música de tensión por capas, más grave en eliminatorias, y latido en los últimos 10 segundos.
- Arrastrar imágenes del propio juego ya no abre el aviso de importar.

## 2.4.0

- Draft con aspecto de retransmisión: paneles con splash art, baneos, campeones gastados en la serie por posición y grada al terminar.
- Primera selección: se elige lado o turno, y el rival se queda con la otra opción.
- Fearless más visible, con consejos para guardar campeones. El repertorio de cada jugador cuenta también en los partidos simulados.
- Nota del draft con cuatro apartados, mejor elección, la más floja y una alternativa.
- Mercado para todos los clubes: final de temporada y una semana entre splits. Cerrado durante splits y torneos. Traspasos, cláusulas, intercambios, rumores y balance.
- Competiciones: cuadro nuevo con líneas, fase de liga, historial por temporada y premios.
- Ficha de cada club, con buscador.
- Redes sociales nuevas, con hilos, tendencias, rumores y menciones.
- Los sucesos del vestuario encajan con los últimos resultados.
- Pantalla de campeones, música para cada cinemática, premios, primas a la plantilla y MVP de la final.
- Quinteto ideal de la fase de liga y MVP de la temporada de tu liga.
- Los logos de competición oscuros se ven en blanco o sobre una placa clara.
- Corregido: «Avanzar semana» ya no simula un partido tuyo a mitad de semana. Los títulos que faltaban en la vitrina se recuperan al cargar.

## 2.3.0

- Partida en vivo: la página ya no se desplaza, las barras de vida suben y bajan de verdad y las decisiones salen de lo que pasa en el mapa.
- Informe del rival antes de cada partido, más completo cuanto mejor es tu analista.
- Sugerencias de draft según el cuerpo técnico. Pueden equivocarse, y el rival también tiene las suyas.
- Resumen del draft con motivos y momentos fuertes. Entre equipos iguales, el draft no pasa del 65 % de opciones.
- Cabecera de partido nueva, con versión especial para rivalidad máxima.
- Entrevista previa a derbis, eliminatorias y finales, con consecuencias.
- Parche nuevo cada 4 jornadas de liga, con aviso previo por correo.
- Campeón de la semana para cada jugador en Entreno.
- Agentes que entienden jerga, erratas y contexto.
- Negociaciones con enfado, ultimátum y clubes o agentes que se levantan de la mesa.
- Cláusulas de rescisión: fijarlas, pagarlas y que te las paguen.
- Buzón con filtros, ofertas de patrocinio, vencimientos y peticiones de sueldo.
- Roadtrips completos, con venta semanal, extras, imprevistos y resumen.
- Cinemáticas y vitrina de trofeos. Se pueden saltar o desactivar en Ajustes.

## 2.2.0

- Rivalidades entre clubes: derbis, presión, historial, redes, prensa y fichajes que las calientan. Tu club puede crear las suyas.
- Propietarios reales de los clubes de primera, según fuentes públicas. En debates hablan portavoces inventados.
- Botones Guardar y Salir, y hora del último guardado siempre visible. Se guarda solo tras cada partido y cada semana.
- Música nueva para menú, club, draft y partido, y sonido en todos los botones.
- Iconos de posición propios (`top.png` o `position-top.svg`).
- La carpeta de imágenes admite SVG, actualiza los archivos que cambien y avisa de los que no reconoce.

## 2.1.0

- El programa de Windows busca versiones nuevas al abrirse y se actualiza desde este repositorio.
- Botón «Buscar actualizaciones» y número de versión en Ajustes.
- Si una versión nueva no arranca, vuelve sola a la anterior. Las partidas y las imágenes se conservan.

## 2.0.0

- Formatos y calendario de cada competición, con playoffs en la clasificación final.
- Compra de plazas, fusiones, filiales y roadtrips.
- 173 campeones, con varias posiciones, buscador y draft de torneo.
- Partida en vivo con panel de retransmisión y movimiento por los caminos del mapa.
- Negociaciones por rondas, charlas, prensa, debates y redes sociales con IA propia.
- Evolución de jugadores por atributo, países y palmarés.
- Modo original, tutorial, ajustes, sonido, generador de escudos y copia de partida.
- Programa de Windows.
