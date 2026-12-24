// Verben beugen: liest VERBS und bildet daraus alle Zeiten, Fragen und Verneinungen
const PRON=['I','you','he','she','it','we','they'];
const VERB_LIST=[],VERB={};
for(const l of VERBS.trim().split('\n')){const [b,s,p,pp,g,de,lv,f]=l.split('|'),id=VERB[b]?`${b} (${de})`:b;
  const v={id,b,s,p:p.split('/'),pp:pp.split('/'),g:g.split('/'),de,level:+lv,irr:f.includes('u'),stative:f.includes('s'),itOnly:f.includes('i')};
  VERB_LIST.push(v);VERB[id]=v}
// sig: Signalwort, use: wann man die Zeit braucht, ing: braucht die -ing-Form
const TENSES=[
  {id:'pr',de:'Gegenwart',en:'Simple Present',sig:'every day',sigDe:'jeden Tag',use:'Was regelmäßig passiert oder immer stimmt.'},
  {id:'pc',de:'Verlaufsform der Gegenwart',en:'Present Continuous',sig:'right now',sigDe:'gerade jetzt',use:'Was gerade in diesem Moment passiert.',ing:true},
  {id:'pa',de:'Vergangenheit',en:'Simple Past',sig:'yesterday',sigDe:'gestern',use:'Was zu einer bestimmten Zeit passiert und vorbei ist.'},
  {id:'uc',de:'Verlaufsform der Vergangenheit',en:'Past Continuous',sig:'at 8 o’clock yesterday',sigDe:'gestern um acht',use:'Was damals gerade im Gange war.',ing:true},
  {id:'pp',de:'Present Perfect',en:'have + dritte Form',sig:'already',sigDe:'schon, bis jetzt',use:'Was bis jetzt passiert ist, ohne genaue Zeitangabe.'},
  {id:'hc',de:'Present Perfect Continuous',en:'have been + -ing',sig:'for two hours',sigDe:'seit zwei Stunden',use:'Was in der Vergangenheit begann und bis jetzt andauert.',ing:true},
  {id:'qp',de:'Past Perfect',en:'had + dritte Form',sig:'before that',sigDe:'davor schon',use:'Was noch vor einem anderen Ereignis in der Vergangenheit passiert war.'},
  {id:'wi',de:'Zukunft mit will',en:'Future: will',sig:'tomorrow',sigDe:'morgen',use:'Spontane Entschlüsse, Versprechen und Vermutungen.'},
  {id:'gt',de:'Zukunft mit going to',en:'Future: going to',sig:'next week',sigDe:'nächste Woche',use:'Was man schon geplant hat.'}];
const TENSE=Object.fromEntries(TENSES.map(t=>[t.id,t]));
const tensesOf=v=>TENSES.filter(t=>!t.ing||!v.stative);
const cap=s=>s[0].toUpperCase()+s.slice(1);
const NOT={do:"don't",does:"doesn't",did:"didn't",is:"isn't",are:"aren't",was:"wasn't",were:"weren't",have:"haven't",has:"hasn't",had:"hadn't",will:"won't",am:'am not'};
// type: '+' Aussage, '?' Frage, '-' Verneinung. Liefert alle richtigen Sätze, der übliche zuerst.
function conj(v,t,who,type='+'){
  const he=who==='he'||who==='she'||who==='it',isBe=v.b==='be',am=who==='I'?'am':he?'is':'are',was=who==='I'||he?'was':'were',have=he?'has':'have';
  let aux,rest;
  if(t==='pr'){if(isBe){aux=am;rest=['']}else if(type==='+'){aux='';rest=[he?v.s:v.b]}else{aux=he?'does':'do';rest=[v.b]}}
  else if(t==='pa'){if(isBe){aux=was;rest=['']}else if(type==='+'){aux='';rest=v.p}else{aux='did';rest=[v.b]}}
  else if(t==='pc'){aux=am;rest=v.g}
  else if(t==='uc'){aux=was;rest=v.g}
  else if(t==='pp'){aux=have;rest=v.pp}
  else if(t==='hc'){aux=have;rest=v.g.map(x=>'been '+x)}
  else if(t==='qp'){aux='had';rest=v.pp}
  else if(t==='wi'){aux='will';rest=[v.b]}
  else{aux=am;rest=['going to '+v.b]}
  return rest.map(r=>(type==='?'?`${cap(aux)} ${who} ${r}`:type==='-'?`${cap(who)} ${NOT[aux]} ${r}`:`${cap(who)} ${aux} ${r}`).replace(/\s+/g,' ').trim())}
