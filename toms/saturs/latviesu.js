(()=>{
const TV=['Vienkāršs teikums','Salikts sakārtots teikums (SST)','Salikts pakārtots teikums (SPT)','Jaukts salikts teikums (JST)'];
const v=(s,p,w)=>({t:'mc',fix:1,q:'Kāds teikums?<span class="giv">'+s+'</span>',o:TV,p,w});
const k=(s,w)=>({t:'kom',s,w});
const mc=(q,o,w,p=0)=>({t:'mc',q,o,p,w});
const r=(q,m,c,min)=>({t:'raksti',q,m,c,min});
window.SATURS=window.SATURS||{};
window.SATURS.lat={nos:'Latviešu valoda',temas:[
{id:'lat.veidi',nos:'Teikumu veidi un shēmas',par:'Vienkāršs, SST, SPT un JST. Sāc ar šo, jo no tā atkarīgi komati.',
teorija:`<h3>Trīs soļi</h3><ol><li><b>Atrodi gramatiskos centrus.</b> Kas dara un ko dara? Viens centrs: vienkāršs teikums. Divi vai vairāk: salikts.</li><li><b>Pārbaudi, kā daļas saistītas.</b> Vai kādai daļai var uzdot jautājumu no otras (ko? kāds? kad? kāpēc?)? Tad tas ir palīgteikums.</li><li><b>Nosauc veidu.</b></li></ol>
<div class="scroll"><table><thead><tr><th>Veids</th><th>Pazīme</th><th>Shēma</th></tr></thead><tbody>
<tr><td><b>SST</b></td><td>Daļas ir vienlīdzīgas: un, bet, vai, taču, tomēr vai bez saikļa</td><td class="f">[ ], un [ ].</td></tr>
<tr><td><b>SPT</b></td><td>Ir virsteikums un palīgteikums: ka, kad, kurš, kas, jo, ja, lai, kur</td><td class="f">[ ], (ka ).</td></tr>
<tr><td><b>JST</b></td><td>Ir gan sakārtotas daļas, gan palīgteikums</td><td class="f">[ ], (kad ), bet [ ].</td></tr></tbody></table></div>
<p>Kvadrātiekavas apzīmē neatkarīgu daļu, apaļās iekavas apzīmē palīgteikumu. Ja skolotāja lieto citus simbolus, lieto viņas.</p>
<h3>Divas lamatas</h3><p><b>Vienlīdzīgi izteicēji:</b> "Toms paņēma grāmatu un sāka lasīt." Viens darītājs, divas darbības. Tas ir vienkāršs teikums.</p><p><b>Divdabja teiciens:</b> "Ieraudzījis suni, kaķis uzlēca kokā." "Ieraudzījis" nav izteicējs, tāpēc arī šis ir vienkāršs teikums.</p>`,
items:[
v('Vakarā pilsētā iedegās laternas.',0,'Viens gramatiskais centrs: laternas iedegās.'),
v('Saule rietēja, un putni apklusa.',1,'Divi centri: saule rietēja, putni apklusa. Daļas vieno "un".'),
v('Es zinu, ka rīt būs pārbaudes darbs.',2,'Es zinu (ko?), ka rīt būs pārbaudes darbs.'),
v('Toms paņēma komiksu un sāka lasīt.',0,'Darītājs ir viens, bet izteicēji divi: paņēma un sāka lasīt. Tie ir vienlīdzīgi izteicēji.'),
v('Kad filma beidzās, skatītāji aplaudēja.',2,'Aplaudēja (kad?), kad filma beidzās. Palīgteikums ir pirmais.'),
v('Es gribēju iet pastaigā, bet sāka līt.',1,'Divas vienlīdzīgas daļas, ko vieno "bet". "Sāka līt" ir izteicējs bez darītāja.'),
v('Ieraudzījis suni, kaķis uzlēca kokā.',0,'Izteicējs ir tikai viens: uzlēca. "Ieraudzījis suni" ir divdabja teiciens.'),
v('Kad satumsa, mēs iekūrām ugunskuru, bet Jānis paņēma ģitāru.',3,'Palīgteikums "kad satumsa" un divas sakārtotas daļas: mēs iekūrām, Jānis paņēma.'),
v('Grāmata, kuru tu man aizdevi, ir ļoti aizraujoša.',2,'Grāmata (kāda?), kuru tu man aizdevi. Palīgteikums ir virsteikuma vidū.'),
v('Līst lietus, pūš auksts vējš.',1,'Divas vienlīdzīgas daļas bez saikļa.'),
v('Mājās valdīja klusums, jo visi jau gulēja.',2,'Valdīja klusums (kāpēc?), jo visi jau gulēja.'),
v('Es nezinu, kur palika atslēgas, bet durvis ir vaļā.',3,'Es nezinu (ko?), kur palika atslēgas. Klāt sakārtota daļa: bet durvis ir vaļā.'),
v('Skolēni lasīja tekstu, pasvītroja faktus un rakstīja secinājumus.',0,'Viens darītājs un trīs vienlīdzīgi izteicēji.'),
v('Ja rīt būs sals, mēs slidosim ezerā.',2,'Slidosim (ar kādu nosacījumu?), ja rīt būs sals.'),
v('Autobuss kavējās, tāpēc mēs nokavējām filmas sākumu.',1,'"Tāpēc" šeit saista divas vienlīdzīgas daļas. Palīgteikums būtu ar "tāpēc ka" vai "jo".'),
v('Viņa saprata, ka ir aizmirsusi lietussargu, un atgriezās mājās.',2,'Viena darītāja "viņa" un divi vienlīdzīgi izteicēji: saprata un atgriezās. Klāt viens palīgteikums.'),
v('Māksliniece, strādādama vairākus mēnešus, pabeidza lielu gleznu.',0,'Izteicējs ir "pabeidza". "Strādādama vairākus mēnešus" ir divdabja teiciens.'),
v('Es lasu komiksus, jo man patīk zīmējumi, bet māsa skatās filmas.',3,'Palīgteikums "jo man patīk zīmējumi" un sakārtota daļa "bet māsa skatās filmas".'),
mc('Kura shēma atbilst teikumam?<span class="giv">Kad sākās pērkons, suns paslēpās zem gultas.</span>',['(kad ), [ ].','[ ], (kad ).','[ ], un [ ].','[ , (kad ), ].'],'Palīgteikums ir pirms virsteikuma.'),
mc('Kura shēma atbilst teikumam?<span class="giv">Māja, kurā dzīvoja rakstnieks, tagad ir muzejs.</span>',['[ , (kurā ), ].','[ ], (kurā ).','(kurā ), [ ].','[ ], un [ ].'],'Palīgteikums ir virsteikuma vidū, tāpēc komats ir abās pusēs.'),
mc('Kura shēma atbilst teikumam?<span class="giv">Es ceru, ka tu atnāksi, un mamma jau cep kūku.</span>',['[ ], (ka ), un [ ].','[ ], un [ ].','[ ], (ka ).','(ka ), [ ], un [ ].'],'Tas ir jaukts salikts teikums: virsteikums, palīgteikums un vēl viena neatkarīga daļa.'),
r('Uzraksti par brīvdienām vienu SPT un vienu SST.','SPT: Es priecājos, ka ir sākušās brīvdienas. SST: Ārā snieg, un es lasu grāmatu.',['SPT ir palīgteikums un virsteikums','SST ir divi gramatiskie centri, un daļas ir vienlīdzīgas','Komati ielikti abos teikumos']),
r('Pārveido par SPT: <span class="giv">Lietus dēļ mēs palikām mājās.</span>','Mēs palikām mājās, jo lija lietus.',['Ir palīgteikums ar savu izteicēju','Saglabāta visa doma','Ielikts komats']),
r('Pārveido par vienkāršu teikumu: <span class="giv">Kad beidzās stundas, skolēni devās uz bibliotēku.</span>','Pēc stundām skolēni devās uz bibliotēku.',['Palicis tikai viens gramatiskais centrs','Saglabāta visa doma']),
v('Rītos parkā skrien daudz cilvēku.',0,'Viens gramatiskais centrs: cilvēki skrien.'),
v('Pūta stiprs vējš, un koki locījās.',1,'Divi centri: vējš pūta, koki locījās. Daļas vieno "un".'),
v('Mēs nezinājām, kāpēc autobuss kavējas.',2,'Nezinājām (ko?), kāpēc autobuss kavējas.'),
v('Brālis spēlē basketbolu, bet es dziedu korī.',1,'Divas vienlīdzīgas daļas, ko vieno "bet".'),
v('Ja tu pabeigsi darbu laikus, mēs varēsim aiziet uz kino.',2,'Varēsim aiziet (ar kādu nosacījumu?), ja tu pabeigsi darbu laikus.'),
v('Pēc koncerta mēs ilgi runājām par dzirdēto.',0,'Viens gramatiskais centrs: mēs runājām.'),
v('Kad atnāca pavasaris, ezers atkusa, un pie krasta atgriezās gulbji.',3,'Palīgteikums "kad atnāca pavasaris" un divas sakārtotas daļas.'),
v('Vecmāmiņa adīja zeķes un klausījās radio.',0,'Viens darītājs un divi vienlīdzīgi izteicēji: adīja un klausījās.'),
v('Zēns, kurš sēdēja pie loga, visu laiku skatījās ārā.',2,'Zēns (kurš?), kurš sēdēja pie loga. Palīgteikums ir vidū.'),
v('Debesis apmācās, drīz sāksies lietus.',1,'Divas vienlīdzīgas daļas bez saikļa.'),
v('Atgriezusies no ceļojuma, māsa rādīja fotogrāfijas.',0,'Izteicējs ir tikai "rādīja". "Atgriezusies no ceļojuma" ir divdabja teiciens.'),
v('Es nopirku jaunu grāmatu, jo vecā bija izlasīta.',2,'Nopirku (kāpēc?), jo vecā bija izlasīta.'),
v('Skolotāja paskaidroja uzdevumu, un skolēni sāka strādāt.',1,'Divi darītāji: skolotāja un skolēni. Daļas vieno "un".'),
v('Tur, kur agrāk bija pļava, tagad uzcelta skola.',2,'Uzcelta (kur?), kur agrāk bija pļava.'),
v('Mēs gaidījām, kamēr lietus pāries, bet tas nebeidzās.',3,'Palīgteikums "kamēr lietus pāries" un sakārtota daļa "bet tas nebeidzās".'),
v('Pilsētā ir daudz parku un skvēru.',0,'Viens centrs. "Parku un skvēru" ir vienlīdzīgi locekļi, nevis divas daļas.'),
v('Kad biju mazs, man patika zīmēt, bet tagad es vairāk lasu.',3,'Palīgteikums "kad biju mazs" un divas sakārtotas daļas, ko vieno "bet".'),
v('Tēvs strādāja dārzā, māte gatavoja vakariņas, bērni spēlējās pagalmā.',1,'Trīs vienlīdzīgas daļas bez saikļiem.'),
v('Ziemā, kad dienas ir īsas, gribas vairāk gulēt.',2,'Palīgteikums "kad dienas ir īsas" precizē "ziemā".'),
v('Skatoties filmu, Anna aizmiga.',0,'Izteicējs ir tikai "aizmiga". "Skatoties filmu" ir divdabja teiciens.'),
mc('Kura shēma atbilst teikumam?<span class="giv">Es neatceros, kur noliku telefonu.</span>',['[ ], (kur ).','(kur ), [ ].','[ , (kur ), ].','[ ], un [ ].'],'Palīgteikums ir aiz virsteikuma.'),
mc('Kura shēma atbilst teikumam?<span class="giv">Lija lietus, bet mēs tomēr devāmies pārgājienā.</span>',['[ ], bet [ ].','[ ], (bet ).','(bet ), [ ].','[ , bet , ].'],'Abas daļas ir neatkarīgas, tās vieno "bet".'),
mc('Kura shēma atbilst teikumam?<span class="giv">Kad pienāca vakars, kļuva vēss, un mēs iegājām iekšā.</span>',['(kad ), [ ], un [ ].','[ ], (kad ), un [ ].','(kad ), [ ].','[ , (kad ), ], un [ ].'],'Palīgteikums sākumā, pēc tam divas neatkarīgas daļas.')
]},
{id:'lat.kom',nos:'Komati saliktā teikumā',par:'Komats starp daļām un ap palīgteikumu. Pieskaries vietai, kur vajag komatu.',
teorija:`<ol><li><b>Palīgteikumu vienmēr atdala.</b> Ja tas ir vidū, komats vajadzīgs <b>abās pusēs</b>. Otro komatu aizmirst visbiežāk.</li><li><b>Starp sakārtotām daļām liek komatu arī pirms "un" un "vai"</b>, ja katrai daļai ir savs gramatiskais centrs.</li><li><b>Pirms "un" komatu neliek</b>, ja tas savieno tikai divus vienlīdzīgus vārdus vai izteicējus.</li></ol><p><b>Pārbaude pirms "un":</b> vai aiz "un" ir cits darītājs ar savu darbību? Ja jā, liec komatu.</p><p>Saule riet<b>,</b> un putni apklust. (saule, putni)<br>Toms apsēdās un atvēra grāmatu. (tikai Toms)</p><p><b>Izņēmums:</b> ja abām daļām ir kopīgs vārds vai kopīgs palīgteikums, komatu pirms "un" neliek: Vakarā iedegas laternas un pilsēta kļūst klusāka.</p>`,
items:[
k('Es domāju{,} ka šī filma ir labāka par grāmatu.','Palīgteikums sākas ar "ka".'),
k('Saule rietēja{,} un jūra kļuva tumša.','Aiz "un" ir cits darītājs: jūra.'),
k('Toms apsēdās pie galda un atvēra grāmatu.','Viens darītājs, divi vienlīdzīgi izteicēji. Komatu pirms "un" nevajag.'),
k('Filma{,} kuru mēs vakar skatījāmies{,} ieguva vairākas balvas.','Palīgteikums ir vidū, tāpēc komats ir abās pusēs.'),
k('Kad zvans noskanēja{,} skolēni izskrēja pagalmā.','Palīgteikums teikuma sākumā beidzas ar komatu.'),
k('Es gribēju piezvanīt{,} bet telefons bija izlādējies.','Pirms "bet" komats vajadzīgs.'),
k('Cilvēki{,} kas daudz lasa{,} labāk raksta.','Cilvēki (kādi?), kas daudz lasa. Komati abās pusēs.'),
k('Mēs pabeidzām darbu{,} un skolotāja mūs uzslavēja.','Aiz "un" ir cits darītājs: skolotāja.'),
k('Māsa uzrakstīja eseju un aizsūtīja to skolotājai.','Darītāja viena: māsa.'),
k('Ja tu man palīdzēsi{,} es pabeigšu ātrāk.','Nosacījuma palīgteikums sākumā.'),
k('Pilsēta{,} kurā es dzīvoju{,} atrodas pie upes{,} un vasarā tur ir daudz tūristu.','Palīgteikums vidū prasa divus komatus. Trešais ir pirms "un", jo tālāk ir cits centrs.'),
k('Viņš nesaprata{,} kāpēc visi smejas.','Palīgteikums sākas ar "kāpēc".'),
k('Suns rēja{,} durvis čīkstēja{,} bet neviens nenāca.','Trīs sakārtotas daļas.'),
k('Es zinu{,} ka grāmata{,} kuru tu meklē{,} ir bibliotēkā.','Palīgteikumā "ka grāmata ir bibliotēkā" iekšā ir vēl viens: "kuru tu meklē".'),
k('Komiksi man patīk{,} jo zīmējumi palīdz saprast stāstu.','Palīgteikums sākas ar "jo".'),
k('Vecmāmiņa izcepa pīrāgus un uzvārīja tēju.','Darītāja viena, komatu nevajag.'),
k('Lai labi nokārtotu eksāmenu{,} jāmācās katru nedēļu.','Palīgteikums sākas ar "lai" un beidzas pirms "jāmācās".'),
k('Tas{,} ko tu teici{,} mani pārsteidza.','Pēc "tas" sākas palīgteikums. Komati abās pusēs.'),
k('Es nezināju{,} ka tu esi atbraucis.','Palīgteikums sākas ar "ka".'),
k('Vējš pastiprinājās{,} un sāka snigt.','Aiz "un" ir cits gramatiskais centrs: sāka snigt.'),
k('Māsa nopirka maizi un aizgāja mājās.','Viens darītājs, divi vienlīdzīgi izteicēji. Komatu nevajag.'),
k('Grāmatas{,} ko tu ieteici{,} es izlasīju vienā nedēļā.','Palīgteikums ir vidū, komati abās pusēs.'),
k('Ja būs labs laiks{,} mēs brauksim uz jūru.','Palīgteikums sākumā beidzas ar komatu.'),
k('Viņš ilgi domāja{,} bet atbildi neatrada.','Pirms "bet" komats vajadzīgs vienmēr.'),
k('Es palieku mājās{,} jo esmu saaukstējies.','Palīgteikums sākas ar "jo".'),
k('Pilsēta{,} kurā es dzīvoju{,} ir neliela.','Pilsēta (kāda?), kurā es dzīvoju. Komati abās pusēs.'),
k('Kur viņš ir{,} neviens nezināja.','Palīgteikums ir teikuma sākumā.'),
k('Kaut gan bija auksts{,} bērni spēlējās ārā.','Palīgteikums ar "kaut gan" beidzas ar komatu.'),
k('Mamma gatavoja vakariņas{,} un tētis klāja galdu.','Aiz "un" ir cits darītājs: tētis.'),
k('Brālis lasa un raksta jau no piecu gadu vecuma.','Viens darītājs, divi vienlīdzīgi izteicēji. Komatu nevajag.'),
k('Es jautāju{,} kad sāksies koncerts.','Palīgteikums sākas ar "kad".'),
k('Kad lietus pārstāja{,} mēs izgājām pastaigā{,} un saule atkal spīdēja.','Palīgteikums sākumā, pēc tam divas daļas ar dažādiem darītājiem.'),
k('Zēns{,} kurš uzvarēja sacensībās{,} saņēma kausu.','Palīgteikums ir vidū, komati abās pusēs.'),
k('Skolotāja lūdza{,} lai mēs runājam klusāk.','Palīgteikums sākas ar "lai".'),
k('Mēs gājām pa mežu un lasījām sēnes.','Viens darītājs, divi vienlīdzīgi izteicēji. Komatu nevajag.'),
k('Viss notika tā{,} kā biju iedomājies.','Palīgteikums sākas ar "kā".'),
k('Durvis atvērās{,} un istabā ienāca kaķis.','Aiz "un" ir cits darītājs: kaķis.'),
k('Es nesapratu{,} ko viņš grib pateikt{,} un pajautāju vēlreiz.','Palīgteikums "ko viņš grib pateikt" jānoslēdz ar komatu arī pirms "un".'),
k('Ezers bija aizsalis{,} tāpēc varējām slidot.','"Tāpēc" saista divas daļas, pirms tā komats.'),
k('Ceļš{,} pa kuru gājām{,} bija dubļains.','Palīgteikums ar "pa kuru" ir vidū, komati abās pusēs.'),
k('Ja tu vēlies{,} es varu tev palīdzēt.','Palīgteikums sākumā beidzas ar komatu.'),
k('Mēs sēdējām pie ugunskura un dziedājām dziesmas.','Viens darītājs, divi vienlīdzīgi izteicēji. Komatu nevajag.'),
k('Viņa smaidīja{,} kaut gan acīs bija asaras.','Palīgteikums ar "kaut gan" aiz virsteikuma.')
]},
{id:'lat.savr',nos:'Savrupinājumi un divdabja teiciens',par:'Apzīmētājs, pielikums, apstāklis un divdabja teiciens.',
teorija:`<p>Savrupinājums ir teikuma loceklis, ko izceļ ar balsi un atdala ar pieturzīmēm.</p>
<div class="scroll"><table><thead><tr><th>Veids</th><th>Kā pazīt</th><th>Piemērs</th></tr></thead><tbody>
<tr><td><b>Savrupināts apzīmētājs</b></td><td>īpašības vārdi aiz lietvārda</td><td>Ozoli, seni un kupli, auga parkā.</td></tr>
<tr><td><b>Savrupināts pielikums</b></td><td>lietvārds, kas to pašu nosauc citādi</td><td>Rīga, Latvijas galvaspilsēta, atrodas pie Daugavas.</td></tr>
<tr><td><b>Savrupināts apstāklis</b></td><td>precizē vietu vai laiku</td><td>Tur, kalna galā, stāv baznīca.</td></tr>
<tr><td><b>Divdabja teiciens</b></td><td>divdabis kopā ar paskaidrojošiem vārdiem</td><td>Viesojoties Alūksnē, noteikti apskati pili.</td></tr></tbody></table></div>
<p>Ja savrupinājums ir vidū, pieturzīmes ir <b>abās pusēs</b>. Apzīmētāju, pielikumu un apstākli drīkst atdalīt arī ar domuzīmēm. Divdabja teicienu atdala ar komatiem.</p>
<p><b>Atceries:</b> viens pats divdabis bez paskaidrojošiem vārdiem parasti nav jāatdala: Bērni smejoties skrēja.</p>
<p>Savrupināts apzīmētājs, pielikums un apstāklis stāv <b>aiz</b> vārda, ko paskaidro. Divdabja teiciens drīkst būt jebkurā teikuma vietā.</p>`,
items:[
mc('Kāds savrupinājums?<span class="giv">Ventspils, sakopta ostas pilsēta, vasarā pulcē tūristus.</span>',['Savrupināts pielikums','Savrupināts apzīmētājs','Divdabja teiciens','Savrupināts apstāklis'],'"Ostas pilsēta" ir lietvārds, kas Ventspili nosauc citādi.'),
mc('Kāds savrupinājums?<span class="giv">Meitene, gudra un čakla, pabeidza darbu pirmā.</span>',['Savrupināts apzīmētājs','Savrupināts pielikums','Divdabja teiciens','Savrupināts apstāklis'],'Īpašības vārdi "gudra un čakla" stāv aiz lietvārda.'),
mc('Kāds savrupinājums?<span class="giv">Pārnācis no skolas, Andris uzreiz ēda pusdienas.</span>',['Divdabja teiciens','Savrupināts apzīmētājs','Savrupināts pielikums','Savrupināts apstāklis'],'Divdabis "pārnācis" un paskaidrojošie vārdi "no skolas".'),
mc('Kāds savrupinājums?<span class="giv">Vakar, agri no rīta, uzsniga sniegs.</span>',['Savrupināts apstāklis','Savrupināts apzīmētājs','Savrupināts pielikums','Divdabja teiciens'],'"Agri no rīta" precizē laiku "vakar".'),
mc('Kāds savrupinājums?<span class="giv">Dzejnieks Rainis, dzīvodams Šveicē, uzrakstīja vairākas lugas.</span>',['Divdabja teiciens','Savrupināts pielikums','Savrupināts apzīmētājs','Savrupināts apstāklis'],'Divdabis "dzīvodams" un paskaidrojošais vārds "Šveicē".'),
mc('Kāds savrupinājums?<span class="giv">Tālumā, aiz upes, spīdēja gaisma.</span>',['Savrupināts apstāklis','Divdabja teiciens','Savrupināts pielikums','Savrupināts apzīmētājs'],'"Aiz upes" precizē vietu "tālumā".'),
mc('Vai apgalvojums ir patiess?<span class="giv">Savrupināts apzīmētājs, pielikums un apstāklis teikumā var atrasties jebkurā vietā.</span>',['Nav patiess: tie stāv aiz paskaidrojamā vārda','Ir patiess'],'Jebkurā vietā var būt divdabja teiciens, bet pārējie savrupinājumi stāv aiz vārda, ko tie paskaidro.'),
k('Mana māsa{,} Rīgas skolas audzēkne{,} spēlē vijoli.','Savrupināts pielikums, komati abās pusēs.'),
k('Viesojoties Siguldā{,} mēs apskatījām pilsdrupas.','Divdabja teiciens teikuma sākumā.'),
k('Bērni{,} skaļi smiedamies{,} skrēja uz jūru.','Divdabim "smiedamies" ir paskaidrojošais vārds "skaļi". Tas ir teikuma vidū.'),
k('Koki{,} kaili un tumši{,} stāvēja ceļa malā.','Savrupināts apzīmētājs aiz lietvārda.'),
k('Vecie koki stāvēja ceļa malā.','Apzīmētājs "vecie" stāv pirms lietvārda, tāpēc nav savrupināts.'),
k('Vectēvs gāja lēnām{,} brīžiem apstādamies un atpūtinādams kājas.','Divdabja teiciens. Pirms "un" komatu nevajag, jo divdabji ir vienlīdzīgi.'),
k('Izlasījis pēdējo lappusi{,} viņš aizvēra grāmatu.','Divdabja teiciens teikuma sākumā.'),
k('Kaķis{,} gulēdams uz palodzes{,} vēroja putnus.','Divdabja teiciens teikuma vidū.'),
r('Savieno vienā vienkāršā teikumā ar savrupinātu pielikumu:<span class="giv">Krišjānis Barons ir Dainu tēvs. Krišjānis Barons sakārtoja latviešu tautasdziesmas.</span>','Krišjānis Barons, Dainu tēvs, sakārtoja latviešu tautasdziesmas.',['Pielikums stāv uzreiz aiz vārda, ko paskaidro','Pieturzīmes ir abās pusēs','Palicis viens izteicējs']),
r('Pārveido, lietojot divdabja teicienu:<span class="giv">Kad es atgriezos mājās, es ieraudzīju vēstuli.</span>','Atgriezies mājās, es ieraudzīju vēstuli.',['Palīgteikums pārvērsts divdabja teicienā','Ielikts komats','Saglabāta visa doma']),
k('Rīga{,} Latvijas galvaspilsēta{,} atrodas pie Daugavas.','Savrupināts pielikums: komati abās pusēs.'),
k('Puisis{,} noguris un izsalcis{,} beidzot atgriezās mājās.','Savrupināts apzīmētājs aiz lietvārda.'),
k('Izlasījusi vēstuli{,} Laura sāka raudāt.','Divdabja teiciens teikuma sākumā.'),
k('Rīt{,} pēc stundām{,} mēs iesim uz bibliotēku.','Savrupināts apstāklis precizē laiku "rīt".'),
k('Suns{,} skaļi riedams{,} skrēja pa pagalmu.','Divdabja teiciens teikuma vidū.'),
k('Mans draugs Pēteris labi spēlē šahu.','Vārds "Pēteris" tieši aiz "draugs" netiek savrupināts. Komatu nevajag.'),
k('Lejā{,} pie upes{,} auga vītoli.','Savrupināts apstāklis precizē vietu "lejā".'),
k('Krišjānis Valdemārs{,} jaunlatviešu kustības vadītājs{,} dibināja jūrskolas.','Savrupināts pielikums.'),
k('Atgriezušies no ekskursijas{,} skolēni stāstīja par redzēto.','Divdabja teiciens teikuma sākumā.'),
k('Kaķis{,} melns un pūkains{,} gulēja uz palodzes.','Savrupināts apzīmētājs aiz lietvārda.'),
k('Lasot grāmatu{,} es aizmirsu par laiku.','Divdabja teiciens ar "-ot".'),
mc('Kāds savrupinājums?<span class="giv">Mana māsa, ārste, strādā slimnīcā.</span>',['Savrupināts pielikums','Savrupināts apzīmētājs','Divdabja teiciens','Savrupināts apstāklis'],'"Ārste" ir lietvārds, kas māsu nosauc citādi.'),
mc('Kāds savrupinājums?<span class="giv">Ceļš, šaurs un līkumains, veda kalnā.</span>',['Savrupināts apzīmētājs','Savrupināts pielikums','Divdabja teiciens','Savrupināts apstāklis'],'Īpašības vārdi "šaurs un līkumains" stāv aiz lietvārda.'),
mc('Kāds savrupinājums?<span class="giv">Ieejot klasē, skolēni sasveicinājās ar skolotāju.</span>',['Divdabja teiciens','Savrupināts apzīmētājs','Savrupināts pielikums','Savrupināts apstāklis'],'Divdabis "ieejot" un paskaidrojošais vārds "klasē".'),
mc('Kāds savrupinājums?<span class="giv">Šovasar, jūlija beigās, mēs brauksim uz Itāliju.</span>',['Savrupināts apstāklis','Savrupināts apzīmētājs','Savrupināts pielikums','Divdabja teiciens'],'"Jūlija beigās" precizē laiku "šovasar".')
]},
{id:'lat.iesp',nos:'Iespraudumi, uzruna, vienlīdzīgi locekļi',par:'Īsie komatu likumi vienkāršā teikumā.',
teorija:`<div class="scroll"><table><thead><tr><th>Kas</th><th>Likums</th><th>Piemērs</th></tr></thead><tbody>
<tr><td><b>Iespraudums</b></td><td>rāda runātāja attieksmi, atdala ar komatiem</td><td>Filma, manuprāt, ir par garu.</td></tr>
<tr><td><b>Uzruna</b></td><td>tas, ko uzrunā, atdalāms vienmēr</td><td>Tom, atver logu!</td></tr>
<tr><td><b>Vienlīdzīgi locekļi</b></td><td>bez saikļa komats ir; pirms viena "un" nav</td><td>Pirku ābolus, plūmes un bumbierus.</td></tr>
<tr><td><b>gan ..., gan ...</b></td><td>komats pirms otrā "gan"</td><td>Patīk gan jūra, gan mežs.</td></tr>
<tr><td><b>Paskaidrojoša vārdu grupa</b></td><td>piemēram, tas ir, proti, it īpaši, arī</td><td>Man patīk lasīt, īpaši vakaros.</td></tr>
<tr><td><b>Salīdzinājums</b></td><td>"kā" bez izteicēja: komatu neliek</td><td>Sniegs balts kā cukurs.</td></tr></tbody></table></div>
<p><b>Biežākie iespraudumi:</b> manuprāt, protams, šķiet, iespējams, par laimi, diemžēl, pirmkārt, otrkārt, starp citu, bez šaubām.</p><p><b>Vispārinošais vārds:</b> pirms uzskaitījuma liek kolu. Plauktā bija viss: grāmatas, spēles un bildes.</p><p>Pārspriedumā nelieto "manuprāt" katrā rindkopā. Maini: es uzskatu, man šķiet, pēc manām domām.</p>`,
items:[
k('Šī grāmata{,} manuprāt{,} ir labākā sērijā.','"Manuprāt" ir iespraudums teikuma vidū.'),
k('Diemžēl{,} koncerts ir atcelts.','Iespraudums teikuma sākumā.'),
k('Tom{,} vai tu šodien lasīji?','Uzruna teikuma sākumā.'),
k('Paldies{,} draugi{,} par palīdzību!','Uzruna vidū, komati abās pusēs.'),
k('Somā bija burtnīca{,} pildspalva un lineāls.','Starp vienlīdzīgiem locekļiem komats, bet pirms vienīgā "un" nav.'),
k('Man patīk gan lasīt{,} gan zīmēt.','Komats pirms otrā "gan".'),
k('Viņa runāja klusi{,} bet pārliecinoši.','Pirms "bet" komats ir arī starp vienlīdzīgiem locekļiem.'),
k('Sniegs mirdzēja kā sudrabs.','Salīdzinājumā ar "kā" nav izteicēja, komatu nevajag.'),
k('Par laimi{,} autobuss vēl nebija aizbraucis.','Iespraudums teikuma sākumā.'),
k('Es krāju vecus komiksus{,} īpaši pirmos izdevumus.','Paskaidrojoša vārdu grupa ar "īpaši".'),
k('Bibliotēkā var atrast dažādus žanrus{,} piemēram{,} detektīvus un komiksus.','Pirms un pēc "piemēram" ir komats.'),
k('Ne vējš{,} ne lietus mūs neapturēja.','Komats pirms otrā "ne".'),
k('Tu{,} protams{,} zini atbildi.','"Protams" ir iespraudums.'),
k('Viņš ir garāks nekā brālis.','Salīdzinājumā bez izteicēja komatu nevajag.'),
mc('Kurā teikumā pieturzīmes ir pareizas?',['Mums vajag visu: telti, guļammaisus un lukturi.','Mums vajag visu, telti, guļammaisus un lukturi.','Mums vajag visu: telti, guļammaisus, un lukturi.','Mums vajag visu telti, guļammaisus un lukturi.'],'"Visu" ir vispārinošais vārds, pēc tā pirms uzskaitījuma liek kolu.'),
mc('Kāpēc te ir komati?<span class="giv">Spēle, šķiet, sāksies vēlāk.</span>',['"Šķiet" ir iespraudums','"Šķiet" ir palīgteikums','"Šķiet" ir uzruna','Tie ir vienlīdzīgi teikuma locekļi'],'Vārds rāda runātāja attieksmi, un teikums ir pilnīgs arī bez tā.'),
mc('Kāpēc te ir komats?<span class="giv">Anna, aizver durvis!</span>',['"Anna" ir uzruna','"Anna" ir iespraudums','"Anna" ir teikuma priekšmets salikta teikuma daļā','"Anna" ir savrupināts pielikums'],'Runātājs vēršas pie Annas.'),
k('Protams{,} es tev palīdzēšu.','Iespraudums teikuma sākumā.'),
k('Viņš{,} šķiet{,} ir aizmirsis par tikšanos.','"Šķiet" ir iespraudums teikuma vidū.'),
k('Anna{,} lūdzu{,} aizver logu!','"Anna" ir uzruna, "lūdzu" ir iespraudums. Komati ap abiem.'),
k('Mīļie vecāki{,} paldies par atbalstu!','Uzruna teikuma sākumā.'),
k('Uz galda bija āboli{,} bumbieri{,} plūmes un vīnogas.','Starp vienlīdzīgiem locekļiem komats, pirms vienīgā "un" nav.'),
k('Mēs braucām ne tikai uz Siguldu{,} bet arī uz Cēsīm.','Pirms "bet arī" komats.'),
k('Laiks bija auksts{,} toties saulains.','Pirms "toties" komats.'),
k('Pirmkārt{,} jāizlasa uzdevums.','"Pirmkārt" ir iespraudums.'),
k('Tu{,} protams{,} to jau zini.','"Protams" ir iespraudums teikuma vidū.'),
k('Klausies{,} Jāni{,} ko es tev teikšu!','"Jāni" ir uzruna. Aiz tās sākas palīgteikums.'),
k('Man patīk gan vasara{,} gan ziema.','Komats pirms otrā "gan".'),
k('Viņš runāja ātri un skaļi.','Divi vienlīdzīgi locekļi ar vienu "un". Komatu nevajag.'),
k('Pēc stundām es gāju nevis uz mājām{,} bet uz treniņu.','Pirms "bet" komats.'),
k('Sveiks{,} Mārtiņ!','Uzruna aiz sveiciena.'),
k('Bērni dziedāja{,} dejoja un spēlējās.','Starp vienlīdzīgiem izteicējiem komats, pirms vienīgā "un" nav.'),
k('Ārā bija ne vien auksti{,} bet arī vējaini.','Pirms "bet arī" komats.'),
k('Dārzā auga gan rozes{,} gan tulpes{,} gan lilijas.','Komats pirms katra nākamā "gan".'),
k('Starp citu{,} rīt nebūs stundu.','"Starp citu" ir iespraudums.'),
k('Dāmas un kungi{,} lūdzu{,} ieņemiet vietas!','Uzruna un iespraudums "lūdzu", komati ap abiem.'),
k('Diemžēl{,} mēs nokavējām vilcienu.','Iespraudums teikuma sākumā.')
]},
{id:'lat.runa',nos:'Tiešā un netiešā runa',par:'Pēdiņas, komati un pārveidošana.',
teorija:`<div class="scroll"><table><thead><tr><th>Vieta</th><th>Piemērs</th></tr></thead><tbody>
<tr><td>Piebilde pirms</td><td>Toms teica: "Es rīt lasīšu."</td></tr><tr><td>Piebilde aiz</td><td>"Es rīt lasīšu," teica Toms.</td></tr>
<tr><td>Jautājums</td><td>"Vai tu lasīsi?" jautāja Toms.</td></tr><tr><td>Izsaukums</td><td>"Lasi skaļāk!" iesaucās Toms.</td></tr>
<tr><td>Piebilde vidū</td><td>"Es lasīšu," teica Toms, "bet tikai vakarā."</td></tr></tbody></table></div>
<h3>Netiešā runa</h3><ol><li>Kolu un pēdiņas aizstāj ar komatu un saikli.</li><li>Stāstījumam: <b>ka</b>. Jautājumam: <b>vai</b> vai jautājuma vārds (kad, kur, kāpēc). Lūgumam: <b>lai</b>.</li><li>Maini personu: es → viņš.</li><li>Jautājuma zīmi beigās neliek.</li></ol><p>Darbības vārdu bieži lieto atstāstījuma izteiksmē: Toms teica, ka viņš rīt <b>lasīšot</b>. Drīkst arī: ka viņš rīt lasīs.</p>`,
items:[
mc('Kur pieturzīmes ir pareizas?',['Skolotāja teica: "Atveriet grāmatas!"','Skolotāja teica, "Atveriet grāmatas!"','Skolotāja teica "Atveriet grāmatas!"','Skolotāja teica: Atveriet grāmatas!'],'Piebilde ir pirms tiešās runas, tāpēc kols un pēdiņas.'),
mc('Kur pieturzīmes ir pareizas?',['"Es nākšu vēlāk," sacīja brālis.','"Es nākšu vēlāk." sacīja brālis.','"Es nākšu vēlāk", Sacīja brālis.','"Es nākšu vēlāk" sacīja brālis.'],'Stāstījuma teikuma beigās pirms piebildes punkta vietā ir komats, un piebilde sākas ar mazo burtu.'),
mc('Kur pieturzīmes ir pareizas?',['"Kur tu biji?" jautāja mamma.','"Kur tu biji?", jautāja mamma.','"Kur tu biji," jautāja mamma?','"Kur tu biji?" Jautāja mamma.'],'Pēc jautājuma zīmes komatu neliek, piebilde sākas ar mazo burtu.'),
mc('Kur pieturzīmes ir pareizas?',['"Es palīdzēšu," teica Anna, "bet tikai rīt."','"Es palīdzēšu," teica Anna. "bet tikai rīt."','"Es palīdzēšu, teica Anna, bet tikai rīt."','"Es palīdzēšu" teica Anna "bet tikai rīt."'],'Piebilde ir viena teikuma vidū, tāpēc komati un turpinājums ar mazo burtu.'),
mc('Kura netiešā runa ir pareiza?<span class="giv">Jānis jautāja: "Vai tu nāksi līdzi?"</span>',['Jānis jautāja, vai es nākšu līdzi.','Jānis jautāja, ka es nākšu līdzi.','Jānis jautāja, vai tu nāksi līdzi?','Jānis jautāja: vai es nākšu līdzi.'],'Jautājumu ievada ar "vai", beigās ir punkts, un persona mainās.'),
mc('Kuru saikli lieto netiešajā runā?<span class="giv">Treneris teica: "Skrieniet ātrāk!"</span>',['lai','ka','vai','jo'],'Treneris teica, lai skrienam ātrāk. Pavēli vai lūgumu ievada ar "lai".'),
r('Pārveido netiešajā runā:<span class="giv">Zane teica: "Es rīt braukšu uz Rīgu."</span>','Zane teica, ka viņa rīt braukšot uz Rīgu. (Der arī: ka viņa rīt brauks uz Rīgu.)',['Ir komats un saiklis "ka"','Persona nomainīta: es uz viņa','Pēdiņu vairs nav']),
r('Pārveido netiešajā runā:<span class="giv">Skolotājs jautāja: "Kad jūs izlasījāt grāmatu?"</span>','Skolotājs jautāja, kad mēs izlasījām grāmatu.',['Ir komats un vārds "kad"','Persona nomainīta: jūs uz mēs (vai skolēni)','Beigās ir punkts, nevis jautājuma zīme']),
r('Pārveido netiešajā runā:<span class="giv">Mamma lūdza: "Nopērc maizi!"</span>','Mamma lūdza, lai es nopērku maizi.',['Ir komats un saiklis "lai"','Beigās ir punkts','Pēdiņu vairs nav']),
mc('Kur pieturzīmes ir pareizas?',['Māsa jautāja: "Vai tu nāksi uz koncertu?"','Māsa jautāja, "Vai tu nāksi uz koncertu?"','Māsa jautāja: "vai tu nāksi uz koncertu"?','Māsa jautāja: Vai tu nāksi uz koncertu?'],'Piebilde priekšā: kols, pēdiņas, lielais burts, jautājuma zīme pēdiņās.'),
mc('Kur pieturzīmes ir pareizas?',['"Cik pulkstenis?" pajautāja zēns.','"Cik pulkstenis", pajautāja zēns?','"Cik pulkstenis?", pajautāja zēns.','"Cik pulkstenis?" Pajautāja zēns.'],'Pēc jautājuma zīmes komatu neliek, piebilde sākas ar mazo burtu.'),
mc('Kur pieturzīmes ir pareizas?',['"Nāc šurp!" sauca tēvs.','"Nāc šurp!", sauca tēvs.','"Nāc šurp," sauca tēvs!','"Nāc šurp!" Sauca tēvs.'],'Pēc izsaukuma zīmes komatu neliek, piebilde sākas ar mazo burtu.'),
mc('Kur pieturzīmes ir pareizas?',['"Rīt," teica skolotāja, "būs pārbaudes darbs."','"Rīt" teica skolotāja "būs pārbaudes darbs."','"Rīt", teica skolotāja, "būs pārbaudes darbs."','"Rīt, teica skolotāja, būs pārbaudes darbs."'],'Piebilde ir viena teikuma vidū: komats pēdiņās, aiz piebildes komats, turpinājums ar mazo burtu.'),
mc('Kura netiešā runa ir pareiza?<span class="giv">Mamma teica: "Es šodien strādāšu ilgāk."</span>',['Mamma teica, ka viņa šodien strādāšot ilgāk.','Mamma teica, ka es šodien strādāšu ilgāk.','Mamma teica, vai viņa šodien strādās ilgāk.','Mamma teica: ka viņa šodien strādās ilgāk.'],'Persona mainās: es uz viņa. Der arī "strādās".'),
mc('Kura netiešā runa ir pareiza?<span class="giv">Ārsts jautāja: "Kur jums sāp?"</span>',['Ārsts jautāja, kur man sāp.','Ārsts jautāja, kur jums sāp?','Ārsts jautāja, vai kur man sāp.','Ārsts jautāja: kur man sāp.'],'Jautājuma vārds "kur" paliek, bet jautājuma zīmes vairs nav.'),
mc('Kura netiešā runa ir pareiza?<span class="giv">Draugs lūdza: "Aizdod man savu velosipēdu!"</span>',['Draugs lūdza, lai es aizdodu viņam savu velosipēdu.','Draugs lūdza, ka es aizdošu viņam savu velosipēdu.','Draugs lūdza, vai es aizdošu viņam savu velosipēdu.','Draugs lūdza: lai es aizdodu viņam savu velosipēdu.'],'Lūgumu ievada ar "lai".'),
r('Pārveido netiešajā runā:<span class="giv">Brālis jautāja: "Vai tu esi paēdis?"</span>','Brālis jautāja, vai es esmu paēdis.',['Ir komats un saiklis "vai"','Persona nomainīta: tu uz es','Nav jautājuma zīmes un pēdiņu']),
r('Pārveido tiešajā runā:<span class="giv">Skolotāja teica, lai mēs atveram burtnīcas.</span>','Skolotāja teica: "Atveriet burtnīcas!"',['Kols pirms tiešās runas','Pēdiņas un lielais burts','Pavēles izteiksme un izsaukuma zīme']),
r('Pārveido netiešajā runā:<span class="giv">Pārdevēja jautāja: "Ko jūs vēlaties?"</span>','Pārdevēja jautāja, ko mēs vēlamies. (Der arī: ko es vēlos.)',['Jautājuma vārds "ko" saglabāts','Persona nomainīta','Nav jautājuma zīmes un pēdiņu'])
]},
{id:'lat.pars',nos:'Pārspriedums un argumentētā eseja',par:'Uzbūve, argumenti un fakti. Eksāmenā tas ir 30 punktu uzdevums.',
teorija:`<h3>Uzbūve: 4 vai 5 rindkopas, 250 līdz 300 vārdu</h3><ol><li><b>Ievads:</b> par ko ir temats, kāpēc tas svarīgs, tavs viedoklis vienā teikumā.</li><li><b>1. arguments</b> ar faktu un skaidrojumu.</li><li><b>2. arguments</b> ar citu faktu un skaidrojumu.</li><li><b>Pretējs viedoklis</b> un tava atbilde (nav obligāts, bet palīdz).</li><li><b>Nobeigums:</b> secinājums, nevis ievada atkārtojums.</li></ol>
<h3>Viena argumenta formula</h3><p><b>Apgalvojums → fakts → skaidrojums → saite ar tematu</b></p><p>"Komiksi palīdz saprast nopietnas tēmas. Arta Špīgelmana komiksam "Maus", kas stāsta par holokaustu, 1992. gadā piešķīra Pulicera balvu. Tas rāda, ka arī zīmēts stāsts var runāt par smagu vēsturi. Tāpēc komiksu kolekcija nav tikai izklaide."</p>
<h3>Punkti eksāmenā</h3><div class="scroll"><table><tbody><tr><td>Temata atklāsme</td><td>5</td></tr><tr><td>Argumentēšana</td><td>5</td></tr><tr><td>Struktūra un apjoms</td><td>4</td></tr><tr><td>Vārdu krājums</td><td>4</td></tr><tr><td>Gramatika</td><td>4</td></tr><tr><td>Pareizrakstība</td><td>4</td></tr><tr><td>Pieturzīmes</td><td>4</td></tr></tbody></table></div>
<p>Augstākajam vērtējumam argumentēšanā vajag <b>2 vai 3 precīzus faktus</b> no kultūras, literatūras vai sabiedrības un savu pieredzi. Darbu, kas īsāks par 120 vārdiem, nevērtē.</p>
<p><b>Precīzs fakts</b> ir autors, nosaukums un notikums. "Daudzi slaveni cilvēki" nav fakts.</p>`,
items:[
{t:'k',q:'Kas ir četri soļi labā argumentā?',a:'Apgalvojums, fakts, skaidrojums, saite ar tematu.'},
{t:'k',q:'Cik vārdu, rindkopu un faktu vajag pārspriedumam eksāmenā?',a:'250 līdz 300 vārdu, 4 vai 5 rindkopas, 2 vai 3 kultūras, literatūras vai sabiedrības fakti un sava pieredze.'},
{t:'k',q:'Kas jāiekļauj ievadā?',a:'Par ko ir temats, kāpēc tas ir svarīgs, un tavs viedoklis vienā skaidrā teikumā.'},
{t:'k',q:'Ar ko nobeigums atšķiras no ievada?',a:'Nobeigumā ir secinājums no argumentiem: ko tagad saprotam. Tas neatkārto ievadu tiem pašiem vārdiem.'},
mc('Kurš ir precīzs fakts?',['Arta Špīgelmana komiksam "Maus" 1992. gadā piešķīra Pulicera balvu.','Daudzi komiksi ir ļoti slaveni.','Man patīk komiksi, jo tie ir interesanti.','Cilvēki vienmēr ir kaut ko krājuši.'],'Ir autors, darbs, gads un notikums. To var pārbaudīt.'),
mc('Kura ir argumenta vājākā vieta?<span class="giv">Lasīšana attīsta iztēli. Aleksandrs Čaks rakstīja dzeju par Rīgu. Tāpēc lasīt ir svarīgi.</span>',['Fakts nav izskaidrots un nav saistīts ar apgalvojumu','Nav apgalvojuma','Nav fakta','Ir par daudz faktu'],'Par Čaku minēts, bet nav pateikts, kā viņa dzeja attīsta iztēli.'),
mc('Kurš teikums labāk aizstāj frāzi "kopsavilkumā es gribu teikt"?',['Noslēgumā var secināt, ka lasīšana palīdz saprast citus.','Kopsavilkumā lasīšana padara dzīvot vērtu.','Beigu beigās, manuprāt, manuprāt ir labi lasīt.','Nu, tas arī viss par lasīšanu.'],'"Noslēgumā" ir pareizais vārds, un teikumā ir secinājums.'),
r('Izdomā vienu argumentu tematam "Vai ir vērts kaut ko kolekcionēt?". Lieto visus četrus soļus.','Kolekcionēšana palīdz saglabāt kultūru. Krišjānis Barons sakārtoja tūkstošiem latviešu tautasdziesmu, un Dainu skapis 2001. gadā iekļauts UNESCO programmas "Pasaules atmiņa" reģistrā. Viena cilvēka rūpīgs darbs kļuva par bagātību visai tautai. Tas rāda, ka kolekcija var būt vērtīga arī citiem, ne tikai krājējam.',['Ir skaidrs apgalvojums','Ir precīzs fakts: kas, kas izdarīts vai nosaukums','Fakts ir izskaidrots','Beigās ir saite ar tematu'],80),
r('Uzraksti ievadu tematam "Es un pasaule" (3 vai 4 teikumi).','Katru dienu mēs uzzinām par notikumiem visā pasaulē, un dažreiz šķiet, ka viens cilvēks neko nevar mainīt. Tomēr pasauli veido tieši atsevišķu cilvēku izvēles. Es uzskatu, ka arī jaunietis var ietekmēt to, kas notiek viņam apkārt.',['Skaidrs, par ko ir temats','Pateikts, kāpēc tas ir svarīgs','Ir viens skaidrs viedoklis'],80),
r('Izveido savu faktu krājumu: 3 fakti, ko vari izmantot vairākiem tematiem. Katram uzraksti, ko tas pierāda.','1. Rainis, luga "Uguns un nakts": drosme un izvēle. 2. Baltijas ceļš 1989. gada 23. augustā: cilvēki kopā var mainīt vēsturi. 3. Arts Špīgelmans, komikss "Maus", Pulicera balva 1992. gadā: arī komikss var būt nopietna literatūra.',['Katram faktam ir autors, nosaukums vai datums','Pie katra fakta pateikts, ko tas pierāda','Fakti ir no dažādām jomām'],60),
r('Uzraksti pretēju viedokli un savu atbildi tematam "Vai komiksi ir īsta literatūra?".','Daļa cilvēku uzskata, ka komiksos ir par maz teksta, lai tie būtu literatūra. Tomēr stāstu veido ne tikai vārdu skaits, bet arī tēli, sižets un doma, un tas viss komiksos ir.',['Pretējais viedoklis pateikts godīgi','Ir tava atbilde uz to','Atbildē ir pamatojums'],60)
]}
],darbi:[{id:'lat1',nos:'Prakses darbs: sintakse un pieturzīmes',p:26,min:40,par:'Uzbūve līdzīga skolas darbam, teikumi citi.',u:[
{n:'Teikumu veidi',p:4,q:'<p>Nosaki veidu: vienkāršs, SST, SPT vai JST.</p><ol type="a"><li>Kad sākās vētra, zvejnieki atgriezās krastā.</li><li>Vējš pierima, un jūra kļuva mierīga.</li><li>Zvejnieki izvilka tīklus un sašķiroja zivis.</li><li>Viņi zināja, ka rīt būs labs laiks, un bērni gaidīja pastaigu.</li></ol>',a:'<p>Pa 1 punktam: a) SPT; b) SST; c) vienkāršs (vienlīdzīgi izteicēji); d) JST.</p>'},
{n:'Pieturzīmes',p:10,q:'<p>Pārraksti un saliec pieturzīmes.</p><ol type="a"><li>Grāmata kuru es lasu ir par ceļojumiem.</li><li>Pabeidzis darbu tētis izgāja pagalmā.</li><li>Jūrmala iecienīta kūrortpilsēta atrodas netālu no Rīgas.</li><li>Es manuprāt esmu gatavs.</li><li>Lietus mitējās un mēs devāmies tālāk.</li><li>Anna paņēma somu un izgāja no mājas.</li></ol>',a:'<p>Par katru pareizu pieturzīmi 1 punkts, f) par to, ka komata nav, 1 punkts. Kopā 10.<br>a) Grāmata<b>,</b> kuru es lasu<b>,</b> ir par ceļojumiem. (2)<br>b) Pabeidzis darbu<b>,</b> tētis izgāja pagalmā. (1)<br>c) Jūrmala<b>,</b> iecienīta kūrortpilsēta<b>,</b> atrodas netālu no Rīgas. (2)<br>d) Es<b>,</b> manuprāt<b>,</b> esmu gatavs. (2)<br>e) Lietus mitējās<b>,</b> un mēs devāmies tālāk. (1)<br>f) Anna paņēma somu un izgāja no mājas. (1)<br>Vēl 1 punkts, ja visi teikumi pārrakstīti bez pareizrakstības kļūdām.</p>'},
{n:'Shēmas',p:4,q:'<p>Izveido no daļām vienu SST un vienu SPT un uzzīmē shēmas: <b>skolēni klausījās; skolotāja lasīja stāstu</b>.</p>',a:'<p>SST: Skolotāja lasīja stāstu, un skolēni klausījās. Shēma: [ ], un [ ]. (teikums 1 p., shēma 1 p.)<br>SPT: Kad skolotāja lasīja stāstu, skolēni klausījās. Shēma: (kad ), [ ]. (teikums 1 p., shēma 1 p.)</p>'},
{n:'Teikumi pēc nosacījumiem',p:6,q:'<p>Uzraksti par ziemu: a) vienkāršu teikumu ar divdabja teicienu; b) SPT ar palīgteikumu teikuma vidū; c) teikumu ar iespraudumu.</p>',a:'<p>Katrs teikums 2 punkti: 1 par uzbūvi, 1 par pieturzīmēm un pareizrakstību. Piemēri:<br>a) Izgājis ārā, es ieraudzīju pirmo sniegu.<br>b) Kalns, no kura mēs braucam, ir ļoti stāvs.<br>c) Ziema, par laimi, šogad ir sniegota.</p>'},
{n:'Netiešā runa',p:2,q:'<p>Pārveido: Kārlis jautāja: "Kur ir mani cimdi?"</p>',a:'<p>Kārlis jautāja, kur ir viņa cimdi. (1 p. par uzbūvi un personu, 1 p. par pieturzīmēm)</p>'}
]}]};
})();
