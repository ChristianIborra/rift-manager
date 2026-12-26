// Datos reales comprobados: edades, países, títulos con su club e historia de los clubes. Diciembre de 2026.
// Edades y países: Leaguepedia, Sheep Esports, bo3.gg, escharts y gol.gg. Lo que no consta se marca como edad estimada en la ficha.
Object.assign(AGES, {
  Diable: 19, NightSlayer: 18, XnS: 23, OMON: 23, Flakked: 25, Alaric: 19, Alvaro: 23, Myrwn: 23, Legolas: 25, Pegaso: 21, Kozi: 21, Papiteero: 22, Lurox: 27, Vladi: 21, Rooster: 21, HARPOON: 21, Caliste: 20, Gakgos: 18, Tracyn: 21, Daglas: 20, Serin: 24, Hype: 23, Soboro: 22, Upset: 27, Lospa: 24, Sheo: 25, Empyros: 22, Kamiloo: 21, Yukino: 20, Oleg: 22, DuDu: 25, Peter: 23, Clozer: 23, Morgan: 25, Josedeodo: 26, Quid: 22, Yeon: 25, CoreJJ: 32, Kasing: 32, Nisqy: 28, Bwipo: 28, Abbedagge: 27, PowerOfEvil: 29, Cinkrof: 29, Spica: 25, Licorice: 29, Noah: 25, Thanatos: 22, VicLa: 23, Lucid: 21, Smash: 20, Effort: 26, Burdol: 23, Wei: 24, Andil: 23, Shanks: 25, Kael: 22, Cube: 23, Monki: 22, About: 21, Karis: 23, Maynter: 25
});
(s => s.split(' ').forEach(e => { const [c, ns] = e.split('='); ns.split(',').forEach(n => CTY[n.replace(/_/g, ' ')] = c) }))(
  'UA=NightSlayer,Maynter SE=Yike GR=Vladi CA=KryRa TR=XnS,Gakgos,Kaboom,Carry,Andariel,Ruep,Mxe,StarScreen,Elramir,alix,Ersin,Kakarot,Joexy,Dionelux,Fade,Ragner,Varin,Sukru,Kireas,KSAEZ,Neramin,Atat,Kurama,AzizYıldırım,Ferret,Abagnale,Aytekn,Camana,Jeyrus,NuQ,RAMES,Leks,Aetinoth CZ=OMON,Jackies,denyk,Bobsik,Keksik,Kadlicek,Koudys,Strode,Smarty,SAJATOR,TIMR,Ranorr,Mita,Reddy LT=Lyncas,Toffe FR=Hans_Sama,Badlulu,ISMA,Jezu,Myrtus,Soldier,Riippp,Leny,Vespa,Zoelys,White,Kobs,Aymen,Kuroneel,Guertas,Booshi,Benaset,SLT HR=Jopa,Enoch,Thomas,Mafro KR=Guti,Way,Chan,Ruby VN=Cryogen,Hiro US=DARKWINGS,Yukino,Mixtsure,Kisno,Breezy,Mobility,MrTucker CA=Massu,Zamudo,Ablazeolive,Sushee RO=Yakkey,CPM,Septico1 DK=Carlsen,DenVoksne,Bisgaard,Hunt,Cboi,Woldjo,Zuhy GR=HungryPanda,Empyros,Centu,Fame,Drofan,Druxy,Peppe,REAVER,Pallet,Speedy1 DE=Dajor,Addusto,Fornoreason,Fooneses,Devn,FUN_k3y,Bobik,Fishue,Henry_Snow,Venour,Pasu,Lilipp,Yikesuo,Unchained,Shakur RS=APP,Stefan,Cripple,Flif,Shy_Carry,Nazgul,Saintsu,Mali_Mrav,Shone ES=Ivama,Dani,Hydra,Kaii,Balyy,Legolas,Pauporter,Simpy,Pegaso,Skiller99,adrianlaneitor BG=Exofeng,CKSS,SPOOKY SE=Cha0s,Spooder,Seneca,Twiizt,Mishi,Noodle RU=Oleg,Kenal,Lekcyc IT=Fragola,DejaVu,lobellan,Divine,The_Mountain,PiskHello,Shack,Padawii,Rharesh,Shredder,Raffy,Sadaz,RaptoSauros,OrthoZero,Toti,S1D PL=Color,Guli,Kaseko,belit,Klorell,HeSSZero,Joki37,ejsner,Effigy,Yeti,Shift,Wolorz,Pyrka,krabbypatty,Syzyfek,Mrozku,Sinmivak,Secrett,zamulek,Makk,Robertoos,Sobek,Raxxo,Sorrow2,szymikoza,kubagoat,Kozi,Erdote,Enkil,Vasco MA=Improver TN=Aeru,Skream,Koussay FI=kehvo,Nille,Simpli EE=Boltox NL=Furuy,HandiDog,John_P,Joekie,Asza,Kruimel,Seal,Slyv3r,Nightmares ME=Nafkelah AT=seaz,Vertigo,Ryuk CH=Tigrot HU=Robenong GB=Sebrej,Wasey PT=James,Ferreira,FlickeR,Papiteero,Shourdy,Ze_Luis,Migz,XUXINHA,Obstinatus MD=kPr SK=raining AL=Alvanai GE=Jekko AR=Ackerman CR=Jauny MN=Yuuji IL=Music TW=Hasu7,Hermes,Xin,ShiauC,XiaoXiang JP=Kakkun,Marble,Momo');
