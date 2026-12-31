(()=>{'use strict';
const S=window.SATURS,PL=window.PLANS,$=id=>document.getElementById(id),app=$('app');
const LIVE=location.hostname==='e-vanags.github.io';
const URL_='https://script.google.com/macros/s/AKfycbxSVhqW6a__LWo8cVhOEePsF1KS3d3Xyi89GxBELzh7eNY_WrHcOmCsmFP6L53wEZpE/exec',KEY='osqguzRevdOsbno_LOGaKGRf';
const DEV=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?'telefons':'dators';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=s=>{const d=document.createElement('div');d.innerHTML=String(s).replace(/<svg[\s\S]*?<\/svg>/g,' [grafiks] ').replace(/</g,' <');return d.textContent.replace(/\s+/g,' ').trim()};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- satura indekss ---------- */
const ITEM={},TOPIC={};
for(const [sid,s] of Object.entries(S))for(const t of s.temas){t.sid=sid;TOPIC[t.id]=t;t.items.forEach((it,i)=>{it.id=it.id||t.id+'.'+i;it.tid=t.id;ITEM[it.id]=it})}

/* ---------- stāvoklis ---------- */
const LS='toms_app',now=()=>Date.now();
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dayNo=(d=new Date())=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const today=()=>iso(new Date());
let raw={},st=load();
function blank(){return {it:{},done:{},pledge:null,pages:[0,0],tests:{},map:{},mk:{},tm:{},tb:{},bk:0}}
function load(){try{return Object.assign(blank(),JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){return blank()}}
function store(){try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}}
function save(){store();queue()}
const BIO=dayNo(new Date(2027,0,2)); /* bioloģija atgriežas 2. janvārī */
/* vecā bioloģijas rīka progress: box = {kartītes numurs: 0|1|2} */
function migrate(old){if(!old)return;if(old.pledge&&!st.pledge)st.pledge=old.pledge;
 const bio=S.bio?S.bio.temas.flatMap(t=>t.items).filter(x=>x.vecs!==undefined):[];
 for(const it of bio){const g=(old.box||{})[it.vecs];if(g!==undefined&&!st.it[it.id])st.it[it.id]=[g===2?1:0,Math.max(dayNo()+2,BIO),1,g]}}
function merge(o){if(!o)return;for(const [k,v] of Object.entries(o.it||{}))if(!st.it[k]||v[2]>st.it[k][2])st.it[k]=v;
 for(const [k,v] of Object.entries(o.done||{}))if(!st.done[k]||Math.abs(v)>Math.abs(st.done[k]))st.done[k]=v;
 for(const [k,v] of Object.entries(o.tests||{}))if(!st.tests[k]||v[1]>st.tests[k][1])st.tests[k]=v;
 for(const [k,v] of Object.entries(o.map||{})){const m=st.map[k]||[];st.map[k]=(v.length>m.length?v:m).map((x,i)=>Math.min(x,v[i]||x,m[i]||x))}
 for(const k of ['tm','tb'])for(const [d,v] of Object.entries(o[k]||{}))st[k][d]=Math.max(v,st[k][d]||0);
 for(const [k,v] of Object.entries(o.mk||{}))st.mk[k]=Math.max(v,st.mk[k]||0);
 if(o.pages&&o.pages[1]>st.pages[1])st.pages=o.pages;if(o.pledge&&!st.pledge)st.pledge=o.pledge}

/* ---------- sinhronizācija ---------- */
let ev=[],tm=null,busy=false;
const msg=t=>{$('sync').textContent=t};
function log(type,topic,q,v){ev.push({t:now(),type,topic,q:strip(q).slice(0,300),v:String(v).slice(0,type==='eseja'?20000:1500),dev:DEV})}
function queue(){if(!LIVE){msg('Priekšskatījums: progress glabājas tikai šeit');return}clearTimeout(tm);tm=setTimeout(push,1200);msg('Saglabā...')}
const known=it=>(st.it[it.id]||[0])[0]>=1;
function summary(){const topics={};let k=0,n=0;for(const s of Object.values(S))for(const t of s.temas){const a=t.items.filter(known).length;k+=a;n+=t.items.length;if(t.items.some(i=>st.it[i.id]))topics[s.nos+': '+t.nos]=[a,t.items.length]}
 for(const c of MAP){const e=st.map[c.n]||[];if(e.length)topics[`Kartē: ${c.n} (pēdējais aplītis ${dm(e[e.length-1])})`]=[e.length,3]}
 const plan={};PL.dienas.forEach(d=>{plan[d.d]=d.b.map(b=>b.nos)});
 return {known:k,total:n,topics,laiks:{sodien:mins(today()),gramata:Math.round((st.tb[today()]||0)/6e4),merkis:goal()},plan,done:Object.keys(st.done).filter(x=>st.done[x]>0).sort(),pages:st.pages[0],due:dueItems().length}}
async function get(){const r=await fetch(URL_+'?key='+encodeURIComponent(KEY));const j=await r.json();if(j.error)throw j.error;raw=j.state||{};migrate(raw);const c=raw.app||{},ci=c.it||{},cd=c.done||{};
 /* ja mākonī trūkst tā, kas ir šajā ierīcē (piemēram, vecā lapa to pārrakstījusi), nosūta vēlreiz */
 const lost=Object.keys(st.it).some(k=>st.it[k][2]>1&&(!ci[k]||ci[k][2]<st.it[k][2]))||Object.keys(st.done).some(k=>!cd[k]||Math.abs(cd[k])<Math.abs(st.done[k]))||Object.keys(st.map).some(k=>((c.map||{})[k]||[]).length<st.map[k].length)||Object.keys(st.mk).some(k=>((c.mk||{})[k]||0)<st.mk[k])||Object.keys(st.tm).some(k=>((c.tm||{})[k]||0)<st.tm[k]-6e4);
 merge(raw.app);store();if(lost&&!busy)queue()}
async function push(){if(busy){queue();return}busy=true;const e=ev.splice(0);
 try{await get();const state=Object.assign({},raw,{app:st,summary:summary(),saved:now()});
  const r=await fetch(URL_,{method:'POST',body:JSON.stringify({key:KEY,state,events:e})});const j=await r.json();if(!j.ok)throw 0;msg('Saglabāts mākonī')}
 catch(x){ev=e.concat(ev);msg('Nav savienojuma: saglabāts šajā ierīcē');clearTimeout(tm);tm=setTimeout(push,30000)}
 finally{busy=false}}

/* ---------- atkārtošana: pēc 2, 7, 21 un 45 dienām ---------- */
const GAP=[2,7,21,45],GN=['Nezināju','Daļēji','Zināju'];
function grade(it,g,q){const o=st.it[it.id]||[0,0,0,0],d=dayNo();let [l,due]=o;
 const again=o[3]===0&&o[2]&&iso(new Date(o[2]))===today();
 if(g===2){if(l===0||due<=d){l=Math.min(l+1,4);due=again?d+1:d+GAP[l-1]}}else if(g===1){l=Math.min(l,1);due=d+1}else{l=0;due=d+1}
 const rel=g===2&&(again||(o[4]&&o[2]&&iso(new Date(o[2]))===today()))?1:0;
 st.it[it.id]=[l,due,now(),g,rel];const t=TOPIC[it.tid];log('kartīte',S[t.sid].nos+': '+t.nos,q||it.q||it.s||it.id,GN[g]);save()}
const dueItems=()=>Object.keys(st.it).filter(id=>ITEM[id]&&st.it[id][1]<=dayNo()).map(id=>ITEM[id]);

/* ---------- zināšanu karte uz papīra: kura šūna un kurš aplītis ----------
 1. aplītis: 80 % uzdevumu pareizi bez palīdzības. 2.: atkal 80 %, vismaz 7 dienas pēc pirmā.
 3.: atkal 80 %, vismaz 21 dienu pēc pirmā un 14 dienas pēc otrā. st.map = {šūna:[laiks,...]}, st.mk = cik jau iekrāsots */
const LV='Latviešu valoda',FZ='Dabaszinātnes 1: fizika';
const MAP=[['Teikumu veidi un shēmas',LV,['lat.veidi']],['Komati saliktā teikumā',LV,['lat.kom']],['Savrupinājumi',LV,['lat.savr']],['Iespraudumi un uzruna',LV,['lat.iesp']],['Tiešā runa, pēdiņas',LV,['lat.runa']],['Argumenti ar faktiem',LV,['lat.pars']],
 ['Sildīšana un dzišana',FZ,['fiz.silt']],['Kušana un sacietēšana',FZ,['fiz.kus']],['Vārīšanās un kondensācija',FZ,['fiz.vir']],['Lietderība un degšana',FZ,['fiz.eta']],['Siltuma grafiki',FZ,['fiz.graf']],
 ['Maņu orgāni','Dabaszinātnes 3: bioloģija un pētniecība',S.bio?S.bio.temas.map(t=>t.id):[]]].map(([n,lapa,t])=>({n,lapa,t:t.filter(x=>TOPIC[x])})).filter(c=>c.t.length);
const tsDay=t=>dayNo(new Date(t)),dm=t=>{const d=new Date(t);return d.getDate()+'.'+(d.getMonth()+1)+'.'};
const dayDate=n=>{const d=new Date(n*864e5);return d.getUTCDate()+'. '+['janvāra','februāra','marta','aprīļa','maija','jūnija','jūlija','augusta','septembra','oktobra','novembra','decembra'][d.getUTCMonth()]};
const dayLoc=n=>{const d=new Date(n*864e5);return d.getUTCDate()+'. '+['janvārī','februārī','martā','aprīlī','maijā','jūnijā','jūlijā','augustā','septembrī','oktobrī','novembrī','decembrī'][d.getUTCMonth()]};
/* pareizi bez palīdzības: tajā pašā dienā pēc kļūdas pārmācītais vēl neskaitās */
const solid=x=>x&&x[0]>=1&&x[3]===2&&!(x[4]===undefined?x[0]===1&&x[2]>1e12&&x[1]-tsDay(x[2])===1:x[4]);
function cell(c){const e=st.map[c.n]||[],n=e.length,its=c.t.flatMap(t=>TOPIC[t].items),need=Math.ceil(its.length*.8);
 const from=n===0?0:n===1?tsDay(e[0])+7:Math.max(tsDay(e[0])+21,tsDay(e[1]||0)+14);
 const ok=i=>solid(st.it[i.id])&&(n===0||tsDay(st.it[i.id][2])>=from);
 const good=its.filter(ok);return {n,need,from,have:good.length,left:Math.max(0,need-good.length),todo:its.filter(i=>!ok(i)),ts:good.map(i=>st.it[i.id][2]),seen:its.some(i=>st.it[i.id]),ready:n>0&&n<3&&dayNo()>=from}}
function award(){const nw=[];for(const c of MAP)for(let k=0;k<3;k++){const z=cell(c);if(z.n>=3||z.left)break;let t=z.ts.sort((a,b)=>a-b)[z.need-1];if(t<1e12)t=now();
  (st.map[c.n]=(st.map[c.n]||[]).slice()).push(t);nw.push([c,z.n+1]);log('karte',c.lapa,c.n,(z.n+1)+'. aplītis')}if(nw.length)save();return nw}
const dots=n=>`<svg class="dots" width="62" height="20" role="img" aria-label="${n} no 3 aplīšiem">${[0,1,2].map(i=>`<circle cx="${10+i*21}" cy="10" r="8" ${i<n?'class="f"':''}/>`).join('')}</svg>`;
const pend=()=>MAP.filter(c=>(st.map[c.n]||[]).length>(st.mk[c.n]||0));
const pendHtml=()=>{const p=pend();return p.length?`<div class="box map"><h3>Paņem karti un zīmuli</h3>${p.map(c=>{const n=st.map[c.n].length,m=st.mk[c.n]||0;return `<label class="chk"><input type="checkbox" data-mk="${esc(c.n)}"><span>${n-m>1?`Iekrāso ${m+1}. līdz ${n}. aplīti`:`Iekrāso ${n}. aplīti`} šūnā "${c.n}"${n===3?'. Visi trīs ir pilni, tāpēc iekrāso visu šūnu!':''}<br><span class="small mut" style="font-weight:400">Lapa: ${c.lapa}</span></span></label>`}).join('')}<p class="small mut">Atzīmē šeit, kad esi iekrāsojis.</p></div>`:''};
const bindPend=()=>app.querySelectorAll('[data-mk]').forEach(x=>x.onchange=()=>{const k=x.dataset.mk;st.mk[k]=x.checked?st.map[k].length:Math.max(0,st.map[k].length-1);save()});
const uzd=n=>n%10===1&&n%100!==11?n+' uzdevums':n+' uzdevumi';
function cellTxt(c){const z=cell(c);if(z.n>=3)return 'Visi trīs aplīši nopelnīti.';if(!z.n)return z.seen?`Līdz 1. aplītim vēl ${uzd(z.left)}.`:'Vēl nav sākts.';
 return z.ready?`Tagad vari nopelnīt ${z.n+1}. aplīti: vēl ${uzd(z.left)}.`:`${z.n+1}. aplīti varēs nopelnīt no ${dayDate(z.from)}.`}
const goBtn=c=>cell(c).ready?`<button data-cell="${esc(c.n)}">Nopelnīt ${cell(c).n+1}. aplīti</button>`:'';
const bindCell=back=>app.querySelectorAll('[data-cell]').forEach(b=>b.onclick=()=>{const c=MAP.find(x=>x.n===b.dataset.cell);start([],{items:shuffle(cell(c).todo).slice(0,30),title:'Karte: '+c.n,back})});

/* ---------- mācību laiks ----------
 Lietotnē skaita aktīvo laiku: starp divām darbībām ne vairāk par 5 minūtēm (tāpat kā vakara atskaitē).
 Darbu ar grāmatu Toms ieslēdz pats, viena reize ne garāka par 2 stundām.
 Mērķis: vidējais laiks pēdējās 7 mācību dienās (vismaz 10 min), noapaļots līdz 5 min. */
const SEED={'2026-12-19':34,'2026-12-20':4,'2026-12-21':20,'2026-12-22':30,'2026-12-23':17,'2026-12-25':53,'2026-12-26':65,'2026-12-27':61,'2026-12-28':94};
for(const [d,m] of Object.entries(SEED))if(!(st.tm[d]>0))st.tm[d]=m*6e4;
const mins=d=>Math.round(((st.tm[d]||0)+(d===today()&&st.bk?Math.min(now()-st.bk,72e5):0))/6e4);
function goal(){const t=today(),ds=Object.keys(st.tm).filter(d=>d<t&&st.tm[d]>=6e5).sort().slice(-7);if(!ds.length)return 30;
 return Math.max(20,Math.round(ds.reduce((a,d)=>a+st.tm[d],0)/ds.length/6e4/5)*5)}
let last=0,tick=0;
function act(){const t=now();if(document.visibilityState==='visible'&&!st.bk&&last&&t-last<3e5){const d=iso(new Date(t));st.tm[d]=(st.tm[d]||0)+(t-last);store();if(t-tick>6e4){tick=t;queue()}}last=t}
['pointerdown','click','keydown','input'].forEach(e=>document.addEventListener(e,act,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')last=0});
function bookStop(){const d=today(),x=Math.min(now()-st.bk,72e5);st.tm[d]=(st.tm[d]||0)+x;st.tb[d]=(st.tb[d]||0)+x;st.bk=0;log('laiks','','Darbs ar grāmatu',Math.round(x/6e4)+' min');save()}
const tLine=()=>{const m=mins(today()),g=goal();return m>=g?`Šodien kopā ${m} min. Mērķis ${g} min ir sasniegts!`:`Šodien kopā ${m} min no ${g}. Vēl ${g-m} min.`};
const timeHtml=()=>{const m=mins(today()),g=goal();return `<div class="box"><h3>Šodienas laiks<span id="tmn">${m} no ${g} min</span></h3><div class="bar"><b id="tmb" style="width:${Math.min(100,m/g*100)}%"></b></div><p class="mut small">Mērķis ir tavs vidējais laiks pēdējās 7 mācību dienās. Lietotnē laiks skaitās pats. Ja mācies no grāmatas vai burtnīcas, ieslēdz pulksteni.</p><div class="row">${st.bk?`<button class="pri" id="bks">Beidzu ar grāmatu (<span id="bkm">${Math.round((now()-st.bk)/6e4)}</span> min)</button>`:'<button id="bkg">Sāku darbu ar grāmatu</button>'}<a class="btn" href="#beigas">Beidzu mācīties</a></div></div>`};
function bindTime(){const g=$('bkg');if(g)g.onclick=()=>{st.bk=now();last=0;log('laiks','','Darbs ar grāmatu','sākts');save();render()};const b=$('bks');if(b)b.onclick=()=>{bookStop();render()}}
setInterval(()=>{if(st.bk&&now()-st.bk>=72e5){bookStop();if(!ses)render();return}const m=$('bkm');if(m)m.textContent=Math.round((now()-st.bk)/6e4);const n=$('tmn');if(n){const x=mins(today()),g=goal();n.textContent=x+' no '+g+' min';$('tmb').style.width=Math.min(100,x/g*100)+'%'}},2e4);

/* ---------- sesija ---------- */
let ses=null;
function start(topics,opt={}){const d=dayNo();const due=shuffle(dueItems());
 let q;if(opt.items)q=opt.items;else if(opt.due)q=due.slice(0,30);else{const own=topics.flatMap(id=>TOPIC[id].items);const inT=new Set(own.map(i=>i.id));
  /* jau zināmo dod tikai tad, ja tam pienācis laiks vai ja šodien vēl nav pildīts */
  const isDue=i=>st.it[i.id]&&st.it[i.id][1]<=d,todayDone=i=>st.it[i.id]&&iso(new Date(st.it[i.id][2]))===today();
  const fresh=own.filter(i=>!known(i)||isDue(i)),old=shuffle(own.filter(i=>known(i)&&!isDue(i)&&!todayDone(i)));
  const base=topics.length>1?weave(topics.map(id=>fresh.filter(i=>i.tid===id))):fresh;
  q=due.filter(i=>!inT.has(i.id)).slice(0,opt.noDue?0:6).concat(base);if(q.length<8)q=q.concat(old.slice(0,Math.max(0,8-q.length)))}
 if(!q.length){rest(topics,opt);return}
 ses={q,n:0,r:[0,0,0],ids:new Set(),t0:now(),key:opt.key||null,back:opt.back||'#sodien',title:opt.title||topics.map(i=>TOPIC[i].nos).join(', ')};
 if(location.hash==='#sesija')render();else location.hash='#sesija'}
function rest(topics,opt){const its=topics.flatMap(id=>TOPIC[id].items).filter(i=>st.it[i.id]);const nx=its.length?Math.min(...its.map(i=>st.it[i.id][1])):0;
 const du=dueItems().length,o=Object.entries(TOPIC).filter(([id,t])=>t.items.some(i=>!known(i))).slice(0,3);
 app.innerHTML=`<h2>Šī tēma ir apgūta</h2><div class="box"><p>${topics.map(i=>TOPIC[i].nos).join(', ')}: visi uzdevumi ir zināmi${nx?`, un nākamā atkārtošana ir ${dayLoc(nx)}`:''}. Ja tos pašus uzdevumus pilda vēlreiz tajā pašā dienā, atmiņa vairs nenostiprinās.</p><p><b>Ko darīt tagad:</b></p><ol>${du?'<li>Atkārtošana: '+uzd(Math.min(30,du))+', kam pienācis laiks.</li>':''}${o.map(([id,t])=>`<li><a href="#tema/${id}" style="color:inherit">${t.nos}</a>: tur vēl ir ko apgūt.</li>`).join('')}<li>Šodienas plāna bloki un grāmata, ar ieslēgtu pulksteni.</li></ol><div class="row">${du?'<button class="pri" id="rdue">Atkārtot</button>':''}<a class="btn" href="${opt.back||'#sodien'}">Atpakaļ</a></div></div>`;
 const b=$('rdue');if(b)b.onclick=()=>start([],{due:1,title:'Atkārtošana'})}
function weave(g){const o=[];for(let i=0;g.some(a=>i<a.length);i++)for(const a of g)if(i<a.length)o.push(a[i]);return o}
function next(it,g){ses.r[g]++;ses.n++;ses.ids.add(it.tid);ses.q.shift();if(g===0)ses.q.splice(Math.min(4,ses.q.length),0,it);show()}
function show(){const it=ses.q[0];if(!it){finish();return}
 const t=TOPIC[it.tid],min=Math.floor((now()-ses.t0)/6e4);
 app.innerHTML=`<div class="row" style="justify-content:space-between;margin:0 0 12px"><span class="small mut">${esc(S[t.sid].nos)}: ${esc(t.nos)}. Izpildīti ${ses.n}, rindā ${ses.q.length}. ${min} min.</span><button id="stop">Beigt</button></div><div class="card" id="c"></div>`;
 $('stop').onclick=finish;KIND[it.t||'k']($('c'),it,g=>next(it,g));window.scrollTo(0,0)}
function finish(){const s=ses,tot=s.r[0]+s.r[1]+s.r[2],min=Math.max(1,Math.round((now()-s.t0)/6e4));ses=null;
 if(tot)log('sesija','',s.title,`${min} min, ${tot} uzdevumi`);save();award();const near=MAP.filter(c=>c.t.some(t=>s.ids.has(t)));
 app.innerHTML=`<h2>${tot?'Labi pastrādāts, Tom!':'Sesija beigta'}</h2><div class="box"><p>${tot} uzdevumi ${min} minūtēs.</p><p><span class="good">Zināju: ${s.r[2]}</span><br><span class="half">Daļēji: ${s.r[1]}</span><br><span class="bad">Nezināju: ${s.r[0]}</span></p><p><b>${tLine()}</b></p><p class="mut">Tas, kas neizdevās, parādīsies rīt. Tas, kas izdevās, pēc 2 dienām.</p>
 ${s.key&&!(st.done[s.key]>0)?'<button class="pri" id="mark">Bloks ir pabeigts</button> ':''}<button id="bk">Atpakaļ</button></div>${pendHtml()}${near.length?`<div class="box"><h3>Zināšanu karte</h3>${near.map(c=>`<div class="cell">${dots((st.map[c.n]||[]).length)}<span><b>${c.n}</b><br>${cellTxt(c)}</span></div>`).join('')}</div>`:''}`;bindPend();
 const m=$('mark');if(m)m.onclick=()=>{mark(s.key,true);location.hash=s.back};$('bk').onclick=()=>{location.hash=s.back}}
function mark(key,on){st.done[key]=on?now():-now();const [d,i]=key.split('#');const b=(PL.dienas.find(x=>x.d===d)||{b:[]}).b[+i];log('treniņš','',(b?b.nos:key),on?'izdarīts':'atcelts');save()}

/* ---------- uzdevumu veidi ---------- */
const cont=(el,g,done,txt)=>{const r=document.createElement('div');r.className='row';r.innerHTML='<button class="pri">Turpināt</button>';el.append(r);const b=r.firstChild;b.onclick=()=>done(g);b.focus({preventScroll:true})};
const KIND={
 k(el,it,done){el.innerHTML=`<div class="q">${it.q}</div><p class="mut">Pasaki atbildi skaļi vai uzraksti. Tikai tad skaties.</p><button class="pri" id="sh">Rādīt atbildi</button>`;
  $('sh').onclick=()=>{el.innerHTML=`<div class="q">${it.q}</div><div class="ans">${it.a}</div><div class="row"><button data-g="0">Nezināju</button><button data-g="1">Daļēji</button><button data-g="2">Zināju</button></div>`;
   el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{grade(it,+b.dataset.g);done(+b.dataset.g)})}},
 mc(el,it,done){const o=it.o.map((x,i)=>[x,i]);const l=it.fix?o:shuffle(o);
  el.innerHTML=`<div class="q">${it.q}</div><div class="opts">${l.map(([x,i])=>`<button data-i="${i}">${x}</button>`).join('')}</div>`;
  el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const ok=+b.dataset.i===it.p,g=ok?2:0;el.querySelectorAll('[data-i]').forEach(x=>{x.disabled=true;x.style.opacity=1;if(+x.dataset.i===it.p)x.classList.add('ok');else if(x===b)x.classList.add('no')});
   grade(it,g);el.insertAdjacentHTML('beforeend',`<div class="ans"><span class="${ok?'good':'bad'}">${ok?'Pareizi.':'Nav pareizi.'}</span> ${it.w||''}</div>`);cont(el,g,done)})},
 kom(el,it,done){const tok=it.s.split(' ').map(w=>w.endsWith('{,}')?[w.slice(0,-3),1]:[w,0]);const set=new Set();
  el.innerHTML=`${it.q?`<div class="q">${it.q}</div>`:''}<p class="mut">Pieskaries vietai starp vārdiem, kur vajag komatu. Ja komatu nevajag, uzreiz pārbaudi.</p><div class="kom">${tok.map(([w],i)=>esc(w)+(i<tok.length-1?`<button data-i="${i}" aria-label="Vieta pēc vārda ${esc(w)}"> </button>`:'')).join('')}</div><div class="row"><button class="pri" id="ck">Pārbaudīt</button></div>`;
  const bs=[...el.querySelectorAll('[data-i]')];bs.forEach(b=>b.onclick=()=>{const i=+b.dataset.i;set.has(i)?set.delete(i):set.add(i);b.textContent=set.has(i)?',':' ';b.classList.toggle('set',set.has(i))});
  $('ck').onclick=()=>{let e=0;bs.forEach(b=>{const i=+b.dataset.i,need=tok[i][1],has=set.has(i);b.disabled=true;b.style.opacity=1;b.classList.remove('set');if(need&&has)b.classList.add('right');else if(need){e++;b.textContent=',';b.classList.add('miss')}else if(has){e++;b.classList.add('wrong')}});
   const g=e===0?2:e===1?1:0;$('ck').parentNode.remove();grade(it,g,it.s.replace(/\{,\}/g,','));
   el.insertAdjacentHTML('beforeend',`<div class="ans"><span class="${['bad','half','good'][g]}">${e===0?'Viss pareizi.':e===1?'Viena kļūda.':e+' kļūdas.'}</span> ${e?'Dzeltens: komats trūka. Sarkans: komats lieks.':''}<p>${it.w}</p></div>`);cont(el,g,done)}},
 raksti(el,it,done){el.innerHTML=`<div class="q">${it.q}</div><textarea id="tx" aria-label="Tava atbilde" placeholder="Raksti pilnos teikumos"></textarea><div class="row"><button class="pri" id="ck">Salīdzināt ar paraugu</button><span class="bad" id="er"></span></div>`;
  $('ck').onclick=()=>{const v=$('tx').value.trim();if(v.length<(it.min||20)){$('er').textContent='Vispirms uzraksti savu atbildi.';return}const ts=v.split(/[.!?]+/).map(x=>x.trim().toLowerCase()).filter(x=>x.length>8);if(ts.length-new Set(ts).size>=2){$('er').textContent='Viens teikums atkārtojas vairākas reizes. Uzraksti katru teikumu savu.';return}
   log('skaidrojums',TOPIC[it.tid].nos,it.q,v);
   el.innerHTML=`<div class="q">${it.q}</div><p><b>Tava atbilde:</b><br>${esc(v).replace(/\n/g,'<br>')}</p><div class="ans"><b>Paraugs:</b><p>${it.m}</p></div><p><b>Atzīmē tikai to, kas tavā atbildē tiešām ir:</b></p>${it.c.map(x=>`<label class="chk"><input type="checkbox"><span>${x}</span></label>`).join('')}<div class="row"><button class="pri" id="ok">Gatavs</button></div>`;
   $('ok').onclick=()=>{const n=el.querySelectorAll('input:checked').length,g=n===it.c.length?2:n*2>=it.c.length?1:0;grade(it,g);done(g)}}},
 num(el,it,done){const v=it.gen(pick);let i=0,miss=0,shown=0;
  el.innerHTML=`<div class="q">${v.q}<span class="giv">${v.dati||''}</span></div><p class="mut small">Rēķini uz lapas vai ar kalkulatoru. Katru soli pārbaudi uzreiz.</p><div id="sp"></div>`;
  const sp=$('sp');const parse=s=>{s=s.replace(/\s/g,'').replace(',','.').replace(/[−–]/,'-');return /^-?\d+(\.\d+)?$/.test(s)?+s:NaN};
  const step=()=>{const s=v.s[i];if(!s){const g=shown*2>=v.s.length&&shown?0:(miss||shown)?1:2;grade(it,g,v.q);sp.insertAdjacentHTML('beforeend',`<div class="ans"><span class="${['bad','half','good'][g]}">${['Šis vēl jātrenē.','Gandrīz. Vienu vai vairākus soļus vajag nostiprināt.','Visi soļi pareizi ar pirmo reizi.'][g]}</span><p>${v.b||''}</p></div>`);cont(el,g,done);return}
   const d=document.createElement('div');d.className='step';let tries=0;sp.append(d);
   const good=(sh)=>{d.className='step '+(sh?'sh':'ok');d.innerHTML=`<p>${i+1}. ${s.j}</p><p><b>${s.o?s.o[s.p]:fmt(s.a)+' '+s.u}</b>${s.k?`<br><span class="mut">${s.k}</span>`:''}</p>`;i++;step()};
   if(s.o){d.innerHTML=`<p>${i+1}. ${s.j}</p><div class="opts">${shuffle(s.o.map((x,k)=>[x,k])).map(([x,k])=>`<button data-k="${k}">${x}</button>`).join('')}</div><p class="bad er" role="status"></p>`;
    d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if(+b.dataset.k===s.p)good();else{tries++;miss++;b.disabled=true;b.classList.add('no');d.querySelector('.er').textContent=s.h||'Nē, pamēģini vēlreiz.'}})}
   else{d.innerHTML=`<p>${i+1}. ${s.j}</p><form class="row"><input type="text" inputmode="decimal" autocomplete="off" aria-label="Atbilde"><span>${s.u}</span>${s.u==='°C'||s.z?'<button type="button" class="pm" aria-label="Mainīt zīmi">+/−</button>':''}<button>Pārbaudīt</button></form><p class="bad er" role="status"></p>`;
    const inp=d.querySelector('input');if(i)inp.focus({preventScroll:true});const pm=d.querySelector('.pm');if(pm)pm.onclick=()=>{inp.value=/^[-−]/.test(inp.value)?inp.value.slice(1):'−'+inp.value;inp.focus()};d.querySelector('form').onsubmit=e=>{e.preventDefault();const x=parse(inp.value),er=d.querySelector('.er');if(isNaN(x)){er.textContent='Ieraksti skaitli.';return}
     const tol=Math.max(Math.abs(s.a)*.02,1e-9);if(Math.abs(x-s.a)<=tol||(s.z&&Math.abs(Math.abs(x)-Math.abs(s.a))<=tol)){good();return}tries++;miss++;const sg=Math.abs(x+s.a)<=tol;
     const r=x/s.a;const pw=r>0&&Math.abs(Math.log10(r)-Math.round(Math.log10(r)))<.009&&Math.round(Math.log10(r))!==0;
     er.innerHTML=(sg?'Skaitlis pareizs, bet zīme nav. ':pw?'Cipari pareizi, bet mērvienība nav. Pārbaudi, vai atbilde ir '+s.u+'. ':'')+(s.h||'Pārbaudi aprēķinu.')+(tries>1?' <button type="button" class="rv">Parādīt šo soli</button>':'');
     const rv=d.querySelector('.rv');if(rv)rv.onclick=()=>{shown++;good(true)}}}};
  step()}
};
function fmt(x){const r=Math.abs(x)>=1000?Math.round(x):+x.toPrecision(4);let [a,b]=String(r).split('.');a=a.replace(/\B(?=(\d{3})+$)/g,'\u00a0');return (b?a+','+b:a).replace('-','−')}
window.fmt=fmt;

