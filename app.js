{
const $=i=>document.getElementById(i), KEY='wortschatz-v1', SIZE=15;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mixed=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Inhalte ---------- */
const WORDS=[], BY={}, KNOWN=new Set(REAL.split(/\s+/));
const know=t=>{const n=norm(t);KNOWN.add(n);for(const x of n.split(' '))KNOWN.add(x)};
function addWord(w){if(BY[w.de])return;WORDS.push(w);BY[w.de]=w;for(const e of w.en)know(e.t);for(const t of w.more)know(t)}
for(const [topic,txt] of Object.entries(RAW)) for(const l of txt.trim().split('\n')){
  const [de,hint,en]=l.split('|');
  addWord({de,hint,topic,level:1,more:[],en:en.split(';').map(x=>{const [t,n]=x.trim().split('=');return{t,n}})});
}
let full=false;
const loading=fetch('words.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(a=>{
  for(const [de,level,en,more] of a)addWord({de,hint:'',level,more:more?more.split(';'):[],en:en.split(';').map(t=>({t}))});full=true}).catch(()=>{});

const blocks=t=>t.trim().split(/^## /m).filter(b=>b.trim()).map(b=>{const l=b.trim().split('\n');return{head:l[0].split('|').map(x=>x.trim()),lines:l.slice(1)}});
const long=(de,p)=>({de,long:true,get en(){delete this.en;return this.en=[...new Set(expand(p))].map(t=>({t:tidy(t,de)}))}});
const REASONS=Object.fromEntries(blocks(WHY).map(b=>[b.head[0],b.lines.map(l=>l.split(' | '))]));
const LESSONS=blocks(GRAMMAR).map(({head:[group,name,sub],lines})=>{
  const L={group,name,sub,text:[],ex:[],q:[]};
  for(const l of lines){const p=l.slice(1).split('|').map(x=>x.trim());
    if(l[0]==='=')L.ex.push(p);
    else if(l[0]==='?')L.q.push({de:p[0],opts:p.slice(1,4),note:p[4],en:[{t:p[0].replace('___',p[1]==='–'?'':p[1]).replace(/\s+([.,!?])/g,'$1').replace(/^\s*[a-z]/,c=>c.trim().toUpperCase()).replace(/\s+/g,' ')}]});
    else if(l[0]==='!')L.q.push(long(p[0],p.slice(1).join('|')));
    else L.text.push(l)}
  const why=REASONS[name];L.q.filter(q=>q.opts).forEach((q,i)=>q.why=['',...(why?.[i]||[])]);
  return L});
const TOPICS=blocks(SENT).map(({head,lines})=>({name:head[0],group:head[1],q:lines.map(l=>{const [de,p]=l.split(' | ');return long(de,p)})}));
const TALKS=blocks(DIALOGS).map(({head:[name,sub,who,group],lines})=>{
  const turns=lines.map(l=>{const [a,b]=l.slice(2).split(' | ');return l[0]==='<'?{en:a,de:b}:{me:true,item:long(a,b)}});
  return{name,sub,who,group,turns,q:turns.filter(t=>t.me).map(t=>t.item)}});
const TEXTS=blocks(GAPS).map(({head:[name,group],lines})=>{
  const parts=lines[0].split(/\{([^}]+)\}/);
  return{name,group,parts,sol:parts.filter((x,i)=>i%2),extra:lines[1].slice(1).split(',').map(x=>x.trim()),de:lines[2].slice(1).trim()}});

/* ---------- Bereiche ---------- */
const SEC={
  g:{hash:'grammatik',title:'Grammatik',intro:'Erst die Regel, dann kurze Übungen.',items:LESSONS,next:'Nächste Lektion',one:'Lektion',many:'Lektionen'},
  l:{hash:'lueckentext',title:'Lückentext',intro:'Zieh die Wörter in die Lücken oder tippe sie an.',items:TEXTS,next:'Nächster Text',one:'Text',many:'Texte'},
  s:{hash:'saetze',title:'Sätze übersetzen',intro:'Lies den deutschen Satz und sag oder tippe ihn auf Englisch.',items:TOPICS,next:'Nächstes Thema',one:'Thema',many:'Themen'},
  d:{hash:'gespraeche',title:'Gespräche',intro:'Lies, was dein Gegenüber sagt, und antworte auf Englisch. Zum Anhören tippe auf den Lautsprecher.',items:TALKS,next:'Nächstes Gespräch',one:'Gespräch',many:'Gespräche'}};
const TASK={v:'Übersetze ins Englische',s:'Übersetze den Satz'};
// Runden ohne feste Einträge: v Vokabeln, c Verben
const free=k=>k==='v'||k==='c';

let S={stat:{},own:{},verb:{},vt:'mix',vs:'top',vl:'',round:null,typing:false,prog:{},level:'1',lv:'',hideDe:false};
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const prog=(k,id)=>S.prog[k+(SEC[k].items[id].name)]||{};
const nameOf=R=>R.k==='v'?'Vokabeln':R.k==='c'?'Verben':R.text?R.text.name:SEC[R.k].items[R.id].name;
const textOf=R=>R.text||TEXTS[R.id];
const setProg=(k,id,v)=>S.prog[k+(SEC[k].items[id].name)]=v;

/* ---------- Was sie schon kann ---------- */
const lv=w=>lvOf(S.stat[w.de]);
const chip=n=>`<i class="lv ${LV[n][0]}">${LV[n][1]}</i>`;
// Beim ersten Versuch richtig: eine Stufe weiter. Falsch: zwei zurück, nicht ganz auf Anfang.
const boxAfter=(de,good,T=S.stat)=>{const b=T[de]?.box||0;return good?Math.min(5,b+1):Math.max(0,b-2)};
function rate(de,good){S.stat[de]={box:boxAfter(de,good),t:Date.now(),...(good?{}:{bad:1})};mine=null}
const verbOf=key=>key.split('|')[0],rateVerb=(id,good)=>{S.verb[id]={box:boxAfter(id,good,S.verb),t:Date.now(),...(good?{}:{bad:1})}};
let mine=null; // Grundformen aller schon gewussten Wörter
function knownStems(){if(!mine){mine=new Set();for(const de in S.stat){const w=BY[de];if(w&&S.stat[de].box>0)for(const e of w.en)for(const x of stems(e.t))mine.add(x)}}return mine}
const textFor=(k,x)=>k==='l'?x.parts.join(''):k==='d'?x.turns.map(t=>t.me?t.item.en[0].t:t.en).join(' '):x.q.map(q=>q.en[0].t).join(' ');
const need=(k,x)=>x.need??=stems(textFor(k,x));
const share=set=>{const m=knownStems();let n=0;for(const x of set)if(m.has(x))n++;return set.size?n/set.size:1};
const open1=(k,i)=>{const p=prog(k,i);return p.best==null||p.best<p.n};
// Noch nicht geschaffte Einträge, die mit den meisten bekannten Wörtern zuerst
const best=(k,not=-1)=>SEC[k].items.map((x,i)=>i).filter(i=>i!==not&&open1(k,i)).map(i=>[share(need(k,SEC[k].items[i])),i]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).map(x=>x[1]);
// „Zeiten vertiefen“ gehört direkt hinter „Zeiten“
const GROUPS=[...new Set(['Zeiten','Zeiten vertiefen',...LESSONS.map(L=>L.group)])];
const inOrder=GROUPS.flatMap(g=>LESSONS.map((L,i)=>i).filter(i=>LESSONS[i].group===g));
const nextId=(k,id)=>{if(k==='g')return inOrder[inOrder.indexOf(id)+1]??null;{const b=best(k,id)[0];if(b!=null)return b}return id+1<SEC[k].items.length?id+1:null};

