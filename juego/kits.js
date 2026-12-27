// Habilidades, roles oficiales, dificultad y estilo de cada campeón, y lo que sale de combinarlos.
// Nombres, roles y dificultad: datos públicos del parche 26.24. Los efectos son un resumen propio en claves de una letra (KFX).
// Una línea por campeón, en el orden de champs.js: roles, dificultad 0-2, segundo estilo, fuerza inicio-medio-final : efectos P/Q/W/E/R : nombres
const KITS = `F1L443:vc/Ka/LA/Ic/Uco:Aspecto de la muerte/La Espada de los Oscuros/Cadenas infernales/Deslizamiento sombrío/El Aniquilador de mundos
MA1T343:c/ap/Uo/Mu/Iu:Robo de esencias/Orbe del engaño/Fuego zorruno/Hechizar/Impulso espiritual
A1P243:o/aL/Vz/Iu/Iux:Marca del asesino/Pleno de cinco puntas/Velo del crepúsculo/Voltereta shuriken/Ejecución perfecta
DA1P433:oP/pr/VU/Io/px:Artimañas/Bumerán vengador/Rebelde/Balanceo heroico/Merecido
TS1P333:cC/Ka/E/Sa/dR:Rugido triunfal/Pulverización/Testarazo/Pisotear/Voluntad inquebrantable
FA2T443:I/ax/Pa/aL/IXc:Caza del perrodraco/Barrido artero+Impacto desgarrador/Vituperio/Laceración/Ajusticiar
TS0P243:r/pSI/vz/ad/Sa:Toque maldito/Lanzamiento de vendas/Desesperación/Berrinche/Maldición de la momia triste
M2T134:B/paS/zE/u/zaL:Renacimiento/Destello helado/Cristalización/Congelación/Tormenta glacial
MS1T343:S/uf/a/PU/aSY:Piromanía/Desintegración/Incineración/Escudo fundido/Invocar: Tibbers
D2T135:e/upT/o/o/aLHT:El Asesino y la Vidente/Habilidades de las armas/Fase/Sistema de cola de armas/Vigilia lunar
DS1T333:L/o/apL/pw/GSa:Tiro congelador/Concentración máxima/Descarga/Disparo de halcón/Flecha de cristal encantada
M1T135:fv/oa/IG/zAx/aKS:Creador cósmico/El aliento de los dioses/Vuelo astral/Singularidad/Estrella fugaz+Ocaso celeste
MA1T343:oU/ax/VI/aLp/IzXL:Abjuración espiritual/Ánimas malditas/A través del velo/Estallido espectral/Entre mundos
MD2T135:YO/oL/YoO/IP/EaN:Legado de Shurima/Arenas conquistadoras/¡Alzaos!/Arenas movedizas/Falange imperial
SM2S333:oL/SpL/CU/GU/BaG:Llamada del viajero/Cadenas cósmicas/Santuario del protector/Periplo mágico/Destino maleable
F2L235:of/I/KaL/cdo/vUfY:Muerte en lavanda/Oleada del Vacío/Arriba y abajo/Vorágine real/Banquete infinito
TS1-333:P/Apu/U/Ku/Za:Barrera de maná/Agarre misil/Sobrecarga/Puño de poder/Campo estático
MS1P343:av/pS/a/a/aL:Nube de fuego/Abrasar/Pilar de llamas/Incendio/Detonación ígnea
TS0P333:S/pL/dI/WB/KaLE:Golpes conmocionantes/Mordisco invernal/Detrás de mí/Inquebrantable/Fisura glacial
FA0T433:oc/Sr/Iod/cSE/GIMc:Maldición carmesí/A la yugular/Frenesí sanguinario+Otro mordisquito/Alarido escalofriante/Final sangriento
D1E434:u/pa/TzO/IL/Gx:Disparo a la cabeza/Pacificadora de Piltover/Trampa para yordles/Red de calibre 90/As en la manga
FA1P344:P/uvO/acL/IS/XN:Defensa adaptable/Protocolo de precisión/Barrido táctico/Tiro de gancho/Ultimátum hextech
M2T135:U/pU/zNH/oc/Sa:Elegancia serpentina/Explosión perjudicial/Miasma/Colmillo doble/Mirada petrificante
TM1T234:c/Ka/Za/oL/xfv:Carnívoro/Ruptura/Grito salvaje/Pinchos mortíferos/Festín
DM1E244:o/a/Iz/ro/pa:Municiones hextech/Bomba de fósforo/Valquiria/Cañón de repetición/Andanada de Proyectiles
FT0T543:o/ac/L/Ar/xu:Hemorragia/Diezmar/Golpe atroz/Atrapar/Guillotina noxiana
FA1P243:a/ap/Pa/Iu/Aa:Hoja lunaplata/Impacto creciente/Cascada pálida/Torrente lunar/Lluvia de luna
TF1L225:Rc/pvL/dac/vu/cd:Va donde quiere/Serrucho infectado/Desisfibrulación/Traumatismo/Dosis máxima
D2P544:f/u/Uo/EL/Gpax:League of Draven/Hacha giratoria/Subidón de adrenalina/A un lado/Espiral de muerte
AM2S344:uU/apL/SPz/Iu/Bca:Resonancia Z/Engranaje temporal/Convergencia paralela/Salto de fase/Fisura temporal
AM2P532:Y/vu/a/pS/IB:Reina de las arañas/Neurotoxina+Mordisco venenoso/Araña volátil+Frenesí arácnido/Maraña+Rápel/Forma de araña
AM2S144:Vc/o/Mur/uvU/xaB:Sombra demoníaca/Púa de odio/Sed de lujuria/Latigazo/Hacedora de viudas
DM1P244:o/pu/pu/I/Gpa:Fuerza de hechizo naciente/Disparo místico/Flujo de esencia/Alteración arcana/Andanada certera
MS2P243:w/M/cao/ZaL/IaM:Un simple espantapájaros/Terror/Cosecha abundante/Segar/Tormenta de cuervos
FA0S345:vcU/Io/BSL/oL/vcC:Baile de duelista/Embestida/Réplica/Esgrima/Duelo excelso
AF1E343:d/Iu/oH/BIaL/KupL:Luchador ágil/Golpe de erizo de mar/Tridente piedramar/Juguetón+Gamberro/Carnaza para tiburones
TM1P343:a/pav/MdB/IK/GKB:Aplastamiento colosal/Vientos de guerra/Escudo de Durand/Puñetazo justiciero/Entrada heroica
F2T235:o/upx/Rc/aLp/GaL:Prueba de fuego/Parrrlamento/Eliminar escorbuto/Barril de pólvora/Andanada de cañón
FT1E443:c/uZRU/dP/ar/xu:Perseverancia/Golpe decisivo/Coraje/Juicio/Justicia demaciana
FT2L343:vU/pL/vSa/I/SaE:Gen de furia/Bumerán+Peñascazo/Híper+Golpazo/Brinco+Sacudida/¡GNAR!
FM1T443:c/aLp/ud/IKa/EaN:Hora feliz/Barril rodante/Furia ebria/Barrigazo/Tonel explosivo
D0P543:o/au/ZzL/Id/pa:Nuevo destino/Fin de trayecto/Pantalla de humo/Disparo veloz/Daño colateral
F1L145:vC/avu/Bz/Ico/pvL:Mil cortes/¡Corta, corta!/Niebla consagrada/Salto y corte/Bordado
FT1P343:U/ao/ac/UEu/GIMa:Sendero de guerra/Alboroto/Espíritu de pavor/Carga devastadora/Envite de sombras
MS2E433:U/YzO/pa/SpL/e:Afinidad hextech/Torreta evolucionada H-28 G/Microcohetes hextech/Granada de tormenta de electrones CH-2/¡MEJORA!
MS2P244:a/pa/UPe/MTAL/zaL:Firma del Visionario/Temática: Desastres/Temática: Serenidades/Temática: Tormentos/Vórtice del dolor
FT1T443:YcO/ac/Iv/Au/IaY:Profeta de un dios antiguo/Aplastamiento con tentáculo/Dura lección/Prueba de espíritu/Salto de fe
FA1P443:oP/Ioc/dB/Sa/azL:Fervor jonio/Embate de espada/Danza desafiante/Dúo impecable/Filo de la vanguardia
SM1P233:wY/TpI/ze/PLe/YKa:Amigo del Bosque/Lanzarraíces/Creamaleza/Semilla de relojería/¡Margarita!
SM1P343:U/Kpa/LU/Pe/ECN:Empuje/Temporal/Céfiro/Ojo de la tormenta/Monzón
FT1T443:v/arIK/PL/ze/IzaX:Cadencia marcial/Golpe del dragón/Protección áurea/Estandarte demaciano/Cataclismo
F1E235:of/Iu/u/BSa/do:Asalto implacable/Golpe en salto/Potenciación/Contraataque/Gran Maestro de Armas
FD1P533:U/pIu/oz/EUN/r:Condensador hextech/¡Hacia los cielos!+Explosión eléctrica/Campo de rayos+Hipercarga/Golpe tormentoso+Portal de aceleración/Cañón de mercurio+Martillo de mercurio
DM1T343:uU/a/pT/zaL/pLx:Susurro/Granada danzante/Florecer mortal/Público entregado/Abajo el telón
D1T135:UO/oa/puL/zT/Gax:¡A tope!/¡Cambiazo!/¡Zap!/¡Mascafuegos!/¡Supermegacohete mortal!
TF2L334:vo/aLKv/dBSE/IP/IEBu:Instinto intrépido/Golpes de ntofo/Pionero/Juego de pies/Órdago
DM1P145:ov/au/pwu/VUo/GIP:Segunda piel/Lluvia de Icathia/Buscador del Vacío/Supercarga/Instinto asesino
D1P533:Iw/pu/Yw/xL/BKGe:Aplomo marcial/Atravesar/Centinela/Desgarrar/Llamada del destino
MS1T432:e/paL/Tuc/PUe/e:Fuego reunificador/Llama interior/Resolución concentrada/Inspiración/Mantra
M1T135:Ba/ao/zL/ao/Gax:Desafío a la muerte/Sembrar la destrucción/Muro de dolor/Profanación/Réquiem
AM2P135:dB/uP/o/aL/Iaf:Piedra del Vacío/Esfera negativa/Cuchilla infernal/Pulso de fuerza/Camino del Vacío
AM2P243:U/au/U/Iu/aHo:Ansia/Hoja rebotante/Preparación/Velocidad del rayo/Loto mortal
DM1L115:fUo/pLr/CU/xp/Ba:Ascenso divino/Ráfaga radiante/Gracia celestial/Filo purificador/Veredicto divino
FA2P234:ud/Iav/KpaL/GcU/BuI:La guadaña de los oscuros/Corte de guadaña/Golpe de hoja/Pasos de sombra/Invasión sombría
M1L342:S/pu/oa/UaB/Sad:Marca de la tormenta/Shuriken atronador/Tensión eléctrica/Ataque del rayo/Tempestad cercenante
A1S343:LV/u/pcL/Ia/VI:Amenaza invisible/Saborea su miedo/Pincho del Vacío/Salto/Asalto del Vacío
D1P334:fpo/Io/zc/vLu/BCz:Marca de Kindred/Danza de flechas/Frenesí de lobo/Temor creciente/Respiro de cordera
F1P542:dc/AuL/ov/Iu/GPIEv:Skaarl, el Lagarto Cobarde/Trampa para osos/Tendencias violentas/Justa/¡A LA CARGAAA!
DM1T125:a/pr/ov/aL/pxa:Sorpresa de Icathia/Baba cáustica/Andanada bioarcana/Vacío rezumante/Artillería viviente
AM2E342:V/uZ/Ia/pT/u:Imagen especular/Sello de malicia/Distorsión/Cadenas etéreas/Mímica
FA1P542:o/pIx/IPc/aL/KEuN:Ráfaga/Onda sónica+Golpe resonante/Salvaguarda+Voluntad de hierro/Tempestad+Incapacitar/Ira del dragón
TS1T443:e/SN/da/ITu/SapL:Luz solar/Escudo del amanecer/Eclipse/Hoja del cénit/Llamarada solar
FM2P245:vc/aU/au/pL/Da:Rama de los sueños/Golpes florecientes/¡Cuidado! ¡Yip!/Semilla rodante/Nana rítmica
M1P333:La/paL/aT/I/SBa:Yugo de la Hija del Hielo/Fragmento de hielo/Anillo de escarcha/Camino glacial/Tumba helada
AM1T333:xo/p/u/Ia/zaLx:Estaca de plata/Clavos rituales/Ignición de alma/Afán ceniciento/Purgatorio
DA1-532:o/ap/U/I/ao:Balas de luz/Luz lacerante/Resplandor ardiente/Persecución implacable/El sacrificio
SM1-345:e/pL/ZUe/Pwe/CKe:Pix, el hada compañera/Lanza reluciente/Banal/¡Ayuda, Pix!/Crecimiento salvaje
MS1T343:u/pT/Pp/paL/pax:Iluminación/Enlace de luz/Barrera prismática/Singularidad brillante/Chispa final
TM0P233:P/pL/od/arL/KIa:Escudo de granito/Fragmento sísmico/Atronar/Golpe en el suelo/Fuerza imparable
M1T342:B/apZ/YO/oa/Xz:Alteración del Vacío/Llamada del Vacío/Enjambre del Vacío/Visiones maléficas/Tenaza infernal
TS0P343:c/EL/TIB/za/paTG:Absorción de magia/Zarzal opresor/Avance retorcido/Lanzamiento de pimpollo/Garras de la naturaleza
FA1P125:o/IBa/dc/ot/UoR:Golpe doble/Golpe fulgurante/Meditar/Estilo Wuju/Imparable
MS1P343:x/pa/BW/paTL/Gax:Resplandor abrasador/Lluvia centelleante/Impugnar/Trampa solar/Eclipse áureo
SM1T235:e/EpL/zCe/PUe/CR:¡Al calorcito!/Ultramegapatada ardiente/Hoguera reconfortante/Abrazos cálidos/Aliento vital
DM0E342:o/ux/U/paL/pao:Cachete/Redoble/Alarde/Que llueva/Lluvia de balas
FT0P343:dc/ur/VI/Iao/Ka:Piel de piedra/Golpe aplastante/Guerrero pícaro/Golpe de nimbo/Ciclón
FM1E334:oUa/au/Pc/Ar/Xd:El auge de la oscuridad/Aniquilación/Indestructible/Abrazo de la muerte/Reino de la muerte
SM0T332:c/pT/zao/BR/SaL:Absorbealmas/Hechizo oscuro/Sombra atormentada/Escudo negro/Grilletes del alma
AF0E343:Y/pLH/VYU/Iau/IuPw:Carne fresca/Dagas de los Oscuros/Llamada de la manada/Destripar/Persecución sabuesa
SM1T432:U/Sp/CuH/eL/paKL:Oleaje/Prisión de agua/Resaca y oleada/Bendición de la marea/Maremoto
FT1L125:cf/fuO/L/zr/dcv:Devorador de almas/Golpe absorbente/Marchitar/Fuego espiritual/Furia de las arenas
TS1T343:T/ApI/Pa/aL/GKSa:Golpe maestro/Línea de dragado/Ira del titán/Aguas revueltas/Carga de profundidad
MS1P343:V/ap/VU/pTa/SaP:Encanto innato/Estallido floreciente/Duplicaformas/Maraña de púas/Brote sorpresa
AM2-532:U/puc/zI/CoIa/e:Acecho/Jabalina+Tumbar/Emboscada+Asalto/Tensión primaria+Zarpazo/Aspecto felino
FA2T135:C/ar/BU/I/aAc:Júbilo sin fin/Hoja sin forma/Velo exultante/Estela/Apoteosis
FA1T333:ac/oU/B/MuU/GIuw:Espadas oscuras/Portador del anochecer/Velo de oscuridad/Horror inenarrable/Paranoia
TM1T433:U/cuN/UKaE/aLT/aLP:Llamada de Freljord/Voracidad/¡La bola más grande de la historia!/Alud de bolas/Cero absoluto
FT0L542:oc/pLr/oP/tu/RUd:Furia berserker/Lanzamiento/Aguante/Embestida temeraria/Ragnarok
MS1S245:u/ap/aUL/Pde/AaKN:Dando cuerda/Orden: atacar/Orden: disonancia/Orden: proteger/Orden: onda de choque
T1P225:edf/aLp/vBI/IKa/KaGr:Forja viviente/Ruptura volcánica/Aliento de fuelle/Carga candente/Llamada del dios de la forja
FA1E543:e/pux/ISu/BIa/GaL:Voluntad mortal/Lanza cometa/Salto con escudo/Asalto protector/Gran descarga estelar
TF1T332:P/avL/NUd/ISE/KEN:Embajadora de hierro/Impacto de martillo/Entereza inalterable/Carga heroica/Veredicto de la guardiana
SA1-433:cVU/Ap/VU/ISa/xIa:Bendición de los ahogados/Espetón de huesos/Inmersión espectromarina/Corriente fantasma/Muerte de las profundidades
A2T343:u/aTLx/oUV/Iu/SaE:Privilegio real/Ira elemental+Filo de Ixtal/Terraformar/Audacia/Muestra absoluta de talento
DA1P542:uw/Zp/Uw/IEL/G:Acosar/Asalto cegador/Sentidos aguzados/Acoso y derribo/Tras las líneas enemigas
S1P242:P/pC/IKa/PI/MUa:Plumas encantadas/Péndola reluciente/Entrada grandiosa/Danza de batalla/La premura
T1-332:d/UIES/dBv/M/IaL:Armazón de pinchos/Bola de poder/Posición defensiva/Provocación frenética/Golpe veloz
FT0P542:cU/ow/KVa/ut/GIx:Furia del Xer’Sai/Ira de la reina+Rastreadora/Excavar+Salir a la superficie/Mordisco furioso+Túnel/Carrera del vacío
TS1P343:rd/SaB/IKPa/USe/AaN:Rompemoldes/Golpe demoledor/Ferromancia - Caída/Justa/Tormenta magnética
SM2T235:e/pTE/Ce/PaL/Ma:Ventaja/Apretón de manos/Rescate financiero/Programa de lealtad/Adquisición hostil
FT0P532:u/ac/SuB/Ira/dao:Reino de la ira/Preferencia por el dócil/Depredador implacable/Cortar y trocear/Dominus
AF2-343:VI/u/cdR/pLT/GVIu:Depredador invisible/Fiereza/Rugido de batalla/Golpe bola/Emoción por la cacería
FA2T443:o/IKa/SaP/IP/axo:Hoja rúnica/Alas rotas/Estallido de ki/Valor/Hoja del exilio
FM2E342:o/ao/PU/prL/zaLp:Titán del desguace/Escupellamas/Escudo de restos/Arpón eléctrico/Equilibrador
M1S235:f/oU/T/a/G:Maestría arcana/Descarga eléctrica/Prisión rúnica/Tormenta eléctrica/Distorsión de reinos
DA1E334:IoU/ap/Wa/I/aoc:Impulso temerario/Clase/Giro de espada/Carrera salvaje/Gatillo infernal
T1P343:dS/IKa/aL/S/pSaL:Furia del norte/Asalto ártico/Cólera del invierno/Congelación permanente/Prisión glacial
SD1T235:fo/CpL/pTa/VU/GPpa:Absolución/Oscuridad lacerante/Último abrazo/Maldición de la Niebla Negra/Sombra del amanecer
SM0S235:eo/apx/PCU/pLTS/paM:Presencia escénica/Nota alta/Sonido envolvente/Clímax musical/Bis
FT0L442:co/ovU/Pta/SAa/IaNv:Coraje del foso/Nudillos a punto/Trastazo/Rompecaras/El gran espectáculo
A2-432:u/VI/MzL/uL/BYa:Puñalada por la espalda/Engañar/Caja sorpresa/Veneno de doble filo/Alucinación
T1T333:P/oL/zBN/IM/GPe:Barrera ki/Asalto del crepúsculo/Refugio espiritual/Movimiento de sombra/Mantenerse unidos
FT1T135:d/u/Pa/paLv/IdaE:Cota de escamas/Golpe de ascuas/Égida infernal/Explosión magmática/Ascendencia de dragón
TM1T233:U/ao/zLN/Eu/dcH:Estela nociva/Rastro de veneno/Megaadhesivo/Lanzar/Poción de demencia
TF1T334:Oo/KSa/Paf/pLr/GIKS:Gloria en la muerte/Impacto aniquilador/Horno del alma/Rugido del asesino/Embestida imparable
D1T244:U/pa/aoO/BR/UeC:Mil pies/Cuchilla bumerán/Ricochet/Escudo de hechizos/A la caza
TF1T343:va/aLK/PaL/ISu/XaA:Hebras vibrantes/Tierra fragmentada+Alzamiento/Bastión sísmico/Hostilidad ixtalí/Empalar
DM1T125:f/ua/paL/IU/paLC:Entrenamiento dracónico/Aliento supermegaabrasador/¡Achís!/Clases de vuelo/¡MAMIIII!
SM1T135:e/up/CP/UL/SaM:Energía acorde/Himno del valor/Aria de la perseverancia/Canción de la celeridad/Crescendo
SM0-235:U/caLp/C/zZTH/CG:Salvación/Invocación estelar/Inyección astral/Equinoccio/Plegaria
MS2S344:cA/au/paLw/TpA/zac:Bandada de cuervos/La mano de la muerte/Visión del imperio/Paralizar/Ascensión demoníaca
MA1P343:ao/aL/ucx/IPSK/e:Arranque de petricita/Latigazo de cadenas/Matarreyes/Fuga+Rapto/Apropiación
M2P344:f/ap/pLa/SEap/xu:Trascendencia/Esfera oscura/Fuerza de voluntad/Dispersar a los débiles/Poder desatado
TS1E432:v/pLSc/IKaG/Pdc/XPv:Paladar peculiar/Lengüetazo/Inmersión abisal/Piel gruesa/Devorar
MS1S343:U/paz/KEN/zaSL/GzE:Surfista de rocas/Lanzarrocas/Empujón sísmico/Tierra comprometida/Muro de la Tejedora
A1-343:o/Iu/aL/I/VaU:Final de la hoja/Diplomacia noxiana/Rastrillar/Camino del asesino/Asalto de sombra
ST0S235:oU/Ca/PeC/pSa/BeC:Bravuconería/Toque de luz estelar/Bastión/Desorientación/Esplendor cósmico
DM1E432:V/Z/U/o/zVL:Guerra de guerrillas/Dardo cegador/Movimiento rápido/Tiro tóxico/Trampa ponzoñosa
ST1T343:f/ApS/PIew/ELN/zL:Condenación/Sentencia de muerte/Camino oscuro/Despellejar/La caja
DA1S435:p/oO/IaL/uOH/ENu:Tiro certero/Tiro rápido/Salto misil/Carga explosiva/Tiro destructor
FT1E334:c/uL/Uoz/LzE/vrc:Tributo al rey/Mascar/Reino helado/Pilar de hielo/Subyugar
FA1S235:c/co/Lr/Ia/Bo:Furia de batalla/Sed de sangre/Grito de mofa/Cuchillada giratoria/Furia inmortal
MD2P343:f/pa/SuL/o/GwI:Dado trucado/Comodín/Escoge una carta/Baraja de cartas/Destino
DA1P135:o/VU/aL/ax/pao:Veneno mortal/Emboscada/Tonel de veneno/Contaminar/Vacía el cargador
FT1P434:e/ov/Pcd/USR/azL:Puente entre mundos/Garra bestial/Manto férreo/Estampida llameante/Tormenta alada
FT2L344:ao/paL/oP/ISPE/pxMA:Articulaciones llameantes/Carga corrosiva/Purgar/Desdén/Miedo más allá de la muerte
DM0S434:o/pa/vH/aLH/pTa:Venganza viviente/Flecha penetrante/Carcaj infectado/Lluvia de flechas/Cadena de corrupción
DA2L135:U/IV/vo/ES/VoU:Cazadora noctívaga/Pirueta/Proyectiles de plata/Condena/Hora final
M1T125:f/pa/a/zSN/x:Poder de Maldad increíble/Ataque maligno/Materia oscura/Horizonte de sucesos/Estallido primordial
MS2P234:to/paL/pa/Ka/paLt:Deconstrucción orgánica/Fisión de plasma/Grieta del Vacío/Perturbación tectónica/Rayo desintegrador de seres vivos
M1T243:MN/pa/PNa/aL/GIup:Miseria y pesimismo/Proyectil mistral/Espacio personal/Oscuridad amenazante/Estallido sombrío
FA1E443:P/Iv/ro/ua/IKRX:Escudo de rayo/Rompemuros/Abolladuras/Fuerza implacable/Cese y desistimiento
FA1T235:cIf/oc/SpI/VU/xILa:Dominación soberana/Hoja del rey arruinado/Fauces espectrales/Camino del tormento/Rompecorazones
M2T135:f/uPU/zSN/pa/zaZ:Gloriosa evolución/Transferencia de potencia/Campo gravitatorio/Rayo hextech/Tormenta arcana
MF1S135:d/uc/BaL/a/aCr:Pacto carmesí/Transfusión/Estanque sangriento/Mareas de sangre/Hemoplaga
FT0T443:oa/SU/cu/aLPp/IaOd:Tormenta incesante/Impacto atronador/Acometida frenética/Rompecielos/Heraldo de la tormenta
FT0E432:co/cIv/Uo/dM/IXc:Sed insaciable/Las fauces de la bestia/Caza sanguinaria/Aullido primigenio/Presión infinita
D1S335:ao/pa/oU/Ta/Bap:Corte limpio/Daga doble/Plumaje mortífero/Dagas a mí/Tormenta de plumas
MS2P343:e/pa/paL/pS/pax:Sobrecarga de maná/Pulso arcano/Ojo de destrucción/Orbe impactante/Rito del arcano
FT0P542:c/uK/paLU/ILa/EBN:Determinación/Golpe de tres garras/El viento se convierte en rayo/Carga audaz/Guardia de media luna
FA2S235:Po/aKp/W/Ia/IKuT:Camino del alma errante/Tempestad de acero/Muro de viento/Hoja cortante/Ímpetu del viento
FA2P235:o/aKI/Pav/IBu/IKaAt:Camino del cazador/Acero mortal/Cuchilla espiritual/Alma desatada/Destino sellado
FT1E334:YO/cuO/zX/pLaMr/YO:Pastor de Almas/Ritos funerarios/Cortejo oscuro/Niebla de luto/Panegírico de las Islas
D1T135:o/oa/paL/UI/e:Juramento a las Tierras Primigenias/Florescencia del espíritu/Arco del juicio+Arco de la ruina/Presteza kanmei+Sombras incorpóreas/Trascender
SM0-135:PC/pLu/BeG/UCe/TaCp:Amistad felina/Misil acechador/¡Yupi!/Presteza gatuna/Capítulo final
F0P344:f/ucK/aA/Ia/daBc:Florescencia de la guerra/La guja de los Oscuros/Hendidura del retorno/Impulso áureo/Redención funesta
TF2P343:cB/AEp/av/IKaG/KaL:División celular/Manos locas/Materia inestable/Honda elástica/¡Rebotemos!
A1-343:x/pa/YI/aL/IBux:Desprecio por los débiles/Shuriken navaja/Sombra viviente/Cuchillada de sombra/Marca de la muerte
D1P135:U/op/puL/I/aoU:Batería cargada/Fuego explosivo/Ultradescarga láser/Subida de tensión/Choque de rayos
M1S243:O/pa/EIO/zaL/Gpa:Mecha corta/Bomba rebotante/Carga concentrada/Campo de hexplosivos/Megabomba incendiaria
SM1S235:f/paS/e/ULe/BCe:Tiempo embotellado/Bomba de relojería/Retroceder/Distorsión temporal/Alteración del tiempo
M1-342:u/pu/Uu/Dp/I:¡Más chispas!/Pádel estelar/Ladrona de hechizos/Burbuja somnífera/Salto dimensional
MS1T333:Y/pa/Ye/pTa/KaLz:Jardín de espinas/Espinas mortales/Crecimiento desenfrenado/Raíces atenazadoras/Tuercespinas`.split('\n');
const KFX = { K: 'levanta', S: 'aturde', T: 'inmoviliza', A: 'arrastra', X: 'atrapa', D: 'duerme', M: 'asusta o provoca', E: 'empuja', L: 'ralentiza', Z: 'silencia o desarma', N: 'corta las entradas', I: 'se lanza', G: 'cruza el mapa', V: 'se oculta', U: 'acelera', P: 'da escudo', C: 'cura al equipo', B: 'evita el daño', R: 'quita el control', W: 'para proyectiles', a: 'daño en área', u: 'golpe fuerte', x: 'remata', o: 'daño constante', p: 'llega lejos', v: 'hace daño a los tanques', t: 'daño verdadero', H: 'corta las curas', r: 'baja la resistencia', z: 'controla una zona', Y: 'invoca ayuda', e: 'refuerza', f: 'crece con el tiempo', c: 'se cura', d: 'aguanta más', O: 'tira torres', w: 'da visión' };
const ROL = { A: ['Asesino', 'asesinos'], F: ['Luchador', 'luchadores'], M: ['Mago', 'magos'], D: ['Tirador', 'tiradores'], S: ['Apoyo', 'apoyos'], T: ['Tanque', 'tanques'] }, DIFC = ['Baja', 'Media', 'Alta'], KEYS = ['Pasiva', 'Q', 'W', 'E', 'R'];
const HCC = /[KSTAXDM]/;
CH.forEach((c, i) => {
  const [, h, k, n] = KITS[i].match(/^([^:]*):([^:]*):(.*)$/), m = h.match(/^([A-Z]+?)(\d)(.)(\d)(\d)(\d)$/); c.ro = m[1]; c.df = +m[2]; c.y2 = m[3] === '-' ? '' : m[3]; c.ph = [+m[4], +m[5], +m[6]]; c.kt = k.split('/'); c.kn = n.split('/').map(x => x.replace(/\+/g, ' / '));
  const K = c.kt, no = s => K.filter((x, j) => j && x.includes(s)).length, any = s => K.join('').includes(s); c.f = { das: no('I'), hc: K.filter((x, j) => j && HCC.test(x)).length, far: K.filter((x, j) => j && x.includes('p')).length, kn: K.findIndex((x, j) => j && x.includes('K')), eng: K.some((x, j) => j && /[IGA]/.test(x) && HCC.test(x)), lock: HCC.test(K[4]) && K[4].includes('a'), boom: K[4].includes('a') && !HCC.test(K[4]), gl: any('G'), cut: K.slice(1, 4).some(x => x.includes('N')), wall: no('W'), hw: no('H'), tk: any('v') || any('t'), heal: any('C') || (K.join('').match(/c/g) || []).length > 2 }
});
const ALLY = new Set('Lulu Janna Milio Soraka Sona Yuumi Nami Karma Renata Taric Braum Seraphine Zilean Thresh Tahm_Kench Shen Orianna Rakan Ivern Kindred'.split(' ').map(n => chI(n.replace('_', ' ')))), CLEAN = new Set(['Morgana', 'Milio'].map(chI)), YAS = chI('Yasuo'), ORI = chI('Orianna');
const memo2 = fn => { const M = new Map(); return (a, b) => { const k = a * 200 + b; let v = M.get(k); if (v === undefined) M.set(k, v = fn(a, b)); return v } };
// Sinergia de a con b según sus habilidades: [valor, razón] o null
const synAB = memo2((a, b) => {
  if (a === b) return null; const A = CH[a], B = CH[b], F = A.f, H = B.f; let v = 0, w = ''; const put = (x, t) => { if (x > v) { v = x; w = t } };
  if (b === YAS && F.kn > 0) put(A.kt[F.kn].includes('a') || F.kn === 4 ? .8 : .5, `lo levanta para la R de ${B.n}`);
  if (b === ORI && F.das && /[FT]/.test(A.ro[0]) && (F.eng || F.lock)) put(.55, `lleva la bola de ${B.n} hasta ellos`);
  if (F.lock && H.boom && F.eng) put(.5, `junta a varios para la R de ${B.n}`);
  if (ALLY.has(a) && B.ro.includes('D') && B.ph[2] === 5) put(.6, `protege a ${B.n} mientras crece`);
  if (A.kt.join('').includes('U') && ALLY.has(a) && /[FT]/.test(B.ro[0]) && !H.das) put(.4, `acerca a ${B.n} a la pelea`);
  if (F.gl && H.gl && a < b) put(.35, `se junta con ${B.n} en cualquier parte del mapa`);
  if (F.eng && F.hc > 1 && B.ro[0] === 'A') put(.32, `sujeta a la víctima para ${B.n}`);
  if (F.lock && B.ro[0] === 'D' && A.ro.includes('S')) put(.3, `retiene a varios para ${B.n}`);
  return v ? [v, w] : null
});
const duoAB = memo2((a, b) => { const D = DUO.some(([x, y]) => x === a && y === b || x === b && y === a), p = synAB(a, b), q = synAB(b, a), m = !q || p && p[0] >= q[0] ? p && { v: p[0], a, b, w: p[1] } : { v: q[0], a: b, b: a, w: q[1] }; return D ? { a, b, w: '', ...m, v: Math.max(.7, m?.v || 0) } : m || null });
const synL = D => { const L = D.filter(x => x != null), o = []; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const s = duoAB(L[i], L[j]); if (s) o.push(s) } return o.sort((a, b) => b.v - a.v) };
const synV = L => Math.min(1.5, (L[0]?.v || 0) + (L[1]?.v || 0) * .6 + (L[2]?.v || 0) * .4);
// Lo que a le complica a b por sus habilidades
const cruAB = memo2((a, b) => {
  const A = CH[a], B = CH[b], F = A.f, H = B.f; let v = 0, w = ''; const put = (x, t) => { if (x > v) { v = x; w = t } };
  if (F.cut && (H.das > 1 || H.das && H.eng)) put(.5, `corta las entradas de ${B.n}`); if (CLEAN.has(a) && H.hc > 1) put(.45, `frena el control de ${B.n}`);
  if (F.wall && (B.ro[0] === 'D' || H.far > 2)) put(.5, `para los proyectiles de ${B.n}`); if (F.hw && H.heal) put(.35, `corta las curas de ${B.n}`);
  if (F.tk && B.t === 2 && A.ro[0] !== 'T') put(.35, `funde a ${B.n} aunque aguante`); if (A.ro[0] === 'A' && F.das && !H.das && !B.t && /[DM]/.test(B.ro[0])) put(.35, `llega hasta ${B.n}, que no puede escapar`);
  return v ? [v, w] : null
});
const cruL = (D, X) => { const o = []; for (const a of D) if (a != null) for (const b of X) if (b != null) { const c = cruAB(a, b); if (c) o.push({ a, b, v: c[0], w: c[1] }) } return o.sort((a, b) => b.v - a.v) }, cruV = L => sum(L.slice(0, 5).map(x => x.v)) * .55;
// Perfil de una composición: fuerza por fases, a qué juega y qué le falta
const phOf = D => { const L = D.filter(x => x != null); return [0, 1, 2].map(k => L.length ? avg(L.map(c => CH[c].ph[k])) : 3) };
function perf(D) {
  const L = D.filter(x => x != null).map(c => CH[c]), ph = phOf(D), n = {}; L.forEach(c => { n[c.y] = (n[c.y] || 0) + 1; if (c.y2) n[c.y2] = (n[c.y2] || 0) + .5 }); const st = Object.entries(n).sort((a, b) => b[1] - a[1])[0], ro = {}; L.forEach(c => ro[c.ro[0]] = (ro[c.ro[0]] || 0) + 1); const F = [];
  if (!L.some(c => c.f.eng)) F.push('iniciar'); if (!L.some(c => c.t === 2)) F.push('aguantar delante'); if (!L.some(c => ALLY.has(c.i) || c.f.cut)) F.push('proteger'); if (!L.some(c => c.d !== 'A')) F.push('daño mágico'); if (!L.some(c => c.d !== 'M')) F.push('daño físico');
  const mx = ph.indexOf(Math.max(...ph)); return { ph, st: st?.[0], ro, F, pk: ['al principio', 'a mitad de partida', 'al final'][mx], n: L.length }
}
// Un campeón difícil rinde menos si no se domina. Y a cada jugador le van mejor los que se parecen a los suyos
const difM = (c, m) => CH[c].df === 2 ? clamp((m - 80) / 14, -1.1, .55) : CH[c].df ? 0 : clamp((74 - m) / 26, 0, .5);
const AFI = new WeakMap(); function afin(p, c) { let a = AFI.get(p); if (!a || a.l !== p.ch) { const r = {}, y = {}; for (const [i, m] of p.ch) { const w = Math.max(0, m - 60); r[CH[i].ro[0]] = (r[CH[i].ro[0]] || 0) + w; y[CH[i].y] = (y[CH[i].y] || 0) + w } const s = sum(Object.values(r)) || 1; AFI.set(p, a = { l: p.ch, r, y, s }) } return Math.round((a.r[CH[c].ro[0]] || 0) / a.s * 5 + (a.y[CH[c].y] || 0) / a.s * 4) }
const gustR = p => { afin(p, 0); return Object.entries(AFI.get(p).r).sort((a, b) => b[1] - a[1]).slice(0, 2).map(x => x[0]) };
// ---------- Fichas ----------
const RIC = { A: 'M12 2 15 13 12 17 9 13zM7 17h10v2H7zM11 19h2v3h-2z', F: 'M4 3 13 12 12 14 10 14 2 5zM20 3 11 12 12 14 14 14 22 5zM5 15 9 19 5 22 2 19zM19 15 15 19 19 22 22 19z', M: 'M12 2 14 9 21 11 14 13 12 20 10 13 3 11 10 9zM4 17h3v3H4z', D: 'M4 3Q17 7 21 20L18 20Q14 9 4 6zM3 21 14 10 16 12 5 23z', S: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z', T: 'M12 2 21 5V12Q20 19 12 22 4 19 3 12V5z' };
const roI = (k, z = 18) => `<svg class="roi" viewBox="0 0 24 24" width="${z}" height="${z}" role="img" aria-label="${ROL[k][0]}"><path fill="currentColor" d="${RIC[k]}"/></svg>`, roS = c => [...CH[c].ro].map(k => `<span class="rot">${roI(k, 16)}${ROL[k][0]}</span>`).join(''), dfS = c => `<span class="dfb" title="Dificultad: ${DIFC[CH[c].df].toLowerCase()}">${[0, 1, 2].map(i => `<i class="${i <= CH[c].df ? 'y' : ''}"></i>`).join('')}</span>`;
const fxT = k => { const t = [...k].map(x => KFX[x]).filter(Boolean).map(t => `<span>${t}</span>`).join(', '); return t || 'Efecto propio.' };
const phzB = ph => `<div class="phz">${['Primeros minutos', 'A mitad', 'Partida larga'].map((n, i) => `<div><span class="s dim">${n}</span><i><b style="width:${Math.round(ph[i] / 5 * 100)}%"></b></i></div>`).join('')}</div>`;
const comoP = c => { const C = CH[c], f = C.f; return C.ro[0] === 'A' ? 'Espera el momento y entra a rematar' : ALLY.has(c) && C.t < 2 ? 'Se queda cerca de los suyos y los protege' : C.t > 1 && f.eng ? 'Entra de cara y empieza las peleas' : f.far > 2 && !f.das ? 'Desgasta desde lejos' : C.ro[0] === 'D' ? 'Hace daño constante desde atrás' : f.eng ? 'Entra en la pelea detrás de quien inicia' : C.y === 'L' ? 'Presiona solo en una calle' : 'Pelea de cerca y busca duelos largos' };
function chH(i) {
  const c = CH[i], nm = !G?.orig && TR.l !== 'en', S = CH.map(x => duoAB(i, x.i)).filter(Boolean).sort((a, b) => b.v - a.v).slice(0, 5), X = CH.map(x => [x.i, cruAB(i, x.i)]).filter(x => x[1]).sort((a, b) => b[1][0] - a[1][0]).slice(0, 4), Y = CH.map(x => [x.i, cruAB(x.i, i)]).filter(x => x[1]).sort((a, b) => b[1][0] - a[1][0]).slice(0, 4), fl = L => L.map(([x, w]) => `<button class="ab" data-a="chf" data-x="${x}" title="${CH[x].n}">${face(x)}<b>${CH[x].n}</b></button>`).join('');
  return `<div class="g chf"><div class="row sp"><div class="row">${face(i, 'big')}<div><h1>${c.n}</h1><div class="row s" style="gap:12px">${roS(i)}${dfS(i)}<span class="dim">Dificultad ${DIFC[c.df].toLowerCase()}</span><span>${c.rs.map(r => ROLES[r]).join(', ')}</span></div></div></div><div class="row">${sub.chb ? B('Todos los campeones', 'chg', '', 'sm') : ''}${B('Cerrar', 'close', '', 'sm')}</div></div>
<section class="g2"><div class="pan g" style="gap:9px"><h3>Habilidades</h3>${c.kt.map((k, j) => `<div class="abi"><b>${KEYS[j]}</b><div>${nm ? `<span data-nt>${E(c.kn[j])}</span>` : ''}<p class="s dim">${fxT(k)}</p></div></div>`).join('')}</div>
<div class="g"><div class="pan g"><h3>Estilo</h3><p><b>${STY[c.y][0]}</b>${c.y2 ? `<span class="dim"> y algo de ${STY[c.y2][0].toLowerCase()}</span>` : ''}</p><p class="s">${comoP(i)}.</p>${phzB(c.ph)}</div><div class="pan g"><h3>Combina con</h3>${S.length ? S.map(s => { const o = s.a === i ? s.b : s.a; return `<button class="ab wide" data-a="chf" data-x="${o}">${face(o)}<b>${CH[o].n}</b><span>${s.w ? `${CH[s.a].n} ${s.w}` : 'Pareja clásica'}</span></button>` }).join('') : '<p class="dim s">Encaja en cualquier equipo, sin parejas claras.</p>'}</div>${X.length || Y.length ? `<div class="pan g">${X.length ? `<h3>Se le da bien contra</h3><div class="row">${fl(X)}</div>` : ''}${Y.length ? `<h3>Sufre contra</h3><div class="row">${fl(Y)}</div>` : ''}</div>` : ''}</div></section></div>`
}
function chgH() { const q = norm(sub.cgq || ''), k = sub.cgr || '', L = CH.filter(c => (!k || c.ro.includes(k)) && (!q || norm(c.n).includes(q))).sort((a, b) => a.n.localeCompare(b.n)); return `<div class="g"><div class="row sp"><h1>Guía de campeones</h1>${B('Cerrar', 'close', '', 'sm')}</div><div class="row"><input id="cg-q" placeholder="Buscar campeón" autocomplete="off" value="${E(sub.cgq || '')}" aria-label="Buscar campeón" style="width:230px"><div class="seg"><button class="btn sm ${k ? '' : 'on'}" data-a="cgr" data-x="">Todos</button>${Object.keys(ROL).map(r => `<button class="btn sm ${k === r ? 'on' : ''}" data-a="cgr" data-x="${r}">${roI(r, 15)} ${ROL[r][0]}</button>`).join('')}</div></div><div class="grid" id="cg-g">${chgG(L)}</div></div>` }
const chgG = L => L.map(c => `<button class="ct" data-a="chf" data-x="${c.i}">${face(c.i)}<span class="cn">${c.n}</span></button>`).join('') || '<p class="dim">Ningún campeón con ese nombre.</p>';
// Resumen de una composición, para el draft
const perfS = (D, t) => { const p = perf(D); if (!p.n) return ''; return `<div class="pfs"><b>${t}</b>${Object.entries(p.ro).map(([k, n]) => `<span class="rot" title="${n} ${n > 1 ? ROL[k][1] : ROL[k][0].toLowerCase()}">${roI(k, 15)}${n > 1 ? n : ''}</span>`).join('')}<span><span>${STY[p.st][0]}</span>, <span>fuerte ${p.pk}</span></span>${p.n > 2 && p.F.length ? `<span class="hotc"><span>Falta:</span> ${p.F.slice(0, 2).map(x => `<span>${x}</span>`).join(', ')}</span>` : ''}</div>` };
const synH = (D, X) => { const S = synL(D).slice(0, 3), K = cruL(D, X).slice(0, 2); return [...S.map(s => `<p class="s ok">${CH[s.a].n} y ${CH[s.b].n}${s.w ? `: ${CH[s.a].n} ${s.w}` : ': pareja clásica'}.</p>`), ...K.map(k => `<p class="s">${CH[k.a].n} ${k.w}.</p>`)].join('') };
const AX7 = { chf(i) { dlg(chH(+i)) }, chg() { sub.chb = 1; dlg(chgH()) }, cgr(k) { sub.cgr = k; dlg(chgH()) } };
document.addEventListener('input', e => { if (e.target.id === 'cg-q') { sub.cgq = e.target.value; const q = norm(sub.cgq), k = sub.cgr || ''; $('#cg-g').innerHTML = chgG(CH.filter(c => (!k || c.ro.includes(k)) && (!q || norm(c.n).includes(q))).sort((a, b) => a.n.localeCompare(b.n))) } });