/* ---------- skati ---------- */
/* šodienas mērķi: vispirms tas, kas iepriekš neizdevās, tad šodienas jaunais */
const weakItems=()=>Object.keys(st.it).filter(id=>ITEM[id]&&!solid(st.it[id])).map(id=>ITEM[id]);
function goalsHtml(day){const w=weakItems(),by={};w.forEach(i=>{by[i.tid]=(by[i.tid]||0)+1});
 const tops=Object.entries(by).sort((a,b)=>b[1]-a[1]),nw=day&&day.b.length?day.b:[];
 if(!tops.length&&!nw.length)return '';
 return `<div class="box"><h3>Šodienas mērķi</h3>${tops.length?`<p><b>1. Vispirms nostiprini to, kas iepriekš neizdevās</b></p><ol>${tops.slice(0,4).map(([id,n])=>`<li>${TOPIC[id].nos}: ${uzd(n)}</li>`).join('')}${tops.length>4?`<li>un vēl ${tops.length-4} tēmās</li>`:''}</ol><div class="row"><button class="pri" id="weak">Sākt ar vājajām vietām (${Math.min(20,w.length)})</button></div>`:''}${nw.length?`<p><b>${tops.length?'2':'1'}. Šodienas jaunais</b></p><ol>${nw.map(b=>`<li>${b.nos}</li>`).join('')}</ol><p class="mut small">Bloki ir zemāk. Katrs sākas ar dažiem atkārtojumiem, tad nāk jaunais.</p>`:''}</div>`}