/* Lückentext aus den eigenen Wörtern: Sätze der App, in denen ein geübtes Wort vorkommt */
let PAIRS=null;
const deKey=s=>s.toLowerCase().replace(/^(der|die|das|sich) /,'').replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/[^a-zß ]/g,' ').trim();
function pairs(){if(PAIRS)return PAIRS;const seen=new Set(),out=[];
  const add=(en,de)=>{const n=en.split(' ').length;if(n<4||n>14||!/[.?!]$/.test(en)||seen.has(en))return;seen.add(en);out.push({en,de,key:' '+deKey(de)+' '})};
  for(const T of TOPICS)for(const q of T.q)add(q.en[0].t,q.de);
  for(const L of LESSONS)for(const [e,d] of L.ex)add(e,d);
  for(const D of TALKS)for(const t of D.turns)t.me?add(t.item.en[0].t,t.item.de):add(t.en,t.de);
  PAIRS={list:out,by:{}};out.forEach((p,i)=>{for(const m of p.en.matchAll(/[A-Za-z]+(?:'[a-z]+)?/g)){const w=m[0].toLowerCase();if(w.length>2&&m[0]===w&&!BASIC.has(w))(PAIRS.by[stem(w)]??=[]).push([i,m.index,m[0]])}});
  return PAIRS}
function spots(w){ // Stellen, an denen dieses Wort mit dieser Bedeutung steht
  const P=pairs(),k=deKey(w.de);if(k.length<3||k.includes(' '))return[];
  const root=k.length>5?k.replace(/(en|n)$/,'').slice(0,7):k.replace(/(en|n)$/,''),out=[];
  for(const e of w.en){const t=e.t.toLowerCase().replace(/^to /,'');if(!/^[a-z]{3,}$/.test(t)||BASIC.has(t))continue;
    for(const s of P.by[stem(t)]||[])if(P.list[s[0]].key.includes(' '+root))out.push(s)}
  return out}
function ownText(){
  const lastW=new Set(S.ownWords||[]),ws=mixed(Object.keys(S.stat).map(d=>BY[d]).filter(Boolean)).sort((a,b)=>lastW.has(a.de)-lastW.has(b.de)||lv(a)-lv(b)||S.stat[a.de].t-S.stat[b.de].t);
  const rows=[],used=new Set(),taken=[],same=(a,b)=>accepted(a).some(x=>accepted(b).some(y=>stem(norm(x))===stem(norm(y))));
  const lastT=new Set(S.ownLast||[]),spare=[];
  for(const w of ws){const all=mixed(spots(w));if(!all.length)continue;
    if(taken.some(o=>same(o,w)))continue;
    const hit=rows.length<5&&(all.find(s=>!used.has(s[0])&&!lastT.has(PAIRS.list[s[0]].en))||all.find(s=>!used.has(s[0])));
    if(!hit){spare.push(all[0][2].toLowerCase());taken.push(w);if(spare.length>1)break;continue}
    const p=PAIRS.list[hit[0]];used.add(hit[0]);taken.push(w);
    rows.push({de:p.de,w:w.de,a:p.en.slice(0,hit[1]),sol:hit[2],b:p.en.slice(hit[1]+hit[2].length)})}
  if(rows.length<5)return null;
  const parts=[];rows.forEach((r,i)=>{parts[2*i]=(parts[2*i]||'')+(i?' ':'')+r.a;parts[2*i+1]=r.sol;parts[2*i+2]=r.b});
  return{name:'Aus deinen Wörtern',rows,parts,sol:rows.map(r=>r.sol),extra:spare,de:''}}
function beginOwn(){const T=ownText();if(!T)return go('vokabeln');S.ownLast=T.rows.map(r=>r.a+r.sol+r.b);S.ownWords=T.rows.map(r=>r.w);
  S.round={k:'l',id:-1,text:T,tiles:mixed([...T.sol,...T.extra]),fill:T.sol.map(()=>null),mark:[],tries:0};save();enter()}

/* ---------- Antworten prüfen ---------- */
const accepted=w=>w.en.map(e=>e.t).concat(w.more||[],S.own[w.de]||[]);
const forms=w=>w.long?(w.forms??=w.en.map(e=>[normS(e.t),e.t])).concat((S.own[w.key||w.de]||[]).map(t=>[normS(t),t])):null;
function check(w,given,spoken){
  if(w.verb){const g=normS(given),own=(S.own[w.key]||[]).find(t=>normS(t)===g),hit=checkVerb(w,given,spoken)||own;return hit?{hit}:null}
  if(w.long){
    const g=normS(given),all=forms(w); if(!g)return null;
    let hit=all.find(f=>f[0]===g); if(hit)return{hit:hit[1]};
    // Statt des Beispielnamens darf man auch den eigenen Namen sagen
    hit=all.find(f=>/ (sabine|schmidt)\b/.test(f[0])&&new RegExp('^'+f[0].replace(/ (sabine|schmidt)/,' [a-z]+( [a-z]+)?')+'$').test(g));if(hit)return{hit:hit[1]};
    if(spoken){const e=ear(g);hit=all.find(f=>{const t=ear(f[0]);return t===e||t.split(' ').length>2&&e.endsWith(' '+t)})||all.find(f=>heardLine(e,ear(f[0])));return hit?{hit:hit[1]}:null}
    const a=g.split(' ');
    hit=all.find(f=>{const b=f[0].split(' ');let n=0;return a.length===b.length&&a.every((x,i)=>x===b[i]||(++n<3&&b[i].length>3&&!KNOWN.has(x)&&oneOff(b[i],x)))});
    return hit?{hit:hit[1],typo:true}:null;
  }
  const g=norm(given); if(!g)return null;
  const all=accepted(w);
  let hit=all.find(t=>norm(t)===g); if(hit)return{hit};
  if(spoken){hit=all.find(t=>(SAME[norm(t)]||[]).includes(g))||all.find(t=>heardWord(g,norm(t)));return hit?{hit}:null}
  if(!KNOWN.has(g)){hit=all.find(t=>norm(t).length>=5&&oneOff(norm(t),g));if(hit)return{hit,typo:true}}
  return null;
}
// Bei Sätzen die Lösung zeigen, die der eigenen Antwort am nächsten kommt
function nearest(w,given){
  if(!w.long||!given||w.verb)return w.en[0].t;
  const a=normS(given).split(' ');let best=w.en[0].t,min=1e9;
  for(const [f,t] of forms(w)){const b=f.split(' ');let row=b.map((_,i)=>i+1);
    a.forEach((x,i)=>{let d=i,l=i+1;row=row.map((u,j)=>{const v=Math.min(u+1,l+1,d+(x===b[j]?0:1));d=u;return l=v})});
    const v=row.at(-1)-(t===w.en[0].t?1.5:0);if(v<min){min=v;best=t}}
  return min<=Math.max(2,a.length*.6)?best:w.en[0].t;
}

/* ---------- Vorlesen ---------- */
const canSay='speechSynthesis' in window;
let voiceNow=null; // Verweis halten, sonst bricht die Ausgabe in manchen Browsern ab
function speak(t,done){
  let over=false,started=false,tries=0;const me={},end=()=>{if(!over){over=true;clearTimeout(wd);if(voiceNow===me)done?.()}};
  voiceNow=me;const wd=setTimeout(end,canSay?6000+t.length*110:0);if(!canSay)return;
  const say=()=>{if(over||voiceNow!==me)return;tries++;try{
    const u=me.u=new SpeechSynthesisUtterance(t),v=speechSynthesis.getVoices().find(v=>v.lang.replace('_','-').startsWith('en-US'));
    u.lang='en-US';u.rate=.85;u.volume=1;if(v)u.voice=v;u.onstart=()=>{started=true};u.onend=()=>{if(me.u===u)end()};u.onerror=()=>{if(me.u===u&&(started||tries>1))end()};
    speechSynthesis.resume?.();speechSynthesis.speak(u);
    // Bleibt die Ausgabe hängen, einmal neu versuchen
    setTimeout(()=>{if(!started&&!over&&tries<2&&voiceNow===me){me.u=null;speechSynthesis.cancel();setTimeout(say,150)}},900)}catch{end()}};
  // Direkt nach cancel() verschluckt das iPhone die nächste Ausgabe
  Voice.free(()=>{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();setTimeout(say,150)}else say()});
}
// Die App spricht nie von selbst. Das iPhone braucht vor dem Zuhören aber eine Sprachausgabe (siehe voice.js), deshalb hier eine stumme.
function silent(done){let over=false;const end=()=>{if(!over){over=true;clearTimeout(wd);done?.()}},wd=setTimeout(()=>{if(voiceNow===null)hush();end()},canSay?700:0);voiceNow=null;
  if(canSay)try{const u=new SpeechSynthesisUtterance('.');u.volume=0;u.lang='en-US';u.onend=u.onerror=end;speechSynthesis.speak(u)}catch{end()}}
const hush=()=>{voiceNow=null;if(canSay)try{speechSynthesis.cancel()}catch{}};
const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>';
const sayBtn=t=>canSay?`<button class="say" data-say="${esc(t)}" aria-label="${esc(t)} anhören">${icon}</button>`:'';
const line=e=>esc(e.t)+(e.n?` (${esc(e.n)})`:'');

/* ---------- Übersicht ---------- */
const VIEWS=['start','vocab','verbs','verb','section','lesson','play','gap','done'];
function view(v){for(const i of VIEWS)$(i).hidden=i!==v;scrollTo(0,0)}
const go=h=>{const x=h?'#'+h:'';if(location.hash===x)route();else if(h)location.hash=h;else{history.pushState(null,'',location.pathname+location.search);route()}};
function quiet(){Voice.stop();clearTimeout(timer);clearTimeout(ready);hush()}
function route(){
  const h=location.hash.slice(1);
  if(h==='uebung'){if(S.round)return resume();return go('')}
  quiet();
  if(h==='vokabeln')return vocab();
  if(h==='verben')return verbs();
  if(h.startsWith('verb-')){let id='';try{id=decodeURIComponent(h.slice(5))}catch{}return VERB[id]?verbPage(VERB[id]):verbs()}
  const k=Object.keys(SEC).find(k=>SEC[k].hash===h);if(k)return section(k);
  start();
}
function doneCount(k){return SEC[k].items.filter((_,i)=>prog(k,i).best!=null).length}
function start(){view('start');
  const n=WORDS.filter(w=>(S.stat[w.de]?.box||0)>0).length;
  $('p-v').textContent=n?`${n.toLocaleString('de')} von ${WORDS.length.toLocaleString('de')} Wörtern gewusst`:`${WORDS.length.toLocaleString('de')} Wörter in 10 Stufen`;
  const nv=VERB_LIST.filter(v=>S.verb[v.id]?.box>0).length;$('p-c').textContent=nv?`${nv.toLocaleString('de')} von ${VERB_LIST.length.toLocaleString('de')} Verben geübt`:`${VERB_LIST.length.toLocaleString('de')} Verben in allen Zeiten`;
  for(const k in SEC){const c=doneCount(k),t=SEC[k].items.length;$('p-'+k).textContent=c?`${c} von ${t} ${SEC[k].many} gemacht`:`${t} ${SEC[k].many}`}
  $('resume').hidden=!S.round;if(S.round)$('resumeName').textContent=nameOf(S.round);
  const c=levels(WORDS),n1=c[1]+c[2]+c[3]+c[4];$('p-lv').hidden=!n1;$('p-lv').innerHTML=!n1?'':`<div class="bar5" aria-hidden="true">${[1,2,3,4].filter(i=>c[i]).map(i=>`<i class="${LV[i][0]}" style="flex:${c[i]}"></i>`).join('')}</div>`+[1,2,3,4].filter(i=>c[i]).map(i=>`<span><i class="dot ${LV[i][0]}"></i>${c[i].toLocaleString('de')} ${LV[i][1].toLowerCase()}</span>`).join('');
}
const lvButtons=(c,on)=>`<button data-lv="" aria-pressed="${on===''}">Alle</button>`+LV.map((l,i)=>`<button data-lv="${i}" aria-pressed="${on===i}" ${c[i]?'':'disabled'}><i class="dot ${l[0]}"></i>${l[1]} <b>${c[i].toLocaleString('de')}</b></button>`).join('');
const levels=a=>{const c=[0,0,0,0,0];for(const w of a)c[lv(w)]++;return c};
let shown=100,sec='g';
function section(k){view('section');sec=k;const c=SEC[k];
  $('secTitle').textContent=c.title;$('secIntro').textContent=c.intro;
  const groups=k==='g'?Object.fromEntries(GROUPS.map(g=>[g,[]])):{};c.items.forEach((x,i)=>(groups[x.group||'']??=[]).push([x,i]));
  const some=knownStems().size>4,row=([x,i],why)=>{
    const p=prog(k,i),st=p.best==null?'':p.best>=p.n?'<i class="ok">Geschafft</i>':`<i>${p.best} von ${p.n}</i>`;
    const sub=[x.sub||(k==='s'?`${x.q.length} Sätze`:''),k!=='g'&&some?`${Math.round(100*share(need(k,x)))} % der Wörter bekannt`:''].filter(Boolean).join(' · ');
    return `<li><button data-open="${i}"><span><b>${esc(x.name)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span>${st}</button></li>`};
  const top=k!=='g'&&some?best(k).slice(0,3):[],own=k==='l'?!!ownText():false;
  $('items').innerHTML=(k==='l'?`<button class="ownText" data-own1 ${own?'':'disabled'}><span><b>Aus deinen Wörtern</b><small>${own?'Jedes Mal neu, mit Wörtern, die du noch festigen solltest.':'Übe zuerst etwa zwei Runden Vokabeln. Dann entstehen hier Lückentexte aus genau diesen Wörtern.'}</small></span></button>`:'')
   +(top.length?`<h2>Passt zu deinen Wörtern</h2><ul>${top.map(i=>row([c.items[i],i])).join('')}</ul>`:'')
   +Object.entries(groups).map(([g,xs])=>(g?`<h2>${esc(k==='l'?{leicht:'Leicht',mittel:'Mittel',knifflig:'Knifflig'}[g]:g)}</h2>`:'')+'<ul>'+xs.map(x=>row(x)).join('')+'</ul>').join('');
}
function openItem(k,id){
  if(k==='l')return begin('l',id);
  if(k==='g'){const L=LESSONS[id];history.replaceState(history.state,'');view('lesson');sec='g';
    $('lesson').dataset.id=id;$('lesTitle').textContent=L.name;$('lesSub').textContent=L.sub;
    $('lesText').innerHTML=L.text.map(t=>`<p>${t.replace(/([ >])-(?=[a-z])/g,'$1\u2011')}</p>`).join('');
    $('lesEx').innerHTML=L.ex.map(([e,d])=>`<li>${sayBtn(e)}<span><b lang="en">${esc(e)}</b><small>${esc(d)}</small></span></li>`).join('');return}
  begin(k,id);
}
/* Vokabeln */
const pool=()=>/^\d+$/.test(S.level)?WORDS.filter(w=>w.level==S.level):S.level==='alle'?WORDS:WORDS.filter(w=>w.topic===S.level);
function vocab(){view('vocab');shown=100;
  if(!$('level').options.length)$('level').innerHTML='<optgroup label="Nach Häufigkeit">'+[...Array(10)].map((_,i)=>`<option value="${i+1}">Stufe ${i+1}${i?i===9?' (selten)':'':' (sehr häufig)'}</option>`).join('')+'<option value="alle">Alle Stufen gemischt</option></optgroup><optgroup label="Nach Thema">'+Object.keys(RAW).map(t=>`<option value="${esc(t)}">${esc(t)}</option>`).join('')+'</optgroup>';
  $('level').value=S.level;if(!$('level').value){S.level='1';$('level').value='1'}
  $('startV').textContent=S.round?.k==='v'?'Übung fortsetzen':'Übung starten';list()}
function list(){
  const q=$('find').value.trim().toLowerCase(),p=pool(),k=p.filter(w=>(S.stat[w.de]?.box||0)>0).length;
  $('count').textContent=q?'Suche in allen Wörtern':`${p.length.toLocaleString('de')} Wörter`;
  $('known').textContent=k?`${k} davon hast du schon gewusst`:'';
  const c=levels(p);if(S.lv!==''&&!c[S.lv])S.lv='';$('lvs').hidden=!!q||c[0]===p.length;
  $('lvs').innerHTML=lvButtons(c,S.lv);
  let f=q?WORDS.filter(w=>w.de.toLowerCase().includes(q)||accepted(w).some(x=>x.toLowerCase().includes(q))):S.lv!==''?p.filter(w=>lv(w)===S.lv):p;
  if(q){const r=w=>{const d=w.de.toLowerCase().replace(/^(der|die|das|sich) /,'');return d===q||w.en.some(e=>e.t.toLowerCase()===q)?0:d.startsWith(q)?1:2};f=f.map(w=>[r(w),w]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
  $('words').innerHTML=f.slice(0,shown).map(w=>`<li>${sayBtn(w.en[0].t)}<span><b>${esc(w.de)}</b><small>${w.en.slice(0,4).map(line).join(', ')}</small>`+
    (S.own[w.de]||[]).map(o=>`<button class="own" data-de="${esc(w.de)}" data-own="${esc(o)}" aria-label="Eigene Antwort ${esc(o)} entfernen">${esc(o)} ×</button>`).join('')+`</span>${lv(w)?chip(lv(w)):''}</li>`).join('')||'<li>Kein Wort gefunden.</li>';
  $('moreWords').hidden=f.length<=shown;
}
// Auswahl: zuerst Verfehltes, dann Neues aus der gewählten Stufe, dazu ein paar alte Wörter
function pick(){
  if(!Object.keys(S.stat).length&&S.level==='1')return WORDS.slice(0,SIZE).map(w=>w.de);
  const p=pool(),st=w=>S.stat[w.de];
  if(S.lv!==''){const a=mixed(p.filter(w=>lv(w)===S.lv)).sort((a,b)=>(st(a)?.t||0)-(st(b)?.t||0)).slice(0,SIZE);if(a.length)return mixed(a).map(w=>w.de)}
  const day=864e5,now=Date.now();
  const miss=mixed(WORDS.filter(w=>st(w)&&(st(w).box===0||st(w).bad))).slice(0,5);
  const old=p.filter(w=>st(w)?.box>0&&now-st(w).t>day*2**(st(w).box-1)).sort((a,b)=>st(a).t-st(b).t).slice(0,4);
  const fresh=mixed(p.filter(w=>!st(w)));
  const rest=p.filter(w=>st(w)).sort((a,b)=>st(a).box-st(b).box||st(a).t-st(b).t);
  return mixed([...new Set([...miss,...old,...fresh,...rest])].slice(0,SIZE)).map(w=>w.de);
}

/* ---------- Verben ---------- */
const vlv=v=>lvOf(S.verb[v.id]);
const VMODES=[['Zeiten',[['mix','Wichtigste Zeiten gemischt'],['all','Alle Zeiten gemischt'],...TENSES.map(t=>[t.id,t.de])]],['Fragen und Verneinung',[['q','Fragen'],['n','Verneinung']]],['Formen',[['f','Grundformen (go, went, gone)']]]];
const VSETS=[['top','Die 100 wichtigsten'],['irr','Unregelmäßige Verben'],['own','Aus deinen geübten Vokabeln'],['all','Alle Verben']];
// Verben, deren deutsches Wort in der Vokabelübung schon gewusst wurde
function ownVerbs(){const s=new Set();for(const de in S.stat)if(S.stat[de].box>0&&BY[de])for(const e of BY[de].en)s.add(norm(e.t));return VERB_LIST.filter(v=>s.has(norm(v.b)))}
const vpool=()=>S.vs==='irr'?VERB_LIST.filter(v=>v.irr):S.vs==='own'?ownVerbs():S.vs==='all'?VERB_LIST:VERB_LIST.slice(0,100);
let vshown=100;
function verbs(){view('verbs');vshown=100;
  const opt=([v,t])=>`<option value="${v}">${esc(t)}</option>`;
  if(!$('vt').options.length){$('vt').innerHTML=VMODES.map(([g,o])=>`<optgroup label="${g}">${o.map(opt).join('')}</optgroup>`).join('');$('vs').innerHTML=VSETS.map(opt).join('')}
  $('vt').value=S.vt;if(!$('vt').value)$('vt').value=S.vt='mix';$('vs').value=S.vs;if(!$('vs').value)$('vs').value=S.vs='top';
  verbList()}
function verbList(){
  const q=$('vfind').value.trim().toLowerCase(),p=vpool(),c=[0,0,0,0,0];for(const v of p)c[vlv(v)]++;
  $('startC').textContent=S.round?.k==='c'&&!S.round.id?'Übung fortsetzen':'Übung starten';$('startC').disabled=!p.length;
  $('vcount').textContent=q?'Suche in allen Verben':`${p.length.toLocaleString('de')} Verben`;
  if(S.vl!==''&&!c[S.vl])S.vl='';$('vlvs').hidden=!!q||c[0]===p.length;$('vlvs').innerHTML=lvButtons(c,S.vl);
  let f=q?VERB_LIST.filter(v=>v.de.toLowerCase().includes(q)||[v.b,v.s,...v.p,...v.pp,...v.g].some(x=>x.startsWith(q))):S.vl!==''?p.filter(v=>vlv(v)===S.vl):p;
  if(q){const r=v=>v.b===q||v.de.split(', ').includes(q)?0:v.b.startsWith(q)?1:2;f=f.map(v=>[r(v),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])}
  $('vlist').innerHTML=f.slice(0,vshown).map(v=>`<li><button data-verb="${esc(v.id)}"><span><b lang="en">${esc(three(v))}</b><small>${esc(v.de)}</small></span>${vlv(v)?chip(vlv(v)):''}<span class="arrow" aria-hidden="true">›</span></button></li>`).join('')||`<li>${q?'Kein Verb gefunden.':'Übe zuerst ein paar Vokabeln. Dann stehen hier die Verben daraus.'}</li>`;
  $('moreVerbs').hidden=f.length<=vshown}
let verbNow=null;
function verbPage(v){view('verb');verbNow=v;
  $('vTitle').textContent=v.b;$('vSub').textContent=v.de;
  const row=(a,b,t)=>`<li>${sayBtn(t||b)}<span>${a?`<small>${a}</small>`:''}<b lang="en">${esc(b)}</b></span></li>`,be=v.b==='be';
  $('vForms').innerHTML=row('Grundform',v.b)+(v.itOnly?row('it',v.s):row('he, she, it',v.s))+row('Vergangenheit',be?'was, were':v.p.join(' oder '),be?'was, were':v.p[0])+row('dritte Form (nach have)',v.pp.join(' oder '),v.pp[0])+row('-ing-Form',v.g.join(' oder '),v.g[0]);
  $('vNote').textContent=(v.irr?'Unregelmäßiges Verb: Die Formen muss man sich merken.':'Regelmäßiges Verb: Die Vergangenheit und die dritte Form enden auf -ed.')+(v.stative?' Die -ing-Form benutzt man hier nur selten, deshalb fehlen die Verlaufsformen.':'')+(v.itOnly?' Meistens steht es mit it.':'');
  const who=v.itOnly?['it']:PRON;
  $('vTenses').innerHTML=tensesOf(v).map((T,i)=>{
    // Personen mit derselben Form in einer Zeile
    const g=[];for(const w of who){const f=conj(v,T.id,w).map(x=>x.slice(w.length+1)).join(' oder '),h=g.find(x=>x.f===f);h?h.w.push(w):g.push({f,w:[w]})}
    const m=who[who.length>1?3:0],ask=conj(v,T.id,m,'?')[0]+'?',no=conj(v,T.id,m,'-')[0]+'.';
    return `<details ${i?'':'open'}><summary><span><b>${esc(T.de)}</b><small>${esc(T.en)}</small></span></summary><p>${esc(T.use)} Signalwort: <b lang="en">${esc(T.sig)}</b> (${esc(T.sigDe)})</p><ul>${g.map(x=>row(esc(x.w.join(', ')),x.f,conj(v,T.id,x.w[0])[0])).join('')}${row('Frage',ask)}${row('Verneinung',no)}</ul></details>`}).join('')}
// „it“ klingt bei den meisten Verben seltsam und kommt nur dort vor, wo es passt
const WHO=PRON.filter(x=>x!=='it');
const any=a=>a[Math.random()*a.length|0];
function card(v,mode){ // eine passende Aufgabe zu diesem Verb
  if(mode==='f')return v.id+'|f';
  const type=mode==='q'?'?':mode==='n'?'-':'+',ok=tensesOf(v).map(t=>t.id);
  let t=mode==='mix'?any(['pr','pa','pa','pp','pp','wi','pc','gt']):mode==='all'?any(ok):type==='+'?mode:any(['pr','pr','pa','pa','pp','wi','pc']);
  if(!ok.includes(t))t=mode==='pc'||mode==='hc'||mode==='uc'?null:any(['pr','pa','pp']);
  if(!t)return null;
  // In der Gegenwart entscheidet he, she, it, sonst sind alle Personen gleich gut
  const who=v.itOnly?'it':(t==='pr'||t==='pp'||t==='hc')&&Math.random()<.6?any(['he','she']):any(WHO);
  return [v.id,t,who,type].join('|')}
function pickVerbs(){
  const n=10,st=v=>S.verb[v.id],day=864e5,now=Date.now(),needIng=TENSE[S.vt]?.ing,p=vpool().filter(v=>!needIng||!v.stative);
  let a;if(S.vl!=='')a=mixed(p.filter(v=>vlv(v)===S.vl)).sort((x,y)=>(st(x)?.t||0)-(st(y)?.t||0)).slice(0,n);
  if(!a?.length){
    const miss=mixed(p.filter(v=>st(v)&&(st(v).box===0||st(v).bad))).slice(0,4),old=p.filter(v=>st(v)?.box>0&&now-st(v).t>day*2**(st(v).box-1)).sort((x,y)=>st(x).t-st(y).t).slice(0,3);
    // Neue Verben ungefähr nach Häufigkeit
    const fresh=mixed(p.filter(v=>!st(v)).slice(0,25)),rest=p.filter(v=>st(v)).sort((x,y)=>st(x).box-st(y).box||st(x).t-st(y).t);
    a=[...new Set([...miss,...old,...fresh,...rest])].slice(0,n)}
  if(!a.length)a=VERB_LIST.filter(v=>!needIng||!v.stative).slice(0,n);
  return mixed(a).map(v=>card(v,S.vt))}
// Ein Verb quer durch seine Zeiten
function drill(v){const who=()=>v.itOnly?'it':any(WHO),he=v.itOnly?'it':any(['he','she']);
  const q=[v.id+'|f',...tensesOf(v).map(t=>[v.id,t.id,t.id==='pr'||t.id==='pp'?he:who(),'+'].join('|')),[v.id,'pr',he,'?'].join('|'),[v.id,'pa',who(),'?'].join('|'),[v.id,'pa',who(),'-'].join('|')];
  return q}

/* ---------- Übung ---------- */
let typing=true,timer=0,ready=0,noteNow='',held=false;
const itemOf=(R,key)=>R.k==='v'?BY[key]:R.k==='c'?verbCard(key):SEC[R.k].items[R.id].q[key];
const cur=()=>itemOf(S.round,S.round.q[0]);
function begin(k,id=0){
  let q;
  if(k==='v')q=pick();
  else if(k==='c')q=id?drill(VERB[id]):pickVerbs();
  else if(k==='l'){const T=TEXTS[id],tiles=mixed([...T.sol,...T.extra]);S.round={k,id,tiles,fill:T.sol.map(()=>null),mark:[],tries:0};save();return enter()}
  else if(k==='s'){const b=prog('s',id).box||{};const Q=TOPICS[id].q,s=Q.map(q=>share(stems(q.en[0].t)));q=mixed(Q.map((_,i)=>i)).sort((x,y)=>(b[x]||0)-(b[y]||0)||s[y]-s[x]).slice(0,10)}
  else q=SEC[k].items[id].q.map((_,i)=>i);
  S.round={k,id,q,n:q.length,done:0,good:0,missed:[],res:null,draft:'',said:[]};save();enter();
}
function enter(){if(location.hash==='#uebung')resume();else location.hash='uebung'}
function resume(){
  const R=S.round;
  if(R.k==='l'){view('gap');return drawGap(true)}
  view('play');held=false;if(!typing&&!Voice.on)Voice.start();draw('',true);
}
const showTime=(R,r)=>{const w=cur();if(R.k==='d')return 3200+(lastReply(R)?lastReply(R).en.length*90:0)+(r.kind==='ok'?0:2500);
  if(w.opts)return r.kind==='ok'?2600:Math.max(8000,4000+$('also').textContent.length*70);if(R.k==='g'&&r.kind!=='ok')return 10000;if(R.k==='c')return r.kind==='ok'?2200:6500;if(w.long)return r.kind==='ok'?1700:6000;return r.kind==='ok'?1000:3500};
function auto(after){clearTimeout(timer);clearTimeout(ready);const R=S.round,r=R?.res,c=$('box');if(r)c.style.setProperty('--t',showTime(R,r)+'ms');c.classList.toggle('run',!!r&&!held);if(!r||held)return;const ms=showTime(R,r),key=r.kind==='again'&&R.q.length<2?0:1;
  // Die nächste Karte kommt erst, wenn das Mikrofon offen ist, höchstens 1,2 s später
  const voice=!typing&&Voice.on&&(R.q.length>1||!key)&&!itemOf(R,R.q[key]).opts,late=Date.now()+ms+1200,go=()=>{if(!voice||Voice.live||Date.now()>late)next();else timer=setTimeout(go,40)};
  timer=setTimeout(go,ms);
  if(!typing&&(R.q.length>1||!key)&&!itemOf(R,R.q[key]).opts)ready=setTimeout(()=>Voice.prepare(),after?0:Math.max(0,ms-900))}
// Beim Anhören bleibt die Karte stehen, bis alles vorgelesen ist
function play(t){const R=S.round,at=R?.res;clearTimeout(timer);clearTimeout(ready);$('box').classList.remove('run');Voice.mute();
  speak(t,()=>{if(!R||R!==S.round||$('play').hidden||R.k==='l')return;if(R.res){if(R.res===at)auto(true)}else if(!typing&&!cur().opts)arm()})}
const saying=()=>S.round?.k==='v'?'das englische Wort':S.round?.k==='d'?'deine Antwort auf Englisch':S.round?.k==='c'?'die richtige Form':'den Satz auf Englisch';
const mic=(s,m)=>{$('mic').classList.toggle('on',s!=='off');$('mic').classList.toggle('wait',s==='wait');$('mic').ariaPressed=s!=='off';const R=S.round;if(!R||R.k==='l'||!R.q.length||R.res||typing||$('play').hidden||cur().opts)return;$('msg').textContent=m||s!=='off'&&noteNow||(s==='wait'?'Einen Moment …':s==='on'?`Ich höre zu. Sag ${saying()}.`:`Tippe auf das Mikrofon und sag ${saying()}.`)};
Voice.use({state:mic,silent,partial(alts){if(!S.round?.q.length||S.round.res)return false;const w=cur(),n=w.long?normS:norm,all=w.long?forms(w).map(f=>f[0]):accepted(w).map(norm);return alts.some(t=>{const g=n(t);return g&&all.some(f=>f.startsWith(g+' '))})},hear(alts,end){
  if(!S.round||S.round.res||S.round.k==='l'||!S.round.q.length||cur().opts)return true;
  const w=cur();
  if(end||alts.some(t=>check(w,t,true))){answer(alts,true);return true}
  $('msg').textContent=alts[0];return false}});
const arm=()=>Voice.arm(!!cur().long);

/* Gesprächsverlauf */
const turnNo=R=>R.done;
function lastReply(R){const T=TALKS[R.id].turns,i=T.findIndex(t=>t.item===TALKS[R.id].q.at(-1));return R.q.length===1&&T[i+1]||null}
function drawChat(R){
  const D=TALKS[R.id];let n=0,html='';
  const them=t=>`<div class="them"><div><b lang="en">${esc(t.en)}</b>${S.hideDe?'':`<small>${esc(t.de)}</small>`}</div>${sayBtn(t.en)}</div>`;
  for(const t of D.turns){
    if(!t.me){html+=them(t);continue}
    if(n<turnNo(R)){html+=`<div class="me past"><div><b lang="en">${esc(R.said[n])}</b></div></div>`;n++;continue}
    if(R.res){const r=R.res;html+=`<div class="me ${r.kind}"><div><b lang="en">${esc(r.show)}</b><small>${esc(t.item.de)}</small></div>${sayBtn(r.show)}</div>`;const l=lastReply(R);if(l)html+=them(l)}
    else html+=`<div class="me now"><div><small>Sag auf Englisch:</small><b>${esc(t.item.de)}</b></div></div>`;
    break;
  }
  $('chat').innerHTML=html;$('who').textContent=D.who;
  $('de').textContent=S.hideDe?'Deutsch zeigen':'Deutsch ausblenden';
  requestAnimationFrame(()=>{const c=$('chat');c.scrollTop=c.scrollHeight});
}

function draw(note='',fresh=false){
  noteNow=note;const R=S.round,w=cur(),r=R.res,chat=R.k==='d',isOpt=!!w.opts;
  $('fill').style.width=100*R.done/R.n+'%';
  const tr=$('track');tr.ariaValueNow=R.done;tr.ariaValueMin=0;tr.ariaValueMax=R.n;
  $('task').textContent=TASK[R.k]||w.task||(chat?TALKS[R.id].name:isOpt?'Was passt in die Lücke?':'Übersetze den Satz');
  $('deck').hidden=chat;$('talk').hidden=!chat;
  $('stack').classList.toggle('last',R.q.length<2);
  $('box').classList.remove('run');
  $('card').className=(r?r.kind:'')+(w.long||isOpt?' long':'');
  if(!r)clearTimeout(timer);$('ask').hidden=!!r;$('after').hidden=!r;
  $('opts').hidden=!isOpt;$('foot').hidden=isOpt;
  if(chat)drawChat(R);
  const own=R.k==='v'||R.k==='c'&&!R.id;$('lv').hidden=!own;if(own){const T=R.k==='v'?S.stat:S.verb,k=R.k==='v'?R.q[0]:w.verb.id,a=lvOf(T[k]),b=r&&!R.missed.includes(R.q[0])?lvOf({box:boxAfter(k,r.kind==='ok',T)}):a;$('lv').innerHTML=a===b?chip(a):`${chip(a)}<span aria-label="jetzt">→</span>${chip(b)}`}
  if(r){
    hush();
    $('word').textContent=r.show;$('word').lang='en';$('hint').textContent=isOpt?'':w.verb?`${w.verb.b}: ${w.verb.de}`:w.de;
    const rest=w.long||isOpt?[]:w.en.filter(e=>e.t!==r.show).slice(0,3),me=w.en.find(e=>e.t===r.show);
    if(w.verb)$('also').textContent=noBreak(w.note);else if(isOpt||R.k==='g'&&r.kind!=='ok')$('also').innerHTML=reason(R,w,r);else $('also').textContent=(me?.n&&rest.length?`„${me.t}“: ${me.n}. `:'')+(rest.length?'Auch richtig: '+rest.map(e=>e.t+(e.n?` (${e.n})`:'')).join(', '):'');
    $('msg').textContent=r.kind==='ok'?(r.typo?'Richtig! Kleiner Tippfehler: So schreibt man es.':'Richtig!')
      :(r.given?`Deine Antwort: „${r.given}“. `:'')+(chat?'':r.kind==='again'?(w.verb?'Das Verb kommt':w.long||isOpt?'Der Satz kommt':'Das Wort kommt')+' gleich noch einmal.':'Das üben wir beim nächsten Mal weiter.');
    $('mine').hidden=!r.given||r.kind==='ok'||isOpt; $('hear').hidden=!canSay; Voice.mute();$('hold').textContent=held?'Automatisch weiter':'Anhalten';if(typing)$('next').focus({preventScroll:true});auto();
  }else{
    $('word').lang=isOpt?'en':'de';$('hint').textContent=w.hint?.split('|')[0]||'';$('also').textContent=w.hint?.split('|')[1]||'';
    if(isOpt){$('word').innerHTML=esc(w.de).replace('___','<span class="blank" role="img" aria-label="Lücke"></span>');
      R.mix??=mixed(w.opts);$('opts').innerHTML=R.mix.map(o=>`<button class="opt" data-opt="${esc(o)}" lang="en">${o==='–'?'<span lang="de">nichts</span>':esc(o)}</button>`).join('');
      $('voice').hidden=$('form').hidden=true;$('msg').textContent='';Voice.mute();return}
    $('word').textContent=w.de;
    $('voice').hidden=typing;$('form').hidden=!typing;
    $('mode').hidden=!Voice.ok;$('mode').textContent=typing?'Lieber sprechen':'Antwort eintippen';
    $('answer').value=R.draft||'';$('answer').placeholder=w.verb?'Die richtige Form':w.long?'Englischer Satz':'Englisches Wort';
    if(typing)$('msg').textContent=note;else mic(Voice.on?(Voice.ios?'wait':'on'):'off',note);
    if(!typing)arm();
    if(typing)$('answer').focus({preventScroll:true});
  }
}
// Warum die gewählte Antwort falsch war, dann die Regel
const noBreak=t=>t.replace(/([ >(])-(?=[a-z])/g,'$1\u2011');
const bare=o=>o==='–'||o==='nichts'?'Ohne Wort':`„${o}“`;
function reason(R,w,r){
  if(!w.opts)return `<b>Regel:</b> ${noBreak(LESSONS[R.id].text[0])}`;
  const i=w.opts.indexOf(r.given==='nichts'?'–':r.given),y=r.kind!=='ok'&&w.why?.[i];
  return noBreak((y?`<b>Warum nicht ${esc(bare(r.given))}?</b> ${esc(y)}<br>`:'')+(y?`<b>Regel:</b> `:'')+esc(w.note))}
function finish(kind,given,hit,typo){
  const R=S.round,w=cur();
  R.res={kind,given,show:hit||nearest(w,given),typo:!!typo};R.draft='';save();draw();
}
function answer(texts,spoken){
  const R=S.round,w=cur();
  for(const t of texts){const c=check(w,t,spoken);if(c)return finish('ok',t,c.hit,c.typo)}
  const g=(texts[0]||'').trim(); if(!norm(g))return draw(spoken?'Ich habe nichts verstanden. Versuch es noch einmal.':'Schreib zuerst eine Antwort auf Englisch.');
  // Beim Sprechen gibt es einen freien zweiten Versuch, falls die Erkennung sich verhört hat
  if(spoken&&!R.heard){R.heard=true;save();return draw(`Ich habe „${g}“ verstanden. Sag es noch einmal.`)}
  miss(g);
}
const miss=g=>finish(S.round.k==='d'||S.round.missed.includes(S.round.q[0])?'no':'again',g);
// Mikrofon und Ton dürfen das Weiterblättern nie aufhalten
const calm=f=>{try{f()}catch(e){console.error(e)}};
function next(){
  const R=S.round,r=R?.res;if(!R)return route();if(!R.q.length)return over();if(!r)return draw();clearTimeout(timer);clearTimeout(ready);hush();const key=R.q.shift(),first=!R.missed.includes(key),good=r.kind==='ok'&&first;
  if(r.kind==='again'){R.missed.push(key);R.q.push(key)}
  else{R.done++;if(good)R.good++;else if(first)R.missed.push(key)}
  if(R.k==='d')R.said.push(r.show);
  if(R.k==='v'&&first)rate(key,good);
  if(R.k==='c'&&first&&!R.id)rateVerb(verbOf(key),good);
  if(R.k==='g'&&r.kind!=='ok'&&first)(R.why??={})[key]=r.given;
  if(R.k==='s'){const p=prog('s',R.id);(p.box??={})[key]=good?(p.box[key]||0)+1:0;setProg('s',R.id,p)}
  R.res=null;R.heard=false;R.mix=null;save();
  if(R.q.length)draw();else over();
}
function over(){
  const R=S.round;S.round=null;calm(quiet);
  if(R.k==='c'&&R.id)rateVerb(R.id,R.good>=R.n*.8);
  if(!free(R.k)){const p=prog(R.k,R.id);if(p.best==null||R.good/R.n>=p.best/p.n){p.best=R.good;p.n=R.n}setProg(R.k,R.id,p)}
  save();view('done');last={k:R.k,id:R.id};
  $('score').textContent=`${R.good} von ${R.n}`;
  $('scoretext').textContent=R.good===R.n?'Alles auf Anhieb gewusst. Großartig!':'auf Anhieb gewusst. Gut gemacht!';
  $('panel').hidden=!R.missed.length;$('panelTitle').textContent=R.k==='v'?'Diese Wörter kommen bald wieder':R.k==='c'?'Diese Formen kannst du noch üben':'Das kannst du noch üben';
  $('missed').innerHTML=R.missed.map(d=>itemOf(R,d)).map((w,i)=>`<li>${sayBtn(w.en[0].t)}<span>${w.verb?`<b lang="en">${esc(w.en[0].t)}</b><small>${esc(w.task)}. ${noBreak(esc(w.note))}</small>`:w.opts?`<b lang="en">${esc(w.en[0].t)}</b><small>${reason(R,w,{kind:'no',given:R.why?.[R.missed[i]]})}</small>`:`<b>${esc(w.de)}</b><small>${w.en.slice(0,w.long?1:4).map(line).join(', ')}</small>`}</span></li>`).join('');
  $('more').textContent=free(R.k)?R.id?'Noch einmal':'Nächste Übung':SEC[R.k].next;$('again').hidden=free(R.k);
  if(!free(R.k))$('more').hidden=nextId(R.k,R.id)==null;else $('more').hidden=false;
}
let last=null;

/* ---------- Lückentext ---------- */
let sel=null;
function drawGap(first){
  const R=S.round,T=textOf(R);if(first){sel=null;$('gapTitle').textContent=T.name;$('gapMsg').textContent='Zieh die Wörter in die Lücken oder tippe sie an.'}
  const used=new Set(R.fill.filter(x=>x!=null));
  const slot=g=>{const t=R.fill[g];return `<button class="gap ${R.mark[g]||''} ${sel===g?'sel':''} ${t!=null?'full':''}" data-gap="${g}" ${R.over||R.mark[g]==='ok'?'disabled':''} aria-label="Lücke ${g+1}${t!=null?': '+esc(R.tiles[t]):', leer'}">${t!=null?esc(R.tiles[t]):'&nbsp;'}</button>`};
  $('gapText').classList.toggle('rows',!!T.rows);
  $('gapText').innerHTML=T.rows?T.rows.map((r,g)=>`<p>${esc(r.a)}${slot(g)}${esc(r.b)}<small lang="de">${esc(r.de)}${R.over?chip(lv(BY[r.w])):''}</small></p>`).join(''):T.parts.map((p,i)=>i%2?slot((i-1)/2):esc(p)).join('');
  $('tiles').innerHTML=R.over?'':R.tiles.map((w,i)=>`<button class="tile" data-tile="${i}" ${used.has(i)?'disabled':''}>${esc(w)}</button>`).join('');
  $('gapDe').hidden=!R.over||!T.de;$('gapDe').textContent=T.de;
  const all=R.fill.every(x=>x!=null);
  $('gapCheck').hidden=!!R.over;$('gapCheck').disabled=!all;$('gapShow').hidden=!!R.over;
  $('gapNext').hidden=!R.over;$('gapNext').textContent=T.rows||nextId('l',R.id)!=null?SEC.l.next:'Zur Übersicht';$('gapHear').hidden=!R.over||!canSay;
}
function put(tile,gap){const R=S.round;if(R.mark[gap]==='ok'||R.over)return;
  const from=R.fill.indexOf(tile);if(from>=0){R.fill[from]=from===gap?R.fill[gap]:R.fill[gap];R.mark[from]=''}
  R.fill[gap]=tile;R.mark[gap]='';sel=null;save();drawGap()}
function takeOut(gap){const R=S.round;R.fill[gap]=null;R.mark[gap]='';sel=gap;save();drawGap()}
function gapCheck(){const R=S.round,T=textOf(R);
  R.mark=R.fill.map((t,g)=>R.tiles[t]===T.sol[g]?'ok':'no');const ok=R.mark.filter(m=>m==='ok').length;
  if(!R.tries++){R.good=ok;if(T.rows)T.rows.forEach((r,g)=>rate(r.w,R.mark[g]==='ok'))}
  if(ok===T.sol.length)gapDone(R.tries===1?'Alles richtig. Großartig!':'Jetzt stimmt alles. Gut gemacht!');
  else $('gapMsg').textContent=`${ok} von ${T.sol.length} richtig. Tausche die roten Wörter aus.`;
  save();drawGap()}
function gapDone(m){const R=S.round;R.over=true;$('gapMsg').textContent=m;if(R.text)return;const p=prog('l',R.id),n=R.fill.length;if(p.best==null||R.good>p.best)setProg('l',R.id,{best:R.good||0,n})}
const gapFull=T=>T.parts.join('');
{ // Ziehen mit Maus oder Finger; Antippen geht genauso
  let d=null;
  const tap=b=>{const R=S.round;if(b.disabled)return;
    if(b.dataset.tile!=null){const g=sel!=null&&R.fill[sel]==null?sel:R.fill.findIndex(x=>x==null);if(g>=0)put(+b.dataset.tile,g)}
    else{const g=+b.dataset.gap;if(R.fill[g]!=null)takeOut(g);else{sel=sel===g?null:g;drawGap()}}};
  const near=(x,y)=>{let b=null,m=34;for(const g of document.querySelectorAll('#gapText .gap:not(:disabled)')){for(const r of g.getClientRects()){const e=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));if(e<m){m=e;b=g}}}return b};
  const mark=g=>{for(const x of document.querySelectorAll('.gap.over'))if(x!==g)x.classList.remove('over');g?.classList.add('over')};
  $('gap').addEventListener('pointerdown',e=>{const b=e.target.closest('.tile,.gap');if(!b||b.disabled||e.button)return;
    const R=S.round;d={b,x:e.clientX,y:e.clientY,id:e.pointerId,tile:b.dataset.tile!=null?+b.dataset.tile:R.fill[b.dataset.gap],ghost:null}});
  addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;
    if(d.tile==null)return;if(!d.ghost){if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)return;
      const r=d.b.getBoundingClientRect();d.ghost=document.createElement('div');d.ghost.className='tile ghost-tile';d.ghost.textContent=d.b.textContent;document.body.append(d.ghost);d.dx=d.x-r.left;d.dy=d.y-r.top;d.b.classList.add('lift')}
    d.ghost.style.transform=`translate(${e.clientX-d.dx}px,${e.clientY-d.dy-(e.pointerType==='touch'?14:0)}px)`;mark(near(e.clientX,e.clientY-(e.pointerType==='touch'?14:0)));e.preventDefault()},{passive:false});
  const end=(e,drop)=>{if(!d||e.pointerId!==d.id)return;const x=d;d=null;if(!x.ghost){if(drop&&x.b.isConnected)tap(x.b);return}x.ghost.remove();x.b.classList.remove('lift');mark(null);
    const g=drop&&near(e.clientX,e.clientY-(e.pointerType==='touch'?14:0));if(g)put(x.tile,+g.dataset.gap);else if(drop&&x.b.dataset.gap!=null)takeOut(+x.b.dataset.gap)};
  addEventListener('pointerup',e=>end(e,true));addEventListener('pointercancel',e=>end(e,false));
  // Klicks ohne Zeiger kommen von Tastatur oder Vorlesehilfe
  $('gap').addEventListener('click',e=>{const b=e.target.closest('.tile,.gap');if(b&&e.detail===0)tap(b)});
}
$('gapCheck').onclick=gapCheck;
$('gapShow').onclick=()=>{const R=S.round,T=textOf(R),left=R.tiles.map((w,i)=>i);if(!R.tries){R.good=0;if(T.rows)for(const r of T.rows)rate(r.w,false)}
  R.fill=T.sol.map(w=>left.splice(left.findIndex(i=>R.tiles[i]===w),1)[0]);R.mark=T.sol.map(()=>'ok');gapDone('So ist es richtig.');save();drawGap()};
$('gapHear').onclick=()=>speak(gapFull(textOf(S.round)));
$('gapNext').onclick=()=>{const own=!!S.round.text,id=own?0:nextId('l',S.round.id);hush();S.round=null;save();if(id!=null){own?beginOwn():begin('l',id);if(S.round)drawGap(true);scrollTo(0,0)}else go(SEC.l.hash)};

/* ---------- Knöpfe ---------- */
const home=(k,id)=>k==='v'?'vokabeln':k==='c'?id?'verb-'+encodeURIComponent(id):'verben':SEC[k].hash;
// Beim ersten Tippen einmal stumm ausgeben, sonst erlaubt das iPhone später keine Sprachausgabe ohne Tippen
let unlocked=!Voice.ios;
const startMic=()=>{if(!typing)Voice.start(true)};
document.addEventListener('click',()=>{if(!unlocked&&!Voice.on){unlocked=true;silent()}});
$('startV').onclick=()=>{startMic();if(S.round?.k==='v')enter();else begin('v')};
$('resumeBtn').onclick=()=>{if(S.round.k!=='l')startMic();enter()};
$('lesStart').onclick=()=>{startMic();begin('g',+$('lesson').dataset.id)};
$('lesBack').onclick=()=>section('g');
$('items').onclick=e=>{if(e.target.closest('[data-own1]')){if(S.round?.text&&!S.round.over)return enter();return beginOwn()}const b=e.target.closest('[data-open]');if(!b)return;const id=+b.dataset.open;if(sec==='s'||sec==='d')startMic();
  if(S.round&&S.round.k===sec&&S.round.id===id&&sec!=='g')return enter();openItem(sec,id)};
$('more').onclick=()=>{const {k,id}=last;if(free(k)){startMic();return begin(k,id)}
  if(k==='g'){history.replaceState(null,'','#'+SEC.g.hash);return openItem('g',nextId('g',id))}startMic();begin(k,nextId(k,id))};
$('again').onclick=()=>{startMic();begin(last.k,last.id)};
$('back').onclick=()=>go(home(last.k,last.id));
$('quit').onclick=$('gapQuit').onclick=()=>{const {k,id}=S.round;if(k==='l'&&S.round.over)S.round=null;save();quiet();go(home(k,id))};
$('lvs').onclick=e=>{const b=e.target.closest('[data-lv]');if(!b)return;S.lv=b.dataset.lv===''?'':+b.dataset.lv;if(S.round?.k==='v'){S.round=null;$('startV').textContent='Übung starten'}shown=100;save();list()};
const newVerbs=()=>{if(S.round?.k==='c'&&!S.round.id)S.round=null;vshown=100;save();verbList()};
$('startC').onclick=()=>{startMic();if(S.round?.k==='c'&&!S.round.id)enter();else begin('c')};
$('vStart').onclick=()=>{startMic();if(S.round?.k==='c'&&S.round.id===verbNow.id)enter();else begin('c',verbNow.id)};
$('vt').onchange=e=>{S.vt=e.target.value;newVerbs()};$('vs').onchange=e=>{S.vs=e.target.value;S.vl='';$('vfind').value='';newVerbs()};
$('vlvs').onclick=e=>{const b=e.target.closest('[data-lv]');if(b){S.vl=b.dataset.lv===''?'':+b.dataset.lv;newVerbs()}};
$('vfind').oninput=()=>{vshown=100;verbList()};$('moreVerbs').onclick=()=>{vshown+=200;verbList()};
$('vlist').onclick=e=>{const b=e.target.closest('[data-verb]');if(b)go('verb-'+encodeURIComponent(b.dataset.verb))};
$('find').oninput=()=>{shown=100;list()};$('level').onchange=e=>{S.level=e.target.value;$('find').value='';shown=100;save();list()};
$('moreWords').onclick=()=>{shown+=200;list()};
$('form').onsubmit=e=>{e.preventDefault();answer([$('answer').value],false)};
$('answer').oninput=e=>{S.round.draft=e.target.value;save()};
$('show1').onclick=$('show2').onclick=()=>miss('');
$('opts').onclick=e=>{const b=e.target.closest('[data-opt]');if(!b)return;const w=cur(),o=b.dataset.opt;if(o===w.opts[0])finish('ok',o,w.en[0].t);else finish(S.round.missed.includes(S.round.q[0])?'no':'again',o==='–'?'nichts':o,w.en[0].t)};
$('next').onclick=next;$('mic').onclick=()=>{if(Voice.on)Voice.stop(true);else{hush();startMic();arm()}};
$('hold').onclick=()=>{held=!held;$('hold').textContent=held?'Automatisch weiter':'Anhalten';auto()};
$('de').onclick=()=>{S.hideDe=!S.hideDe;save();drawChat(S.round)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)Voice.stop(true)});
$('hear').onclick=()=>play(S.round.res.show);
$('mode').onclick=()=>{typing=!typing;S.typing=typing;save();if(typing)Voice.stop(true);else startMic();draw()};
$('mine').onclick=()=>{const R=S.round,de=cur().key||cur().de,g=R.res.given.trim();S.own[de]=[...new Set([...(S.own[de]||[]),g])];finish('ok',g,g)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-say],[data-own],[data-go]');if(!b)return;
  if(b.dataset.go!=null)return go(b.dataset.go);
  if(b.dataset.say)return play(b.dataset.say);
  S.own[b.dataset.de]=S.own[b.dataset.de].filter(x=>x!==b.dataset.own);save();list()});
