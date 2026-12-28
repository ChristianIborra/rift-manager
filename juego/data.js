// Base de datos: ligas, equipos y jugadores. Las valoraciones son inventadas para el juego.
// Equipo: "Nombre|TAG|color1|color2|fans (miles)|plantilla|A" (A = academia, no puede ascender)
// Jugador: nick + valoración + letra de región si es importado (k Corea, c China, e EMEA, n Norteamérica, b Latam, p Pacífico). "?" = se genera.
const REG = { K: 'Corea', C: 'China', E: 'EMEA', N: 'Norteamérica', B: 'Latinoamérica', P: 'Asia-Pacífico' };
const ROLES = ['Top', 'Jungla', 'Mid', 'ADC', 'Support'];
const LEAGUES = [
  // ---------- PRIMER NIVEL ----------
  { id: 'LCK', n: 'LCK', full: 'League of Legends Champions Korea', reg: 'K', cont: 'Asia', pais: 'Corea del Sur', tier: 1, lv: 87, w: 3, teams: [
    'T1|T1|#d5162c|#f3ece4|8000|Zeus94,Oner92,Faker92,Peyz91,Keria94',
    'Gen.G|GEN|#b08a2e|#17130c|2600|Siwoo86,Sharvel84,Chovy96,Ruler94,Cloud81',
    'Hanwha Life Esports|HLE|#f36f21|#1d1a18|1700|Kiin92,Canyon94,Zeka91,Gumayusi91,Career80',
    'Dplus KIA|DK|#1c1c22|#d9d4cc|1900|Doran89,Kanavi90,ShowMaker89,Smash87,Delight90',
    'KT Rolster|KT|#e0211c|#1b1b1b|1100|PerfecT85,Raptor84,Bdd90,Taeyoon81,Kellin85',
    'Nongshim RedForce|NS|#c8102e|#f6f2ec|600|Kingen85,Pyosik83,Calix81,Deft84,Andil80',
    'BNK FEARX|BFX|#efc72e|#222222|480|Thanatos83,Vincenzo78,VicLa84,Noah81,Quantum77',
    'DN SOOPers|DNS|#2559c7|#f2f2f2|520|DuDu83,Cuzz85,Ucal82,deokdam84,Bluffing77',
    'KIWOOM DRX|DRX|#4660d8|#0f1b3e|900|Haetae77,Lucid85,Scout88,Viper93,Duro87',
    'HANJIN BRION|BRO|#1f7a4d|#eef2ea|300|Casting80,GIDEON82,Roamer79,Teddy83,Namgung77'] },
  { id: 'LPL', n: 'LPL', full: 'League of Legends Pro League', reg: 'C', cont: 'Asia', pais: 'China', tier: 1, lv: 86, w: 3, teams: [
    'Bilibili Gaming|BLG|#28a7d9|#10202c|4200|Bin94,Xun90,knight94,Diable88k,ON91',
    'JD Gaming|JDG|#c4122f|#f4eee6|2300|Xiaoxu87,Tarzan89k,Creme88,About84,Vampire83',
    'Weibo Gaming|WBG|#e8772b|#2a1a12|3000|HOYA84k,Guwon80k,Xiaohu88,GALA88,Ming87',
    "Anyone's Legend|AL|#d94f3a|#1d2530|1300|Breathe86,Tian86,Shanks87,Hope88,Kael89k",
    'Invictus Gaming|IG|#e7e7e7|#1a1a1a|3400|TheShy87k,Wei87,Rookie88,Elk90,Meiko88',
    'Top Esports|TES|#e1451e|#131313|2400|ZUIAN80,Junhao80,HongQ86p,JiaQi82,fengyue80',
    'Team WE|WE|#c61d2f|#efe9df|1200|wenbo78,Monki82,Care81,Leave85,Moham77',
    'Ninjas in Pyjamas|NIP|#cfb53b|#1b1b1b|1000|?82,?83,?83,?82,?81',
    'LGD Gaming|LGD|#2b4c9b|#e9edf5|1100|Burdol79k,weiwei81,Tangyuan80,Photic84,Crisp85',
    'EDward Gaming|EDG|#24242a|#d8d3cb|2600|shanji80,Croco82k,Bulldog81k,Assum82,Parukia78',
    'LNG Esports|LNG|#2fa3b5|#0f2430|1500|Rich80k,xiaofang79,Clozer83k,1xn83,TheHank77',
    'ThunderTalk Gaming|TT|#d8392b|#f1ece1|500|Cube79,beichuan79,Angel82,Ahn81,ziye77',
    'Trace Esports|TE|#3b5bdb|#eceff8|350|Juice75,Sponge81k,Charlotte76,Starry77,Peter82k',
    'Xi Lai Gaming|XLG|#e86a92|#2a1620|300|hery75,tianzhen79,Renard77,Banye77,ycx76',
    'Ultra Prime|UP|#4f9d69|#13231a|320|Zdz79,Coward76,Saber78,LP77,Jwei79'] },
  { id: 'LEC', n: 'LEC', full: 'League of Legends EMEA Championship', reg: 'E', cont: 'Europa', pais: 'EMEA', tier: 1, lv: 80, w: 3, teams: [
    'G2 Esports|G2|#1b1b1b|#ee3d23|2900|Rooster80k,Lyncas80,Caps90,Hans Sama86,Mikyx87',
    'Karmine Corp|KC|#1f8fd6|#0d1b2a|2700|Canna86k,SkewMond86,Kyeahoo82k,Caliste87,Busio84n',
    'Movistar KOI|MKOI|#5a37c9|#f3f0fa|1600|BrokenBlade86,Elyoya87,Jojopyun85n,Carzzy83,Alvaro83',
    'Fnatic|FNC|#ff5900|#151515|2600|Soboro79k,Yike86,Vladi83,Doggo84p,Labrov84',
    'Team Heretics|TH|#d9a441|#1a1612|900|Tracyn78,Razork83,Jackies79,Hype78k,Jun81k',
    'Team Vitality|VIT|#e8d13a|#1b1b1b|1100|Gakgos79n,Sheo80,Guti76,Jopa77,Targamas82',
    'Natus Vincere|NAVI|#f2e32c|#1a1a1a|800|Zest78k,Rhilech79,Karis77k,Supa84,Parus79',
    'SK Gaming|SK|#4a5568|#eef0f3|400|Kryze76,Zicssi75,SlowQ77k,3XA76,Lospa77k',
    'Shifters|SHFT|#0fa3a3|#0e2426|300|Adam80,Daglas78,Kamiloo77,SamD77k,Fleshy78',
    'GIANTX|GX|#1f2a44|#e7ecf5|500|Myrwn83,Thayger76,Feisty79k,HARPOON77,Piero76k'] },
  { id: 'LCS', n: 'LCS', full: 'League Championship Series', reg: 'N', cont: 'América', pais: 'Norteamérica', tier: 1, lv: 78, w: 3, teams: [
    'Cloud9|C9|#2a9fd8|#0e1d28|1500|Frog77k,Blaber84,Loki81k,Yeon83,CoreJJ83',
    'Team Liquid|TL|#0c2240|#dfe7f0|1300|Morgan79k,Josedeodo78,Quid83,FBI80,Ackerman76',
    'FlyQuest|FLY|#1f8a4c|#f0f3ec|700|Zamudo73,Yukino73,Hwichan75k,Tactical78,Cryogen74',
    'LYON|LYON|#8a1c2b|#f1e3c6|650|Naak Nako80e,Inspired86,Saint80k,Berserker84,Impact79',
    'Sentinels|SEN|#ce0037|#141414|1200|Horder72,HamBak77k,DARKWINGS76,Rahel78k,huhi77',
    'Shopify Rebellion|SR|#5e8e3e|#16210f|350|Clear80k,Gryffinn78,Quad84k,Massu83,Vulcan81',
    'OpTic Gaming|OG|#9bc53d|#151a0c|1600|Dhokla76,KryRa73,Toasty72,Zven79,Isles76',
    'Disguised|DSG|#f0c419|#1f1a07|800|Srtty71,Contractz73,Phymini70,Yakkey71,Mixtsure70|G'] },
  { id: 'CBLOL', n: 'CBLOL', full: 'Campeonato Brasileiro de League of Legends', reg: 'B', cont: 'América', pais: 'Brasil', tier: 1, lv: 75, w: 3, teams: [
    'FURIA|FUR|#1a1a1a|#e9e4da|1900|fNb76,Tatu80,Tutsz80,Ayu81,Frosty75',
    'LOUD|LLL|#13c251|#101010|2600|xyno76,Sinatra74,Kaze74,Ceo75,uZent74',
    'paiN Gaming|PNG|#1b1b1b|#d62839|2100|Boal78,STEPZ76,Namiru75,Rabelo76,Trymbi79e',
    'RED Canids|RED|#d7263d|#1b1b1b|1200|zynts73,?74,?74,?73,?73',
    'LØS|LOS|#f47b20|#1c1410|700|Howling77k,Curse77,FIESTA79k,Duduhh76,JoJo78',
    'Fluxo W7M|FXW|#7b2cbf|#f2eafa|900|Makes72,CarioK79,?74,Brance76,Telas74',
    'Vivo Keyd Stars|VKS|#6a1b9a|#f7c948|1000|Guigo79,Shini74,Fuuu75,Morttheus76,Momochi73',
    'KaBuM! Esports|KBM|#ff6a00|#102a55|800|Yupps70,SCARY70,Grevthar72,Kojima69,Guigs69|G'] },
  // ---------- ERL (EMEA) ----------
  { id: 'LFL', n: 'LFL', full: 'Ligue Française de League of Legends', reg: 'E', cont: 'Europa', pais: 'Francia', tier: 2, up: 'LEC', em: 3, lv: 69, teams: [
    'Solary|SLY|#5b3cc4|#f0ecfb|420|Maynter74,Boukada74,Toffe73,Cypher70,Thumb71', 'Galions|GAL|#c49a3a|#1a2238|180|Carlsen72,Skeanz74,Serin72,Ruep70,Carry70',
    'Karmine Corp Blue|KCB|#1f8fd6|#e8f4fc|650|Tao71,Oleg69,Panda69,Looki71,Myrtus70|A', 'TLN Pirates|TLN|#202020|#d8c08a|110|', 'Skillcamp|SKC|#0a9396|#e9d8a6|130|',
    'Ici Japon Corp|IJC|#d62246|#fff4f0|260|', 'Joblife|JL|#f26430|#1f1f2e|210|', 'ZYB Esport|ZYB|#2d6a4f|#d8f3dc|60|', 'Esprit Shōnen|ES|#f25f5c|#247ba0|90|', 'Lille Esport|LIL|#b5172f|#f6e7cb|50|'] },
  { id: 'LES', n: 'LES', full: 'Liga Española de League of Legends', reg: 'E', cont: 'Europa', pais: 'España', tier: 2, up: 'LEC', em: 3, lv: 67, teams: [
    'Movistar KOI Fénix|MKF|#5a37c9|#ffb703|380||A', 'GIANTX iTero|GXI|#1f2a44|#9ad1ff|140||A', 'UCAM Esports|UCAM|#f2c230|#16355c|120|', 'Universitat de Barcelona|UB|#0077b6|#f1f7fb|45|',
    'LUA EClub|LUA|#d9e2ec|#243b53|55|', 'Oxygen Gaming|OXY|#2ec4b6|#13293d|35|', 'Kawaii Kiwis|KWI|#8bc34a|#4e342e|30|', 'Melilla Titans|MEL|#1565c0|#e3f2fd|28|'] },
  { id: 'PRM', n: 'Prime League', full: 'Prime League 1st Division', reg: 'E', cont: 'Europa', pais: 'Alemania, Austria y Suiza', tier: 2, up: 'LEC', em: 3, lv: 67, teams: [
    'G2 NORD|G2N|#2b2b2b|#ee3d23|160||A', 'Kaufland Hangry Knights|KHK|#e10915|#f7f2ee|90|', 'Unicorns of Love Sexy Edition|USE|#ff5fa2|#2a1430|220|', 'ROSSMANN Centaurs|RSC|#c3002d|#f7f7f7|70|',
    'TeamOrangeGaming|TOG|#f77f00|#1f1f1f|60|', 'VfB eSports|VFB|#e32219|#f7f7f7|80|', 'Eintracht Spandau|EINS|#8b0d1a|#efe8da|280|', 'Austrian Force|AF|#ed2939|#f1f1f1|40|'] },
  { id: 'TCL', n: 'TCL', full: 'Türkiye Şampiyonluk Ligi', reg: 'E', cont: 'Europa', pais: 'Turquía', tier: 2, up: 'LEC', em: 3, lv: 66, teams: [
    'Bushido Wildcats|BW|#d00000|#1c1c1c|120|', 'PCIFIC Esports|PCF|#0096c7|#023e8a|60|', 'SU Esports|SUE|#48cae4|#14213d|35|', 'Misa Esports|MISA|#6a994e|#f2e8cf|70|',
    'BoostGate Esports|BGT|#f9a826|#2b2d42|40|', 'ULF Esports|ULF|#6c757d|#f8f9fa|50|', 'Dark Passage|DP|#23272e|#c9a227|230|', 'FUT Esports|FUT|#e63946|#f1faee|260|'] },
  { id: 'LIT', n: 'LIT', full: 'League of Legends Italian Tournament', reg: 'E', cont: 'Europa', pais: 'Italia', tier: 2, up: 'LEC', em: 3, lv: 65, teams: [
    'Team Aqua ASD|AQA|#00a8b5|#e8fbfd|30|', 'Colossal Gaming|CLG|#c08a3e|#20160a|28|', 'Axolotl|AXL|#ff8fab|#33272a|35|', 'GMBLERS Esports|GMB|#2a9d8f|#264653|25|',
    'Macko Esports|MCK|#e4002b|#171717|60|', 'Outplayed|OP|#ffd60a|#1b1b1b|38|', 'Zena Esports|ZENA|#3a86ff|#edf4ff|22|', 'EKO Esports|EKO|#80b918|#1c2b0a|24|'] },
  { id: 'AL2', n: 'Arabian League', full: 'Arabian League', reg: 'E', cont: 'África', pais: 'Norte de África y Oriente Medio', tier: 2, up: 'LEC', em: 3, lv: 65, teams: [
    'Anubis Gaming|ANB|#c9a227|#14213d|140|', 'JSK Esports|JSK|#ffd166|#073b4c|40|', 'Pyramid IV Esports|PIV|#d4a373|#3a2618|30|', 'Geekay Esports|GK|#6d28d9|#f5f3ff|160|',
    'Fog Esports|FOG|#94a3b8|#1e293b|25|', 'GnG Amazigh|GNG|#2a9134|#f9dc5c|35|', 'Twisted Minds|TM|#e5383b|#161a1d|220|', 'Nigma Galaxy|NGX|#1b9aaa|#11151c|250|'] },
  { id: 'NLC', n: 'NLC', full: 'Northern League of Legends Championship', reg: 'E', cont: 'Europa', pais: 'Reino Unido, Irlanda y Nórdicos', tier: 2, up: 'LEC', em: 2, lv: 64, teams: [
    'Ruddy Esports|RDY|#bc4749|#f2e8cf|40|', 'Arctic Pandas|AP|#caf0f8|#1b263b|25|', 'Verdant|VRD|#38b000|#0b2b12|22|', 'Lionscreed|LC|#e09f3e|#540b0e|24|',
    'Venomcrest Esports|VCE|#7ae582|#25182b|18|', 'NORD Esports|NORD|#457b9d|#f1faee|20|', 'Bulldog Esports|BLD|#8d5524|#f6e5cf|16|', 'Dusty|DST|#bfa58a|#2f2a25|20|'] },
  { id: 'RL', n: 'Rift Legends', full: 'Rift Legends', reg: 'E', cont: 'Europa', pais: 'Polonia y Bálticos', tier: 2, up: 'LEC', em: 2, lv: 64, teams: [
    'Bomba Team|BMB|#e85d04|#1b1b1b|70|', 'Forsaken|FSK|#4a4e69|#f2e9e4|25|', 'LODIS|LDS|#90e0ef|#1d3557|20|', 'Iron Wolves|IW|#6c757d|#e9ecef|22|',
    'Anonymo Esports|ANO|#f72585|#1a1423|35|', 'devils.one|DV1|#c1121f|#141414|45|', 'Back2TheGame|B2TG|#fca311|#14213d|18|', 'Grypciocraft Esports|GRP|#43aa8b|#f1fff9|24|'] },
  { id: 'EBL', n: 'EBL', full: 'Esports Balkan League', reg: 'E', cont: 'Europa', pais: 'Balcanes', tier: 2, up: 'LEC', em: 2, lv: 62, teams: [
    'Zero Tenacity|Z10|#ef233c|#1a1a1a|30|', 'Dynasty|DNY|#d4af37|#2b1d0e|16|', 'Cyber Wolves|CW|#3d5a80|#e0fbfc|14|', 'Diamant Esports|DMT|#5bc0eb|#0b2545|15|',
    'Partizan Sangal|PS|#111111|#f5f5f5|40|', 'Split Raiders|SPR|#fb8500|#023047|14|', 'Crvena zvezda Esports|CZV|#da1212|#ffffff|60|', 'Level Up Esports|LU|#70c1b3|#263238|12|'] },
  { id: 'HLL', n: 'HLL', full: 'Hellenic Legends League', reg: 'E', cont: 'Europa', pais: 'Grecia y Chipre', tier: 2, up: 'LEC', em: 2, lv: 62, teams: [
    'Team Phantasma|PHA|#7209b7|#f8edff|28|', 'Gamespace MCE|GSM|#0077b6|#ffffff|22|', 'MAGAZA Esports|MGZ|#f94144|#fff3e6|20|', 'Goal Esports|GOAL|#2dc653|#0c1f12|14|',
    'Anorthosis Esports|ANO|#0a58ca|#ffffff|20|', 'WLGaming Esports|WLG|#ff9f1c|#1d1d1d|18|', 'Team Refuse|REF|#9d0208|#f2f2f2|15|', 'PAOK Esports|PAOK|#161616|#eeeeee|45|'] },
  { id: 'HPM', n: 'Hitpoint Masters', full: 'Hitpoint Masters', reg: 'E', cont: 'Europa', pais: 'Chequia y Eslovaquia', tier: 2, up: 'LEC', em: 2, lv: 62, teams: [
    'NightBirds|NB|#415a77|#e0e1dd|25|', 'eSuba|ESB|#d90429|#edf2f4|40|', 'Entropiq|ENT|#ff006e|#1b1b1b|30|', 'Inside Games|ING|#3f37c9|#e7e6ff|16|',
    'Dynamo Eclot|ECL|#b5179e|#ffe9fb|18|', 'SAMPI|SAM|#ee6c4d|#293241|22|', 'Team UNiTY|UNI|#00b4d8|#03202b|14|', 'Bandits Gaming|BDT|#606c38|#fefae0|12|'] },
  { id: 'LPLOL', n: 'LPLOL', full: 'Liga Portuguesa de League of Legends', reg: 'E', cont: 'Europa', pais: 'Portugal', tier: 2, up: 'LEC', em: 2, lv: 62, teams: [
    'Otter Side|OTT|#7f5539|#ede0d4|20|', 'White Dragons|WD|#f8f9fa|#c1121f|18|', 'OFFSET Esports|OFF|#ffba08|#1d1d1d|20|', 'GTZ Esports|GTZ|#d00000|#ffffff|25|',
    'EGN Esports|EGN|#4361ee|#f0f3ff|16|', 'Karma Clan|KRM|#9c89b8|#231f2e|12|', 'Byteway Esports|BTW|#06d6a0|#102a27|14|', 'For The Win Esports|FTW|#073b4c|#ffd166|22|'] },
  { id: 'ROL', n: 'Road of Legends', full: 'Road of Legends', reg: 'E', cont: 'Europa', pais: 'Benelux', tier: 2, up: 'LEC', em: 2, lv: 62, teams: [
    'Frites Esports Club|FEC|#f6bd60|#4a1c1c|30|', 'Senshi eSports|SEN|#d62828|#fdf0d5|18|', 'mCon esports|MCN|#0096c7|#1a1a1a|22|', 'Team 7AM|7AM|#ffb4a2|#2b2d42|15|',
    'KV Mechelen Esports|KVM|#d90429|#ffd60a|20|', 'LowLandLions|LLL|#f77f00|#ffffff|16|', 'Sector One|S1|#2b9348|#eef7f0|18|', 'RSCA Esports|RSCA|#5a189a|#ffffff|35|'] },
  // ---------- RESTO DE SEGUNDAS DIVISIONES ----------
  { id: 'LCKCL', n: 'LCK CL', full: 'LCK Challengers League', reg: 'K', cont: 'Asia', pais: 'Corea del Sur', tier: 2, up: 'LCK', lv: 71, teams: [
    'T1 Esports Academy|T1A|#d5162c|#ffffff|300||A', 'Gen.G Global Academy|GGA|#b08a2e|#efe6cf|120||A', 'Hanwha Life Challengers|HLC|#f36f21|#ffe9dc|90||A', 'Dplus KIA Challengers|DKC|#33333b|#9adbe8|110||A', 'KT Rolster Challengers|KTC|#e0211c|#ffe3e0|70||A',
    'Nongshim Esports Academy|NSA|#c8102e|#ffd9df|50||A', 'BNK FEARX Youth|BFY|#efc72e|#4b3f0c|40||A', 'DN SOOPers Challengers|DNC|#2559c7|#cfe0ff|45||A', 'KIWOOM DRX Challengers|DRC|#4660d8|#dfe4ff|60||A', 'HANJIN BRION Challengers|BRC|#1f7a4d|#cdebdb|30||A'] },
  { id: 'LDL', n: 'LDL', full: 'LoL Development League', reg: 'C', cont: 'Asia', pais: 'China', tier: 2, up: 'LPL', lv: 69, teams: [
    'Bilibili Gaming Junior|BLGJ|#28a7d9|#d9f3ff|150||A', 'Joy Dream|JDM|#c4122f|#ffe1e6|80||A', 'Weibo Gaming Youth|WBGY|#e8772b|#ffe9d9|90||A', "Anyone's Legend Young|ALY|#d94f3a|#ffe3dd|50||A", 'Invictus Gaming Young|IGY|#cfcfcf|#333333|90||A', 'Top Esports Challenger|TESC|#e1451e|#ffe0d6|80||A',
    'Team WE Academy|WEA|#c61d2f|#ffd8dd|50||A', 'LGD Gaming Young|LGDY|#2b4c9b|#d7e2ff|45||A', 'EDward Gaming Youth|EDGY|#24242a|#ffffff|80||A', 'LNG Academy|LNGA|#2fa3b5|#dff6fa|50||A', 'All Combo|AC|#ff7b00|#1c1c1c|40|', 'KeepBest Gaming|KBG|#386641|#f2e8cf|35|'] },
  { id: 'NACL', n: 'NACL', full: 'North American Challengers League', reg: 'N', cont: 'América', pais: 'Estados Unidos y Canadá', tier: 2, up: 'LCS', lv: 65, teams: [
    'NRG|NRG|#f26522|#111111|350|', 'Fuego|FGO|#e63946|#ffb703|30|', 'Maryville University|MU|#ba0c2f|#f4f4f4|40|', 'Cupid Esports|CPD|#ff4d6d|#fff0f3|20|Breezy64,?65,Ablazeolive68,Music63,Mobility65',
    'CCG Esports|CCG|#3a5a40|#dad7cd|25|', 'Supernova|SNV|#f9c74f|#2d1e2f|30|', 'Blue Otter|BO|#4895ef|#f2f8ff|15|', 'Winthrop University|WU|#7b2d26|#f3d9b1|18|'] },
  { id: 'CD', n: 'Circuito Desafiante', full: 'Circuito Desafiante', reg: 'B', cont: 'América', pais: 'Brasil', tier: 2, up: 'CBLOL', lv: 64, teams: [
    'INTZ|ITZ|#c9a227|#1b1b1b|500|', 'Los Grandes|LGR|#f5cb5c|#242423|600|', 'RMD Gaming|RMD|#d00000|#f8f9fa|40|', 'Ei Nerd Esports|EIN|#5e60ce|#f1f1ff|80|',
    'Alpha7 Esports|A7|#2f3e46|#cad2c5|60|', 'Stellae Gaming|STE|#4cc9f0|#1b1b2f|25|', 'RED Canids Academy|REDA|#d7263d|#ffe3e7|60||A', 'paiN Gaming Academy|PNGA|#1b1b1b|#ffffff|90||A'] },
  { id: 'LRN', n: 'LRN', full: 'Liga Regional Norte', reg: 'B', cont: 'América', pais: 'México, Centroamérica, Colombia y Ecuador', tier: 2, up: 'LCS', lv: 61, teams: [
    'Six Karma|6K|#e76f51|#264653|60|', 'Infinity|INF|#5c4d7d|#f5f0ff|180|', 'Estral Esports|EST|#e01e37|#ffffff|140|', 'Atheris Esports|ATH|#55a630|#1a2e05|25|',
    'Team Aze|AZE|#277da1|#f9f7f3|80|', 'Janus Esports|JNS|#bc6c25|#fefae0|18|', 'Cruz Azul Esports|CRZ|#0353a4|#ffffff|90|', 'Zeu5 Esports|ZE5|#ffca3a|#1f2041|20|'] },
  { id: 'LRS', n: 'LRS', full: 'Liga Regional Sur', reg: 'B', cont: 'América', pais: 'Argentina, Chile y Perú', tier: 2, up: 'CBLOL', lv: 61, teams: [
    'Isurus|ISG|#1b2a41|#ff3f3f|280|', 'Maycam Evolve|MCE|#8338ec|#f3ebff|25|', 'Meta Gaming|META|#3a86ff|#101820|18|', 'Rebirth Esports|REB|#fb5607|#1c1c1c|25|',
    'Undead Gaming|UND|#588157|#e9edc9|22|', '9z Team|9Z|#7b2cbf|#ffffff|300|', 'Furious Gaming|FG|#d90429|#111111|120|', 'Malvinas Gaming|MVG|#74c0fc|#ffffff|35|'] },
  { id: 'VCS', n: 'VCS', full: 'Vietnam Championship Series', reg: 'P', cont: 'Asia', pais: 'Vietnam', tier: 2, up: 'LCP', dom: 1, lv: 67, teams: [
    'Team Secret Whales|TSW|#1d4e89|#e8f1f7|900|Pun81,Hizto84,Dire84,Eddie82,?78|L', 'GAM Esports|GAM|#e2b007|#1a1608|1700|Kiaya81,Sylvie77,Callme74k,Artemis79,Taki77|L', 'MVK Esports|MVK|#c1121f|#f5efe6|500|?77,?77,?78,?77,?76|L', 'Saigon Warriors|SGW|#b23a48|#fcf0e4|350|?73,?73,AisyL74,?73,?72|L',
    'Team Flash|FL|#ff5d00|#1b1b1b|350|', 'CERBERUS Esports|CES|#9b2226|#e9d8a6|90|', 'Vikings Esports|VKE|#005f73|#f2f7f5|70|', 'SBTC Esports|SBTC|#ffbe0b|#23180d|200|',
    'Rainbow Warriors|RW|#e0479e|#f7f7ff|40|', 'Luxury Esports|LX|#b69121|#17140b|40|', 'MVK Academy|MVKA|#c1121f|#ffe0e0|40||A', 'GAM Academy|GAMA|#e2b007|#fff5d1|80||A'] },
  { id: 'PCS', n: 'PCS', full: 'Pacific Championship Series', reg: 'P', cont: 'Asia', pais: 'Taiwán, Hong Kong y Sudeste Asiático', tier: 2, up: 'LCP', dom: 1, lv: 67, teams: [
    'CTBC Flying Oyster|CFO|#0b8f7a|#eaf5f1|700|1Jiang77,JunJia83,HongSuo78,Shunn80,Kino78|L', 'Deep Cross Gaming|DCG|#30475e|#f2a365|300|?77,?78,?77,?78,?76|L', 'Ground Zero Gaming|GZ|#7a1f3d|#f2e6ea|200|Hasu7 74,Xin75,XiaoXiang74,Hermes74,ShiauC75|L',
    'Frank Esports|FAK|#2d6a4f|#ffffff|60|', 'Talon Esports|TLN|#e71d36|#121212|280|', 'J Team|JT|#1982c4|#f5f7fa|160|', 'West Point Esports|WPE|#6a4c93|#f3effa|30|',
    'HELL PIGS|HPS|#ff758f|#2b0f17|50|', "Nothin'Here|NTH|#adb5bd|#212529|25|", 'Beyond Gaming|BYG|#c77dff|#1d1128|70|', 'Taipei Bravos|TPB|#3c6e71|#ffffff|35|'] },
  { id: 'LJL', n: 'LJL', full: 'League of Legends Japan League', reg: 'P', cont: 'Asia', pais: 'Japón', tier: 2, up: 'LCP', dom: 1, lv: 66, teams: [
    'SoftBank HAWKS gaming|SHG|#f4c20d|#1b1b1b|450|?77,?76,?77,Marble77,?75|L',
    'DetonatioN FocusMe|DFM|#1c4fa1|#f0f4fb|420|', 'FENNEL|FNL|#f08a24|#1a1a1a|160|', 'V3 Esports|V3|#ee4266|#ffffff|50|', 'Burning Core Toyama|BCT|#e85d04|#2b0a03|40|',
    'AXIZ CREST|AXC|#0b6e4f|#f3f7f0|60|', 'Sengoku Gaming|SG|#540d6e|#ffd23f|90|', 'QT DIG|QTD|#3bceac|#0f2d2a|35|', 'Rascal Jester|RJ|#ff0054|#1b1b1b|70|'] },
  { id: 'LCO', n: 'LCO', full: 'League of Legends Circuit Oceania', reg: 'P', cont: 'Oceanía', pais: 'Australia y Nueva Zelanda', tier: 2, up: 'LCP', dom: 1, lv: 60, teams: [
    'The Chiefs|CHF|#1d3557|#f4a261|90|', 'Team Gromp|GRMP|#606c38|#dda15e|10|', 'Team Bliss|BLS|#80ed99|#22577a|25|', 'Dire Wolves|DW|#c1121f|#1b1b1b|60|',
    'Kanga Esports|KNG|#ee9b00|#3d1f00|14|', 'Mammoth|MMM|#6f4e37|#f2e3d5|22|', 'Vertex Esports Club|VTX|#4ea8de|#10131a|12|', 'Antic Esports|ANT|#ff9770|#1f2937|12|'] }
];
const FREE_REAL = ['Upset|3|E|82|27', 'Oscarinin|0|E|78|23', 'APA|2|N|78|24', 'Aetinoth|3|E|72|22', 'Rest|0|P|80|23', 'Licorice|0|N|73|29'];
// Edades aproximadas de los veteranos y figuras conocidas
const AGES = { Faker: 30, Deft: 30, Ruler: 28, Chovy: 25, Canyon: 25, Keria: 24, Zeus: 22, Oner: 24, Peyz: 21, Gumayusi: 24, Kiin: 27, Zeka: 24, ShowMaker: 26, Doran: 26, Kanavi: 26, Delight: 24, Bdd: 27, Scout: 28, Viper: 26, Teddy: 28, Pyosik: 26, Kingen: 26, Cuzz: 27, deokdam: 27, Kellin: 25, Ucal: 25, Bin: 23, Xun: 24, knight: 26, ON: 24, Tarzan: 27, Xiaohu: 28, Ming: 27, GALA: 25, TheShy: 27, Rookie: 29, Meiko: 28, Elk: 25, Hope: 26, Tian: 26, Breathe: 25, Rich: 28, Caps: 27, 'Hans Sama': 27, Mikyx: 28, BrokenBlade: 26, Elyoya: 26, Jojopyun: 22, Carzzy: 24, Canna: 26, Caliste: 20, SkewMond: 21, Yike: 26, Razork: 26, Labrov: 24, Targamas: 26, Adam: 25, Supa: 26, Blaber: 26, CoreJJ: 32, Impact: 31, Inspired: 24, Berserker: 23, Vulcan: 27, Zven: 29, huhi: 31, FBI: 27, Contractz: 27, Dhokla: 27, Tactical: 26, Josedeodo: 26, CarioK: 26, Guigo: 25, Trymbi: 26, Kiaya: 25, Artemis: 24, Skeanz: 26, Crisp: 28 };
const STY = { E: ['Agresivo', 'Fuerte hasta el minuto 15, se apaga en partidas largas'], S: ['Escalado', 'Sufre al principio y manda a partir del 28'], T: ['Teamfight', 'Agruparse y ganar las peleas de cinco'], L: ['Split push', 'Presión en las bandas y ventaja en torres'], P: ['Emboscada', 'Cazar objetivos aislados con visión'] };
const BEATS = { E: 'S', S: 'T', T: 'L', L: 'P', P: 'E' };
const BRANDS = [['Brasa Cola', 'bebida'], ['Kumo PC', 'hardware'], ['Teclas Norte', 'periféricos'], ['Banco Faro', 'banca'], ['Pizza Pixelpan', 'comida'], ['Ruta9 Telecom', 'telefonía'], ['Zumbi Energy', 'bebida energética'], ['Hexa Sillas', 'sillas'], ['Lumen Móvil', 'telefonía'], ['Mareal Airlines', 'aerolínea'], ['Tónica Wear', 'ropa'], ['Patatas Don Lino', 'snacks'], ['Órbita Seguros', 'seguros'], ['Monitores Vega9', 'hardware'], ['Motor Aldaba', 'automoción'], ['Cascos Sonar', 'periféricos'], ['Café Trinchera', 'cafeterías'], ['Nube Copal', 'servidores'], ['CriptoLuna', 'criptomonedas', 1], ['Casa Dado', 'apuestas', 1]];
const STAFF = { anal: ['Analista', 'Mejora el draft y enseña los picks del rival'], psy: ['Psicólogo', 'Sube la moral y frena las crisis'], fis: ['Preparador físico', 'Reduce el cansancio semanal'], scout: ['Ojeador', 'Afina el potencial que ves en el mercado'] };
const FAC = { house: ['Centro de entrenamiento', 'Los jugadores mejoran más rápido'], cont: ['Estudio de contenido', 'Más aficionados cada semana'], shop: ['Tienda y merchandising', 'Más ingresos por aficionado'], acad: ['Cantera', 'Más y mejores juveniles en cada split'], arena: ['Sala de eventos', 'Ingresos por taquilla en los partidos'] };