function bindGoals(){const b=$('weak');if(b)b.onclick=()=>{const w=shuffle(weakItems());start([],{items:weave(Object.values(w.reduce((o,i)=>{(o[i.tid]=o[i.tid]||[]).push(i);return o},{}))).slice(0,20),title:'Vājās vietas'})}}
const DN=['Svētdiena','Pirmdiena','Otrdiena','Trešdiena','Ceturtdiena','Piektdiena','Sestdiena'],MN=['janvāris','februāris','marts','aprīlis','maijs','jūnijs','jūlijs','augusts','septembris','oktobris','novembris','decembris'];
const dl=s=>{const [y,m,d]=s.split('-').map(Number);return `${DN[new Date(y,m-1,d).getDay()]}, ${d}. ${MN[m-1]}`};
function blocks(d){const day=PL.dienas.find(x=>x.d===d);if(!day)return '';
 if(!day.b.length)return `<div class="box"><h3>Brīva diena</h3><p>${day.t||'Atpūta arī ir daļa no plāna.'}</p></div>`;
 return day.b.map((b,i)=>{const k=d+'#'+i,ok=st.done[k]>0;return `<div class="box ${ok?'done':''}"><h3>${b.nos}<span>${b.min} min</span></h3><ol>${b.k.map(x=>`<li>${x}</li>`).join('')}</ol>${b.t?`<p class="small">Skaidrojumi: ${b.t.map(t=>`<a href="#tema/${t}" style="color:inherit">${TOPIC[t].nos}</a>`).join(', ')}</p>`:''}<div class="row">${/eseja/i.test(b.nos)?'<a class="btn pri" href="#eseja">Rakstīt eseju šeit</a>':''}${b.t?`<button class="${ok?'':'pri'}" data-st="${k}">Sākt</button>`:''}<label class="chk" style="margin:0"><input type="checkbox" data-dn="${k}" ${ok?'checked':''}> Izdarīts</label></div></div>`}).join('')}