addEventListener('hashchange',route);

/* ---------- Fortschritt sichern ---------- */
const BACK='englisch-ueben';
const progressOf=s=>({w:Object.values(s.stat||{}).filter(x=>x.box>0).length,l:Object.values(s.prog||{}).filter(x=>x.best!=null).length,v:Object.values(s.verb||{}).filter(x=>x.box>0).length});
const inWords=s=>{const {w,l,v}=progressOf(s),n=(n,a,b)=>`${n.toLocaleString('de')} ${n===1?a:b}`;return `${n(w,'Wort','Wörter')}, ${n(v,'Verb','Verben')} und ${n(l,'Lektion oder Text','Lektionen und Texte')}`};
const bakSay=(t,b='')=>{$('bakMsg').textContent=t;$('bakAsk').innerHTML=b};
async function backup(){
  const d=new Date(),name=`Englisch-Fortschritt ${d.toLocaleDateString('sv')}.txt`,file=new File([JSON.stringify({app:BACK,date:d.toISOString(),data:{...S,round:null}})],name,{type:'text/plain'});
  const load=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);bakSay(`Die Datei „${name}“ liegt jetzt in deinen Downloads.`)};
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]})){
    try{await navigator.share({files:[file]});S.saved=Date.now();save();bakSay(`Gesichert: ${inWords(S)}.`)}catch(e){if(e.name==='AbortError')bakSay('Noch nicht gesichert.');else load()}
  }else{load();S.saved=Date.now();save()}}
