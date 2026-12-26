/* Traducción de toda la interfaz (BORRADOR para revisión de hablantes nativos).
 * Cada línea: español | aymara | quechua | guaraní.
 * Los términos financieros se dejan también en castellano, porque así se usan en el banco.
 * js/translate.js cambia en pantalla cualquier texto que coincida exactamente con la columna en español. */
(function (root) {
  var T = `
Saltar al contenido|Contenido ukar saraña|Ukhuman riy|Eho tembiapópe
Idioma|Aru|Simi|Ñe’ẽ
Inicio|Qalltawi|Qallariy|Ñepyrũ
Comparar|Chikachaña|Tupachiy|Ñembojoja
Bonos|Bononaka|Bonokuna|Bono-kuéra
Alertas|Yatiyawinaka|Willakuykuna|Marandu
Aprende|Yatiqaña|Yachay|Ñemoarandu
Invertir en Bolsa|Bolsan qullqi uchaña|Bolsapi qullqita churay|Emoĩ pirapire Bolsa-pe
Crear cuenta|Cuenta lurt’aña|Cuentata kichay|Ejapo ne cuenta
Mi cuenta|Nayan cuentaxa|Ñuqap cuentay|Che cuenta
Principal|Nayriri|Umalliq|Tenonderegua
Navegación móvil|Celular sarañ thakhi|Celularpi puriy|Celular rape
Escuchar|Ist’aña|Uyariy|Ehendu
Audio activado. Toca cualquier opción para escucharla.|Audiox naktatawa. Kuna ajlliwsa ist’añatakix ch’iqt’am.|Audio kichasqa. Mayqin akllaytapas llamiy uyarinaykipaq.|Audio oñemyendýma. Epoko oimeraẽ jeporavoháre rehendu hag̃ua.
Audio desactivado.|Audiox jiwt’ayatawa.|Audio wañuchisqa.|Audio oñembogue.
Préstamos Personales|Sapa jaqitak manunaka (préstamos)|Sapa runapaq manukuna (préstamos)|Préstamo tapicha rehegua
Tarjetas de Crédito y Débito|Crédito ukat débito tarjetanaka|Crédito débito tarjetakuna|Tarjeta crédito ha débito
Depósitos a Plazo Fijo (DPF)|Pacha utjir qullqi imaña (DPF)|Pachayuq qullqi waqaychay (DPF)|Pirapire ñeñongatu ára oñemohendávape (DPF)
Cuentas de Ahorro|Qullqi imañ cuentanaka|Qullqi waqaychana cuentakuna|Cuenta ahorro rehegua
Créditos Vehiculares|Carro alañataki manunaka|Carro rantinapaq manukuna|Préstamo mba’yrumýi jeguerekorã
Créditos Productivos|Achuyañatak manunaka|Ruranapaq manukuna|Préstamo tembiapo rehegua
Créditos Hipotecarios|Uta alañatak manunaka|Wasi rantinapaq manukuna|Préstamo óga jeguerekorã
SOAT|SOAT|SOAT|SOAT
Seguros Vehiculares|Carro uñjir seguronaka|Carro amachaq segurokuna|Seguro mba’yrumýi rehegua
Seguros de Salud|K’umara uñjir seguronaka|Qhali kawsay segurokuna|Seguro tesãi rehegua
Seguros de Vida|Jakañ seguronaka|Kawsay segurokuna|Seguro tekove rehegua
Seguros de Viaje|Sarnaqañ seguronaka|Puriy segurokuna|Seguro jeho rehegua
Pensiones / Largo Plazo|Jubilación / jaya pachataki|Jubilación / unay pachapaq|Jubilación / are rehegua
Otros Productos|Yaqha yänaka|Huk ruranakuna|Ambue mba’e
Bolsa de Valores|Bolsa de Valores|Bolsa de Valores|Bolsa de Valores
ver fuente|kawkitsa uñjam|maymantas qhaway|ehecha moõguipa
Fuente:|Kawkitsa:|Maymanta:|Moõguipa:
Fuente|Kawkitsa|Maymanta|Moõguipa
Escribe tu monto|Qawqha qullqis uk qillqt’am|Hayk’a qullqitachus qillqay|Ehai mboy pirapire
Compara lado a lado|Jak’achasin chikacham|Kuskanchaspa tupachiy|Embojoja ojoykére
Descarga tu PDF|PDF apaqam|PDF uraqachiy|Emboguejy ne PDF
Créditos productivos del Estado|Estadon achuyañatak manunakapa|Estadop ruranapaq manunkuna|Estado préstamo tembiapo rehegua
Invertir en la Bolsa Boliviana de Valores|Bolivia Bolsa de Valoresan qullqi uchaña|Bolivia Bolsa de Valorespi qullqita churay|Emoĩ pirapire Bolsa Boliviana de Valores-pe
Educación financiera|Qullqi tuqit yatichawi|Qullqimanta yachachiy|Mbo’epy pirapire rehegua
Elige un producto y aprende cómo funciona, en palabras simples.|Mä yänak ajlliw, kunjams irnaqi uk jasa arunakamp yatiqam.|Huk ruranata akllay, imaynatachus llamk’an chayta yachay, pisi simikunapi.|Eiporavo peteĩ mba’e ha eikuaa mba’éichapa omba’apo, ñe’ẽ hasy’ỹme.
Retoma tus búsquedas|Thaqatanakam wasitat qalltam|Maskasqaykikunata kutirichiy|Ehekajey ne jeheka
¿Cuándo conviene?|¿Kunapachas walikixa?|¿Hayk’aqmi allin?|¿Araka’épa iporã?
Glosario en palabras simples|Arunaka jasa arunakampi|Simikuna pisi simipi|Ñe’ẽ aty ñe’ẽ hasy’ỹme
Glosario completo|Taqpach arunaka|Llapan simikuna|Ñe’ẽ aty tuichakue
Tasa efectiva anual (TEA)|Mä maran chiqpach tasapa (TEA)|Huk watapi cheqaq tasa (TEA)|Tasa añetegua peteĩ arýpe (TEA)
Tasa nominal|Sutinak tasa (nominal)|Sutillan tasa (nominal)|Tasa héra año (nominal)
Cuota mensual|Sapa phaxsi payllaña (cuota)|Sapa killa paganan (cuota)|Cuota jasykuérape
Amortización|Manu jisk’achaña (amortización)|Manu pisiyachiy (amortización)|Ñembohape’ỹ (amortización)
Seguro de desgravamen|Desgravamen seguro|Desgravamen seguro|Seguro desgravamen
TasaClara Bolivia|TasaClara Bolivia|TasaClara Bolivia|TasaClara Bolivia
Política de Privacidad|Jamasat uñjañ kamachi|Pakasqa kaymanta kamachiy|Tekorã ñemigua rehegua
Política de Uso|Apnaqañ kamachi|Llamk’achinapaq kamachiy|Tekorã jeporu rehegua
Tasas:|Tasanaka:|Tasakuna:|Tasa-kuéra:
Banco Central de Bolivia|Banco Central de Bolivia|Banco Central de Bolivia|Banco Central de Bolivia
Compara productos lado a lado|Yänak jak’achasin chikacham|Ruranakunata kuskanchaspa tupachiy|Embojoja mba’e ojoykére
Marca la casilla|Casilla chimpuntam|Casillata señalay|Emoñeĩ casilla
Elegir una categoría|Mä kasta ajlliña|Huk rikchayta akllay|Eiporavo peteĩ categoría
Alertas y mi actividad|Yatiyawinaka ukat lurawinakaxa|Willakuykuna, ruwasqaykunapas|Marandu ha che rembiapo
Activa alertas automáticas|Pachpa yatiyawinak naktayam|Kikinmanta willakuykunata kichay|Emyendy marandu ijeheguíva
Categorías que sigues|Arknaqkta kastanaka|Qatisqayki rikchaykuna|Categoría rehupi’ýva
Toca para seguir o dejar de seguir.|Arkañataki jan ukax jaytañatak ch’iqt’am.|Qatinaykipaq utaq saqinaykipaq llamiy.|Epoko rehupi hag̃ua térã reheja hag̃ua.
Novedades|Machaq yatiyawinaka|Musuq willakuykuna|Mba’e pyahu
Simular un cambio (demo)|Mä mayjt’awi uñacht’ayaña (demo)|Huk t’ikrayta rikuchiy (demo)|Ehechauka peteĩ ñemoambue (demo)
Aún no hay cambios en las categorías que sigues.|Arknaqkta kastanakanx janiw kuna mayjt’awis utjkiti.|Qatisqayki rikchaykunapi manaraq t’ikray kanchu.|Ndaipóri gueteri ñemoambue categoría rehupi’ývape.
Historial|Nayra lurawinaka|Ñawpa ruwasqakuna|Mba’e ojejapova’ekue
Tus búsquedas y comparaciones aparecerán aquí.|Thaqatanakamax chikachatanakamax akan uñstani.|Maskasqaykikuna tupachisqaykikunapas kaypi rikhurinqa.|Ne jeheka ha ne ñembojoja oĩta ko’ápe.
Lo esencial de cada producto, sin jerga. Elige uno:|Sapa yänak wakiskirinakapa, jasa arunakampi. Maya ajlliw:|Sapa ruranap aswan allinnin, pisi simipi. Hukta akllay:|Mba’e tenondeguáva peteĩteĩ mba’épe, ñe’ẽ hasy’ỹme. Eiporavo peteĩ:
Garantía|Garantía (arxatiri)|Garantía (amachaq)|Garantía (ñemokyre’ỹ)
Central de riesgos|Central de riesgos|Central de riesgos|Central de riesgos
Tipo de cambio|Qullqi turkañ chani|Qullqi t’ikray chanin|Pirapire ñemoambue repy
¿Listo para comparar?|¿Chikachañatakis wakicht’atätaxa?|¿Tupachinaykipaq listochu kanki?|¿Reimépa rembojoja hag̃ua?
Aplica lo que aprendiste con tu propio monto.|Yatiqatam qullqimampi apnaqam.|Yachasqaykita qullqiykiwan ruway.|Eipuru ne mba’e reikuaáva ne pirapire reheve.
Buscar término…|Aru thaqaña…|Simita maskay…|Eheka ñe’ẽ…
Buscar término|Aru thaqaña|Simita maskay|Eheka ñe’ẽ
Descargar PDF|PDF apaqaña|PDF uraqachiy|Emboguejy PDF
Bonos de bancos que hoy se venden en la Bolsa|Jichhürun Bolsan aljaski uka bancon bononakapa|Kunan Bolsapi vendekuq bancokunap bononkuna|Banco bono ko’ág̃a oñevendéva Bolsa-pe
Tasa anual|Maran tasapa|Watapi tasa|Tasa arýpe
en bolivianos|bolivianonakana|bolivianospi|bolivianos-pe
Valor de cada bono|Sapa bonon chanipa|Sapa bonop chanin|Peteĩteĩ bono repy
Vence|Tukuski|Tukukun|Opa
Calificación|Chanichawi|Chaninchay|Ñemomba’e
Emitido|Mistuyata|Lluqsichisqa|Oñeme’ẽva
Bonos por colocar|Aljañatak bononaka|Vendenapaq bonokuna|Bono oñevendetava
Programas de bonos de bancos registrados en ASFI|ASFI ukan qillqantat bancon bononakapa|ASFIpi qillqasqa bancokunap bononkuna|Banco bono oñemboguatáva ASFI-pe
Prospecto PDF ↗|Prospecto PDF ↗|Prospecto PDF ↗|Prospecto PDF ↗
Bonos del Estado que cobras en el banco|Bancon katuqañ Estadon bononakapa|Bancopi chaskinayki Estadop bononkuna|Estado bono rehupytýva banco-pe
Pagos sociales que los bancos entregan por cuenta del Estado.|Estadon sutipan bancos churapki uka payllanaka.|Estadop sutinpi bancokuna qusqan pagokuna.|Banco ome’ẽva Estado rérape.
Ver en Banco Unión ↗|Banco Unión ukan uñjam ↗|Banco Uniónpi qhaway ↗|Ehecha Banco Unión-pe ↗
Pago de bonos y beneficios del Estado|Estadon bononakapa ukat yanapanakapa payllaña|Estadop bononkuna yanapaykunapas pagay|Estado bono ha pytyvõ ñehepyme’ẽ
Invierte en la Bolsa Boliviana de Valores|Bolivia Bolsa de Valoresan qullqi uchañani|Bolivia Bolsa de Valorespi qullqiykita churay|Emoĩ ne pirapire Bolsa Boliviana de Valores-pe
Página web oficial ↗|Oficial web laphi ↗|Oficial web p’anqa ↗|Ñanduti rogue oficial ↗
Facebook oficial ↗|Oficial Facebook ↗|Oficial Facebook ↗|Facebook oficial ↗
La BBV hoy|BBV jichhüru|BBV kunan|BBV ko’ág̃a
Tasa máxima en compraventa (Bs.)|Alañ aljañan jach’a tasapa (Bs.)|Rantiy vendeypi aswan hatun tasa (Bs.)|Tasa yvatevéva ñemu-pe (Bs.)
Tasa mínima en compraventa (Bs.)|Alañ aljañan jisk’a tasapa (Bs.)|Rantiy vendeypi aswan huch’uy tasa (Bs.)|Tasa michĩvéva ñemu-pe (Bs.)
Tasa máxima en reporto (Bs.)|Reporton jach’a tasapa (Bs.)|Reportopi aswan hatun tasa (Bs.)|Tasa yvatevéva reporto-pe (Bs.)
Tasa mínima en reporto (Bs.)|Reporton jisk’a tasapa (Bs.)|Reportopi aswan huch’uy tasa (Bs.)|Tasa michĩvéva reporto-pe (Bs.)
Ver oportunidades de inversión ↗|Qullqi uchañ oportunidadanak uñjam ↗|Qullqi churanapaq oportunidadkunata qhaway ↗|Ehecha mba’e porã pirapire ñemoĩ rehegua ↗
Cómo empezar|Kunjams qalltaña|Imaynata qallarina|Mba’éichapa ñepyrũ
Elige una agencia de bolsa|Mä agencia de bolsa ajlliw|Huk agencia de bolsata akllay|Eiporavo peteĩ agencia de bolsa
Define tu perfil|Kunjamätas uk amtam|Imayna kasqaykita churay|Emohenda ne perfil
Compra y cobra|Alam ukat katuqam|Rantiy chaskiypas|Ejogua ha ehupyty
Cartilla informativa de la BBV ↗|BBV ukan yatiyaw laphipa ↗|BBVp willakuy p’anqan ↗|BBV kuatia marandu ↗
Ver bonos de bancos en venta →|Aljaskir bancon bononakap uñjam →|Vendekuq bancokunap bononkunata qhaway →|Ehecha banco bono oñevendéva →
Moneda|Qullqi|Qullqi|Pirapire
Bs. Bolivianos|Bs. Bolivianos|Bs. Bolivianos|Bs. Bolivianos
USD Dólares|USD Dólares|USD Dólares|USD Dólares
Monto del préstamo|Manun qawqhapa|Manup hayk’an|Mboy préstamo
Monto del crédito|Créditon qawqhapa|Créditop hayk’an|Mboy crédito
Monto a financiar|Qawqha manuyañasa|Hayk’ata manukunanki|Mboy oñefinanciáta
Monto a depositar|Qawqha imañasa|Hayk’ata waqaychanki|Mboy reñongatúta
Saldo promedio|Taypi saldo|Chawpi saldo|Saldo mbytegua
Plazo|Pacha|Pacha|Arapa’ũ
Ingreso mensual|Phaxsi qullqi mantani|Killa qullqi yaykumuq|Jehupyty jasykuérape
(opcional)|(munasax)|(munaspaqa)|(reipotáramo)
Opcional|Munasax|Munaspaqa|Reipotáramo
Opcional: calcula cuota / ingreso|Munasax: cuota / mantani qullqi jakhuña|Munaspaqa: cuota / yaykumuq yupay|Reipotáramo: emboja’o cuota / jehupyty
Opcional: oculta tarjetas que piden más ingreso|Munasax: juk’amp mantani qullqi mayir tarjetanak imantam|Munaspaqa: astawan yaykumuqta mañakuq tarjetakunata pakay|Reipotáramo: emokañy tarjeta ojeruréva hetave jehupyty
Entidad|Entidad (banco)|Entidad (banco)|Entidad (banco)
Todas las entidades|Taqi bancos|Llapan bancokuna|Opaite banco
Compara|Chikacham|Tupachiy|Embojoja
Ordenar|Wakichaña|Ordenay|Emohenda
Mejor resultado|Wali askïri|Aswan allin|Iporãvéva
Tasa más baja|Juk’amp jisk’a tasa|Aswan pisi tasa|Tasa michĩvéva
Tasa más alta|Juk’amp jach’a tasa|Aswan hatun tasa|Tasa ijyvatevéva
Entidad A-Z|Entidad A-Z|Entidad A-Z|Entidad A-Z
Seguir categoría|Kasta arkaña|Rikchayta qatiy|Ehupi categoría
Siguiendo|Arkaskta|Qatichkanki|Rehupi’ýma
Cuota mensual estimada|Sapa phaxsi payllañ jakhuta|Sapa killa paganayki yupasqa|Cuota jasykuérape oje’hepyme’ẽva
Tasa (TEA prom.)|Tasa (TEA taypi)|Tasa (TEA chawpi)|Tasa (TEA mbytegua)
Total intereses|Taqi interesanaka|Llapan interés|Opaite interés
Total a pagar|Taqi payllañataki|Llapan pagananpaq|Opaite ehepyme’ẽva
Ver detalle|Juk’amp uñjaña|Astawan qhaway|Ehecha hetave
Solicitar ↗|Mayiña ↗|Mañakuy ↗|Ejerure ↗
Solicitar|Mayiña|Mañakuy|Ejerure
Buscar en ASFI ↗|ASFI ukan thaqam ↗|ASFIpi maskay ↗|Eheka ASFI-pe ↗
Disminuir|Jisk’achaña|Pisiyachiy|Momichĩ
Aumentar|Jilxattayaña|Yapay|Mbotuicha
Abre la web oficial de la entidad|Bancon oficial webap jist’aram|Bancop oficial webninta kichay|Eipe’a banco ñanduti oficial
Plazos:|Pachanaka:|Pachakuna:|Arapa’ũ:
Para quién:|Khitinakataki:|Pikunapaq:|Mávapepa:
Monto|Qawqha|Hayk’a|Mboy
Capital de operación|Irnaqañ capital|Llamk’ana capital|Capital tembiapo rehegua
Capital de inversión|Qullqi uchañ capital|Qullqi churana capital|Capital inversión rehegua
Microcrédito|Jisk’a manu (microcrédito)|Huch’uy manu (microcrédito)|Préstamo michĩ (microcrédito)
Microempresa|Jisk’a empresa|Huch’uy empresa|Empresa michĩ
Pequeña empresa|Jisk’a empresa|Huch’uy empresa|Empresa michĩ
Mediana empresa|Taypi empresa|Chawpi empresa|Empresa mbytegua
Gran empresa|Jach’a empresa|Hatun empresa|Empresa tuicha
Tamaño de empresa|Empresan jach’apa|Empresap hatunnin|Empresa tuichakue
Antes|Nayra|Ñawpaq|Yma
Ahora (máximo)|Jichha (jach’apa)|Kunan (aswan hatun)|Ko’ág̃a (yvatevéva)
Estudios|Yatiqawinaka|Yachaykuna|Ñemoarandu
Créditos productivos propios de los bancos|Bancon pachpa achuyañatak manunakapa|Bancokunap kikin ruranapaq manunkuna|Banco préstamo tembiapo rehegua ijehegua
Encuentra tu tarjeta ideal|Askïr tarjetam jikxatam|Allin tarjetaykita tariy|Ejuhu ne tarjeta iporãvéva
Tipo de tarjeta|Tarjetan kastapa|Tarjetap rikchaynin|Tarjeta mba’éichagua
Todas|Taqpacha|Llapan|Opavave
Todos|Taqpacha|Llapan|Opavave
Marca|Marca|Marca|Marca
Crédito|Crédito|Crédito|Crédito
Débito|Débito|Débito|Débito
Prepago|Nayrat payllata (prepago)|Ñawpaqta pagasqa (prepago)|Prepago
Tasa de interés anual|Maran interés tasapa|Watapi interés tasa|Tasa interés arýpe
Tipo|Kasta|Rikchay|Mba’éichagua
No indicada|Janiw qhanañchatäkiti|Mana willasqachu|Ndohechaukái
Límite de crédito|Créditon tukuyapa|Créditop tukukuynin|Crédito ijapyra
Mantenimiento mensual|Sapa phaxsi mantenimiento|Sapa killa mantenimiento|Mantenimiento jasykuérape
Sin costo|Janiw chaniniti|Mana chaniyuq|Repy’ỹre
Tasa y costos|Tasa ukat chaninaka|Tasa chaninkunapas|Tasa ha repy
En la web oficial|Oficial webana|Oficial webpi|Ñanduti oficial-pe
Ingreso mínimo|Jisk’a mantani qullqi|Aswan pisi yaykumuq|Jehupyty michĩvéva
Tasa / precio|Tasa / chani|Tasa / chanin|Tasa / repy
Consultar en la web oficial|Oficial webana jiskt’am|Oficial webpi tapukuy|Eporandu ñanduti oficial-pe
Tipo de entidad|Entidadan kastapa|Entidadpa rikchaynin|Entidad mba’éichagua
Regulador|Uñjiri (regulador)|Qhawaq (regulador)|Ohecháva (regulador)
Encuentra tu DPF ideal|Askïr DPFam jikxatam|Allin DPFykita tariy|Ejuhu ne DPF iporãvéva
Ganancia estimada|Jikxatañ jakhuta|Tarinayki yupasqa|Ganancia oje’hepyme’ẽva
Tasa anual (360 días)|Maran tasapa (360 uru)|Watapi tasa (360 p’unchaw)|Tasa arýpe (360 ára)
Total al vencimiento|Tukuyan taqpacha|Tukukuypi llapan|Opaite opávo
Sin cálculo|Jan jakhutaniwa|Mana yupasqa|Papapy’ỹre
Encuentra tu cuenta de ahorro ideal|Askïr qullqi imañ cuentam jikxatam|Allin qullqi waqaychana cuentaykita tariy|Ejuhu ne cuenta ahorro iporãvéva
Intereses estimados 12 meses|12 phaxsin interés jakhuta|12 killapi interés yupasqa|Interés 12 jasype
Tasa efectiva prom.|Chiqpach taypi tasa|Cheqaq chawpi tasa|Tasa añetegua mbytegua
Saldo al año|Mä maran saldo|Huk watapi saldo|Saldo peteĩ arýpe
Encuentra tu crédito vehicular ideal|Askïr carro créditom jikxatam|Allin carro créditoykita tariy|Ejuhu ne crédito mba’yrumýi iporãvéva
Tipo de crédito|Créditon kastapa|Créditop rikchaynin|Crédito mba’éichagua
Auto eléctrico o híbrido|Eléctrico jan ukax híbrido carro|Eléctrico utaq híbrido carro|Mba’yrumýi eléctrico térã híbrido
Tasa (tasa publicada)|Tasa (uñacht’ayata)|Tasa (willasqa)|Tasa (ojehechaukáva)
Crédito preferencial para autos eléctricos o híbridos|Eléctrico jan ukax híbrido carronakatak sum manu|Eléctrico utaq híbrido carrokunapaq allin manu|Crédito iporãvéva mba’yrumýi eléctrico térã híbrido-pe g̃uarã
Tasa preferencial|Sum tasa|Allin tasa|Tasa iporãvéva
Tasa común|Sapüru tasa|Sapa kuti tasa|Tasa jepiguáva
Tasa promocionada|Yatiyat tasa|Willakusqa tasa|Tasa oñemoherakuãva
Tasa del simulador|Simuladoran tasapa|Simuladorpa tasan|Tasa simulador-pegua
Por confirmar|Chiqanchañawa|Cheqaqchanapaq|Oñemoneĩ va’erã
Otras líneas verdes, con tasa por confirmar|Yaqha ch’uxña manunaka, tasap chiqanchañawa|Huk q’umir manukuna, tasan cheqaqchanapaq|Ambue crédito hovyũ, tasa oñemoneĩ va’erã
Ver condiciones ↗|Condicionanak uñjam ↗|Condicionkunata qhaway ↗|Ehecha condición ↗
Vehículos:|Carronaka:|Carrokuna:|Mba’yrumýi:
Pide la tasa vigente por escrito antes de firmar|Jan firmkasin tasa qillqatan mayim|Manaraq firmachkaspa tasata qillqasqapi mañakuy|Ejerure tasa ojehaívape refirma mboyve
Encuentra tu crédito hipotecario ideal|Askïr uta créditom jikxatam|Allin wasi créditoykita tariy|Ejuhu ne crédito óga rehegua iporãvéva
Encuentra tu SOAT ideal|Askïr SOATam jikxatam|Allin SOATykita tariy|Ejuhu ne SOAT iporãvéva
Encuentra tu seguro vehicular ideal|Askïr carro seguro jikxatam|Allin carro seguroykita tariy|Ejuhu ne seguro mba’yrumýi iporãvéva
Encuentra tu seguro de salud ideal|Askïr k’umar seguro jikxatam|Allin qhali seguroykita tariy|Ejuhu ne seguro tesãi iporãvéva
Encuentra tu seguro de vida ideal|Askïr jakañ seguro jikxatam|Allin kawsay seguroykita tariy|Ejuhu ne seguro tekove iporãvéva
Encuentra tu seguro de viaje ideal|Askïr sarnaqañ seguro jikxatam|Allin puriy seguroykita tariy|Ejuhu ne seguro jeho iporãvéva
Encuentra tu ahorro de largo plazo ideal|Askïr jaya pachatak qullqi imañam jikxatam|Allin unay pachapaq waqaychayniykita tariy|Ejuhu ne ahorro are rehegua iporãvéva
Encuentra tu producto ideal|Askïr yänakam jikxatam|Allin ruranaykita tariy|Ejuhu ne mba’e iporãvéva
Encuentra tu préstamo personal ideal|Askïr manum jikxatam|Allin manuykita tariy|Ejuhu ne préstamo iporãvéva
Escribe tu monto y mira al instante cuánto pagarías o ganarías en cada entidad.|Qullqim qillqt’am, sapa bancon qawqha payllañasa jan ukax jikxatañasa uñjam.|Qullqiykita qillqay, sapa bancopi hayk’ata paganaykita utaq tarinaykita qhaway.|Ehai ne pirapire ha ehecha mboy rehepyme’ẽta térã rehupytýta peteĩteĩ banco-pe.
Filtra por tipo y marca y mira la tasa, el mantenimiento y el ingreso mínimo que publica cada banco.|Kasta ukat marcampi ajllim, sapa bancon tasapa, mantenimientopa, jisk’a mantani qullqipa uñjam.|Rikchaywan marcawan akllay, sapa bancop tasanta, mantenimientonta, aswan pisi yaykumuqnintapas qhaway.|Eiporavo mba’éichagua ha marca, ha ehecha tasa, mantenimiento ha jehupyty michĩvéva peteĩteĩ banco-pe.
¿Cómo funciona un préstamo personal?|¿Kunjams manux irnaqi?|¿Imaynatan manu llamk’an?|¿Mba’éichapa omba’apo préstamo?
¿Cómo funciona un crédito vehicular?|¿Kunjams carro créditox irnaqi?|¿Imaynatan carro crédito llamk’an?|¿Mba’éichapa omba’apo crédito mba’yrumýi rehegua?
¿Cómo funciona un crédito hipotecario?|¿Kunjams uta créditox irnaqi?|¿Imaynatan wasi crédito llamk’an?|¿Mba’éichapa omba’apo crédito óga rehegua?
¿Cómo funciona un Depósito a Plazo Fijo (DPF)?|¿Kunjams DPF irnaqi?|¿Imaynatan DPF llamk’an?|¿Mba’éichapa omba’apo DPF?
¿Cómo funciona una cuenta de ahorro?|¿Kunjams qullqi imañ cuentax irnaqi?|¿Imaynatan qullqi waqaychana cuenta llamk’an?|¿Mba’éichapa omba’apo cuenta ahorro?
¿Tarjeta de crédito o de débito?|¿Crédito jan ukax débito tarjeta?|¿Crédito utaq débito tarjeta?|¿Tarjeta crédito térã débito?
¿Qué es el SOAT?|¿Kunas SOAT?|¿Imataq SOAT?|¿Mba’épa SOAT?
¿Cómo funciona un seguro vehicular?|¿Kunjams carro segurox irnaqi?|¿Imaynatan carro seguro llamk’an?|¿Mba’éichapa omba’apo seguro mba’yrumýi rehegua?
¿Cómo funciona un seguro de salud privado?|¿Kunjams k’umar segurox irnaqi?|¿Imaynatan qhali seguro llamk’an?|¿Mba’éichapa omba’apo seguro tesãi rehegua?
¿Cómo funciona un seguro de vida?|¿Kunjams jakañ segurox irnaqi?|¿Imaynatan kawsay seguro llamk’an?|¿Mba’éichapa omba’apo seguro tekove rehegua?
¿Cómo funciona un seguro de viaje?|¿Kunjams sarnaqañ segurox irnaqi?|¿Imaynatan puriy seguro llamk’an?|¿Mba’éichapa omba’apo seguro jeho rehegua?
¿Cómo funciona el ahorro de largo plazo?|¿Kunjams jaya pachatak qullqi imañax irnaqi?|¿Imaynatan unay pachapaq waqaychay llamk’an?|¿Mba’éichapa omba’apo ahorro are rehegua?
Otros productos financieros|Yaqha qullqi yänaka|Huk qullqi ruranakuna|Ambue mba’e pirapire rehegua
Cálculos estimados con las tasas referenciales mostradas; la entidad define las condiciones finales.|Jakhunakax uñacht’ayat tasanakampiw lurasi; bancow qhipa condicionanak amti.|Yupaykunaqa rikuchisqa tasakunawanmi; bancon tukukuy condicionkunata churan.|Papapy ojejapo tasa ojehechaukávape; banco omohenda condición paha.
Bonos de BMSC y BancoSol en venta en la Bolsa, prospectos de ASFI y bonos del Estado.|Bolsan aljaski BMSC ukat BancoSol bononaka, ASFI prospectonaka ukat Estadon bononakapa.|Bolsapi vendekuq BMSC BancoSol bononkuna, ASFI prospectokuna, Estadop bononkunapas.|BMSC ha BancoSol bono oñevendéva Bolsa-pe, ASFI prospecto ha Estado bono.
Web oficial y Facebook de la BBV, y cómo empezar.|BBV ukan oficial webapa, Facebookapa, kunjams qalltaña.|BBVp oficial webnin, Facebooknin, imaynata qallarinapas.|BBV ñanduti oficial, Facebook ha mba’éichapa ñepyrũ.
Fideicomiso Impulso Productivo al 6 % y 6,5 %, FOCREA, FIREDIN y los nuevos topes de tasa.|Fideicomiso Impulso Productivo 6 % ukat 6,5 %, FOCREA, FIREDIN ukat machaq tasa tukuyanaka.|Fideicomiso Impulso Productivo 6 % 6,5 %-pi, FOCREA, FIREDIN, musuq tasa tukukuykunapas.|Fideicomiso Impulso Productivo 6 % ha 6,5 %, FOCREA, FIREDIN ha tasa ijapyra pyahu.
Algunos bancos cobran menos interés si compras un auto eléctrico o híbrido. Revisado el 07/12/2026 en las webs oficiales.|Yaqhip bancos juk’amp jisk’a interés mayipxi eléctrico jan ukax híbrido carro alasma ukhaxa. 07/12/2026 uruw oficial webanakan uñakipata.|Wakin bancokuna aswan pisi interésta mañakunku eléctrico utaq híbrido carrota rantispaqa. 07/12/2026 p’unchawpi oficial webkunapi qhawarisqa.|Banco kuéra ojerure michĩve interés rejoguáramo mba’yrumýi eléctrico térã híbrido. Ojehecha 07/12/2026-pe ñanduti oficial-pe.
`;
  var rows = {};
  T.split('\n').forEach(function (l) {
    if (!l.trim()) return;
    var p = l.split('|');
    if (p.length === 4) rows[p[0].trim()] = { ay: p[1].trim(), qu: p[2].trim(), gn: p[3].trim() };
  });
  /* Patrones con números o nombres variables. $1, $2… también se traducen si están en el diccionario. */
  var patterns = [
    [/^(\d[\d.]*) de (\d[\d.]*) productos cumplen tu búsqueda$/, { ay: '$2 yänakat $1 yänakaw thaqatamarjam', qu: '$2 ruranakunamanta $1 maskasqaykiman tupan', gn: '$2 mba’égui $1 ojoja ne jehekarã' }],
    [/^Entre ([\d.]+) y ([\d.]+)$/, { ay: '$1 ukat $2 taypina', qu: '$1 $2 chawpipi', gn: '$1 ha $2 mbytépe' }],
    [/^(\d+) meses$/, { ay: '$1 phaxsi', qu: '$1 killa', gn: '$1 jasy' }],
    [/^(\d+) meses \((\d+) años?\)$/, { ay: '$1 phaxsi ($2 mara)', qu: '$1 killa ($2 wata)', gn: '$1 jasy ($2 ary)' }],
    [/^Ver todo sobre (.+) →$/, { ay: '$1 tuqit taqpach uñjam →', qu: '$1 manta llapanta qhaway →', gn: 'Ehecha opaite $1 rehegua →' }],
    [/^Comparar (.+)$/, { ay: '$1 chikachaña', qu: '$1 tupachiy', gn: 'Embojoja $1' }],
    [/^hasta ([\d,]+) % anual$/, { ay: 'maran $1 % ukakama', qu: 'watapi $1 % kama', gn: '$1 % peve arýpe' }],
    [/^Plazo hasta (\d+) años$/, { ay: 'Pachax $1 marakama', qu: 'Pacha $1 watakama', gn: 'Arapa’ũ $1 ary peve' }],
    [/^(\d[\d.]*) días$/, { ay: '$1 uru', qu: '$1 p’unchaw', gn: '$1 ára' }]
  ];
  root.TC = root.TC || {};
  root.TC.i18nUI = { rows: rows, patterns: patterns };
  if (typeof module !== 'undefined' && module.exports) module.exports = { rows: rows, patterns: patterns };
})(typeof window !== 'undefined' ? window : globalThis);
