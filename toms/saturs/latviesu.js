(()=>{
const TV=['Vienkāršs teikums','Salikts sakārtots teikums (SST)','Salikts pakārtots teikums (SPT)','Jaukts salikts teikums (JST)'];
const v=(s,p,w)=>({t:'mc',fix:1,q:'Kāds teikums?<span class="giv">'+s+'</span>',o:TV,p,w});
const k=(s,w)=>({t:'kom',s,w});
const mc=(q,o,w,p=0)=>({t:'mc',q,o,p,w});
const r=(q,m,c,min)=>({t:'raksti',q,m,c,min});
window.SATURS=window.SATURS||{};
window.SATURS.lat={nos:'Latviešu valoda',temas:[
{id:'lat.veidi',nos:'Teikumu veidi un shēmas',par:'Vienkāršs, SST, SPT un JST. Sāc ar šo, jo no tā atkarīgi komati.',
teorija:`<h3>Trīs soļi</h3><ol><li><b>Atrodi gramatiskos centrus.</b> Gramatiskais centrs ir izteicējs kopā ar teikuma priekšmetu, ja tāds ir. Viens centrs: vienkāršs teikums. Divi vai vairāk: salikts.</li><li><b>Pārbaudi, kā daļas saistītas.</b> Vai kādai daļai var uzdot jautājumu no otras (ko? kāds? kad? kāpēc? ar kādu nosacījumu?)? Tad tā ir palīgteikums. Ja daļas ir līdzvērtīgas, teikums ir sakārtots.</li><li><b>Nosauc veidu.</b></li></ol>
<div class="scroll"><table><thead><tr><th>Veids</th><th>Pazīme</th><th>Shēma</th></tr></thead><tbody>
<tr><td><b>SST</b></td><td>Daļas ir līdzvērtīgas. Tās var saistīt ar „un”, „bet”, „vai”, „taču” vai bez saikļa.</td><td class="f">[ ], un [ ].</td></tr>
<tr><td><b>SPT</b></td><td>Viena daļa ir pakārtota otrai un atbild uz tās jautājumu. Bieži to ievada „ka”, „kad”, „kurš”, „kas”, „jo”, „ja”, „lai”, „kur”.</td><td class="f">[ ], (ka ).</td></tr>
<tr><td><b>JST</b></td><td>Ir gan līdzvērtīgas daļas, gan palīgteikums.</td><td class="f">[ ], (kad ), bet [ ].</td></tr></tbody></table></div>
<p>Kvadrātiekavas apzīmē neatkarīgu daļu, apaļās iekavas apzīmē palīgteikumu. Ja skolotāja lieto citus simbolus, lieto viņas.</p>
<p><b>Saiklis vien veidu nenosaka.</b> Vārds „un” var saistīt divas daļas vai tikai divus vārdus. Vārds „kad” var ievadīt palīgteikumu, bet var būt arī jautājums vienkāršā teikumā. Vienmēr pārbaudi, cik ir gramatisko centru un kā tie saistīti.</p>
<h3>Lamatas</h3><p><b>Vienlīdzīgi izteicēji:</b> „Toms paņēma grāmatu un sāka lasīt.” Vienam teikuma priekšmetam ir divi izteicēji. Centrs ir viens, tāpēc teikums ir vienkāršs.</p><p><b>Daļa bez teikuma priekšmeta:</b> „Es gribēju iet pastaigā, bet sāka līt.” Otrajā daļā nav teikuma priekšmeta, bet ir savs izteicējs „sāka līt”. Tā ir atsevišķa daļa.</p><p><b>Divdabja teiciens:</b> „Ieraudzījis suni, kaķis uzlēca kokā.” „Ieraudzījis” nav izteicējs, tāpēc arī šis ir vienkāršs teikums.</p><p><b>Vārds „tāpēc”:</b> „Autobuss kavējās, tāpēc mēs nokavējām sākumu.” Te abas daļas ir līdzvērtīgas. Palīgteikumu ievadītu „tāpēc ka” vai „jo”.</p>`,
items:[
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Vakarā pilsētā iedegās laternas.</span>',o:TV,p:0,w:'Viens gramatiskais centrs: laternas iedegās.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Saule rietēja, un putni apklusa.</span>',o:TV,p:1,w:'Divi centri: saule rietēja, putni apklusa. Daļas vieno „un”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Es zinu, ka rīt būs pārbaudes darbs.</span>',o:TV,p:2,w:'Ko es zinu? Uz šo jautājumu atbild palīgteikums „ka rīt būs pārbaudes darbs”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Toms paņēma komiksu un sāka lasīt.</span>',o:TV,p:0,w:'Teikuma priekšmets ir „Toms”. Tam ir divi vienlīdzīgi izteicēji – „paņēma” un „sāka lasīt”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Kad filma beidzās, skatītāji aplaudēja.</span>',o:TV,p:2,w:'Kad skatītāji aplaudēja? To pasaka palīgteikums „kad filma beidzās”, kas atrodas pirms virsteikuma.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Es gribēju iet pastaigā, bet sāka līt.</span>',o:TV,p:1,w:'Saiklis „bet” savieno divas neatkarīgas daļas. Otrajā daļā ir tikai izteicējs „sāka līt”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Ieraudzījis suni, kaķis uzlēca kokā.</span>',o:TV,p:0,w:'Izteicējs ir tikai viens: uzlēca. „Ieraudzījis suni” ir divdabja teiciens.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Kad satumsa, mēs iekūrām ugunskuru, bet Jānis paņēma ģitāru.</span>',o:TV,p:3,w:'Palīgteikums „kad satumsa” un divas sakārtotas daļas: mēs iekūrām, Jānis paņēma.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Grāmata, kuru tu man aizdevi, ir ļoti aizraujoša.</span>',o:TV,p:2,w:'Palīgteikums „kuru tu man aizdevi” precizē, par kuru grāmatu ir runa. Tas atrodas virsteikuma vidū.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Līst lietus, pūš auksts vējš.</span>',o:TV,p:1,w:'Divas vienlīdzīgas daļas bez saikļa.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Mājās valdīja klusums, jo visi jau gulēja.</span>',o:TV,p:2,w:'Kāpēc mājās valdīja klusums? Iemeslu paskaidro palīgteikums „jo visi jau gulēja”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Es nezinu, kur palika atslēgas, bet durvis ir vaļā.</span>',o:TV,p:3,w:'Daļai „es nezinu” pakārtots palīgteikums „kur palika atslēgas”. Saiklis „bet” ievada otru neatkarīgo daļu.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Skolēni izlasīja rakstu, pasvītroja svarīgākos teikumus un uzrakstīja kopsavilkumu.</span>',o:TV,p:0,w:'Vienam teikuma priekšmetam „skolēni” ir trīs vienlīdzīgi izteicēji – „izlasīja”, „pasvītroja” un „uzrakstīja”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Ja rīt būs labs laiks, mēs dosimies pārgājienā.</span>',o:TV,p:2,w:'Ar kādu nosacījumu mēs dosimies pārgājienā? To pasaka palīgteikums „ja rīt būs labs laiks”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Autobuss kavējās, tāpēc mēs nokavējām filmas sākumu.</span>',o:TV,p:1,w:'Abas daļas ir neatkarīgas. Vārds „tāpēc” otrajā daļā norāda uz kavēšanās sekām.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Viņa saprata, ka ir aizmirsusi lietussargu, un atgriezās mājās.</span>',o:TV,p:2,w:'Virsteikumā ir divi vienlīdzīgi izteicēji – „saprata” un „atgriezās”. Starp tiem ir palīgteikums „ka ir aizmirsusi lietussargu”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Māksliniece, strādādama pie gleznas, klausījās mūziku.</span>',o:TV,p:0,w:'Izteicējs ir „klausījās”. Vārdu grupa „strādādama pie gleznas” ir divdabja teiciens.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Es lasu komiksus, jo man patīk zīmējumi, bet māsa skatās filmas.</span>',o:TV,p:3,w:'Palīgteikums „jo man patīk zīmējumi” un sakārtota daļa „bet māsa skatās filmas”.'},
{t:'mc',q:'Kura shēma atbilst teikumam?<span class="giv">Kad nodārdēja pērkons, suns paslēpās zem gultas.</span>',o:['(kad ), [ ].','[ ], (kad ).','[ ], un [ ].','[ , (kad ), ].'],p:0,w:'Palīgteikums ir pirms virsteikuma.'},
{t:'mc',q:'Kura shēma atbilst teikumam?<span class="giv">Māja, kurā dzīvoja rakstnieks, tagad ir muzejs.</span>',o:['[ , (kurā ), ].','[ ], (kurā ).','(kurā ), [ ].','[ ], un [ ].'],p:0,w:'Palīgteikums ir virsteikuma vidū, tāpēc komats ir abās pusēs.'},
{t:'mc',q:'Kura shēma atbilst teikumam?<span class="giv">Es zināju, ka vilciens kavēsies, un mamma nolēma mani sagaidīt stacijā.</span>',o:['[ ], (ka ), un [ ].','[ ], un [ ].','[ ], (ka ).','(ka ), [ ], un [ ].'],p:0,w:'Tas ir jaukts salikts teikums: virsteikums, palīgteikums un vēl viena neatkarīga daļa.'},
{t:'raksti',q:'Uzraksti par brīvdienām divus teikumus! Vienam jābūt saliktam pakārtotam, otram – saliktam sakārtotam.',m:'SPT – Es priecājos, ka sākušās brīvdienas. SST – Brīvdienas ir sākušās, un mēs beidzot varam izgulēties.<p class="small">Pirmajā teikumā atrodi virsteikumu un palīgteikumu, otrajā – divas neatkarīgas daļas. Pārbaudi pieturzīmes.</p>',c:['SPT ir palīgteikums un virsteikums','SST ir divi gramatiskie centri, un daļas ir vienlīdzīgas','Komati ielikti abos teikumos']},
{t:'raksti',q:'Pārveido šo teikumu par saliktu pakārtotu teikumu!<span class="giv">Lietus dēļ mēs palikām mājās.</span>',m:'Mēs palikām mājās, jo lija lietus.<p class="small">Saglabā sākotnējo domu. Ar palīgteikumu paskaidro, kāpēc palikām mājās. Atdali to ar komatu.</p>',c:['Ir palīgteikums ar savu izteicēju','Saglabāta visa doma','Ielikts komats']},
{t:'raksti',q:'Pārveido šo teikumu par vienkāršu teikumu!<span class="giv">Kad beidzās stundas, skolēni devās uz bibliotēku.</span>',m:'Pēc stundām skolēni devās uz bibliotēku.<p class="small">Saglabā sākotnējo domu. Laiku izsaki ar vārdiem „pēc stundām” vai citādi, atstājot vienu gramatisko centru.</p>',c:['Palicis tikai viens gramatiskais centrs','Saglabāta visa doma']},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Rītos parkā skrien daudzi cilvēki.</span>',o:TV,p:0,w:'Teikumā ir viens gramatiskais centrs – „cilvēki skrien”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Pūta stiprs vējš, un koki locījās.</span>',o:TV,p:1,w:'Divi centri: vējš pūta, koki locījās. Daļas vieno „un”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Mēs nezinājām, kāpēc autobuss kavējas.</span>',o:TV,p:2,w:'Ko mēs nezinājām? Uz šo jautājumu atbild palīgteikums „kāpēc autobuss kavējas”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Brālis spēlē basketbolu, bet es dziedu korī.</span>',o:TV,p:1,w:'Divas vienlīdzīgas daļas, ko vieno „bet”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Ja tu pabeigsi darbu laikus, mēs varēsim aiziet uz kino.</span>',o:TV,p:2,w:'Palīgteikumā „ja tu pabeigsi darbu laikus” minēts nosacījums, ar kādu varēsim aiziet uz kino.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Pēc koncerta mēs ilgi runājām par dzirdēto.</span>',o:TV,p:0,w:'Viens gramatiskais centrs: mēs runājām.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Kad nokusa sniegs, upē cēlās ūdens līmenis, bet ezera krastus vēl klāja ledus.</span>',o:TV,p:3,w:'Palīgteikums „kad nokusa sniegs” norāda laiku. Saiklis „bet” savieno divas neatkarīgas daļas.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Vecmāmiņa adīja zeķes un klausījās radio.</span>',o:TV,p:0,w:'Teikuma priekšmetam „vecmāmiņa” ir divi vienlīdzīgi izteicēji – „adīja” un „klausījās”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Zēns, kurš sēdēja pie loga, visu laiku skatījās ārā.</span>',o:TV,p:2,w:'Palīgteikums „kurš sēdēja pie loga” precizē, par kuru zēnu ir runa.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Debesis satumsa, sāka līt.</span>',o:TV,p:1,w:'Divas vienlīdzīgas daļas bez saikļa.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Atgriezusies no ceļojuma, māsa rādīja fotogrāfijas.</span>',o:TV,p:0,w:'Izteicējs ir tikai „rādīja”. „Atgriezusies no ceļojuma” ir divdabja teiciens.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Es nopirku vēl vienu šī autora grāmatu, jo pirmā man ļoti patika.</span>',o:TV,p:2,w:'Kāpēc es nopirku vēl vienu grāmatu? Iemeslu paskaidro palīgteikums „jo pirmā man ļoti patika”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Skolotāja paskaidroja uzdevumu, un skolēni sāka strādāt.</span>',o:TV,p:1,w:'Saiklis „un” savieno divas daļas. To gramatiskie centri ir „skolotāja paskaidroja” un „skolēni sāka strādāt”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Tur, kur agrāk bija pļava, tagad uzcelta skola.</span>',o:TV,p:2,w:'Kur uzcelta skola? Palīgteikums „kur agrāk bija pļava” precizē vietu, uz kuru norāda vārds „tur”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Mēs gaidījām, kamēr lietus pāries, bet tas nebeidzās.</span>',o:TV,p:3,w:'Palīgteikums „kamēr lietus pāries” un sakārtota daļa „bet tas nebeidzās”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Pilsētā ir daudz parku un skvēru.</span>',o:TV,p:0,w:'Viens centrs. „Parku un skvēru” ir vienlīdzīgi locekļi, nevis divas daļas.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Kad biju mazs, man patika zīmēt, bet tagad es vairāk lasu.</span>',o:TV,p:3,w:'Palīgteikums „kad biju mazs” un divas sakārtotas daļas, ko vieno „bet”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Tēvs strādāja dārzā, māte gatavoja vakariņas, bērni spēlējās pagalmā.</span>',o:TV,p:1,w:'Trīs vienlīdzīgas daļas bez saikļiem.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Ziemā, kad dienas ir īsas, gribas vairāk gulēt.</span>',o:TV,p:2,w:'Palīgteikums „kad dienas ir īsas” precizē „ziemā”.'},
{t:'mc',fix:1,q:'Nosaki teikuma veidu pēc uzbūves!<span class="giv">Skatoties filmu, Anna aizmiga.</span>',o:TV,p:0,w:'Izteicējs ir tikai „aizmiga”. „Skatoties filmu” ir divdabja teiciens.'},
{t:'mc',q:'Kura shēma atbilst teikumam?<span class="giv">Es neatceros, kur noliku telefonu.</span>',o:['[ ], (kur ).','(kur ), [ ].','[ , (kur ), ].','[ ], un [ ].'],p:0,w:'Palīgteikums ir aiz virsteikuma.'},
{t:'mc',q:'Kura shēma atbilst teikumam?<span class="giv">Lija lietus, bet mēs tomēr devāmies pārgājienā.</span>',o:['[ ], bet [ ].','[ ], (bet ).','(bet ), [ ].','[ , bet , ].'],p:0,w:'Abas daļas ir neatkarīgas, tās vieno „bet”.'},
{t:'mc',q:'Kura shēma atbilst teikumam?<span class="giv">Kad satumsa, mēs atgriezāmies mājās, un pēc stundas sākās negaiss.</span>',o:['(kad ), [ ], un [ ].','[ ], (kad ), un [ ].','(kad ), [ ].','[ , (kad ), ], un [ ].'],p:0,w:'Palīgteikums „kad satumsa” norāda, kad atgriezāmies. Otrajā neatkarīgajā daļā norādīts cits laiks – „pēc stundas”.'}
]},
{id:'lat.kom',nos:'Komati vienkāršā un saliktā teikumā',par:'Komats starp daļām un ap palīgteikumu. Pieskaries vietai, kur vajag komatu.',
teorija:`<ol><li><b>Palīgteikumu atdala ar komatiem.</b> Ja tas ir vidū, komats vajadzīgs <b>abās pusēs</b>. Otro komatu aizmirst visbiežāk.</li><li><b>Starp saliktā teikuma daļām liek komatu</b>, arī pirms „un” un „vai”, ja tas savieno divas daļas ar saviem gramatiskajiem centriem.</li><li><b>Pirms viena „un” komatu neliek</b>, ja tas savieno tikai vienlīdzīgus teikuma locekļus, piemēram, divus izteicējus.</li></ol>
<h3>Ko pārbaudīt pirms „un”</h3><p>Nav vienas ātras pārbaudes, kas der vienmēr. Saskaitīt darītājus nepietiek. Pajautā: ko „un” savieno?</p>
<div class="scroll"><table><thead><tr><th>„Un” savieno</th><th>Piemērs</th><th>Komats?</th></tr></thead><tbody>
<tr><td>divas daļas ar diviem centriem</td><td>Saule rietēja, un jūra kļuva tumša.</td><td>jā</td></tr>
<tr><td>divus izteicējus vienam teikuma priekšmetam</td><td>Toms apsēdās un atvēra grāmatu.</td><td>nē</td></tr>
<tr><td>divas daļas, otrajai nav teikuma priekšmeta</td><td>Vējš pastiprinājās, un sāka snigt.</td><td>jā</td></tr>
<tr><td>izteicējus, bet pirms „un” beidzas palīgteikums</td><td>Es nesapratu, ko viņš grib, un pajautāju vēlreiz.</td><td>jā, tas noslēdz palīgteikumu</td></tr></tbody></table></div>
<p><b>Kopīgs teikuma loceklis:</b> ja abām daļām ir kopīgs vārds vai kopīgs palīgteikums, komatu pirms „un” neliek: Vakarā iedegas laternas un pilsēta kļūst klusāka.</p>`,
items:[
{t:'kom',s:'Es domāju{,} ka šī filma ir labāka par grāmatu.',w:'Palīgteikums sākas ar „ka”.'},
{t:'kom',s:'Saule rietēja{,} un jūra kļuva tumša.',w:'Saiklis „un” savieno divas neatkarīgas daļas. To gramatiskie centri ir „saule rietēja” un „jūra kļuva tumša”, tāpēc pirms „un” liec komatu.'},
{t:'kom',s:'Toms apsēdās pie galda un atvēra grāmatu.',w:'Saiklis „un” vienu reizi savieno divus vienlīdzīgus izteicējus. Komats nav vajadzīgs.'},
{t:'kom',s:'Filma{,} kuru mēs vakar skatījāmies{,} ieguva vairākas balvas.',w:'Palīgteikums ir vidū, tāpēc komats ir abās pusēs.'},
{t:'kom',s:'Kad zvans noskanēja{,} skolēni izskrēja pagalmā.',w:'Palīgteikums teikuma sākumā beidzas ar komatu.'},
{t:'kom',s:'Es gribēju piezvanīt{,} bet telefons bija izlādējies.',w:'Pirms „bet” komats vajadzīgs.'},
{t:'kom',s:'Cilvēki{,} kas daudz lasa{,} labāk raksta.',w:'Palīgteikums „kas daudz lasa” precizē, par kuriem cilvēkiem ir runa. Atdali to ar komatiem no abām pusēm.'},
{t:'kom',s:'Mēs pabeidzām darbu{,} un skolotāja mūs uzslavēja.',w:'Saiklis „un” savieno divas neatkarīgas daļas. To gramatiskie centri ir „mēs pabeidzām” un „skolotāja uzslavēja”, tāpēc pirms „un” liec komatu.'},
{t:'kom',s:'Māsa uzrakstīja eseju un aizsūtīja to skolotājai.',w:'Saiklis „un” vienu reizi savieno divus vienlīdzīgus izteicējus. Komats nav vajadzīgs.'},
{t:'kom',s:'Ja tu man palīdzēsi{,} es darbu pabeigšu ātrāk.',w:'Nosacījuma palīgteikums beidzas aiz vārda „palīdzēsi”.'},
{t:'kom',s:'Pilsēta{,} kurā es dzīvoju{,} atrodas pie upes{,} un vasarā tur ir daudz tūristu.',w:'Palīgteikums vidū prasa divus komatus. Trešais ir pirms „un”, jo tālāk ir cits centrs.'},
{t:'kom',s:'Viņš nesaprata{,} kāpēc visi smejas.',w:'Palīgteikums sākas ar „kāpēc”.'},
{t:'kom',s:'Suns rēja{,} durvis čīkstēja{,} bet neviens nenāca.',w:'Trīs sakārtotas daļas.'},
{t:'kom',s:'Es zinu{,} ka grāmata{,} kuru tu meklē{,} ir bibliotēkā.',w:'Pirms „ka” sākas pirmais palīgteikums. Tajā ir vēl viens palīgteikums „kuru tu meklē”, ko no abām pusēm atdala ar komatiem.'},
{t:'kom',s:'Komiksi man patīk{,} jo zīmējumi palīdz saprast stāstu.',w:'Palīgteikums sākas ar „jo”.'},
{t:'kom',s:'Vecmāmiņa izcepa pīrāgus un uzvārīja tēju.',w:'Saiklis „un” vienu reizi savieno divus vienlīdzīgus izteicējus. Komats nav vajadzīgs.'},
{t:'kom',s:'Lai labi nokārtotu eksāmenu{,} jāmācās katru nedēļu.',w:'Palīgteikums sākas ar „lai” un beidzas pirms „jāmācās”.'},
{t:'kom',s:'Tas{,} ko tu teici{,} mani pārsteidza.',w:'Pēc „tas” sākas palīgteikums. Komati abās pusēs.'},
{t:'kom',s:'Es nezināju{,} ka tu esi atbraucis.',w:'Palīgteikums sākas ar „ka”.'},
{t:'kom',s:'Vējš pastiprinājās{,} un sāka snigt.',w:'Otrajā daļā „sāka snigt” nav teikuma priekšmeta, tomēr tai ir savs gramatiskais centrs. Pirms „un” liec komatu.'},
{t:'kom',s:'Māsa nopirka maizi un aizgāja mājās.',w:'Saiklis „un” vienu reizi savieno divus vienlīdzīgus izteicējus. Komats nav vajadzīgs.'},
{t:'kom',s:'Grāmatas{,} ko tu ieteici{,} es izlasīju vienā nedēļā.',w:'Palīgteikums ir vidū, komati abās pusēs.'},
{t:'kom',s:'Ja būs labs laiks{,} mēs brauksim uz jūru.',w:'Palīgteikums sākumā beidzas ar komatu.'},
{t:'kom',s:'Viņš ilgi domāja{,} bet atbildi neatrada.',w:'Saiklis „bet” pretstata divus vienlīdzīgus izteicējus – „domāja” un „neatrada”. Pirms tā liec komatu.'},
{t:'kom',s:'Es palieku mājās{,} jo esmu saaukstējies.',w:'Palīgteikums sākas ar „jo”.'},
{t:'kom',s:'Pilsēta{,} kurā es dzīvoju{,} ir neliela.',w:'Palīgteikums „kurā es dzīvoju” paskaidro vārdu „pilsēta”. Atdali to ar komatiem no abām pusēm.'},
{t:'kom',s:'Kur viņš palika{,} neviens nezināja.',w:'Palīgteikums „kur viņš palika” atrodas pirms virsteikuma „neviens nezināja”.'},
{t:'kom',s:'Kaut gan bija auksts{,} bērni spēlējās ārā.',w:'Palīgteikums ar „kaut gan” beidzas ar komatu.'},
{t:'kom',s:'Mamma gatavoja vakariņas{,} un tētis klāja galdu.',w:'Saiklis „un” savieno divas neatkarīgas daļas. To gramatiskie centri ir „mamma gatavoja” un „tētis klāja”, tāpēc pirms „un” liec komatu.'},
{t:'kom',s:'Brālis lasa un raksta jau no piecu gadu vecuma.',w:'Saiklis „un” vienu reizi savieno divus vienlīdzīgus izteicējus. Komats nav vajadzīgs.'},
{t:'kom',s:'Es jautāju{,} kad sāksies koncerts.',w:'Palīgteikums sākas ar „kad”.'},
{t:'kom',s:'Kad beidza līt{,} mēs devāmies pastaigā{,} un pēc stundas atkal sāka līt.',w:'Pirmais komats noslēdz palīgteikumu „kad beidza līt”. Otrais atdala divas neatkarīgas daļas. Pastaiga sākās pēc lietus, bet lietus atsākās stundu vēlāk.'},
{t:'kom',s:'Zēns{,} kurš uzvarēja sacensībās{,} saņēma kausu.',w:'Palīgteikums ir vidū, komati abās pusēs.'},
{t:'kom',s:'Skolotāja lūdza{,} lai mēs runājam klusāk.',w:'Palīgteikums sākas ar „lai”.'},
{t:'kom',s:'Mēs gājām pa mežu un lasījām sēnes.',w:'Saiklis „un” vienu reizi savieno divus vienlīdzīgus izteicējus. Komats nav vajadzīgs.'},
{t:'kom',s:'Viss notika tā{,} kā biju iedomājies.',w:'Palīgteikums sākas ar „kā”.'},
{t:'kom',s:'Durvis atvērās{,} un istabā ienāca kaķis.',w:'Saiklis „un” savieno divas neatkarīgas daļas. To gramatiskie centri ir „durvis atvērās” un „kaķis ienāca”, tāpēc pirms „un” liec komatu.'},
{t:'kom',s:'Es nesapratu{,} ko viņš grib pateikt{,} un pajautāju vēlreiz.',w:'Palīgteikums „ko viņš grib pateikt” jānoslēdz ar komatu arī pirms „un”.'},
{t:'kom',s:'Ezers bija aizsalis{,} tāpēc varējām slidot.',w:'Pirmā daļa vēsta par ledus izveidošanos, otrā – par sekām. Komats atdala abas daļas.'},
{t:'kom',s:'Ceļš{,} pa kuru gājām{,} bija dubļains.',w:'Palīgteikums ar „pa kuru” ir vidū, komati abās pusēs.'},
{t:'kom',s:'Ja tu vēlies{,} es varu tev palīdzēt.',w:'Palīgteikums sākumā beidzas ar komatu.'},
{t:'kom',s:'Mēs sēdējām pie ugunskura un dziedājām dziesmas.',w:'Saiklis „un” vienu reizi savieno divus vienlīdzīgus izteicējus. Komats nav vajadzīgs.'},
{t:'kom',s:'Viņa smaidīja{,} kaut gan acīs bija asaras.',w:'Palīgteikums ar „kaut gan” aiz virsteikuma.'}
]},
{id:'lat.savr',nos:'Savrupinājumi un divdabja teiciens',par:'Apzīmētājs, pielikums, apstāklis un divdabja teiciens.',
teorija:`<p>Savrupinājums ir teikuma loceklis, ko izceļ ar balsi un atdala ar pieturzīmēm. Lai to atpazītu, pajautā, kuru vārdu tas paskaidro un kas ir tā galvenais vārds.</p>
<div class="scroll"><table><thead><tr><th>Veids</th><th>Kā pazīt</th><th>Piemērs</th></tr></thead><tbody>
<tr><td><b>Savrupināts apzīmētājs</b></td><td>raksturo lietvārdu, parasti stāv aiz tā</td><td>Ozoli, seni un kupli, auga parkā.</td></tr>
<tr><td><b>Savrupināts pielikums</b></td><td>vārdu grupa, kuras galvenais vārds ir lietvārds, citādi nosauc to pašu</td><td>Rīga, Latvijas galvaspilsēta, atrodas pie Daugavas.</td></tr>
<tr><td><b>Savrupināts apstāklis</b></td><td>precizē jau nosauktu vietu vai laiku</td><td>Tur, kalna galā, stāv baznīca.</td></tr>
<tr><td><b>Divdabja teiciens</b></td><td>divdabis kopā ar vārdiem, kas to paskaidro</td><td>Viesojoties Alūksnē, noteikti apskati pili.</td></tr></tbody></table></div>
<p>Ja savrupinājums ir vidū, pieturzīmes ir <b>abās pusēs</b>. Apzīmētāju, pielikumu un apstākli drīkst atdalīt arī ar domuzīmēm. Divdabja teicienu atdala ar komatiem, un tas var būt teikuma sākumā, vidū vai beigās.</p>
<p><b>Ne vienmēr savrupina:</b> apzīmētāju pirms lietvārda („Vecie koki stāvēja”), vārdu pie kopīga nosaukuma („Mans draugs Pēteris”), viena divdabja nozīmi, kas tieši raksturo darbību („Bērni smejoties skrēja”). Precizējošu apstākli dažkārt var arī neizcelt. Tas atkarīgs no tā, vai rakstītājs to grib izcelt.</p>`,
items:[
{t:'mc',q:'Nosaki savrupinājuma veidu!<span class="giv">Ventspils, sakopta ostas pilsēta, vasarā pulcē tūristus.</span>',o:['Savrupināts pielikums','Savrupināts apzīmētājs','Divdabja teiciens','Savrupināts apstāklis'],p:0,w:'Vārdu grupa „sakopta ostas pilsēta” citādi nosauc Ventspili. Šīs grupas galvenais vārds ir lietvārds „pilsēta”.'},
{t:'mc',q:'Nosaki savrupinājuma veidu!<span class="giv">Meitene, gudra un čakla, pabeidza darbu pirmā.</span>',o:['Savrupināts apzīmētājs','Savrupināts pielikums','Divdabja teiciens','Savrupināts apstāklis'],p:0,w:'Īpašības vārdi „gudra un čakla” stāv aiz lietvārda.'},
{t:'mc',q:'Nosaki savrupinājuma veidu!<span class="giv">Pārnācis no skolas, Andris uzreiz sēdās pie galda.</span>',o:['Divdabja teiciens','Savrupināts apzīmētājs','Savrupināts pielikums','Savrupināts apstāklis'],p:0,w:'Divdabis „pārnācis” un paskaidrojošie vārdi „no skolas”.'},
{t:'mc',q:'Nosaki savrupinājuma veidu!<span class="giv">Vakar, agri no rīta, uzsniga sniegs.</span>',o:['Savrupināts apstāklis','Savrupināts apzīmētājs','Savrupināts pielikums','Divdabja teiciens'],p:0,w:'„Agri no rīta” precizē laiku „vakar”.'},
{t:'mc',q:'Nosaki savrupinājuma veidu!<span class="giv">Dzejnieks Rainis, dzīvodams Šveicē, uzrakstīja vairākas lugas.</span>',o:['Divdabja teiciens','Savrupināts pielikums','Savrupināts apzīmētājs','Savrupināts apstāklis'],p:0,w:'Divdabis „dzīvodams” un paskaidrojošais vārds „Šveicē”.'},
{t:'mc',q:'Nosaki savrupinājuma veidu!<span class="giv">Tālumā, aiz upes, spīdēja gaisma.</span>',o:['Savrupināts apstāklis','Divdabja teiciens','Savrupināts pielikums','Savrupināts apzīmētājs'],p:0,w:'„Aiz upes” precizē vietu „tālumā”.'},
{t:'mc',q:'Vai apgalvojums ir patiess?<span class="giv">Teikumā „Rīga, Latvijas galvaspilsēta, atrodas pie Daugavas” savrupinātais pielikums ir pirms paskaidrojamā vārda.</span>',o:['Nav patiess','Ir patiess'],p:0,w:'Pielikums „Latvijas galvaspilsēta” ir aiz vārda „Rīga”, kuru tas paskaidro.'},
{t:'kom',s:'Mana māsa{,} mūzikas skolas audzēkne{,} spēlē vijoli.',w:'Pielikums „mūzikas skolas audzēkne” paskaidro, kas ir mana māsa. Atdali to ar komatiem no abām pusēm.'},
{t:'kom',s:'Viesojoties Siguldā{,} mēs apskatījām pilsdrupas.',w:'Divdabja teiciens teikuma sākumā.'},
{t:'kom',s:'Bērni{,} skaļi smiedamies{,} skrēja uz jūru.',w:'Vārds „skaļi” paskaidro divdabi „smiedamies”. Visu divdabja teicienu „skaļi smiedamies” atdala ar komatiem no abām pusēm.'},
{t:'kom',s:'Koki{,} kaili un tumši{,} stāvēja ceļa malā.',w:'Vienlīdzīgie apzīmētāji „kaili un tumši” atrodas aiz lietvārda, kuru tie raksturo. Abus kopā atdala ar komatiem.'},
{t:'kom',s:'Vecie koki stāvēja ceļa malā.',w:'Apzīmētājs „vecie” stāv pirms lietvārda, tāpēc nav savrupināts.'},
{t:'kom',s:'Vectēvs gāja lēnām{,} brīžiem apstādamies un atpūtinādams kājas.',w:'Divdabja teicienus „brīžiem apstādamies” un „atpūtinādams kājas” saista viens „un”. Komatu liec pirms pirmā teiciena.'},
{t:'kom',s:'Izlasījis pēdējo lappusi{,} viņš aizvēra grāmatu.',w:'Divdabja teiciens teikuma sākumā.'},
{t:'kom',s:'Kaķis{,} gulēdams uz palodzes{,} vēroja putnus.',w:'Divdabja teiciens teikuma vidū.'},
{t:'raksti',q:'Apvieno abus teikumus vienā vienkāršā teikumā! Lieto savrupinātu pielikumu!<span class="giv">Krišjānis Barons ir Dainu tēvs. Krišjānis Barons sakārtoja latviešu tautasdziesmas.</span>',m:'Krišjānis Barons, Dainu tēvs, sakārtoja latviešu tautasdziesmas.<p class="small">Pārbaudi, vai pielikums „Dainu tēvs” atrodas aiz vārda un uzvārda un ir atdalīts ar komatiem no abām pusēm.</p>',c:['Pielikums stāv uzreiz aiz vārda, ko paskaidro','Pieturzīmes ir abās pusēs','Palicis viens izteicējs']},
{t:'raksti',q:'Aizstāj palīgteikumu ar divdabja teicienu!<span class="giv">Kad es atgriezos mājās, es ieraudzīju vēstuli.</span>',m:'Atgriezies mājās, es ieraudzīju vēstuli.<p class="small">Ja stāstītāja ir meitene, raksti „Atgriezusies mājās, es ieraudzīju vēstuli.” Abas darbības veic viena un tā pati persona. Aiz divdabja teiciena liec komatu.</p>',c:['Palīgteikums pārvērsts divdabja teicienā','Ielikts komats','Saglabāta visa doma']},
{t:'kom',s:'Rīga{,} Latvijas galvaspilsēta{,} atrodas pie Daugavas.',w:'Savrupināts pielikums: komati abās pusēs.'},
{t:'kom',s:'Puisis{,} noguris un izsalcis{,} beidzot atgriezās mājās.',w:'Vienlīdzīgie apzīmētāji „noguris un izsalcis” atrodas aiz lietvārda, kuru tie raksturo. Abus kopā atdala ar komatiem.'},
{t:'kom',s:'Izlasījusi vēstuli{,} Laura sāka raudāt.',w:'Divdabja teiciens teikuma sākumā.'},
{t:'kom',s:'Rīt{,} pēc stundām{,} mēs iesim uz bibliotēku.',w:'Šoreiz vārdi „pēc stundām” jāizceļ kā precizējums, tāpēc atdali tos ar komatiem no abām pusēm.',q:'Savrupini laiku precizējošos vārdus „pēc stundām” ar komatiem!'},
{t:'kom',s:'Suns{,} luncinādams asti{,} skrēja pretī saimniekam.',w:'Divdabja teiciens teikuma vidū.'},
{t:'kom',s:'Mans draugs Pēteris labi spēlē šahu.',w:'Vārds „Pēteris” norāda, par kuru draugu ir runa. Šeit „mans draugs Pēteris” veido vienotu nosaukumu.'},
{t:'kom',s:'Lejā{,} pie upes{,} auga vītoli.',w:'Šoreiz vārdi „pie upes” jāizceļ kā precizējums, tāpēc atdali tos ar komatiem no abām pusēm.',q:'Savrupini vietu precizējošos vārdus „pie upes” ar komatiem!'},
{t:'kom',s:'Krišjānis Valdemārs{,} viens no jaunlatviešu kustības vadītājiem{,} veicināja jūrskolu dibināšanu.',w:'Pielikums „viens no jaunlatviešu kustības vadītājiem” paskaidro, kas bija Krišjānis Valdemārs.'},
{t:'kom',s:'Atgriezušies no ekskursijas{,} skolēni stāstīja par redzēto.',w:'Divdabja teiciens teikuma sākumā.'},
{t:'kom',s:'Kaķis{,} melns un pūkains{,} gulēja uz palodzes.',w:'Vienlīdzīgie apzīmētāji „melns un pūkains” atrodas aiz lietvārda, kuru tie raksturo. Abus kopā atdala ar komatiem.'},
{t:'kom',s:'Lasot grāmatu{,} es nepamanīju{,} kā pagāja laiks.',w:'Pirmais komats noslēdz divdabja teicienu „lasot grāmatu”. Otrais atdala palīgteikumu „kā pagāja laiks”.'},
{t:'mc',q:'Nosaki savrupinājuma veidu!<span class="giv">Mana māsa, ārste, strādā slimnīcā.</span>',o:['Savrupināts pielikums','Savrupināts apzīmētājs','Divdabja teiciens','Savrupināts apstāklis'],p:0,w:'„Ārste” ir lietvārds, kas māsu nosauc citādi.'},
{t:'mc',q:'Nosaki savrupinājuma veidu!<span class="giv">Ceļš, šaurs un līkumains, veda kalnā.</span>',o:['Savrupināts apzīmētājs','Savrupināts pielikums','Divdabja teiciens','Savrupināts apstāklis'],p:0,w:'Īpašības vārdi „šaurs un līkumains” stāv aiz lietvārda.'},
{t:'mc',q:'Nosaki savrupinājuma veidu!<span class="giv">Ieejot klasē, skolēni sasveicinājās ar skolotāju.</span>',o:['Divdabja teiciens','Savrupināts apzīmētājs','Savrupināts pielikums','Savrupināts apstāklis'],p:0,w:'Divdabis „ieejot” un paskaidrojošais vārds „klasē”.'},
{t:'mc',q:'Nosaki savrupinājuma veidu!<span class="giv">Šovasar, jūlija beigās, mēs brauksim uz Itāliju.</span>',o:['Savrupināts apstāklis','Savrupināts apzīmētājs','Savrupināts pielikums','Divdabja teiciens'],p:0,w:'„Jūlija beigās” precizē laiku „šovasar”.'}
]},
{id:'lat.iesp',nos:'Iespraudumi, uzruna, izsauksmes vārdi, vienlīdzīgi locekļi',par:'Īsie komatu likumi vienkāršā teikumā.',
teorija:`<div class="scroll"><table><thead><tr><th>Kas</th><th>Likums</th><th>Piemērs</th></tr></thead><tbody>
<tr><td><b>Iespraudums</b></td><td>rāda runātāja attieksmi vai domas secību, teikums ir pilnīgs arī bez tā; atdala ar komatiem</td><td>Filma, manuprāt, ir par garu.</td></tr>
<tr><td><b>Uzruna</b></td><td>tas, pie kā vēršas; atdala vienmēr</td><td>Tom, atver logu!</td></tr>
<tr><td><b>Izsauksmes vārds „lūdzu”</b></td><td>lūgumā pirms pavēles izteiksmes atdala</td><td>Lūdzu, aizver logu!</td></tr>
<tr><td><b>Vienlīdzīgi locekļi bez saikļa</b></td><td>komats ir; pirms viena „un” nav</td><td>Pirku ābolus, plūmes un bumbierus.</td></tr>
<tr><td><b>gan ..., gan ...</b></td><td>komats pirms otrā „gan”</td><td>Patīk gan jūra, gan mežs.</td></tr>
<tr><td><b>Paskaidrojoša vārdu grupa</b></td><td>piemēram, tas ir, proti, it īpaši</td><td>Man patīk lasīt, īpaši vakaros.</td></tr>
<tr><td><b>Salīdzinājums</b></td><td>ar „kā” vai „nekā” bez izteicēja: komatu neliek</td><td>Sniegs balts kā cukurs.</td></tr></tbody></table></div>
<p><b>Viens vārds var būt dažāds.</b> „Lūdzu, aizver logu!” šeit „lūdzu” ir izsauksmes vārds, bet „Es lūdzu aizvērt logu.” tas ir darbības vārds, un komata nav. „Diemžēl koncerts ir atcelts.” šeit „diemžēl” ir partikula, un komata nav, bet „Par laimi, autobuss nebija aizbraucis.” komats ir. Tāpēc iegaumēt sarakstu nepietiek: pārbaudi, kādu lomu vārds teikumā spēlē.</p>
<p>Biežākie iespraudumi: manuprāt, protams, šķiet, iespējams, par laimi, pirmkārt, otrkārt, starp citu, bez šaubām.</p>
<p><b>Vispārinošais vārds:</b> pirms uzskaitījuma liek kolu. Plauktā bija viss: grāmatas, spēles un bildes.</p>`,
items:[
{t:'kom',s:'Šī grāmata{,} manuprāt{,} ir labākā visā sērijā.',w:'Iespraudums „manuprāt” izsaka runātāja viedokli. Atdali to ar komatiem no abām pusēm.'},
{t:'kom',s:'Diemžēl koncerts ir atcelts.',w:'Vārds „diemžēl” ir partikula. Aiz tās komatu neliek.'},
{t:'kom',s:'Tom{,} vai tu šodien lasīji?',w:'Uzruna teikuma sākumā.'},
{t:'kom',s:'Paldies{,} draugi{,} par palīdzību!',w:'Uzruna vidū, komati abās pusēs.'},
{t:'kom',s:'Somā bija burtnīca{,} pildspalva un lineāls.',w:'Ar komatiem atdali uzskaitījuma locekļus, starp kuriem nav saikļa. Pirms pēdējā, ko pievieno ar „un”, komatu neliec.'},
{t:'kom',s:'Man patīk gan lasīt{,} gan zīmēt.',w:'Komats pirms otrā „gan”.'},
{t:'kom',s:'Viņa runāja klusi{,} bet pārliecinoši.',w:'Pirms „bet” komats ir arī starp vienlīdzīgiem locekļiem.'},
{t:'kom',s:'Sniegs mirdzēja kā sudrabs.',w:'Salīdzinājumā ar „kā” nav izteicēja, komatu nevajag.'},
{t:'kom',s:'Par laimi{,} autobuss vēl nebija aizbraucis.',w:'Iespraudums teikuma sākumā.'},
{t:'kom',s:'Es krāju vecus komiksus{,} īpaši pirmos izdevumus.',w:'Paskaidrojoša vārdu grupa ar „īpaši”.'},
{t:'kom',s:'Bibliotēkā var aizņemties dažādu žanru romānus{,} piemēram{,} detektīvromānus un vēsturiskos romānus.',w:'Šeit vārds „piemēram” ievada piemēru uzskaitījumu. Atdali to ar komatiem no abām pusēm.'},
{t:'kom',s:'Ne vējš{,} ne lietus mūs neapturēja.',w:'Komats pirms otrā „ne”.'},
{t:'kom',s:'Tu{,} protams{,} zini atbildi.',w:'„Protams” ir iespraudums.'},
{t:'kom',s:'Viņš ir garāks nekā brālis.',w:'Salīdzinājumā bez izteicēja komatu nevajag.'},
{t:'mc',q:'Kurā teikumā pieturzīmes ir pareizas?',o:['Pārgājienam vajag šādas lietas: telti, guļammaisus un lukturi.','Pārgājienam vajag šādas lietas, telti, guļammaisus un lukturi.','Pārgājienam vajag šādas lietas: telti, guļammaisus, un lukturi.','Pārgājienam vajag šādas lietas telti, guļammaisus un lukturi.'],p:0,w:'Vārdi „šādas lietas” piesaka uzskaitījumu. Pirms tā liec kolu.'},
{t:'mc',q:'Kāpēc te ir komati?<span class="giv">Spēle, šķiet, sāksies vēlāk.</span>',o:['„Šķiet” ir iespraudums','„Šķiet” ir palīgteikums','„Šķiet” ir uzruna','Tie ir vienlīdzīgi teikuma locekļi'],p:0,w:'Vārds rāda runātāja attieksmi, un teikums ir pilnīgs arī bez tā.'},
{t:'mc',q:'Kāpēc te ir komats?<span class="giv">Anna, aizver durvis!</span>',o:['„Anna” ir uzruna','„Anna” ir iespraudums','„Anna” ir teikuma priekšmets salikta teikuma daļā','„Anna” ir savrupināts pielikums'],p:0,w:'Runātājs vēršas pie Annas.'},
{t:'kom',s:'Protams{,} es tev palīdzēšu.',w:'Iespraudums teikuma sākumā.'},
{t:'kom',s:'Viņš{,} šķiet{,} ir aizmirsis par tikšanos.',w:'„Šķiet” ir iespraudums teikuma vidū.'},
{t:'kom',s:'Anna{,} lūdzu{,} aizver logu!',w:'Aiz uzrunas „Anna” liec komatu. Arī aiz izsauksmes vārda „lūdzu” liec komatu, jo tam seko darbības vārds pavēles izteiksmē.'},
{t:'kom',s:'Mīļie vecāki{,} paldies par atbalstu!',w:'Uzruna teikuma sākumā.'},
{t:'kom',s:'Uz galda bija āboli{,} bumbieri{,} plūmes un vīnogas.',w:'Ar komatiem atdali uzskaitījuma locekļus, starp kuriem nav saikļa. Pirms pēdējā, ko pievieno ar „un”, komatu neliec.'},
{t:'kom',s:'Mēs braucām ne tikai uz Siguldu{,} bet arī uz Cēsīm.',w:'Pirms „bet arī” komats.'},
{t:'kom',s:'Laiks bija auksts{,} toties saulains.',w:'Pirms „toties” komats.'},
{t:'kom',s:'Pirmkārt{,} jāizlasa uzdevums.',w:'„Pirmkārt” ir iespraudums.'},
{t:'kom',s:'Tu{,} protams{,} to jau zini.',w:'„Protams” ir iespraudums teikuma vidū.'},
{t:'kom',s:'Klausies{,} Jāni{,} ko es tev teikšu!',w:'„Jāni” ir uzruna. Aiz tās sākas palīgteikums.'},
{t:'kom',s:'Man patīk gan vasara{,} gan ziema.',w:'Komats pirms otrā „gan”.'},
{t:'kom',s:'Viņš runāja ātri un skaļi.',w:'Divi vienlīdzīgi locekļi ar vienu „un”. Komatu nevajag.'},
{t:'kom',s:'Pēc stundām es devos nevis mājās{,} bet uz treniņu.',w:'Pirms divkāršā saikļa „nevis … bet” otrās daļas liec komatu.'},
{t:'kom',s:'Sveiks{,} Mārtiņ!',w:'Uzruna aiz sveiciena.'},
{t:'kom',s:'Bērni dziedāja{,} dejoja un spēlējās.',w:'Ar komatiem atdali uzskaitījuma locekļus, starp kuriem nav saikļa. Pirms pēdējā, ko pievieno ar „un”, komatu neliec.'},
{t:'kom',s:'Ārā bija ne vien auksti{,} bet arī vējaini.',w:'Pirms „bet arī” komats.'},
{t:'kom',s:'Dārzā auga gan rozes{,} gan tulpes{,} gan lilijas.',w:'Komats pirms katra nākamā „gan”.'},
{t:'kom',s:'Starp citu{,} rīt nebūs stundu.',w:'„Starp citu” ir iespraudums.'},
{t:'kom',s:'Dāmas un kungi{,} lūdzu{,} ieņemiet vietas!',w:'Aiz uzrunas „Dāmas un kungi” liec komatu. Arī aiz izsauksmes vārda „lūdzu” liec komatu, jo tam seko darbības vārds pavēles izteiksmē.'},
{t:'kom',s:'Diemžēl mēs nokavējām vilcienu.',w:'Vārds „diemžēl” ir partikula. Aiz tās komatu neliek.'}
]},
{id:'lat.runa',nos:'Tiešā un netiešā runa',par:'Pēdiņas, komati un pārveidošana.',
teorija:`<div class="scroll"><table><thead><tr><th>Vieta</th><th>Piemērs</th></tr></thead><tbody>
<tr><td>Piebilde pirms</td><td>Toms teica: „Es rīt lasīšu.”</td></tr>
<tr><td>Piebilde aiz</td><td>„Es rīt lasīšu,” teica Toms.</td></tr>
<tr><td>Jautājums</td><td>„Vai tu lasīsi?” jautāja Toms.</td></tr>
<tr><td>Izsaukums</td><td>„Lasi skaļāk!” iesaucās Toms.</td></tr>
<tr><td>Piebilde vidū</td><td>„Es lasīšu,” teica Toms, „bet tikai vakarā.”</td></tr></tbody></table></div>
<h3>Netiešā runa</h3><p>Kolu un pēdiņas aizstāj ar komatu un saikli. Stāstījumam: <b>ka</b>. Jautājumam: <b>vai</b> vai jautājuma vārds (kad, kur, kāpēc). Lūgumam vai pavēlei: <b>lai</b>. Jautājuma zīmi beigās neliek.</p>
<p><b>Personas maini pēc tā, kas atstāsta un kam bija teikts.</b> Ja runātājs runā par sevi, „es” kļūst par „viņš” vai „viņa”. Ja jautājums bija tev, „tu” kļūst par „es”. Ja tu biji viens no uzrunātajiem, „jūs” var kļūt par „mēs”. Līdzīgi ar laiku: „rīt” paliek, ja atstāsti tajā pašā dienā.</p>
<p>Darbības vārdu var lietot atstāstījuma izteiksmē: Toms teica, ka viņš rīt lasīšot. Drīkst arī: ka viņš rīt lasīs.</p>`,
items:[
{t:'mc',q:'Kurā variantā pieturzīmes lietotas pareizi?',o:['Skolotāja teica: „Atveriet grāmatas!”','Skolotāja teica, „Atveriet grāmatas!”','Skolotāja teica „Atveriet grāmatas!”','Skolotāja teica: Atveriet grāmatas!'],p:0,w:'Piebilde ir pirms tiešās runas, tāpēc kols un pēdiņas.'},
{t:'mc',q:'Kurā variantā pieturzīmes lietotas pareizi?',o:['„Es nākšu vēlāk,” sacīja brālis.','„Es nākšu vēlāk.” sacīja brālis.','„Es nākšu vēlāk”, Sacīja brālis.','„Es nākšu vēlāk” sacīja brālis.'],p:0,w:'Stāstījuma teikuma beigās pirms piebildes punkta vietā ir komats, un piebilde sākas ar mazo burtu.'},
{t:'mc',q:'Kurā variantā pieturzīmes lietotas pareizi?',o:['„Kur tu biji?” jautāja mamma.','„Kur tu biji?”, jautāja mamma.','„Kur tu biji,” jautāja mamma?','„Kur tu biji?” Jautāja mamma.'],p:0,w:'Pēc jautājuma zīmes komatu neliek, piebilde sākas ar mazo burtu.'},
{t:'mc',q:'Kurā variantā pieturzīmes lietotas pareizi?',o:['„Es palīdzēšu,” teica Anna, „bet tikai rīt.”','„Es palīdzēšu,” teica Anna. „bet tikai rīt.”','„Es palīdzēšu, teica Anna, bet tikai rīt.”','„Es palīdzēšu” teica Anna „bet tikai rīt.”'],p:0,w:'Piebilde ir viena teikuma vidū, tāpēc komati un turpinājums ar mazo burtu.'},
{t:'mc',q:'Iedomājies, ka šie vārdi adresēti tev! Kurā variantā teiktais pareizi pārveidots netiešajā runā?<span class="giv">Jānis jautāja: „Vai tu nāksi līdzi?”</span>',o:['Jānis jautāja, vai es nākšu līdzi.','Jānis jautāja, ka es nākšu līdzi.','Jānis jautāja, vai tu nāksi līdzi?','Jānis jautāja: vai es nākšu līdzi.'],p:0,w:'Tu atstāsti, ko Jānis tev jautāja, tāpēc „tu” kļūst par „es”. Jautājumu ievada „vai”. Visa teikuma beigās liec punktu.'},
{t:'mc',q:'Kuru saikli lieto netiešajā runā?<span class="giv">Treneris teica: „Skrieniet ātrāk!”</span>',o:['lai','ka','vai','jo'],p:0,w:'Treneris teica, lai skrienam ātrāk. Pavēli vai lūgumu ievada ar „lai”.'},
{t:'raksti',q:'Atstāsti Zanes teikto netiešajā runā tajā pašā dienā!<span class="giv">Zane teica: „Es rīt braukšu uz Rīgu.”</span>',m:'Zane teica, ka viņa rīt braukšot uz Rīgu.<p class="small">Stāstot par Zani tajā pašā dienā, saglabā vārdu „rīt”. Aiz „teica” liec komatu un lieto „ka”. Der gan „brauks”, gan „braukšot”.</p>',c:['Ir komats un saiklis "ka"','Persona nomainīta: es uz viņa','Pēdiņu vairs nav']},
{t:'raksti',q:'Iedomājies, ka šie vārdi adresēti tev un taviem klasesbiedriem! Pārveido tiešo runu netiešajā runā!<span class="giv">Skolotājs jautāja: „Kad jūs izlasījāt grāmatu?”</span>',m:'Skolotājs jautāja, kad mēs izlasījām grāmatu.<p class="small">Saglabā jautājuma vārdu „kad” un pirms tā liec komatu. Tā kā arī tu esi viens no uzrunātajiem, vari lietot „mēs”. Beigās liec punktu.</p>',c:['Ir komats un vārds "kad"','Persona nomainīta: jūs uz mēs (vai skolēni)','Beigās ir punkts, nevis jautājuma zīme']},
{t:'raksti',q:'Iedomājies, ka šie vārdi adresēti tev! Pārveido tiešo runu netiešajā runā!<span class="giv">Mamma lūdza: „Nopērc maizi!”</span>',m:'Mamma lūdza, lai es nopērku maizi.<p class="small">Lūgumu ievada saiklis „lai”. Pirms tā liec komatu. Atstāstījumu raksti bez pēdiņām un pabeidz ar punktu.</p>',c:['Ir komats un saiklis "lai"','Beigās ir punkts','Pēdiņu vairs nav']},
{t:'mc',q:'Kurā variantā pieturzīmes lietotas pareizi?',o:['Māsa jautāja: „Vai tu nāksi uz koncertu?”','Māsa jautāja, „Vai tu nāksi uz koncertu?”','Māsa jautāja: „vai tu nāksi uz koncertu”?','Māsa jautāja: Vai tu nāksi uz koncertu?'],p:0,w:'Piebilde priekšā: kols, pēdiņas, lielais burts, jautājuma zīme pēdiņās.'},
{t:'mc',q:'Kurā variantā pieturzīmes lietotas pareizi?',o:['„Cik ir pulkstenis?” pajautāja zēns.','„Cik ir pulkstenis”, pajautāja zēns?','„Cik ir pulkstenis?”, pajautāja zēns.','„Cik ir pulkstenis?” Pajautāja zēns.'],p:0,w:'Pēc jautājuma zīmes komatu neliek, piebilde sākas ar mazo burtu.'},
{t:'mc',q:'Kurā variantā pieturzīmes lietotas pareizi?',o:['„Nāc šurp!” sauca tēvs.','„Nāc šurp!”, sauca tēvs.','„Nāc šurp,” sauca tēvs!','„Nāc šurp!” Sauca tēvs.'],p:0,w:'Pēc izsaukuma zīmes komatu neliek, piebilde sākas ar mazo burtu.'},
{t:'mc',q:'Kurā variantā pieturzīmes lietotas pareizi?',o:['„Rīt,” teica skolotāja, „būs pārbaudes darbs.”','„Rīt” teica skolotāja „būs pārbaudes darbs.”','„Rīt”, teica skolotāja, „būs pārbaudes darbs.”','„Rīt, teica skolotāja, būs pārbaudes darbs.”'],p:0,w:'Piebilde ir viena teikuma vidū: komats pēdiņās, aiz piebildes komats, turpinājums ar mazo burtu.'},
{t:'mc',q:'Kurā variantā teiktais pareizi pārveidots netiešajā runā?<span class="giv">Mamma teica: „Es šodien strādāšu ilgāk.”</span>',o:['Mamma teica, ka viņa šodien strādāšot ilgāk.','Mamma teica, ka es šodien strādāšu ilgāk.','Mamma teica, vai viņa šodien strādās ilgāk.','Mamma teica: ka viņa šodien strādās ilgāk.'],p:0,w:'Mamma runā par sevi, tāpēc atstāstījumā „es” aizstāj ar „viņa”. Der arī forma „strādās”.'},
{t:'mc',q:'Iedomājies, ka šie vārdi adresēti tev! Kurā variantā teiktais pareizi pārveidots netiešajā runā?<span class="giv">Ārsts jautāja: „Kur jums sāp?”</span>',o:['Ārsts jautāja, kur man sāp.','Ārsts jautāja, kur jums sāp?','Ārsts jautāja, vai kur man sāp.','Ārsts jautāja: kur man sāp.'],p:0,w:'Jautājuma vārds „kur” paliek, bet jautājuma zīmes vairs nav.'},
{t:'mc',q:'Iedomājies, ka šie vārdi adresēti tev! Kurā variantā teiktais pareizi pārveidots netiešajā runā?<span class="giv">Draugs lūdza: „Aizdod man savu velosipēdu!”</span>',o:['Draugs lūdza, lai es aizdodu viņam savu velosipēdu.','Draugs lūdza, ka es aizdošu viņam savu velosipēdu.','Draugs lūdza, vai es aizdošu viņam savu velosipēdu.','Draugs lūdza: lai es aizdodu viņam savu velosipēdu.'],p:0,w:'Lūgumu ievada ar „lai”.'},
{t:'raksti',q:'Iedomājies, ka šie vārdi adresēti tev! Pārveido tiešo runu netiešajā runā!<span class="giv">Brālis jautāja: „Vai tu esi paēdis?”</span>',m:'Brālis jautāja, vai es esmu paēdis.<p class="small">Pirms „vai” liec komatu. Tu atstāsti sev uzdoto jautājumu, tāpēc „tu” kļūst par „es”. Teikumu pabeidz ar punktu.</p>',c:['Ir komats un saiklis "vai"','Persona nomainīta: tu uz es','Nav jautājuma zīmes un pēdiņu']},
{t:'raksti',q:'Pārveido netiešo runu tiešajā runā!<span class="giv">Skolotāja teica, lai mēs atveram burtnīcas.</span>',m:'Skolotāja teica: „Atveriet burtnīcas!”<p class="small">Aiz piebildes liec kolu. Tiešo runu sāc ar lielo burtu un liec pēdiņās. Izsaukuma zīmi raksti pirms beigu pēdiņām.</p>',c:['Kols pirms tiešās runas','Pēdiņas un lielais burts','Pavēles izteiksme un izsaukuma zīme']},
{t:'raksti',q:'Pārveido jautājumu netiešajā runā!<span class="giv">Pārdevēja jautāja: „Ko jūs vēlaties?”</span>',m:'Pārdevēja jautāja, ko mēs vēlamies.<p class="small">Ja pārdevēja pieklājīgi uzrunāja tikai tevi, der arī „Pārdevēja jautāja, ko es vēlos.” Pirms „ko” liec komatu, beigās – punktu.</p>',c:['Jautājuma vārds "ko" saglabāts','Persona nomainīta','Nav jautājuma zīmes un pēdiņu']}
]},
{id:'lat.pars',nos:'Pārspriedums un argumentācija',par:'Uzbūve, argumenti un fakti. Eksāmenā tas ir 30 punktu uzdevums.',
teorija:`<h3>Uzbūve: 4 vai 5 rindkopas, 250 līdz 300 vārdu</h3><ol><li><b>Ievads:</b> par ko ir temats, kāpēc tas svarīgs, tavs viedoklis vienā teikumā.</li><li><b>1. arguments</b> ar faktu un skaidrojumu.</li><li><b>2. arguments</b> ar citu faktu un skaidrojumu.</li><li><b>Pretējs viedoklis</b> un tava atbilde (nav obligāts, bet palīdz).</li><li><b>Nobeigums:</b> secinājums, nevis ievada atkārtojums.</li></ol>
<h3>Viens veids, kā veidot argumentu</h3><p><b>Apgalvojums → fakts → skaidrojums → saite ar tematu</b></p><p>Tas ir paņēmiens, nevis obligāts noteikums. Vērtētājs skatās, vai fakti ir izskaidroti un vai tie tiešām pamato tavu viedokli.</p><p>"Komiksi palīdz saprast nopietnas tēmas. Arta Špīgelmana komiksam "Maus", kas stāsta par holokaustu, 1992. gadā piešķīra Pulicera balvu. Tas rāda, ka arī zīmēts stāsts var runāt par smagu vēsturi. Tāpēc komiksu kolekcija nav tikai izklaide."</p>
<h3>Punkti eksāmenā</h3><div class="scroll"><table><tbody><tr><td>Temata atklāsme</td><td>5</td></tr><tr><td>Argumentēšana</td><td>5</td></tr><tr><td>Struktūra un apjoms</td><td>4</td></tr><tr><td>Vārdu krājums</td><td>4</td></tr><tr><td>Gramatika</td><td>4</td></tr><tr><td>Pareizrakstība</td><td>4</td></tr><tr><td>Pieturzīmes</td><td>4</td></tr></tbody></table></div>
<p>Augstākajam vērtējumam argumentēšanā vajag <b>2 vai 3 precīzus faktus</b> no kultūras, literatūras vai sabiedrības un savu pieredzi. Darbu, kas īsāks par 120 vārdiem, nevērtē.</p>
<p><b>Precīzs fakts</b> ir autors, nosaukums un notikums. „Daudzi slaveni cilvēki” nav fakts.</p>`,
items:[
{t:'k',q:'Kā četros soļos vari pamatot savu domu?',a:'Izsaki apgalvojumu. Mini konkrētu faktu. Paskaidro, kā tas pamato apgalvojumu. Parādi, kāds secinājums no tā izriet saistībā ar tematu.<p class="small">Tas ir viens no veidiem, kā plānot rindkopu. Pārbaudi, vai lasītājam ir saprotams, kāpēc izvēlējies tieši šo faktu.</p>'},
{t:'k',q:'Kāds ir 9. klases eksāmena pārsprieduma apjoms? Cik rindkopu un faktu paredz augstākā vērtējuma kritēriji?',a:'Raksti 250–300 vārdu. Sadali tekstu četrās vai piecās savstarpēji saistītās rindkopās. Izmanto divus vai trīs precīzus faktus par kultūru, literatūru vai nozīmīgām sabiedriskām norisēm. Paud savu attieksmi vai pastāsti par pieredzi.<p class="small">Katru rindkopu sāc ar atkāpi. Paskaidro, kā izvēlētie fakti pamato tavu viedokli. Kad darbs pabeigts, saskaiti vārdus un ieraksti to skaitu atbilžu lapā.</p>'},
{t:'k',q:'Kā vari sākt pārspriedumu?',a:'Iepazīstini lasītāju ar tematu, paskaidro, kāpēc tas tev šķiet svarīgs, un formulē savu viedokli.<p class="small">Pārbaudi, vai lasītājs jau pēc ievada var saprast, kuru domu tu pamatosi.</p>'},
{t:'k',q:'Ar ko nobeigums atšķiras no ievada?',a:'Ievadā piesaki domu, ko grasies pamatot. Nobeigumā formulē secinājumu, kas izriet no taviem argumentiem.<p class="small">Pārlasi nobeigumu. Vai tajā esi atbildējis uz sākumā izvirzīto jautājumu?</p>'},
{t:'mc',q:'Kurā teikumā minēts konkrēts, pārbaudāms fakts?',o:['1992. gadā grafiskais romāns „Maus” saņēma īpašo Pulicera balvu.','Daudzi komiksi ir ļoti slaveni.','Man patīk komiksi, jo tie ir interesanti.','Cilvēki vienmēr ir kaut ko krājuši.'],p:0,w:'Nosaukumu, gadu un apbalvojumu var pārbaudīt Pulicera balvas laureātu sarakstā.'},
{t:'mc',q:'Kāds ir šī argumenta galvenais trūkums?<span class="giv">Lasīšana attīsta iztēli. Aleksandrs Čaks rakstīja dzeju par Rīgu. Tāpēc lasīt ir svarīgi.</span>',o:['Trūkst skaidrojuma, kā minētais fakts pamato apgalvojumu.','Nav apgalvojuma','Nav fakta','Ir par daudz faktu'],p:0,w:'Lasītājs uzzina, par ko Čaks rakstīja, taču viņam joprojām nav skaidrs, kā dzejas lasīšana rosina iztēli.'},
{t:'mc',q:'Kurš secinājums vislabāk izriet no šī piemēra? Romānā divi draugi izstāsta, kā piedzīvojuši vienu un to pašu strīdu. Tikai pēc abu stāstu izlasīšanas es sapratu, kāpēc katrs jutās aizvainots.',o:['Lasot var iemācīties paraudzīties uz vienu un to pašu notikumu no cita cilvēka skatpunkta.','Nobeigumā gribu teikt, ka lasīšana ir svarīga.','Tāpēc visiem vajadzētu lasīt vairāk grāmatu.','Tātad katrā romānā ir vairāki galvenie varoņi.'],p:0,w:'Secinājums izriet no piemēra par varoņu atšķirīgo pieredzi.'},
{t:'raksti',q:'Uzraksti vienu argumentu par tematu „Vai ir vērts kaut ko kolekcionēt?” Izsaki apgalvojumu, mini faktu, paskaidro to un formulē secinājumu.',m:'Krājot tautasdziesmas, var saglabāt liecības par to, kā agrāk dzīvojuši cilvēki. Krišjānis Barons sakārtoja tūkstošiem tautasdziesmu, ko bija pierakstījuši daudzi vācēji. Salīdzinot dziesmas par kāzām, arī šodien varam uzzināt, kādas kāzu paražas bijušas dažādos Latvijas novados. Tāpēc, manuprāt, ir vērts krāt arī to, kas pašam šķiet ikdienišķs, jo nākamajām paaudzēm tas var palīdzēt izprast mūsu dzīvi.<p class="small">Atrodi apgalvojumu, faktu, skaidrojumu un atbildi uz temata jautājumu. Pārbaudi, vai katrs teikums palīdz pamatot tavu domu.</p>',c:['Ir skaidrs apgalvojums','Ir precīzs fakts: kas, kas izdarīts vai nosaukums','Fakts ir izskaidrots','Beigās ir saite ar tematu'],min:80},
{t:'raksti',q:'Uzraksti trīs vai četru teikumu ievadu pārspriedumam par tematu „Es un pasaule”!',m:'Kad ziņās redzu, cik daudz plastmasas atkritumu nonāk jūrā, reizēm šaubos, vai ir vērts salasīt dažas pudeles mūsu pludmalē. Taču arī tās pēc nākamās vētras var nonākt ūdenī. Manuprāt, viens no veidiem, kā varu ietekmēt pasauli, ir rūpēties par vietu, kur dzīvoju.<p class="small">Vai esi nosaucis konkrētu problēmu, parādījis, kā tā skar tevi, un paudis savu viedokli?</p>',c:['Skaidrs, par ko ir temats','Pateikts, kāpēc tas ir svarīgs','Ir viens skaidrs viedoklis'],min:80},
{t:'raksti',q:'Pieraksti trīs faktus, ko varētu izmantot dažādos pārspriedumos. Katram pievieno domu, ko ar šo faktu vari pamatot.',m:'1. 1989. gada 23. augustā Baltijas ceļa dalībnieki sadevās rokās no Tallinas caur Rīgu līdz Viļņai. Arī miermīlīga rīcība var paust politisku prasību. 2. 2001. gadā Dainu skapi iekļāva UNESCO programmas „Pasaules atmiņa” starptautiskajā reģistrā. Vienas tautas kultūras mantojums var būt nozīmīgs visai pasaulei. 3. Grafiskais romāns „Maus” 1992. gadā saņēma īpašo Pulicera balvu. Arī komikss var gūt starptautisku atzinību.<p class="small">Pārbaudi, vai var nošķirt faktu no tava secinājuma. Rakstot pārspriedumu, paskaidro arī saikni starp tiem.</p>',c:['Katram faktam ir autors, nosaukums vai datums','Pie katra fakta pateikts, ko tas pierāda','Fakti ir no dažādām jomām'],min:60},
{t:'raksti',q:'Vai komiksi ir īsta literatūra? Formulē savam viedoklim pretēju uzskatu un uzraksti pamatotu atbildi!',m:'Daži lasītāji uzskata, ka komiksos ir pārāk maz teksta, lai tos varētu saukt par literatūru. Manuprāt, svarīgāk ir tas, ko autors ar šiem vārdiem spēj pateikt. Piemēram, grafiskajā romānā „Maus” dēls iztaujā tēvu par holokaustā pārdzīvoto. Viņu sarunas lasītājam atklāj gan tēva pagātni, gan to, cik grūti abiem saprasties tagadnē.<p class="small">Vai lasītājs sapratīs abus viedokļus? Vai esi paskaidrojis, kā izvēlētais piemērs pamato tavējo?</p>',c:['Pretējais viedoklis pateikts godīgi','Ir tava atbilde uz to','Atbildē ir pamatojums'],min:60}
]}
],darbi:[{id:'lat1',nos:'Prakses darbs: sintakse un pieturzīmes',p:26,min:40,par:'Uzbūve līdzīga skolas darbam, teikumi citi.',u:[
{n:'Teikumu veidi',p:4,q:'<p>Nosaki veidu: vienkāršs, SST, SPT vai JST.</p><ol type="a"><li>Kad sākās vētra, zvejnieki atgriezās krastā.</li><li>Vējš pierima, un jūra kļuva mierīga.</li><li>Zvejnieki izvilka tīklus un sašķiroja zivis.</li><li>Viņi zināja, ka rīt būs labs laiks, un bērni gaidīja pastaigu.</li></ol>',a:'<p>Pa 1 punktam: a) SPT; b) SST; c) vienkāršs (vienlīdzīgi izteicēji); d) JST.</p>'},
{n:'Pieturzīmes',p:10,q:'<p>Pārraksti un saliec pieturzīmes.</p><ol type="a"><li>Grāmata kuru es lasu ir par ceļojumiem.</li><li>Pabeidzis darbu tētis izgāja pagalmā.</li><li>Jūrmala iecienīta kūrortpilsēta atrodas netālu no Rīgas.</li><li>Es manuprāt esmu gatavs.</li><li>Lietus mitējās un mēs devāmies tālāk.</li><li>Anna paņēma somu un izgāja no mājas.</li></ol>',a:'<p>Par katru pareizu pieturzīmi 1 punkts, f) par to, ka komata nav, 1 punkts. Kopā 10.<br>a) Grāmata<b>,</b> kuru es lasu<b>,</b> ir par ceļojumiem. (2)<br>b) Pabeidzis darbu<b>,</b> tētis izgāja pagalmā. (1)<br>c) Jūrmala<b>,</b> iecienīta kūrortpilsēta<b>,</b> atrodas netālu no Rīgas. (2)<br>d) Es<b>,</b> manuprāt<b>,</b> esmu gatavs. (2)<br>e) Lietus mitējās<b>,</b> un mēs devāmies tālāk. (1)<br>f) Anna paņēma somu un izgāja no mājas. (1)<br>Vēl 1 punkts, ja visi teikumi pārrakstīti bez pareizrakstības kļūdām.</p>'},
{n:'Shēmas',p:4,q:'<p>Izveido no daļām vienu SST un vienu SPT un uzzīmē shēmas: <b>skolēni klausījās; skolotāja lasīja stāstu</b>.</p>',a:'<p>SST: Skolotāja lasīja stāstu, un skolēni klausījās. Shēma: [ ], un [ ]. (teikums 1 p., shēma 1 p.)<br>SPT: Kad skolotāja lasīja stāstu, skolēni klausījās. Shēma: (kad ), [ ]. (teikums 1 p., shēma 1 p.)</p>'},
{n:'Teikumi pēc nosacījumiem',p:6,q:'<p>Uzraksti par ziemu: a) vienkāršu teikumu ar divdabja teicienu; b) SPT ar palīgteikumu teikuma vidū; c) teikumu ar iespraudumu.</p>',a:'<p>Katrs teikums 2 punkti: 1 par uzbūvi, 1 par pieturzīmēm un pareizrakstību. Piemēri:<br>a) Izgājis ārā, es ieraudzīju pirmo sniegu.<br>b) Kalns, no kura mēs braucam, ir ļoti stāvs.<br>c) Ziema, par laimi, šogad ir sniegota.</p>'},
{n:'Netiešā runa',p:2,q:'<p>Pārveido: Kārlis jautāja: "Kur ir mani cimdi?"</p>',a:'<p>Kārlis jautāja, kur ir viņa cimdi. (1 p. par uzbūvi un personu, 1 p. par pieturzīmēm)</p>'}
]}]};
})();