// Nur übernehmen, was die App kennt, und nur in der erwarteten Form
function readBackup(txt){
  const j=JSON.parse(txt);if(j?.app!==BACK||typeof j.data?.stat!=='object')throw 0;const d=j.data,num=x=>typeof x==='number'&&isFinite(x),obj=x=>x&&typeof x==='object'?Object.entries(x):[];
  const boxes=(o,has)=>Object.fromEntries(obj(o).filter(([k,x])=>has(k)&&num(x?.box)&&num(x.t)).map(([k,x])=>[k,{box:Math.max(0,Math.min(5,x.box|0)),t:x.t,...(x.bad?{bad:1}:{})}]));
  const names=new Set(Object.keys(SEC).flatMap(k=>SEC[k].items.map(x=>k+x.name)));
  return{date:new Date(j.date),data:{stat:boxes(d.stat,k=>!full||BY[k]),verb:boxes(d.verb,k=>VERB[k]),
    own:Object.fromEntries(obj(d.own).filter(([,a])=>Array.isArray(a)).map(([k,a])=>[k,a.filter(x=>typeof x==='string').slice(0,20)])),
    prog:Object.fromEntries(obj(d.prog).filter(([k])=>names.has(k)).map(([k,x])=>[k,{...(num(x?.best)&&num(x.n)?{best:x.best,n:x.n}:{}),...(x?.box?{box:Object.fromEntries(obj(x.box).filter(([i,b])=>/^\d+$/.test(i)&&num(b)))}:{})}]))}}}