Object.assign(FL, { UA: 'h#0057b7,#ffd700', BG: 'h#fff,#00966e,#d62612', RU: 'h#fff,#0039a6,#d52b1e', EE: 'h#0072ce,#000,#fff', MD: 'v#0046ae,#ffd200,#cc092f', ME: 'h#d4af3a,#c40308,#c40308,#c40308,#d4af3a', CR: 'h#002b7f,#fff,#ce1126,#ce1126,#fff,#002b7f', MN: 'v#c4272f,#015197,#c4272f', AL: 'h#e41e20', IL: 'h#fff,#0038b8,#fff,#fff,#fff,#0038b8,#fff', GE: 'h#fff|+#f00,3', ...FL });
Object.assign(CN, { UA: 'Ucrania', BG: 'Bulgaria', RU: 'Rusia', EE: 'Estonia', MD: 'Moldavia', ME: 'Montenegro', CR: 'Costa Rica', MN: 'Mongolia', AL: 'Albania', IL: 'Israel', GE: 'Georgia' });
// Títulos: año|competición|club|jugadores que siguen en el juego. Sustituye a la lista corta anterior.
for (const k in PAL) delete PAL[k];
`2013|LCK, verano|T1|Faker
2013|Worlds|T1|Faker Impact
2014|LCK, invierno|T1|Faker Impact
2014|LCK, primavera|Samsung Galaxy Blue|Deft
2015|LPL, primavera|EDward Gaming|Deft Meiko
2015|MSI|EDward Gaming|Deft Meiko
2015|LCK, primavera|T1|Faker
2015|LCK, verano|T1|Faker
2015|Worlds|T1|Faker
2016|LCS, primavera|Counter Logic Gaming|huhi
2016|LCK, primavera|T1|Faker
2016|LPL, primavera|Royal Never Give Up|Xiaohu
2016|MSI|T1|Faker
2016|LEC, verano|G2 Esports|Zven
2016|LPL, verano|EDward Gaming|Deft Meiko Scout
2016|Worlds|T1|Faker
2017|LCK, primavera|T1|Faker
2017|LEC, primavera|G2 Esports|Zven
2017|MSI|T1|Faker
2017|LEC, verano|G2 Esports|Zven
2017|LPL, verano|EDward Gaming|Meiko Scout
2017|LCK, verano|Longzhu Gaming|Cuzz Bdd
2017|Worlds|Samsung Galaxy|Ruler CoreJJ
2018|LCK, primavera|Kingzone DragonX|Bdd
2018|LPL, primavera|Royal Never Give Up|Xiaohu Ming
2018|LEC, primavera|Fnatic|Bwipo Caps
2018|LCS, primavera|Team Liquid|Impact
2018|MSI|Royal Never Give Up|Xiaohu Ming
2018|LEC, verano|Fnatic|Bwipo Caps
2018|LCS, verano|Team Liquid|Impact
2018|LCK, verano|KT Rolster|Deft Ucal
2018|LPL, verano|Royal Never Give Up|Xiaohu Ming
2018|Worlds|Invictus Gaming|TheShy Rookie
2019|LPL, primavera|Invictus Gaming|TheShy Rookie
2019|LCK, primavera|T1|Faker Teddy
2019|LEC, primavera|G2 Esports|Caps Mikyx
2019|LCS, primavera|Team Liquid|Impact CoreJJ
2019|MSI|G2 Esports|Caps Mikyx
2019|LEC, verano|G2 Esports|Caps Mikyx
2019|LCS, verano|Team Liquid|Impact CoreJJ
2019|LCK, verano|T1|Faker Teddy Effort
2019|LPL, verano|FunPlus Phoenix|Tian Crisp
2019|Worlds|FunPlus Phoenix|Tian Crisp
2020|LCK, primavera|T1|Canna Cuzz Faker Teddy Effort
2020|LPL, primavera|JD Gaming|Kanavi
2020|LEC, primavera|G2 Esports|Caps Mikyx
2020|LCS, primavera|Cloud9|Licorice Blaber Nisqy Zven Vulcan
2020|LES, verano|Movistar Riders|Elyoya
2020|LEC, verano|G2 Esports|Caps Mikyx
2020|LCS, verano|TSM|BrokenBlade Spica
2020|LCK, verano|Damwon Gaming|Canyon ShowMaker
2020|LPL, verano|Top Esports|knight
2020|Worlds|Damwon Gaming|Canyon ShowMaker
2021|LCK, primavera|DWG KIA|Canyon ShowMaker
2021|LPL, primavera|Royal Never Give Up|Xiaohu Wei GALA Ming
2021|LEC, primavera|MAD Lions|Elyoya Carzzy
2021|LCS, primavera|Cloud9|Blaber Zven Vulcan
2021|EMEA Masters, primavera|Karmine Corp|Cinkrof Targamas
2021|MSI|Royal Never Give Up|Xiaohu Wei GALA Ming
2021|LEC, verano|MAD Lions|Elyoya Carzzy
2021|LCS, verano|100 Thieves|Abbedagge FBI huhi
2021|LCK, verano|DWG KIA|Canyon ShowMaker
2021|LPL, verano|EDward Gaming|Scout Viper Meiko
2021|EMEA Masters, verano|Karmine Corp|Cinkrof Targamas
2021|Worlds|EDward Gaming|Scout Viper Meiko
2022|LCK, primavera|T1|Zeus Oner Faker Gumayusi Keria
2022|LPL, primavera|Royal Never Give Up|Bin Wei Xiaohu GALA Ming
2022|LEC, primavera|G2 Esports|BrokenBlade Caps Flakked Targamas
2022|LCS, primavera|Evil Geniuses|Impact Inspired Jojopyun Vulcan
2022|MSI|Royal Never Give Up|Bin Wei Xiaohu GALA Ming
2022|LEC, verano|Rogue|Comp Trymbi
2022|LCS, verano|Cloud9|Blaber Berserker Zven
2022|LCK, verano|Gen.G|Doran Chovy Ruler
2022|LPL, verano|JD Gaming|Kanavi Hope
2022|Worlds|DRX|Kingen Pyosik Zeka Deft
2023|LEC, invierno|G2 Esports|BrokenBlade Yike Caps Hans_Sama Mikyx
2023|LES, primavera|Movistar Riders|Supa Alvaro
2023|LEC, primavera|MAD Lions|Elyoya Nisqy Carzzy
2023|LCK, primavera|Gen.G|Doran Chovy Peyz Delight
2023|LPL, primavera|JD Gaming|Kanavi knight Ruler
2023|LCS, primavera|Cloud9|Blaber Berserker Zven
2023|MSI|JD Gaming|Kanavi knight Ruler
2023|LES, verano|Movistar Riders|Supa Alvaro
2023|LEC, verano|G2 Esports|BrokenBlade Yike Caps Hans_Sama Mikyx
2023|LCK, verano|Gen.G|Doran Chovy Peyz Delight
2023|LPL, verano|JD Gaming|Kanavi knight Ruler
2023|LCS, verano|NRG Esports|Dhokla Contractz FBI
2023|LEC, finales|G2 Esports|BrokenBlade Yike Caps Hans_Sama Mikyx
2023|Worlds|T1|Zeus Oner Faker Gumayusi Keria
2024|LEC, invierno|G2 Esports|BrokenBlade Yike Caps Hans_Sama Mikyx
2024|LCS, primavera|Team Liquid|Impact APA Yeon CoreJJ
2024|LEC, primavera|G2 Esports|BrokenBlade Yike Caps Hans_Sama Mikyx
2024|LCK, primavera|Gen.G|Kiin Canyon Chovy Peyz
2024|LPL, primavera|Bilibili Gaming|Bin Xun knight Elk ON
2024|MSI|Gen.G|Kiin Canyon Chovy Peyz
2024|LEC, verano|G2 Esports|BrokenBlade Yike Caps Hans_Sama Mikyx
2024|LCS, verano|FlyQuest|Bwipo Inspired Quad Massu Busio
2024|LPL, verano|Bilibili Gaming|Bin knight Elk ON
2024|LCK, verano|Hanwha Life Esports|Doran Zeka Viper Delight
2024|LEC, finales|G2 Esports|BrokenBlade Yike Caps Hans_Sama Mikyx
2024|Worlds|T1|Zeus Oner Faker Gumayusi Keria
2025|LCK Cup|Hanwha Life Esports|Zeus Zeka Viper Delight
2025|LPL, split 1|Top Esports|Creme
2025|LTA, split 1|Team Liquid|Impact APA Yeon CoreJJ
2025|LEC, invierno|Karmine Corp|Canna Yike Vladi Caliste Targamas
2025|First Stand|Hanwha Life Esports|Zeus Zeka Viper Delight
2025|LEC, primavera|Movistar KOI|Myrwn Elyoya Jojopyun Supa Alvaro
2025|LTA Norte, split 2|FlyQuest|Bwipo Inspired Quad Massu Busio
2025|LPL, split 2|Anyone's Legend|Tarzan Shanks Hope Kael
2025|LCP|CTBC Flying Oyster|JunJia Doggo HongQ
2025|MSI|Gen.G|Kiin Canyon Chovy Ruler Duro
2025|LEC, verano|G2 Esports|BrokenBlade SkewMond Caps Hans_Sama Labrov
2025|LTA, final|FlyQuest|Bwipo Inspired Quad Massu Busio
2025|LCK, temporada|Gen.G|Kiin Canyon Chovy Ruler Duro
2025|LPL, split 3|Bilibili Gaming|Bin knight Elk ON
2025|EMEA Masters, verano|Karmine Corp Blue|Tao Yukino Kamiloo
2025|Worlds|T1|Doran Oner Faker Gumayusi Keria
2026|LES, kickoff|Movistar KOI Fénix|NightSlayer
2026|LEC Versus|G2 Esports|BrokenBlade SkewMond Caps Hans_Sama Labrov
2026|LCK Cup|Gen.G|Kiin Canyon Chovy Ruler Duro
2026|LCS Lock-In|LYON|Inspired Saint Berserker Isles
2026|LPL, split 1|Bilibili Gaming|Bin Xun knight Viper ON
2026|First Stand|Bilibili Gaming|Bin Xun knight Viper ON
2026|LCP (tres splits)|Team Secret Whales|Pun Hizto Dire Eddie
2026|LEC, primavera|G2 Esports|BrokenBlade SkewMond Caps Hans_Sama Labrov
2026|EMEA Masters, primavera|Galions|OMON
2026|LPL, split 2|Bilibili Gaming|Bin Xun knight Viper ON
2026|LCS, primavera|LYON|Dhokla Inspired Saint Berserker Isles
2026|MSI|Hanwha Life Esports|Zeus Kanavi Zeka Gumayusi Delight
2026|LFL, verano|Galions|OMON
2026|LES, verano|Movistar KOI Fénix|NightSlayer XnS
2026|LEC, verano|G2 Esports|BrokenBlade SkewMond Caps Hans_Sama Labrov
2026|LCK, temporada|Gen.G|Kiin Canyon Chovy Ruler Duro
2026|LCS, verano|Team Liquid|Morgan Josedeodo Quid Yeon CoreJJ
2026|LES, final four|Movistar KOI Fénix|NightSlayer XnS
2026|EMEA Masters, verano|Galions|OMON Thayger
2026|Worlds|Bilibili Gaming|Bin Xun knight Viper ON`.split('\n').forEach(l => { const [y, n, c, P] = l.split('|'); P.split(' ').forEach(p => { p = p.replace(/_/g, ' '); (PAL[p] ||= []).push([+y, n, c]) }) });
// Partidas ya empezadas: corrige edad, país y títulos anteriores a 2027 sin duplicar los ganados en la partida
function datFix() {
  if (G.orig || G.dat === 1) return; const d = Math.max(0, G.year - 2027);
  for (const p of G.P) if (p.rl) { if (CTY[p.n]) p.ct = CTY[p.n]; if (AGES[p.n] && p.a !== AGES[p.n] + d) { p.a = AGES[p.n] + d; if (p.a > 24) p.pt = Math.min(p.pt, Math.max(Math.round(ov(p)), p.pt - (p.a - 24))) } if (PAL[p.n]) p.pal = [...PAL[p.n].map(e => [...e]), ...(p.pal || []).filter(e => e[0] >= 2027)] }
  G.dat = 1;
}
const ageEst = p => p.rl && !G.orig && !AGES[p.n];
// Edad estimada creíble: fija para cada jugador y sin adolescentes entre los que llevan años compitiendo
function ageGuess(n, l) { let h = 7; for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0; const t = PAL[n]?.[0]; return Math.max(l.tier === 1 ? 20 + h % 6 : 18 + h % 6, t ? 2027 - t[0] + 18 : 0) }
// ---------- Historia de los clubes: [año, fundadores u origen, sede, nombres anteriores, texto, leyendas] ----------
const CLH = {
  'G2 Esports': [2014, 'Carlos "ocelote" Rodríguez y Jens Hilgers', 'Berlín', 'Gamers2 (2014-2015)', 'Nació como Gamers2, el equipo de un exjugador que quería volver a la élite. Subió a la liga europea para 2016 y la ganó a la primera. En 2019 se quedó a un paso del año perfecto: ganó sus dos ligas y el MSI, y perdió la final de los Worlds. En 2026 ganó los tres títulos europeos.', 'Caps|2019-hoy|El jugador con más ligas europeas de la historia;Perkz|2015-2020|Ocho ligas y el MSI de 2019, como medio y como tirador;Mikyx|2019-2020 y 2023-2024|Apoyo del equipo que ganó el MSI;Jankos|2018-2022|Jungla del MSI de 2019;Wunder|2018-2021|Superior del MSI de 2019'],
  'Fnatic': [2004, 'Sam Mathews y Anne Mathews', 'Londres', '', 'El primer campeón del mundo: ganó los Worlds de 2011 en Suecia. Mandó en los primeros años de la liga europea y en 2015 acabó una fase regular sin perder ni una partida. En 2018 volvió a la final de los Worlds.', 'Rekkles|2012-2014, 2015-2020 y 2023|El tirador más querido del club;xPeke|2011-2014|Campeón del mundo en 2011;YellOwStaR|2013-2015|Capitán del 18-0 de 2015;Caps|2017-2018|Dos ligas y una final de Worlds;Hylissang|2018-2022|Cinco temporadas de apoyo'],
  'Movistar KOI': [2017, 'MAD Lions nació en Madrid; KOI lo crearon Ibai Llanos y Gerard Piqué en 2021', 'Madrid', 'MAD Lions, MAD Lions KOI (2024)', 'Es la unión de tres clubes españoles: MAD Lions, KOI y Movistar Riders. MAD Lions ganó las dos ligas de 2021 y la primavera de 2023. En enero de 2024 se juntó con KOI, y desde 2025 compite como Movistar KOI, que ganó la LEC en su primera primavera con ese nombre.', 'Elyoya|2021-hoy|Cuatro ligas con el club, siempre de titular;Carzzy|2020-2021 y 2023|Tirador en tres de los títulos;Humanoid|2020-2021|Medio del doblete de 2021;Myrwn|2024-hoy|Campeón en la primavera de 2025;Alvaro|2024-hoy|Campeón en la primavera de 2025'],
  'Karmine Corp': [2020, 'Kamel "Kameto" Kebir y Amine "Prime" Mekri, entre otros', 'París', '', 'El club de los streamers franceses que llena pabellones. Ganó tres EMEA Masters seguidos entre 2021 y 2022 desde la liga francesa, entró en la LEC en 2024 y al año siguiente ya era campeón de invierno y finalista del First Stand.', 'Caliste|2025-hoy|MVP de la temporada 2026;Canna|2024-hoy|Superior del primer título de LEC;Saken|2021-2024|Medio de los años de EMEA Masters;Rekkles|2022|El fichaje que dio la vuelta a Europa'],
  'Team Heretics': [2016, 'Jorge "Goorgo" Orejudo y sus socios', 'Madrid', '', 'Empezó en Call of Duty y con creadores de contenido. Su equipo de LoL ganó el EMEA Masters de verano de 2022 y para 2023 compró la plaza de Misfits en la LEC.', 'Jankos|2023-2024|El veterano que lideró la entrada en la LEC;Evi|2023|Superior japonés del primer año'],
  'Team Vitality': [2013, 'Nicolas Maurer y Fabien "Neo" Devide', 'París', '', 'Uno de los grandes clubes franceses, con títulos importantes en otros juegos. Entró en la liga europea en 2016 y se clasificó para los Worlds de 2018, donde ganó partidas a los campeones. El título de liga aún se le resiste.', 'Cabochard|2016-2020|El alma del equipo durante años;Jiizuke|2018-2019|Debut histórico y Worlds en su primer año;Jactroll|2018-2019|Apoyo de los Worlds de 2018'],
  'Natus Vincere': [2009, 'Oleksandr "ZeroGravity" Kokhanovskyi', 'Kiev', '', 'Leyenda del Counter-Strike y del Dota 2: ganó el primer The International en 2011. En LoL volvió a la primera línea europea en 2025, con la plaza que tenía Rogue.', ''],
  'SK Gaming': [1997, 'Un grupo de amigos de Oberhausen', 'Colonia', 'Schroet Kommando', 'De los clubes más viejos de los esports. Estuvo en la primera temporada de la liga europea, llegó a la final de la primavera de 2014 y jugó los Worlds de ese año.', 'ocelote|2011-2013|La cara del club en los primeros años;CandyPanda|2011-2015|Tirador en los años de playoffs;freddy122|2013-2015|Superior de los Worlds de 2014'],
  'Shifters': [2016, 'Patrice Bailo de Spoelberch', 'Ginebra', 'Team BDS', 'Nació como Team BDS y compró la plaza de Schalke 04 para jugar la LEC desde 2022. En 2023 fue finalista de primavera y se clasificó para los Worlds. En 2026 cambió de nombre a Shifters.', 'Adam|2022-2024|El superior de las elecciones imposibles;nuc|2022-2026|Medio durante cinco temporadas'],
  'GIANTX': [2024, 'Fusión de Excel Esports y Giants', 'Málaga y Londres', 'Excel Esports (desde 2014) y Giants (desde 2008)', 'Une a dos clubes con historia. Giants es de los más antiguos de España y jugó la liga europea varias temporadas entre 2013 y 2018. Excel entró en la LEC en 2019. Se fusionaron en enero de 2024.', 'Pepiinero|Años de liga europea|Medio de los años de Giants en Europa;Werlyb|Años de liga europea|Superior de Giants;Mikyx|2022|La mejor época de Excel'],
  'T1': [2012, 'SK Telecom', 'Seúl', 'SK Telecom T1 (hasta 2019)', 'El club más laureado del LoL, con seis Worlds: 2013, 2015, 2016, 2023, 2024 y 2025. En 2019 pasó a llamarse T1 tras la alianza entre SK Telecom y Comcast. Los tres últimos mundiales los ganó seguidos, algo que nadie había hecho.', 'Faker|2013-hoy|Seis Worlds y diez ligas, todo con el mismo club;kkOma|2012-2019 y 2024-2026|El entrenador de casi todos los títulos;Bengi|2013-2016|Tres Worlds en la jungla;Keria|2021-hoy|Tres Worlds de apoyo;Oner|2021-hoy|Tres Worlds en la jungla'],
  'Gen.G': [2017, 'Kevin Chou, tras comprar Samsung Galaxy', 'Seúl', 'MVP, Samsung Ozone y Samsung Galaxy; KSV', 'Hereda la plaza de Samsung, campeona del mundo en 2014 y 2017. Como Gen.G domina la liga coreana desde 2022 y ganó los MSI de 2024 y 2025. En 2026 volvió a la final de los Worlds.', 'Chovy|2022-hoy|El medio de todos sus títulos;Ruler|2016-2022 y 2025-hoy|Campeón del mundo en 2017;Canyon|2024-hoy|Dos MSI en la jungla;Ambition|2016-2018|Capitán del Worlds de 2017;Peanut|2022-2023|Tres ligas en dos años'],
  'Dplus KIA': [2017, 'Empezó en segunda como Mirage Gaming', 'Seúl', 'Damwon Gaming, DWG KIA', 'Subió desde la segunda división y en dos años era campeón del mundo. Ganó los Worlds de 2020 y tres ligas coreanas seguidas.', 'ShowMaker|2018-hoy|Toda su carrera en el club;Canyon|2018-2023|MVP de la final de 2020;Nuguri|2018-2020 y 2022|Superior campeón del mundo;BeryL|2018-2021|Apoyo campeón del mundo'],
  'Hanwha Life Esports': [2018, 'Hanwha Life compró ROX Tigers', 'Seúl', 'GE Tigers, KOO Tigers, ROX Tigers', 'Viene de los Tigers, finalistas de los Worlds de 2015 y campeones coreanos en 2016. Con el nombre de Hanwha ganó la liga en el verano de 2024, el First Stand de 2025 y el MSI de 2026.', 'Zeka|2023-hoy|Medio de todos los títulos de Hanwha;Viper|2023-2025|Tirador de la liga de 2024;Delight|2024-hoy|Apoyo de la liga, el First Stand y el MSI;Smeb|2015-2016|Estrella de los Tigers;Peanut|2016 y 2024-2025|Campeón en las dos épocas'],
  'KT Rolster': [1999, 'La operadora KT', 'Seúl', 'KTF MagicNs; en LoL, KT Arrows y KT Bullets', 'Empezó en StarCraft. En LoL ganó las ligas de verano de 2014 y 2018, y en 2025 llegó a la final de los Worlds cuando nadie lo esperaba.', 'Score|2012-2020|El veterano que ganó su liga en 2018;Deft|2017-2018 y 2024|Campeón en 2018;Bdd|2019 y 2023-hoy|Medio finalista del mundo'],
  'KIWOOM DRX': [2012, 'Incredible Miracle', 'Seúl', 'Incredible Miracle, Longzhu Gaming, Kingzone DragonX, DragonX, DRX', 'Ha cambiado mucho de nombre y siempre deja una historia. Ganó dos ligas seguidas en 2017 y 2018, y en 2022 fue campeón del mundo saliendo de la fase previa.', 'Deft|2020 y 2022|Campeón del mundo tras diez años intentándolo;PraY|2017-2018|Tirador de las dos ligas;Khan|2017-2018|Superior de las dos ligas;Kingen|2021-2022|MVP de la final de 2022'],
  'Nongshim RedForce': [2020, 'Nongshim compró Team Dynamics', 'Seúl', 'Team Dynamics', 'El club de una marca de fideos instantáneos. Compite en la LCK desde 2021 y ha pasado de la zona baja a pelear los playoffs.', ''],
  'BNK FEARX': [2018, 'SANDBOX Gaming', 'Busan', 'SANDBOX Gaming, Liiv SANDBOX, FearX', 'Uno de los clubes que más juveniles ha sacado de Corea. Tiene su casa en Busan.', ''],
  'DN SOOPers': [2016, 'AfreecaTV', 'Seúl', 'Afreeca Freecs, Kwangdong Freecs, DN Freecs', 'El equipo de la plataforma de vídeo coreana AfreecaTV, hoy SOOP. En 2018 jugó la final de la liga y fue a los Worlds.', 'Kiin|2018-2022|Superior y líder durante cinco años'],
  'Bilibili Gaming': [2017, 'Bilibili compró la plaza de I May', 'Hangzhou', 'I May', 'El equipo de la plataforma de vídeo Bilibili. Tras perder tres finales internacionales, en 2026 lo ganó todo menos el MSI y el último split: dos LPL, el First Stand y sus primeros Worlds.', 'knight|2024-hoy|MVP de los Worlds de 2026;Bin|2022-hoy|Superior de todos los títulos;ON|2022-hoy|Apoyo de todos los títulos;Viper|2026|Campeón del mundo por segunda vez;Elk|2022-2025|Tirador de las ligas de 2024 y 2025'],
  'JD Gaming': [2017, 'JD.com compró la plaza de Qiao Gu', 'Pekín', 'Qiao Gu Reapers', 'El club del gigante del comercio JD.com. En 2023 ganó las dos LPL y el MSI, y se quedó a las puertas del año perfecto.', 'Kanavi|2019-2024|El jungla de todos sus títulos;knight|2023|MSI y dos ligas en un año;Ruler|2023-2024|MSI y dos ligas en su primer año;369|2022-2023|Superior de tres ligas'],
  'Weibo Gaming': [2021, 'Weibo compró Suning Gaming', 'Shanghái', 'Suning Gaming', 'Hereda la plaza de Suning, finalista de los Worlds de 2020. Con el nombre de Weibo volvió a la final en 2023.', 'TheShy|2022-2023|Superior de la final de 2023;Xiaohu|2023-hoy|Medio de la final de 2023;SofM|2020-2022|Jungla de la final de 2020;Bin|2020-2021|Superior de la final de 2020'],
  "Anyone's Legend": [2022, 'Heredero de Rogue Warriors', 'China', 'Rogue Warriors', 'Pasó de la cola de la tabla a ganar la LPL. Fue campeón del segundo split de 2025 y del tercero de 2026.', 'Tarzan|2025-2026|El jungla que cambió al equipo;Shanks|2024-hoy|Medio de los dos títulos'],
  'Invictus Gaming': [2011, 'Wang Sicong', 'Shanghái', '', 'Dio a China su primer Worlds, el de 2018, con un 3-0 en la final. La primavera siguiente ganó también su primera LPL.', 'TheShy|2017-2021 y 2025-hoy|Superior campeón del mundo;Rookie|2015-2021 y 2025-hoy|Medio y capitán del Worlds de 2018;Ning|2018-2020|MVP de la final;JackeyLove|2018-2019|Campeón del mundo con 17 años'],
  'Top Esports': [2017, 'Topsports', 'China', 'Topsports Gaming', 'Uno de los clubes fuertes de la LPL. Ganó el MSC y el verano de 2020, y el primer split de 2025.', 'JackeyLove|2020-2025|Tirador y cara del club;knight|2019-2022|Medio de la liga de 2020;369|2019-2021 y 2024-2025|Superior de los dos títulos'],
  'EDward Gaming': [2013, 'Edward Zhu', 'Shanghái', '', 'El club que más LPL ganó en los primeros años y campeón del primer MSI, en 2015. Tardó en triunfar fuera: ganó los Worlds de 2021 en cinco partidas.', 'Meiko|2015-2023|Nueve años de apoyo y todos los títulos;Clearlove|2014-2019|El jungla que lo empezó todo;Scout|2016-2022|MVP de la final de 2021;Viper|2021-2022|Tirador campeón del mundo'],
  'Team WE': [2005, 'Zhou "King" Hao y otros', 'Xi\'an', '', 'Uno de los clubes más antiguos de China. Fue el primer equipo chino en mandar fuera, con el IPL 5 de 2012, y ganó la LPL en la primavera de 2017.', 'WeiXiao|2011-2014|Primer gran tirador de China;957|2016-2018|Superior del título de 2017;Condi|2016-2018|Jungla del título de 2017'],
  'LGD Gaming': [2009, '', 'Hangzhou', '', 'Muy conocido por el Dota 2. En LoL ganó la LPL en el verano de 2015.', 'imp|2015-2016|Campeón del mundo que llegó de Corea y ganó la liga;GodV|2014-2016|Medio del título de 2015'],
  'LNG Esports': [2019, 'Li-Ning compró Snake Esports', 'Suzhou', 'Snake Esports', 'El club de la marca deportiva Li-Ning. Se ha clasificado para los Worlds de 2021, 2023 y 2024.', 'Tarzan|2021-2023|Jungla de sus mejores años;Scout|2023-2024|Medio de dos Worlds;GALA|2023-2024|Tirador de dos Worlds'],
  'Ninjas in Pyjamas': [2000, 'Un grupo de jugadores suecos de Counter-Strike', 'Shenzhen', 'En China, Victory Five', 'Leyenda sueca del Counter-Strike. Llegó a la LPL en 2023 al unirse con el club chino Victory Five.', 'Rookie|2023-2024|Medio y líder en China'],
  'Cloud9': [2013, 'Jack y Paullie Etienne', 'Los Ángeles', '', 'Debutó en la LCS en 2013 con un verano casi perfecto. Es el equipo norteamericano que más lejos ha llegado en unos Worlds: semifinales en 2018.', 'Sneaky|2013-2019|El tirador de toda una época;Blaber|2018-hoy|Cuatro ligas en la jungla;Hai|2012-2015|Primer capitán;Zven|2020-2026|Campeón como tirador y como apoyo'],
  'Team Liquid': [2000, 'Victor "Nazgul" Goossens', 'Utrecht y Los Ángeles', 'En LoL, Team Curse', 'Empezó como una web de StarCraft. Llegó a la LCS en 2015, ganó cuatro ligas seguidas entre 2018 y 2019 y fue finalista del MSI de 2019.', 'CoreJJ|2019-2026|Ocho años en el club;Impact|2018-2019 y 2024-2025|Superior de seis títulos;Doublelift|2018-2020|Tirador de las cuatro ligas seguidas;Yeon|2023-2026|Tres títulos de tirador'],
  'FlyQuest': [2017, 'Wesley Edens', 'Estados Unidos', 'Cloud9 Challenger', 'Entró en la LCS en 2017 con la plaza del segundo equipo de Cloud9. Ganó el verano de 2024 y los dos títulos grandes de 2025.', 'Inspired|2024-2025|Jungla de todos los títulos;Quad|2024-2026|Medio de todos los títulos;Bwipo|2024-2025|Superior de todos los títulos;Busio|2024-2025|Apoyo de todos los títulos'],
  'LYON': [2013, 'Club mexicano, antes Lyon Gaming', 'México', 'Lyon Gaming, Rainbow7', 'El gigante de Latinoamérica. Volvió con su nombre para jugar en Norteamérica desde 2025 y en 2026 ganó el Lock-In y la primavera.', 'Inspired|2026-hoy|Jungla de los títulos de 2026;Seiya|2013-2018|Medio histórico de Lyon Gaming;Whitelotus|2014-2018|Tirador de la primera época'],
  'Shopify Rebellion': [2021, 'Shopify', 'Ottawa', 'En la LCS, la plaza de TSM', 'El equipo de la empresa canadiense Shopify. Entró en la LCS para 2024 al comprar la plaza de TSM.', ''],
  'Disguised': [2022, 'Jeremy "Disguised Toast" Wang', 'Los Ángeles', '', 'El club del streamer Disguised Toast. Subió desde la segunda categoría hasta la primera.', ''],
  'Sentinels': [2018, 'Rob Moore', 'Los Ángeles', '', 'Muy conocido por su equipo de Valorant, campeón de los Masters de 2021 y 2024. Es de los últimos en llegar al LoL.', ''],
  'OpTic Gaming': [2006, 'Creado alrededor de Call of Duty', 'Texas', '', 'Leyenda del Call of Duty. Ya jugó la LCS en 2018 y 2019, y ha vuelto años después.', ''],
  'FURIA': [2017, 'Jaime Pádua, André Akkari y Cris Guedes', 'São Paulo', '', 'Creció con el Counter-Strike y ganó por fin en LoL en 2025. En 2026 volvió a ganar un split.', 'Guigo|2025-2026|Superior de su primer título;Tutsz|2025-hoy|Medio de sus títulos;Ayu|2025-hoy|Tirador de sus títulos'],
  'LOUD': [2019, 'Bruno "PlayHard" Bittencourt, Jean Ortega y Matheus Tavares', 'São Paulo', '', 'Empezó con creadores de Free Fire y es de los clubes con más seguidores del mundo. Ganó cuatro CBLOL seguidos entre 2022 y 2024.', 'tinowns|2021-2024|Medio de los cuatro títulos;Robo|2021-2025|Superior de los cuatro títulos;Croc|2022-2024|Jungla de los cuatro títulos;Route|2023-2025|Tirador coreano'],
  'paiN Gaming': [2010, 'Arthur "PAADA" Zarzur', 'São Paulo', '', 'El club más tradicional de Brasil. Campeón en 2013, 2015, 2021 y 2024, y famoso por ganar partidas en los Worlds de 2015.', 'Kami|2011-2020|El ídolo del club;brTT|2014-2015 y 2020-2022|El tirador más conocido de Brasil;CarioK|2020-2025|Capitán en la jungla'],
  'KaBuM! Esports': [2013, 'La tienda KaBuM!', 'Limeira', '', 'Cuatro veces campeón de Brasil. En los Worlds de 2014 ganó a Alliance una partida que nadie esperaba.', ''],
  'RED Canids': [2015, '', 'São Paulo', '', 'La manada roja. Ganó el CBLOL en 2017, 2021 y 2022.', 'TitaN|2021-2022|Tirador del doblete;JoJo|2021-2022|Apoyo del doblete;Guigo|2021-2022|Superior del doblete;Aegis|2021-2022|Jungla del doblete'],
  'Vivo Keyd Stars': [2012, 'Eduardo Kim', 'São Paulo', 'Keyd Stars, Vivo Keyd', 'Campeón de Brasil en 2014, cuando trajo a los primeros coreanos al país.', ''],
  'Movistar KOI Fénix': [2024, 'Filial de Movistar KOI', 'Madrid', 'Hereda las plazas de MAD Lions E.C. y Movistar Riders', 'El equipo donde crecen los jugadores del primer equipo. En 2026 ganó el Kickoff, el verano y la Final Four de la liga española.', 'NightSlayer|2025-hoy|Superior de los tres títulos de 2026'],
  'GIANTX iTero': [2024, 'Filial de GIANTX', 'Málaga', 'Giants, Vodafone Giants, GIANTX PRIDE', 'Sigue la historia de Giants, uno de los clubes más antiguos y ganadores de la liga española.', 'Th3Antonio|2019-2021|Superior de varios títulos de Giants;Attila|2019-2021|Tirador de Giants'],
  'UCAM Esports': [2017, 'Universidad Católica de Murcia', 'Murcia', 'UCAM Penguins, UCAM Tokiers', 'El club de la universidad de Murcia. Ganó la Superliga en la primavera de 2021 y casi siempre está arriba.', ''],
  'Universitat de Barcelona': [2026, 'La propia universidad', 'Barcelona', '', 'Entró en la liga española en 2026 con un proyecto unido a sus estudiantes.', 'Simpy|2026|Veterano que puso la experiencia'],
  'LUA EClub': [2024, 'Club español', 'España', 'LUA Gaming', 'Se hizo sitio en la segunda categoría y ganó la Iberian Cup de 2025, 3-1 a UCAM. En 2026 llegó a la liga española.', 'Hydra|2025-2026|Medio de la Iberian Cup'],
  'Solary': [2017, 'Creadores de contenido franceses', 'Tours', '', 'Lo montaron streamers que venían de Millenium. En 2026 ganó el Invitational, la primavera francesa y el EMEA Masters de invierno.', ''],
  'Karmine Corp Blue': [2024, 'Filial de Karmine Corp', 'París', '', 'Nació en enero de 2024 para que el club siguiera en la liga francesa. Ganó el EMEA Masters del verano de 2025.', 'Yukino|2025-2026|Jungla campeón de Europa;Kamiloo|2024-2026|Medio campeón de Europa'],
  'G2 NORD': [2025, 'Filial de G2 Esports', 'Berlín', '', 'El equipo de G2 en la liga alemana, campeón en la primavera de 2026.', ''],
  'Eintracht Spandau': [2022, 'Maximilian "HandOfBlood" Knabe', 'Berlín', '', 'Creado por un streamer con mucho humor y una afición enorme. Ganó el EMEA Masters de la primavera de 2024.', ''],
  'Unicorns of Love Sexy Edition': [2013, 'Jos Mallant y su hijo Fabian "Sheepy" Mallant', 'Alemania', 'Unicorns of Love', 'El club de los unicornios rosas jugó la liga europea entre 2015 y 2018, y después triunfó en la liga rusa.', ''],
  'GAM Esports': [2014, 'Club vietnamita', 'Ciudad Ho Chi Minh', 'GIGABYTE Marines', 'El campeón de Vietnam por costumbre. Sorprendió al mundo en el MSI y los Worlds de 2017 con su estilo agresivo.', 'Levi|2016-2025|El mejor jungla que ha dado Vietnam'],
  'CTBC Flying Oyster': [2021, 'CTBC', 'Taiwán', '', 'El club del grupo financiero CTBC. Ganó los tres títulos de la LCP en 2025.', 'Doggo|2022-2026|Tirador de los títulos;JunJia|2024-hoy|Jungla de los títulos;HongQ|2024-2026|Medio de los títulos'],
  'Team Secret Whales': [2023, '', 'Vietnam', '', 'En 2026 ganó los tres splits de la LCP.', 'Pun|2025-hoy|Superior de los tres títulos;Hizto|2025-hoy|Jungla de los tres títulos;Eddie|2025-hoy|Tirador de los tres títulos'],
  'DetonatioN FocusMe': [2012, 'Nobuyuki Umezaki', 'Tokio', '', 'El dominador de Japón. En 2021 fue el primer equipo japonés en pasar de la fase previa de unos Worlds.', 'Evi|2017-2022|Superior histórico;Yutapon|Más de una década|Tirador de casi toda la historia del club;Steal|2018-2025|Jungla histórico']
};
function clHist(T) {
  const D = !G.orig && !T.own ? CLH[T.n] : null, me = T.i === G.my, W = G.champs.filter(c => c[2] === T.i), H = hpClub(T), nT = sum(H.map(h => h[1].length)), P = T.pt && G.T.find(x => x.t === T.pt), row = (a, b) => b ? `<div class="row sp" style="align-items:start"><span class="dim">${a}</span><b style="text-align:right;max-width:62%">${E(b)}</b></div>` : '';
  const ln = []; if (D) { ln.push([D[0], 'Nace el club' + (D[3] ? `. Otros nombres: ${D[3]}` : '')]) } if (T.own || G.orig) ln.push([T.fy || 2027, me && T.own ? `${G.mgr.n || 'Tú'} funda el club` : 'Nace el club']);
  const by = {}; for (const [k, w] of H) for (const e of w) (by[e[0]] = by[e[0]] || []).push(hpNm(k) + (e[1] ? ' ' + e[1].toLowerCase() : '')); for (const y in by) ln.push([+y, by[y].join(', ')]); for (const [y, n] of W) ln.push([y, `${n} (en tu partida)`]); ln.sort((a, b) => b[0] - a[0]);
  // Leyendas: las de siempre y las que se ganan el sitio en tu partida
  const L = D && D[5] ? D[5].split(';').map(s => s.split('|')) : [], N = new Set(L.map(l => l[0])); for (const p of G.P) { const m = (p.pal || []).filter(e => e[0] >= 2027 && (e[2] === T.n || e[2] === T.t)); if (m.length > 1 && !N.has(p.n)) L.push([p.n, `${m[0][0]}-${m.at(-1)[0]}`, `${m.length} títulos en tu partida`]) }
  const Pp = n => G.P.find(p => p.n === n), last = W.at(-1);
  const tx = D ? D[4] : T.own ? `Un club nuevo, sin pasado y con todo por escribir. ${W.length ? `Ya tiene ${W.length} ${W.length > 1 ? 'títulos' : 'título'}.` : 'Su primera vitrina sigue vacía.'}` : `${T.n} compite en ${LI[T.l].n}.${P ? ` Es el filial de ${P.n}.` : ''} ${nT ? `Tiene ${nT} ${nT > 1 ? 'títulos comprobados' : 'título comprobado'} antes de tu partida.` : ''}`;
  return `<section class="g2"><div class="g"><div class="pan g"><h2>El club</h2><p style="line-height:1.6">${E(tx)}${last && !T.own ? ` En tu partida suma ${W.length} ${W.length > 1 ? 'títulos más' : 'título más'}; el último, ${E(last[1])} de ${last[0]}.` : ''}</p>${row('Fundación', D ? String(D[0]) : T.own || G.orig ? String(T.fy || 2027) : '')}${row('Origen', D ? D[1] : '')}${row('Sede', D ? D[2] : '')}${row('Nombres anteriores', D ? D[3] : '')}${row('Propiedad', ownTxt(T))}${D || T.own || G.orig ? '' : '<p class="dim s">No hemos podido comprobar su año de fundación.</p>'}</div><div class="pan g"><h2>Leyendas</h2>${L.length ? L.map(([n, y, t]) => { const p = Pp(n); return `<div class="row lgd" ${p ? `data-a="pl" data-x="${p.i}"` : ''}><span class="lgn" style="background:${T.c1};color:${txt(T.c1)}">${E(n[0].toUpperCase())}</span><span class="f1"><b>${E(n)}</b> <span class="dim s">${E(y)}</span><br><span class="s">${E(t)}</span></span>${p && p.t === T.i ? '<span class="tag ok">En el equipo</span>' : ''}</div>` }).join('') : '<p class="dim">Todavía no tiene leyendas. Un jugador entra aquí cuando gana dos títulos con el club.</p>'}</div></div><div class="pan"><h2 style="margin-bottom:10px">Línea de tiempo</h2><div class="tml">${ln.map(([y, t]) => `<div><b>${y}</b><span>${E(t)}</span></div>`).join('') || '<p class="dim">Se irá llenando con lo que gane.</p>'}</div>${D ? '<p class="dim s">Hasta 2026, datos reales de fuentes públicas (Wikipedia, Leaguepedia y las webs de los clubes).</p>' : ''}</div></section>`;
}