const LCPL = { id: 'LCP', n: 'LCP', full: 'League of Legends Championship Pacific', reg: 'P', cont: 'Asia', pais: 'Asia-Pacífico', tier: 1, lv: 77, virt: 1, teams: [] };
// Filial -> primer equipo
const PARENT = { MKF: 'MKOI', GXI: 'GX', KCB: 'KC', G2N: 'G2', T1A: 'T1', GGA: 'GEN', HLC: 'HLE', DKC: 'DK', KTC: 'KT', NSA: 'NS', BFY: 'BFX', DNC: 'DNS', DRC: 'DRX', BRC: 'BRO', BLGJ: 'BLG', JDM: 'JDG', WBGY: 'WBG', ALY: 'AL', IGY: 'IG', TESC: 'TES', WEA: 'WE', LGDY: 'LGD', EDGY: 'EDG', LNGA: 'LNG', REDA: 'RED', PNGA: 'PNG', MVKA: 'MVK', GAMA: 'GAM' };
// Entrenadores reales publicados para 2027 (nivel inventado, de 1 a 5)
const COACH = { T1: 'Roach4', GEN: 'Ryu4', HLE: 'Mowgli3', DK: 'cvMax4', KT: 'Score4', NS: 'DanDy3', BFX: 'Rather3', DNS: 'Ggoong3', DRX: 'Helper3', BRO: 'SSONG3', BLG: 'Daeny5', JDG: 'Tabe4', AL: 'Despa1r3', IG: 'BigWei3', G2: 'Mithy4', MKOI: 'Melzhet4', GX: 'Guilhoto3', NAVI: 'TheRock3', SHFT: 'Edward3', SK: 'OWN3R3', TH: 'Nukeduck3', VIT: 'Wadi3', C9: 'IWillDominate3', DSG: 'Razvan2', SEN: 'Goldenglue3', SR: 'Reapered4', TL: 'Spawn4', LYON: 'Ruuxi3', PNG: 'Smiley3', LOS: 'Enatron3', CFO: 'Chawy4', TSW: 'WarHorse3', SLY: 'Hairost2', GAL: 'xani3', KCB: 'Blidzy2' };
const FREECO = ['kkOma5', 'Tom4', 'Homme4'];
// Títulos internacionales y de liga comprobables de jugadores en activo
const PAL = {}; const pal = (y, t, ns) => ns.split(' ').forEach(n => (PAL[n.replace('_', ' ')] = PAL[n.replace('_', ' ')] || []).push([y, t]));
pal(2013, 'Worlds', 'Faker'); pal(2015, 'Worlds', 'Faker'); pal(2015, 'MSI', 'Deft Meiko'); pal(2016, 'MSI', 'Faker'); pal(2016, 'Worlds', 'Faker'); pal(2017, 'MSI', 'Faker'); pal(2017, 'Worlds', 'Ruler CoreJJ'); pal(2018, 'MSI', 'Xiaohu Ming'); pal(2018, 'Worlds', 'TheShy Rookie'); pal(2019, 'MSI', 'Caps Mikyx'); pal(2019, 'Worlds', 'Tian Crisp'); pal(2020, 'Worlds', 'Canyon ShowMaker'); pal(2021, 'MSI', 'Xiaohu Wei GALA Ming'); pal(2021, 'Worlds', 'Scout Viper Meiko'); pal(2022, 'MSI', 'Bin Wei Xiaohu GALA Ming'); pal(2022, 'Worlds', 'Kingen Pyosik Zeka Deft'); pal(2023, 'MSI', 'Kanavi knight Ruler'); pal(2023, 'Worlds', 'Zeus Oner Faker Gumayusi Keria'); pal(2024, 'MSI', 'Kiin Canyon Chovy Peyz'); pal(2024, 'Worlds', 'Zeus Oner Faker Gumayusi Keria'); pal(2025, 'First Stand', 'Zeus Zeka Viper Delight'); pal(2025, 'LCK Cup', 'Zeus Zeka Viper Delight'); pal(2025, 'LEC, invierno', 'Canna Yike Vladi Caliste Targamas'); pal(2025, 'LEC, primavera', 'Myrwn Elyoya Jojopyun Supa Alvaro'); pal(2025, 'LEC, verano', 'BrokenBlade SkewMond Caps Hans_Sama Labrov'); pal(2025, 'LTA', 'Inspired Quad Massu Busio'); pal(2025, 'LCP', 'JunJia Doggo HongQ'); pal(2025, 'MSI', 'Kiin Canyon Chovy Ruler Duro'); pal(2025, 'Worlds', 'Doran Oner Faker Gumayusi Keria'); pal(2026, 'LCP (tres splits)', 'Pun Hizto Dire Eddie'); pal(2026, 'MSI', 'Zeus Kanavi Zeka Gumayusi Delight'); pal(2026, 'Worlds', 'Bin Xun knight ON');
// Países conocidos de jugadores reales; si no consta, se muestra la región
const CTY = {}; const cty = (c, ns) => ns.split(',').forEach(n => CTY[n] = c);
cty('KR', 'Frog,Loki,CoreJJ,Morgan,Quid,Hwichan,Saint,Berserker,Impact,HamBak,Rahel,huhi,Clear,Quad,Canna,Kyeahoo,Rooster,Soboro,Hype,Jun,Zest,Karis,SlowQ,Lospa,SamD,Feisty,Piero,Howling,FIESTA,Callme,Diable,Tarzan,HOYA,Guwon,Kael,TheShy,Rookie,Croco,Bulldog,Burdol,Rich,Clozer,Sponge,Peter');
cty('ES', 'Elyoya,Razork,Supa,Alvaro,Myrwn,Thayger,STEPZ,Oscarinin'); cty('FR', 'Caliste,SkewMond,Yike,Targamas,Adam,Sheo,3XA,Kamiloo,Boukada,Cypher,Skeanz,Maynter,Serin'); cty('SE', 'Kryze'); cty('IT', 'Zicssi,Tao'); cty('DK', 'Caps,Zven'); cty('SI', 'Mikyx'); cty('DE', 'BrokenBlade,Upset,Looki'); cty('CZ', 'Carzzy'); cty('GR', 'Labrov'); cty('GB', 'Vladi'); cty('TR', 'Rhilech,Parus,Fleshy,Naak Nako'); cty('PL', 'Inspired,Trymbi,HARPOON,Daglas,Tracyn'); cty('BE', ''); cty('CA', 'Jojopyun,Vulcan'); cty('US', 'Blaber,Yeon,Busio,Contractz,Dhokla,Tactical,Gryffinn,APA,Isles,KryRa,Srtty,Horder,Toasty,PhyMini,Phymini'); cty('AU', 'FBI'); cty('AR', 'Josedeodo'); cty('TW', 'Doggo,HongQ,JunJia,HongSuo,1Jiang,Shunn,Kino,Rest'); cty('CA', 'Licorice'); cty('BR', 'fNb,Tatu,Tutsz,Ayu,Frosty,xyno,Sinatra,Kaze,Ceo,uZent,Boal,Namiru,Rabelo,zynts,Curse,Duduhh,JoJo,Makes,CarioK,Brance,Telas,Guigo,Shini,Fuuu,Morttheus,Momochi,Yupps,SCARY,Grevthar,Kojima,Guigs'); cty('VN', 'Pun,Hizto,Dire,Eddie,Kiaya,Sylvie,Artemis,Taki,AisyL');
const CN = { KR: 'Corea del Sur', CN: 'China', ES: 'España', FR: 'Francia', DE: 'Alemania', TR: 'Turquía', IT: 'Italia', EG: 'Egipto', MA: 'Marruecos', TN: 'Túnez', GB: 'Reino Unido', SE: 'Suecia', DK: 'Dinamarca', PL: 'Polonia', LT: 'Lituania', RS: 'Serbia', HR: 'Croacia', GR: 'Grecia', CZ: 'Chequia', SK: 'Eslovaquia', PT: 'Portugal', NL: 'Países Bajos', BE: 'Bélgica', US: 'Estados Unidos', CA: 'Canadá', BR: 'Brasil', MX: 'México', CO: 'Colombia', AR: 'Argentina', CL: 'Chile', PE: 'Perú', VN: 'Vietnam', TW: 'Taiwán', JP: 'Japón', AU: 'Australia', NZ: 'Nueva Zelanda', SI: 'Eslovenia', HK: 'Hong Kong', UA: 'Ucrania', RO: 'Rumanía', BG: 'Bulgaria', RU: 'Rusia', FI: 'Finlandia', EE: 'Estonia', ME: 'Montenegro', AT: 'Austria', CH: 'Suiza', HU: 'Hungría', MD: 'Moldavia', AL: 'Albania', GE: 'Georgia', CR: 'Costa Rica', MN: 'Mongolia', IL: 'Israel' };
const LCT = { LCK: 'KR', LCKCL: 'KR', LPL: 'CN', LDL: 'CN', LEC: 'FR DE ES PL SE DK GR TR CZ GB', LFL: 'FR FR FR BE', LES: 'ES', PRM: 'DE', TCL: 'TR', LIT: 'IT', AL2: 'EG MA TN', NLC: 'GB SE DK', RL: 'PL PL LT', EBL: 'RS HR SI', HLL: 'GR', HPM: 'CZ SK', LPLOL: 'PT', ROL: 'NL BE', LCS: 'US CA', NACL: 'US CA', CBLOL: 'BR', CD: 'BR', LRN: 'MX CO', LRS: 'AR CL PE', VCS: 'VN', PCS: 'TW TW HK', LJL: 'JP', LCO: 'AU AU NZ' };
const RCT = { K: 'KR', C: 'CN', E: 'FR DE ES PL TR SE CZ GR IT GB DK', N: 'US CA', B: 'BR BR AR MX CL', P: 'VN TW JP AU' };
// Banderas simplificadas: h/v = franjas; + adornos
const FL = { KR: 'h#fff|c#c8102e,.27|d#0a3a82', CN: 'h#de2910|s#ffde00', ES: 'h#aa151b,#f1bf00,#f1bf00,#aa151b', FR: 'v#0055a4,#fff,#ef4135', DE: 'h#000,#d00,#ffce00', TR: 'h#e30a17|m#fff', IT: 'v#009246,#fff,#ce2b37', EG: 'h#ce1126,#fff,#000', MA: 'h#c1272d|s#006233', TN: 'h#e70013|c#fff,.28|m#e70013', GB: 'h#012169|x#fff,5|x#c8102e,2|+#fff,7|+#c8102e,4', SE: 'h#006aa7|n#fecc00', DK: 'h#c8102e|n#fff', PL: 'h#fff,#dc143c', LT: 'h#fdb913,#006a44,#c1272d', RS: 'h#c6363c,#0c4076,#fff', HR: 'h#f00,#fff,#171796', GR: 'h#0d5eaf,#fff,#0d5eaf,#fff,#0d5eaf', CZ: 'h#fff,#d7141a|t#11457e', SK: 'h#fff,#0b4ea2,#ee1c25', PT: 'v#060,#f00,#f00|k#ffcc00', NL: 'h#ae1c28,#fff,#21468b', BE: 'v#000,#fdda24,#ef3340', US: 'h#b22234,#fff,#b22234,#fff,#b22234,#fff,#b22234|q#3c3b6e', CA: 'v#d80621,#fff,#fff,#d80621|c#d80621,.18', BR: 'h#009739|r#fedd00|c#012169,.2', MX: 'v#006847,#fff,#ce1126|c#8a5a2b,.12', CO: 'h#fcd116,#fcd116,#003893,#ce1126', AR: 'h#74acdf,#fff,#74acdf|c#f6b40e,.11', CL: 'h#fff,#d52b1e|q#0039a6', PE: 'v#d91023,#fff,#d91023', VN: 'h#da251d|s#ff0', TW: 'h#fe0000|q#000095', JP: 'h#fff|c#bc002d,.3', AU: 'h#00008b|q#c8102e|s2#fff', NZ: 'h#00247d|q#c8102e|s2#cc142b', SI: 'h#fff,#005da4,#ed1c24', HK: 'h#de2910|c#fff,.22', UA: 'h#0057b7,#ffd700', RO: 'v#002b7f,#fcd116,#ce1126', BG: 'h#fff,#00966e,#d62612', RU: 'h#fff,#0039a6,#d52b1e', FI: 'h#fff|n#003580', EE: 'h#0072ce,#000,#fff', ME: 'h#c40308|c#d3ae3b,.24', AT: 'h#ed2939,#fff,#ed2939', CH: 'h#d52b1e|+#fff,3', HU: 'h#cd2a3e,#fff,#436f4d', MD: 'v#0046ae,#ffd200,#cc092f|c#a77b3b,.14', AL: 'h#e41e20|c#000,.2', GE: 'h#fff|+#f00,2.5', CR: 'h#002b7f,#fff,#ce1126,#ce1126,#fff,#002b7f', MN: 'v#c4272f,#015197,#c4272f', IL: 'h#fff,#0038b8,#fff,#fff,#fff,#0038b8,#fff' };
// Propiedad real de los clubes de primera, según fuentes públicas de diciembre de 2026. p: propietarios, f: fundadores, d: director general (cuando el dueño no está claro).
// Los clubes que no aparecen salen como «sin confirmar». Las personas reales nunca hablan en el juego: lo hace un portavoz inventado.
const OWNR = {
  KC: ['p', 'Kameto y socios'], MKOI: ['p', 'OverActive Media, con Ibai Llanos y Gerard Piqué como cofundadores'], FNC: ['p', 'Bootstrap Europe, Dave Harris, Karl Flores y Sam Mathews'], VIT: ['p', 'Fabien «Neo» Devide y Nicolas Maurer'], TH: ['p', 'TheGrefg y Jorge «Goorgo» Orejudo'], NAVI: ['p', 'Maxim Krippa'], SK: ['p', 'Telekom, 1. FC Köln, Mercedes-Benz y REWE'], G2: ['d', 'Alban Dechelotte'], SHFT: ['d', 'Alexandre Lopez'], GX: ['d', 'José Ramón Díaz'],
  T1: ['p', 'SK Telecom, Comcast Spectacor y Highland Capital'], GEN: ['p', 'Kevin Chou, Kent Wakeford y socios'], HLE: ['p', 'Hanwha Life Insurance'], KT: ['p', 'KT Corporation'], NS: ['p', 'Nongshim'], BFX: ['p', 'SBXG'], DRX: ['d', 'Yang Sun-il'], BRO: ['p', 'BRION Esports'],
  BLG: ['p', 'Bilibili'], JDG: ['p', 'JD.com'], WBG: ['p', 'Sina (Weibo)'], AL: ['p', 'Jiang Yafei'], IG: ['p', 'Wang Sicong'], TES: ['p', 'Topsports'], WE: ['p', 'Qujiang New District'], NIP: ['p', 'NIP Group'], LGD: ['p', 'Pan Jie'], EDG: ['p', 'Zhu Yihang'], LNG: ['p', 'Li-Ning'], TT: ['p', 'TTChat'], UP: ['p', 'Nenking Group'],
  C9: ['f', 'Jack y Paullie Etienne'], TL: ['p', 'Victor Goossens, Steve Arhancet y socios'], FLY: ['p', 'Familia Viola'], SR: ['p', 'Shopify'], OG: ['p', 'Hector «H3CZ» Rodriguez'], DSG: ['f', 'Disguised Toast'],
  FUR: ['p', 'Jaime Pádua, André Akkari, Cristian Guedes y Nicholas Nogueira'], LLL: ['p', 'PlayHard, Jean Ortega, Matthew Ho y Vini Jr.'], PNG: ['f', 'Arthur «PAADA» Zarzur'], RED: ['p', 'Felippe Corradini y João Paulo Garcia'], LOS: ['p', 'Rodrigo Terron y socios']
};
// Rivalidades de inicio entre clubes de primera: siglas, fuerza de 0 a 100 y de dónde viene
const RIVR = [['KC', 'MKOI', 92, 'Francia contra España. Empezó en un showmatch y ya es el gran clásico de la LEC'], ['G2', 'FNC', 86, 'La rivalidad más antigua de Europa'], ['G2', 'KC', 58, 'Dos aspirantes al trono europeo'], ['KC', 'VIT', 56, 'El derbi francés'], ['T1', 'GEN', 84, 'La pelea por mandar en Corea'], ['T1', 'KT', 80, 'La guerra de las telecos, que viene de StarCraft'], ['BLG', 'TES', 52, 'Se cruzan una y otra vez en las finales'], ['BLG', 'JDG', 52, 'Se cruzan una y otra vez en las finales'], ['TL', 'C9', 60, 'El clásico moderno de Norteamérica'], ['TL', 'LYON', 52, 'Se repartieron los títulos de 2026'], ['PNG', 'LLL', 66, 'Tradición contra fenómeno de masas en Brasil'], ['FUR', 'RED', 40, 'Rivales en las finales brasileñas']];

