(()=>{
const g=(nos,min,k)=>({nos,min,k});
const a=(nos,min,t,k)=>({nos,min,t,k});
window.PLANS={dienas:[
{d:'2026-12-19',b:[
 a('Latviešu valoda: teikumu veidi',50,['lat.veidi'],['Izlasi skaidrojumu "Teikumu veidi un shēmas".','Spied "Sākt" un trenējies, līdz rinda ir tukša vai pagājušas 40 minūtes.']),
 a('Fizika: kura formula vajadzīga',50,['fiz.formula','fiz.silt'],['Izlasi skaidrojumu "Kura formula vajadzīga".','Spied "Sākt". Pirms rēķini, pajautā: mainās temperatūra vai stāvoklis?'])]},
{d:'2026-12-20',b:[
 g('Matemātika: sin, cos, tg',50,['Grāmatā izrisini 4 teksta uzdevumus par sin, cos un tg.','Katram vispirms uzzīmē taisnleņķa trijstūri un paraksti, kas dots.','Pēc atbildes izlasi jautājumu vēlreiz: ko tieši prasīja?']),
 a('Latviešu valoda: komati saliktā teikumā',50,['lat.kom'],['Izlasi skaidrojumu.','Spied "Sākt". Pirms "un" pārbaudi, ko tas savieno: divas daļas ar saviem gramatiskajiem centriem vai tikai vienlīdzīgus locekļus.'])]},
{d:'2026-12-21',b:[
 a('Fizika: vārīšanās un kondensācija',50,['fiz.vir'],['Izlasi skaidrojumu. Šī ir vājākā vieta no pārbaudes darba.','Spied "Sākt". Katram uzdevumam vispirms uzraksti ceļu ar bultiņām.']),
 g('Matemātika: pierādījumi',50,['Izvēlies 2 pierādījumus par trijstūriem.','Pirms raksti, atbildi: kas jāpierāda, kura pazīme der, kuri fakti tai vajadzīgi?','Vienādiem trijstūriem vajag arī malu. Vienādi leņķi pierāda tikai līdzību.'])]},
{d:'2026-12-22',b:[
 a('Latviešu valoda: savrupinājumi',50,['lat.savr'],['Izlasi skaidrojumu un spied "Sākt".','Meklē abus galus: ja savrupinājums ir vidū, komati ir divi.']),
 g('Ķīmija: vienādojumi',50,['No grāmatas sastādi un izlīdzini 10 vienādojumus par metāliem.','Pēc katra saskaiti atomus abās pusēs.'])]},
{d:'2026-12-23',b:[
 a('Fizika: lietderības koeficients',50,['fiz.eta','fiz.kus'],['Izlasi skaidrojumu "Lietderības koeficients un degšana".','Pirms dali, pajautā: kurš siltums ir lietderīgais, kurš patērētais?']),
 g('Matemātika: trijstūra malas un laukums',50,['Grāmatā izrisini 4 teksta uzdevumus par nezināmo malu, perimetru vai laukumu.','Pārbaudi, vai atbilde ir saprātīga un vai ir mērvienība.'])]},
{d:'2026-12-24',b:[a('Latviešu valoda: iespraudumi un uzruna',45,['lat.iesp'],['Izlasi skaidrojumu un spied "Sākt".'])]},
{d:'2026-12-25',b:[],t:'Priecīgus Ziemassvētkus, Tom! Šodien tikai grāmata, ja gribas.'},
{d:'2026-12-26',b:[
 g('Ķīmija: aprēķini',50,['Izrisini 5 aprēķinu uzdevumus no grāmatas.','Katram uzraksti: dots, jāaprēķina, formula, atbilde ar mērvienību.']),
 a('Latviešu valoda: argumenti un fakti esejai',50,['lat.pars'],['Izlasi skaidrojumu un spied "Sākt".','Savāc 3 precīzus faktus esejai par komiksu kolekcionēšanu: autors, nosaukums, notikums.'])]},
{d:'2026-12-27',b:[
 g('Matemātika: sin, cos, tg un pierādījumi jaukti',50,['Pamīšus: viens uzdevums par sin, cos vai tg, viens pierādījums. Kopā 5.','Jaukta secība ir grūtāka, bet tieši tā būs eksāmenā.']),
 a('Fizika: paskaidro, kāpēc',50,['fiz.kapec','fiz.graf'],['Spied "Sākt". Skaidrojumus raksti pilnos teikumos: process, siltums, sekas.'])]},
{d:'2026-12-28',b:[
 g('Fizika: uzdevumu krājums',50,['Uzdevumu krājumā, 64. līdz 84. lappusē, izvēlies 5 uzdevumus par agregātstāvokļu maiņu.','Vismaz 3 no tiem par vārīšanos vai kondensāciju.','Ko nevari atrisināt, atzīmē un parādi tētim.']),
 a('Latviešu valoda: tiešā runa un komati jaukti',50,['lat.runa','lat.kom','lat.iesp'],['Spied "Sākt". Uzdevumi ir sajaukti, lai pašam jāizvēlas likums.'])]},
{d:'2026-12-29',b:[
 g('Matemātika: divi nezināmie un kopējais darbs',50,['Izrisini 4 teksta uzdevumus.','Sāc ar teikumu: "x ir ...". Otru lielumu izsaki ar x, piemēram, 66 − x.','Ievieto atbildi atpakaļ tekstā un pārbaudi.']),
 g('Ķīmija: vienādojumi',50,['10 vienādojumi no grāmatas, citi nekā 22. decembrī.'])]},
{d:'2026-12-30',b:[
 g('Latviešu valoda: eseja par komiksiem',50,['Uzraksti 250 vārdus par komiksu kolekcionēšanu: ievads, 2 argumenti ar faktiem, nobeigums.','Pēc tam pārlasi trīs reizes: domas, komati, atkārtojumi.','Iedod tētim, lai var novērtēt pēc eksāmena kritērijiem.']),
 a('Fizika: aprēķini jaukti',50,['fiz.vir','fiz.eta','fiz.kus'],['Spied "Sākt". Uzdevumi ir sajaukti, tāpēc formula jāizvēlas pašam.'])]},
{d:'2026-12-31',b:[
 a('Gada noslēgums: vājās vietas',40,['lat.runa','lat.pars','fiz.vir','fiz.graf'],['Šīs četras tēmas kartē pagaidām ir tikai ar vienu aplīti.','Spied "Sākt". Uzdevumi ir sajaukti, tāpēc katram vispirms pajautā sev: par ko šis ir?']),
 g('Grāmata līdz galam',30,['Atlikušas apmēram 35 lappuses. Ieslēdz pulksteni "Sāku darbu ar grāmatu".','Kad pabeidz, ieraksti 240 un pastāsti tētim, kā grāmata beidzās.'])],t:'Laimīgu Jauno gadu, Tom!'},
{d:'2027-01-01',b:[
 g('Ķīmija: aprēķini',50,['5 aprēķinu uzdevumi no grāmatas un uzdevumu krājuma.']),
 g('Fizika: prakses darbs',50,['Cilnē "Priekšmeti" atver fizikas prakses darbu. Izpildi to uz papīra 35 minūtēs.','Salīdzini ar paraugatbildēm un ieliec sev punktus.'])]},
{d:'2027-01-02',b:[
 g('Matemātika: vājās vietas',50,['Izvēlies 5 uzdevumus no tām tēmām, kas brīvdienās gāja visgrūtāk.','Tos pašus vairs neskaties: ņem līdzīgus, bet jaunus.']),
 a('Bioloģija: oža un sensorā sistēma',30,['bio.ozz','bio.sen'],['Uzzīmē sensorās sistēmas shēmu no galvas.','Tad spied "Sākt".'])]},
{d:'2027-01-03',b:[g('Gatavošanās skolai',30,['Sakārto somu un pārbaudi mājasdarbus.','Kopā ar tēti apskati cilni "Progress": kas ir stiprs un ko trenēt janvārī.'])]}
],talak:[
['Janvāris','1. semestra robi. Mēneša beigās 2026. gada eksāmenu darbi matemātikā un latviešu valodā.'],
['Februāris līdz marta vidum','Jaunās tēmas līdzi skolai. Robi turpinās.'],
['Marta vidus līdz aprīļa beigām','Svešvalodas darbs 6. aprīlī, mutvārdi latviešu valodā no 12. līdz 30. aprīlim.'],
['Maijs','Pilni darbi ar laiku. Latviešu valodas eksāmens 20. maijā, matemātikas 25. maijā.'],
['2. jūnijs','Dabaszinātņu eksāmens.']]};
})();