let found=null,before=null;
$('bakSave').onclick=backup;
$('bakLoad').onclick=()=>$('bakFile').click();
$('bakFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  try{found=readBackup(await f.text())}catch{found=null;return bakSay('Das ist keine Sicherung aus dieser App. Such die Datei „Englisch-Fortschritt“.')}
  const day=isNaN(found.date)?'':` vom ${found.date.toLocaleDateString('de',{day:'numeric',month:'long',year:'numeric'})}`;
  bakSay(`Sicherung${day}: ${inWords(found.data)}. Auf diesem Gerät sind es gerade ${inWords(S)}. Durch die Sicherung ersetzen?`,'<button class="main" data-bak="yes">Ja, ersetzen</button><button class="ghost" data-bak="no">Nein</button>')};
$('bakAsk').onclick=e=>{const b=e.target.closest('[data-bak]')?.dataset.bak;if(!b)return;
  if(b==='yes'&&found){before={...S};S={...S,...found.data,round:null};found=null;mine=null;save();start();bakSay('Der Fortschritt ist wieder da.','<button class="ghost" data-bak="undo">Rückgängig</button>');$('bakMsg').scrollIntoView({block:'center'})}
  else if(b==='undo'&&before){S=before;before=null;mine=null;save();start();bakSay('Alles ist wieder wie vorher.');$('bakMsg').scrollIntoView({block:'center'})}
  else{found=null;bakSay('Nichts wurde geändert.')}};
// Mikrofon-Protokoll auf der Startseite
$('micLog').ontoggle=()=>{$('micText').textContent=Voice.report()};
$('micReset').onclick=()=>{Voice.reset();$('micText').textContent=Voice.report()};

function valid(R){if(!R)return null;R.k??='v';if(R.k==='l'){const T=textOf(R);return T&&T.sol.length===R.fill?.length&&T.sol.every(x=>R.tiles.includes(x))&&(!T.rows||T.rows.every(r=>BY[r.w]))?R:null}
  return Array.isArray(R.q)&&R.q.length&&(free(R.k)||SEC[R.k]?.items[R.id])&&R.q.every(x=>itemOf(R,x))?R:null}
async function boot(d){
  await loading;
  const o=d&&d.stat?d:load();if(o)S={...S,...o};
  S.round=valid(S.round);typing=!Voice.ok||S.typing;
  $('partial').hidden=full;document.body.classList.remove('wait');route();
}
window.claude?.hot?.snapshot?.(()=>S);
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data);
}