const three=v=>v.b==='be'?'be – was/were – been':[v.b,v.p.join('/'),v.pp.join('/')].join(' – ');
// Warum die Form so heißt
function whyForm(v,t,who,type){
  const he=/^(he|she|it)$/.test(who),irr=v.irr?`Unregelmäßig: ${three(v)}`:'';
  if(v.b==='be')return t==='pr'?'be in der Gegenwart: I am, he is, you are.':t==='pa'?'be in der Vergangenheit: I was, he was, you were.':irr;
  if(type!=='+'&&(t==='pr'||t==='pa'))return `Nach ${t==='pa'?'did und didn’t':he?'does und doesn’t':'do und don’t'} steht die Grundform: ${v.b}.`;
  if(t==='pr')return he?`Bei he, she, it bekommt das Verb ein -s: ${v.s}.`:`Bei ${who} steht die Grundform: ${v.b}.`;
  if(t==='pa'||t==='pp'||t==='qp'){const a=t==='pp'?`${he?'has':'have'} + dritte Form. `:t==='qp'?'had + dritte Form. ':'';return a+(irr||`Regelmäßig mit -ed: ${v.p.join(' oder ')}`)+'.'}
  if(t==='wi')return `will + Grundform: ${v.b}.`;
  const am=who==='I'?'am':he?'is':'are';
  if(t==='gt')return `${am} going to + Grundform: ${v.b}.`;
  return `${t==='pc'?am:t==='uc'?(who==='I'||he?'was':'were'):(he?'has':'have')+' been'} + -ing: ${v.g.join(' oder ')}.`}
// Eine Karte. key: "verb|zeit|person|art" oder "verb|f" für die drei Grundformen
const SIGNAL=/ (every day|right now|now|at the moment|at 8 o clock yesterday|at eight o clock yesterday|yesterday|already|just|for two hours|before that|tomorrow|next week)(?= )/g;
const CARDS=new Map();
function verbCard(key){
  if(CARDS.has(key))return CARDS.get(key);
  const [id,t,who,type]=String(key).split('|'),v=VERB[id];let c=null;
  if(v&&t==='f'){const en=[];for(const p of v.b==='be'?['was, were','was']:v.p)for(const q of v.pp)en.push(`${v.b}, ${p}, ${q}`);
    const n=en.map(normS),forms=en.flatMap((e,i)=>{const w=n[i].slice(normS(v.b).length+1);return[[n[i],e],[w,e]]});
    c={task:'Die drei Grundformen',de:v.b,hint:`${v.de}|Sag die Vergangenheit und die dritte Form.`,en:[{t:en[0]}],forms,note:v.irr?'Unregelmäßig, am besten zusammen merken.':'Regelmäßig: zweimal -ed.'}}
  else if(v&&TENSE[t]&&PRON.includes(who)&&['+','?','-'].includes(type)&&(!TENSE[t].ing||!v.stative)){
    const T=TENSE[t],en=conj(v,t,who,type).map(x=>x+(type==='?'?'?':'.')),forms=[];
    for(const e of en){const n=normS(e);forms.push([n,e]);
      // Das Verb allein genügt, die Person darf fehlen
      if(type!=='?')forms.push([n.replace(/^\S+ /,''),e]);
      // he's gone und I'd gone sind hier has und had
      if(type!=='?'&&(t==='pp'||t==='hc')&&/^(he|she|it)$/.test(who))forms.push([n.replace(/ has /,' is '),e]);
      if(type!=='?'&&t==='qp')forms.push([n.replace(/ had /,' would '),e])}
    c={task:T.de,de:`${who} + ${v.b}`,hint:`${v.de}|${type==='?'?'Als Frage: ':type==='-'?'Verneint: ':''}${T.sig} (${T.sigDe})`,en:en.map(t=>({t})),forms,note:whyForm(v,t,who,type)}}
  if(c)Object.assign(c,{key,long:true,verb:v});
  CARDS.set(key,c);return c}
// Gleich klingende Wörter, die die Spracherkennung statt der Verbform schreibt
const HOM={};for(const g of ['threw through','blew blue','rode road','heard herd','made maid','bred bread','caught court','sought sort','fought fort','sent cent scent','sewn sown','worn warn','grown groan','thrown throne','wore war','tied tide','missed mist','guessed guest','packed pact','allowed aloud','flew flu','rowed road','laid lade','won one','ate eight','read red','knew new','bored board','paused paws','led lead','sees seas','brakes breaks','brake break']){const [a,...b]=g.split(' ');for(const x of b)(HOM[x]??=[]).push(a)}
const formSet=v=>v.set??=new Set([v.b,v.s,...v.p,...v.pp,...v.g].flatMap(x=>x.split(' ')));
function checkVerb(c,given,spoken){
  const g=(' '+normS(given)+' ').replace(SIGNAL,'').trim();if(!g)return null;
  const hit=c.forms.find(f=>f[0]===g);if(hit)return hit[1];
  if(!spoken)return null;
  const own=formSet(c.verb),a=g.split(' ');
  const fits=(x,y)=>x===y||(HOM[x]||[]).includes(y)&&!own.has(x)||!own.has(x)&&!BASIC.has(x)&&!BASIC.has(y)&&alike(x,y);
  return c.forms.find(f=>{const b=f[0].split(' ');if(g.replace(/ /g,'')===f[0].replace(/ /g,''))return true;
    // Füllwörter davor sind erlaubt, wenn die ganze Form mit Person kommt
    const e=b.length>1&&PRON.some(p=>f[0].startsWith(p.toLowerCase()+' '))?a.slice(-b.length):a;
    return e.length===b.length&&e.every((x,i)=>fits(x,b[i]))})?.[1]||null}
