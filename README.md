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

## Carpetas

| Carpeta | Contenido |
|---|---|
| `juego/data.js`, `champs.js` | Ligas, equipos, jugadores y campeones |
| `juego/engine.js` | Estado de la partida, mercado y economía |
| `juego/comp.js` | Calendario y formato de cada competición |
| `juego/life.js` | Evolución, filiales, negociaciones, IA propia, prensa y redes |
| `juego/match.js` | Draft, simulación y movimiento en el mapa |
| `juego/ui.js`, `ui2.js`, `sound.js` | Pantallas, partido en vivo y sonido |
| `escritorio/` | Ventana de Windows, icono y fuentes |
| `herramientas/` | Scripts para crear el programa |

## Imágenes

El repositorio no incluye retratos, logos ni mapas oficiales. Cada jugador puede arrastrar los suyos a la ventana del juego.

## Aviso

Proyecto de fans, gratuito y sin ánimo de lucro. No tiene relación con Riot Games ni con los clubes, jugadores o ligas, que no lo respaldan ni patrocinan. League of Legends y sus nombres son de Riot Games, Inc. Valoraciones, sueldos, diálogos, prensa y muchos jugadores son inventados.

Las fuentes Saira y Saira Condensed usan la licencia SIL Open Font (`escritorio/fonts/LICENSE-Saira.txt`).
