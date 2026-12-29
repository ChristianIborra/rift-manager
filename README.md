# Rift Manager

Juego de gestión de un equipo de League of Legends para ordenador, en español: creas o entrenas un club, fichas, negocias, haces el draft y ves los partidos en un mapa en vivo.

## Jugar sin instalar nada

Abre `juego/index.html` en Chrome o Edge.

## Crear el programa de Windows

Hace falta [Node.js](https://nodejs.org) 20 o posterior.

```
npm install
npm run windows
```

El programa queda en `build/Rift Manager`. Para repartirlo, comprime esa carpeta entera.

## Sacar una versión nueva

Los programas ya instalados se actualizan solos desde la rama `main`. El repositorio tiene que ser público.

1. Cambia lo que quieras dentro de `juego/`.
2. **Al final**, sube el número de `version` en `juego/version.json` (por ejemplo, de `2.1.0` a `2.2.0`) y escribe las `novedades`.
3. En unos minutos, el juego avisará a cada jugador la próxima vez que lo abra.

El aviso solo sale cuando cambia ese número. Cualquier programa desde la 2.1.0 salta directo a la última versión. Los cambios en `escritorio/` no se reparten así: hay que crear el programa otra vez y publicar el zip. `programa` en `juego/version.json` se queda en 1 para no dejar fuera a los programas antiguos, y el juego comprueba si existe cada función del programa antes de usarla (`APP?.funcion`).

## Carpetas

| Carpeta | Contenido |
|---|---|
| `juego/data.js`, `champs.js` | Ligas, equipos, jugadores y campeones |
| `juego/kits.js` | Habilidades, roles, dificultad y sinergias de los campeones |
| `juego/momentos.js` | Barón, alma y Anciano, estado del mapa e iconos de objetivos |
| `juego/sonidos.js` | Audios del partido en MP3. Hechos con IA: Adobe Firefly y [ElevenLabs](https://elevenlabs.io) |
| `juego/planes.js` | Plan de partida por fases y composiciones entrenadas |
| `juego/calendario.js` | Calendario de partidos |
| `juego/voz1.js`, `juego/voz2.js` | Voz del narrador en español (frases y equipos, jugadores). Sintética: Piper con el corpus [Sharvard](https://datashare.ed.ac.uk/handle/10283/574), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `juego/musica.js` | Música de las finales, compuesta para el juego. Orquesta: [VSCO 2 CE](https://github.com/sgossner/VSCO-2-CE) (CC0). Coro: FluidR3 GM, de Frank Wen, en [midi-js-soundfonts](https://github.com/gleitz/midi-js-soundfonts), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `juego/serie.js` | Repetición, vestuario entre mapas, estudio del rival y narrador |
| `juego/vitrina.js` | Camiseta, sala de trofeos, situaciones y comparar |
| `juego/ayuda.js` | Ayuda al pasar el ratón y copias por temporada |
| `juego/engine.js` | Estado de la partida, mercado y economía |
| `juego/comp.js` | Calendario y formato de cada competición |
| `juego/life.js` | Evolución, filiales, negociaciones, IA propia, prensa y redes |
| `juego/match.js` | Draft, simulación y movimiento en el mapa |
| `juego/textos.js`, `traducir.js` | Traducciones (castellano, catalán, inglés) y cómo se aplican |
| `juego/datos.js`, `idiomas.js`, `gestion.js`, `respuestas.js`, `tema.js` | Datos reales, idiomas de las personas, presupuestos, respuestas sugeridas y aspecto |
| `juego/vestuario.js`, `carrera.js`, `palmares.js` | Vestuario, logros, carrera del mánager y palmarés histórico |
| `juego/escena.js`, `cine3d.js` | Cinemáticas en 3D. `cine3d.js` se genera desde `cine3d/` con `npm run cine3d` |
| `juego/mapas.js` | Mapas de las 40 ciudades. Datos © colaboradores de [OpenStreetMap](https://www.openstreetmap.org/copyright), licencia [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Se genera con `herramientas/mapas.py` |
| `juego/tecnico.js` | Cuerpo técnico, informes, parches y campeón de la semana |
| `juego/charlas.js` | Agentes, cláusulas, buzón y entrevista previa |
| `juego/evento.js` | Roadtrips |
| `juego/cine.js` | Cabecera de partido y cinemáticas |
| `juego/mercado.js` | Mercado de los clubes, premios, MVP y archivo de temporadas |
| `juego/redes.js` | Sucesos y publicaciones de las redes |
| `juego/clubes.js` | Cuadros, competiciones, fichas de club, redes y celebraciones |
| `juego/filial.js` | Filial, juveniles y escudos sobre cualquier fondo |
| `juego/plantillas.js` | Jugadores reales de academias y ligas regionales |
| `juego/emision.js` | Pantalla del draft |
| `juego/ui.js`, `ui2.js`, `sound.js` | Pantallas, partido en vivo y sonido |
| `escritorio/` | Ventana de Windows, icono y fuentes |
| `herramientas/` | Scripts para crear el programa |

## Imágenes

El repositorio no incluye retratos, logos ni mapas oficiales. Cada jugador puede arrastrar los suyos a la ventana del juego. El programa de Windows los guarda en la carpeta `imagenes`, junto a `Rift Manager.exe`, y también lee los que dejes ahí. La carpeta `sonidos` funciona igual para el audio.

## Aviso

Proyecto de fans, gratuito y sin ánimo de lucro. No tiene relación con Riot Games ni con los clubes, jugadores o ligas, que no lo respaldan ni patrocinan. League of Legends y sus nombres son de Riot Games, Inc. Valoraciones, sueldos, diálogos, prensa, portavoces y muchos jugadores son inventados.

Las fuentes Saira y Saira Condensed usan la licencia SIL Open Font (`escritorio/fonts/LICENSE-Saira.txt`).