function bindBlocks(back){app.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const [d,i]=b.dataset.st.split('#');const x=PL.dienas.find(z=>z.d===d).b[+i];start(x.t,{key:b.dataset.st,title:x.nos,back})});
 app.querySelectorAll('[data-dn]').forEach(c=>c.onchange=()=>{mark(c.dataset.dn,c.checked);render()})}
const pledgeHtml=()=>`<div class="pledge"><h3>Tom, šis ir tavs treniņš</h3><p>Šeit neviens neliek atzīmes. Grūtā sekunde, kad mēģini atcerēties pats, ir brīdis, kad atmiņa nostiprinās.</p><ul><li>Vispirms atceros pats, tikai tad skatos atbildi.</li><li>Vērtēju sevi godīgi: "Zināju" spiežu tikai tad, ja tiešām zināju.</li><li>Pirms atbildes izlasu jautājumu vēlreiz: ko tieši prasa?</li></ul><label><input type="checkbox" id="pl"> <span>Es apņemos ievērot šos noteikumus, jo daru to sev.</span></label></div>`;
const VIEW={
 sodien(){const t=today(),day=PL.dienas.find(x=>x.d===t),du=dueItems().length,first=PL.dienas[0].d,last=PL.dienas[PL.dienas.length-1].d;
  let h=st.pledge?'':pledgeHtml();h+=`<h2>${dl(t)}</h2>`+timeHtml();
  if(du)h+=`<div class="box"><h3>Atkārtošana<span>${Math.min(30,du)} uzdevumi</span></h3><p>Tas, kam šodien pienācis laiks, no visiem priekšmetiem kopā.</p><button id="due" class="${day&&day.b.length?'':'pri'}">Atkārtot</button></div>`;
  h+=goalsHtml(day);h+=pendHtml();const rd=MAP.filter(c=>cell(c).ready);if(rd.length)h+=`<div class="box"><h3>Kartei pienācis laiks</h3><p>Pārbaudi, vai vēl atceries.</p>${rd.map(c=>`<div class="cell">${dots(cell(c).n)}<span><b>${c.n}</b></span>${goBtn(c)}</div>`).join('')}</div>`;
  if(day)h+=blocks(t);else if(t<first)h+=`<div class="box"><p>Brīvdienu plāns sākas 19. decembrī. Ja gribi, vari jau tagad izmēģināt jebkuru tēmu.</p><a class="btn" href="#prieksmeti">Izvēlēties tēmu</a></div>`;
  else h+=`<div class="box"><p>Šai dienai plāna vēl nav. Izvēlies tēmu, kas progresā ir vājāka.</p><a class="btn" href="#progress">Skatīt progresu</a></div>`;
  if(t>=first&&t<=last)h+=`<div class="box"><h3>Grāmata<span>${st.pages[0]} no 240 lpp.</span></h3><div class="bar"><b style="width:${Math.min(100,st.pages[0]/2.4)}%"></b></div><p class="mut">Ar 15 lappusēm dienā 240 lappuses ir izlasītas 16 dienās.</p><form class="row" id="pg"><label>Esmu līdz lappusei <input type="number" min="0" max="600" id="pn" value="${st.pages[0]||''}"></label><button>Saglabāt</button></form></div>`;
  app.innerHTML=h;bindBlocks('#sodien');bindGoals();bindTime();bindPend();bindCell('#sodien');const p=$('pl');if(p)p.onchange=()=>{const d=new Date();st.pledge=`${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}.`;log('apņemšanās','','Apņemšanās','atzīmēta');save();render()};
  const d=$('due');if(d)d.onclick=()=>start([],{due:1,title:'Atkārtošana'});const g=$('pg');if(g)g.onsubmit=e=>{e.preventDefault();st.pages=[Math.max(0,+$('pn').value||0),now()];log('lasīšana','','Grāmata, lappuse',st.pages[0]);save();render()}},
 prieksmeti(){app.innerHTML=Object.entries(S).map(([sid,s])=>`<h2>${s.nos}</h2>${s.temas.map(t=>{const k=t.items.filter(known).length;return `<div class="box"><h3>${t.nos}<span>${k} no ${t.items.length}</span></h3><div class="bar"><b style="width:${k/t.items.length*100}%"></b></div><p>${t.par}</p><div class="row"><a class="btn" href="#tema/${t.id}">Skaidrojums</a><button data-go="${t.id}">Trenēt</button></div></div>`}).join('')}${(s.darbi||[]).map(d=>`<div class="box"><h3>${d.nos}<span>${d.p} punkti</span></h3><p>${d.par}</p><a class="btn" href="#darbs/${d.id}">Atvērt</a></div>`).join('')}`).join('<div style="height:20px"></div>')+`<div style="height:20px"></div><div class="box"><h3>Eseja vai pārspriedums tētim</h3><p>Uzraksti vai ielīmē savu darbu. Tētis to saņems vakara e-pastā un varēs novērtēt.</p><a class="btn" href="#eseja">Rakstīt</a></div><p class="mut">Matemātika un ķīmija šeit pievienosies janvārī. Līdz tam uzdevumi ir mācību grāmatā, bet plāns rāda, ko darīt.</p>`;
  app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>start([b.dataset.go],{noDue:1,back:'#prieksmeti'}))},
 tema(id){const t=TOPIC[id];if(!t){location.hash='#prieksmeti';return}app.innerHTML=`<p><a class="btn" href="#prieksmeti">Visas tēmas</a></p><div class="th"><h2>${t.nos}</h2>${t.teorija}</div><div class="row"><button class="pri" id="go">Trenēt šo tēmu</button></div>`;
  $('go').onclick=()=>start([id],{noDue:1,back:'#tema/'+id});if(t.pec)t.pec(app)},
 darbs(id){let d;for(const s of Object.values(S))d=d||(s.darbi||[]).find(x=>x.id===id);if(!d){location.hash='#prieksmeti';return}
  const sc=(st.tests[id]||[{}])[0];const sum=()=>Object.values(sc).reduce((a,b)=>a+b,0);
  app.innerHTML=`<p><a class="btn" href="#prieksmeti">Visas tēmas</a></p><h2>${d.nos}: ${d.p} punkti, ${d.min} minūtes</h2><p>Raksti uz papīra bez materiāliem. Tikai pēc tam atver paraugatbildi un ieliec sev punktus.</p>${d.u.map((u,i)=>`<div class="box"><h3>${i+1}. ${u.n}<span>${u.p} p.</span></h3>${u.q}<details data-m="${i}"><summary>Paraugatbilde</summary>${u.a}</details><label>Mani punkti <input type="number" min="0" max="${u.p}" step="0.5" data-s="${i}" value="${sc[i]??''}"></label></div>`).join('')}<h3 id="tot"></h3>`;
  const tot=()=>{$('tot').textContent=Object.keys(sc).length?`Kopā ${fmt(sum())} no ${d.p} (${Math.round(sum()/d.p*100)} %)`:''};tot();
  app.querySelectorAll('[data-s]').forEach(x=>x.onchange=()=>{const i=+x.dataset.s;if(x.value==='')delete sc[i];else{sc[i]=Math.min(d.u[i].p,Math.max(0,+x.value||0));x.value=sc[i]}st.tests[id]=[sc,now()];log('prakses darbs',d.nos,d.u[i].n,(sc[i]??'')+' / '+d.u[i].p);save();tot()})},
 plans(){const t=today();app.innerHTML=`<h2>Ziemassvētku brīvdienas</h2><p>Divi bloki dienā, katrs citā priekšmetā. Ja gribas vairāk, izvēlies vēl kādu tēmu cilnē "Priekšmeti". Ja kāda diena izkrīt, nekas netrūkst: turpini ar nākamo.</p>${PL.dienas.map(d=>{const n=d.b.filter((b,i)=>st.done[d.d+'#'+i]>0).length;return `<details ${d.d===t?'open':''}><summary>${dl(d.d)}: ${d.b.length?d.b.map(b=>b.nos).join('; '):'brīvs'}${d.b.length&&n===d.b.length?' <span class="good">(izdarīts)</span>':''}</summary>${blocks(d.d)}</details>`}).join('')}<h2 style="margin-top:34px">Pēc brīvdienām</h2><div class="scroll th"><table><tbody>${PL.talak.map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div><details><summary>Kāpēc tieši tā</summary><p>Pārlasot rodas sajūta "es to zinu", bet darbā teksta priekšā nav. Tāpēc šeit vispirms jāatceras pašam (Roediger & Karpicke, 2006). Īsi treniņi dažādās dienās dod vairāk nekā viens garš (Cepeda et al., 2006), un jaukti uzdevumi palīdz izvēlēties pareizo paņēmienu (Rohrer et al., 2020).</p><div class="refs"><p>Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. <i>Psychological Bulletin, 132</i>(3), 354–380.</p><p>Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. <i>Psychological Science, 17</i>(3), 249–255.</p><p>Rohrer, D., Dedrick, R. F., Hartwig, M. K., & Cheung, C.-N. (2020). A randomized controlled trial of interleaved mathematics practice. <i>Journal of Educational Psychology, 112</i>(1), 40–52.</p></div></details>`;bindBlocks('#plans')},
 progress(){app.innerHTML=`<h2>Zināšanu karte</h2><p>Šos aplīšus esi nopelnījis. Tieši tos iekrāso savā kartē uz papīra.</p>${pendHtml()}<div class="box">${MAP.map(c=>`<div class="cell">${dots((st.map[c.n]||[]).length)}<span><b>${c.n}</b><br><span class="small">${cellTxt(c)}</span></span>${goBtn(c)}</div>`).join('')}</div><details><summary>Kā nopelna aplīšus</summary><p><b>1. aplītis:</b> vismaz 80 % tēmas uzdevumu izpildīti bez palīdzības. Ja kļūdījies un to pašu dienu izlaboji, uzdevums skaitīsies, kad izdosies arī citā dienā.</p><p><b>2. aplītis:</b> vismaz pēc 7 dienām atkal izdodas 80 %.</p><p><b>3. aplītis:</b> vismaz pēc 3 nedēļām atkal izdodas 80 %.</p><p>Pārējām kartes šūnām lietotnē uzdevumu vēl nav. Tām izrēķini 3 jaunus uzdevumus no grāmatas bez palīdzības. Ja visi pareizi, iekrāso aplīti un pieraksti datumu.</p></details><h2>Ko jau zini</h2><p>Uzdevums skaitās zināms, kad esi to izpildījis bez palīdzības. Ja atkārtojot aizmirsti, tas atgriežas treniņā.</p>${Object.entries(S).map(([sid,s])=>`<div class="box"><h3>${s.nos}</h3>${s.temas.map(t=>{const k=t.items.filter(known).length,n=t.items.length,tr=t.items.filter(i=>st.it[i.id]).length;return `<div style="margin:12px 0"><div class="row" style="margin:0;justify-content:space-between"><a href="#tema/${t.id}" style="color:inherit">${t.nos}</a><span class="${!tr?'mut':k/n>=.8?'good':k/n>=.5?'half':'bad'}">${!tr?'Vēl nav sākts':(k/n>=.8?'Stiprs':k/n>=.5?'Nestabils':'Jātrenē')+', '+k+' no '+n}</span></div><div class="bar"><b style="width:${k/n*100}%"></b></div></div>`}).join('')}</div>`).join('')}`;bindPend();bindCell('#progress')},
 beigas(){if(st.bk)bookStop();const t=today(),m=mins(t),g=goal(),b=Math.round((st.tb[t]||0)/6e4),nw=MAP.filter(c=>(st.map[c.n]||[]).some(x=>iso(new Date(x))===t));
  const wk=Object.keys(st.tm).filter(d=>d<=t&&d>iso(new Date(now()-7*864e5))).reduce((a,d)=>a+st.tm[d],0);
  log('laiks','','Beidza mācīties',m+' min (mērķis '+g+')');save();
  app.innerHTML=`<h2>${m>=g?'Mērķis sasniegts, Tom!':'Šodien padarīts'}</h2><div class="box"><p style="font-size:30px;font-weight:700;margin:.2em 0">${m} min</p><div class="bar"><b style="width:${Math.min(100,m/g*100)}%"></b></div><p>Mērķis bija ${g} min.${m<g?' Rīt turpināsi.':''}</p><p>Lietotnē ${m-b} min${b?', ar grāmatu '+b+' min':''}. Pēdējās 7 dienās kopā ${Math.round(wk/6e4)} min.</p>${nw.length?`<p>Šodien nopelnīti aplīši: ${nw.map(c=>c.n).join(', ')}.</p>`:''}<a class="btn" href="#sodien">Atpakaļ</a></div>${pendHtml()}`;bindPend()},
 eseja(){const dr=st.draft||{n:'',x:''};const wc=x=>(x.trim().match(/\S+/g)||[]).length;
  app.innerHTML=`<h2>Eseja tētim</h2><p>Raksti šeit vai ielīmē no cita faila. Uzrakstītais saglabājas, arī ja aizver lapu. Kad gatavs, spied "Nosūtīt tētim".</p><label>Temats<br><input type="text" id="en" style="width:100%" value="${esc(dr.n)}"></label><textarea id="ex" aria-label="Esejas teksts" style="min-height:340px" placeholder="Ievads, argumenti ar faktiem, nobeigums">${esc(dr.x)}</textarea><div class="row" style="justify-content:space-between"><span class="mut" id="ewc"></span><button class="pri" id="es">Nosūtīt tētim</button></div><p class="bad" id="eer" role="status"></p>${(st.sent||[]).length?`<h3>Jau nosūtīts</h3><ul>${st.sent.slice(-5).reverse().map(x=>`<li>${esc(x[1])}: ${x[2]} vārdi, ${dm(x[0])}</li>`).join('')}</ul>`:''}`;
  const n=$('en'),x=$('ex'),up=()=>{st.draft={n:n.value,x:x.value};store();$('ewc').textContent=wc(x.value)+' vārdi'};up();n.oninput=up;x.oninput=up;
  $('es').onclick=()=>{const w=wc(x.value);if(w<80){$('eer').textContent='Eseja vēl ir pārāk īsa: '+w+' vārdi.';return}
   log('eseja','Latviešu valoda',n.value.trim()||'Bez temata',x.value.trim());(st.sent=st.sent||[]).push([now(),n.value.trim()||'Bez temata',w]);st.draft=null;save();
   app.innerHTML=`<h2>Nosūtīts</h2><div class="box"><p>Tētis eseju (${w} vārdi) saņems vakara e-pastā.</p><a class="btn" href="#sodien">Atpakaļ</a></div>`}},
 sesija(){if(!ses){location.hash='#sodien';return}show()}
};
function render(){let [v,a]=(location.hash.slice(1)||'sodien').split('/');if(!VIEW[v])v='sodien';if(!st.pledge&&v!=='sodien'){location.hash='#sodien';return}
 if(v!=='sesija')ses=null;document.querySelectorAll('#nav a').forEach(x=>x.classList.toggle('on',x.getAttribute('href')==='#'+({tema:'prieksmeti',darbs:'prieksmeti',sesija:'sodien',beigas:'sodien',eseja:'prieksmeti'}[v]||v)));VIEW[v](a);window.scrollTo(0,0)}
addEventListener('hashchange',render);render();
if(LIVE){msg('Ielādē progresu...');get().then(()=>{msg('Progress ielādēts');if(!ses){award();render()}}).catch(()=>msg('Nav savienojuma: strādā šajā ierīcē'));
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!ses)get().then(()=>{if(!ses&&!app.querySelector('textarea,form:focus-within'))render()}).catch(()=>{})})}
else msg('Priekšskatījums: progress glabājas tikai šeit');
})();
