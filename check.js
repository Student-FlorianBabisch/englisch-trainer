// Vergleichen von Antworten: Grundformen, Tippfehler, gleich klingende Wörter, Satzmuster
const NUM='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),
  TENS='twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const say2=n=>n<20?NUM[n]:TENS[(n/10|0)-2]+(n%10?' '+NUM[n%10]:'');
const sayNum=(m,n)=>{n=+n;return ' '+(n<100?say2(n):n%1000===0&&n<100000?say2(n/1000)+' thousand':n===100?'hundred':n<1000?NUM[n/100|0]+' hundred'+(n%100?' '+say2(n%100):''):n>=1100&&n<2000||n>2009&&n<2100?say2(n/100|0)+' '+say2(n%100):String(n))+' '};
const UK={colour:'color',colours:'colors',coloured:'colored',colourful:'colorful',favourite:'favorite',favourites:'favorites',neighbour:'neighbor',neighbours:'neighbors',flavour:'flavor',behaviour:'behavior',honour:'honor',humour:'humor',labour:'labor',harbour:'harbor',rumour:'rumor',centre:'center',theatre:'theater',metre:'meter',metres:'meters',kilometre:'kilometer',kilometres:'kilometers',litre:'liter',litres:'liters',grey:'gray',travelling:'traveling',travelled:'traveled',traveller:'traveler',cancelled:'canceled',jewellery:'jewelry',jeweller:'jeweler',tyre:'tire',tyres:'tires',programme:'program',cheque:'check',apologise:'apologize',organise:'organize',realise:'realize',recognise:'recognize',licence:'license',practise:'practice',pyjamas:'pajamas',cosy:'cozy',plough:'plow',aeroplane:'airplane',aluminium:'aluminum',defence:'defense',offence:'offense',moustache:'mustache',sceptical:'skeptical',mum:'mom',ok:'okay',learnt:'learned',spelt:'spelled',dreamt:'dreamed',burnt:'burned',bandaid:'band aid',wifi:'wi fi',alright:'all right',email:'e mail'};
const basic=s=>(' '+s.toLowerCase()+' ').replace(/[’‘´`]/g,"'").replace(/(\d)[:.](\d\d)(?!\d)/g,(m,a,b)=>b==='00'?a:a+' '+b).replace(/\d+/g,m=>+m<1e5?sayNum(m,m):m)
  .replace(/[-–]/g,' ').replace(/[^a-z0-9' ]/g,' ').replace(/\b[a-z]+\b/g,w=>Object.hasOwn(UK,w)?UK[w]:w).replace(/\s+/g,' ').trim();
// Einzelwort: ohne Artikel, "to" und Satzzeichen
const norm=s=>basic(s).replace(/'/g,'').replace(/^((to|the|a|an)\s+)+(?=\S)/,'').replace(/ please$/,'');
// Satz: Kurzformen ausgeschrieben, "please" egal
const SHORT={im:'i am',ive:'i have',dont:'do not',doesnt:'does not',didnt:'did not',isnt:'is not',arent:'are not',wasnt:'was not',cant:'can not',cannot:'can not',wont:'will not',thats:'that is',whats:'what is',youre:'you are',theyre:'they are',havent:'have not',gonna:'going to',wanna:'want to',gotta:'got to'};
const normS=s=>{
  let t=' '+basic(s)+' ';
  t=t.replace(/ won't /g,' will not ').replace(/ can't /g,' can not ').replace(/ let's /g,' let us ').replace(/n't /g,' not ')
   .replace(/'m /g,' am ').replace(/'re /g,' are ').replace(/'ll /g,' will ').replace(/'ve /g,' have ').replace(/'d /g,' would ')
   .replace(/ (it|he|she|that|this|what|where|who|how|there|here|when|everything|name)'s /g,' $1 is ').replace(/'/g,'')
   .replace(/ ([a-z]+)(?= )/g,(m,w)=>' '+(Object.hasOwn(SHORT,w)?SHORT[w]:w)).replace(/ please(?= )/g,' ').replace(/ oclock(?= )/g,' o clock');
  return t.replace(/\s+/g,' ').trim();
};
const SAME={};for(const g of SOUND.split('|')){const a=g.split(' ');for(const x of a)SAME[x]=(SAME[x]||[]).concat(a)}
const EAR={};for(const g of ['to too two','their there','your youre','by buy bye','for four','right write','here hear','know no','meat meet','week weak','son sun','one won','our hour','wear where','its it','see sea','red read','eight ate','new knew','than then','which witch','whose whos','flour flower','piece peace','wait weight','passed past']){const a=g.split(' ');for(const x of a)EAR[x]=a[0]}
const ear=t=>t.split(' ').map(w=>Object.hasOwn(EAR,w)?EAR[w]:w).join(' ');

// Höchstens ein falscher, fehlender, zusätzlicher oder vertauschter Buchstabe
const oneOff=(a,b)=>{
  if(a===b)return true; if(Math.abs(a.length-b.length)>1)return false;
  let i=0;while(i<a.length&&a[i]===b[i])i++;
  const x=a.slice(i),y=b.slice(i);
  return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2));
};

// Satzmuster: {a/b} wählt aus, [x] kann wegfallen, [+x] kann wegfallen, wird aber in der Lösung gezeigt
function expand(p){
  let i=0;
  const seq=end=>{let out=[''];const alts=[];
    for(;i<p.length;){const c=p[i];
      if(end.includes(c)){break}
      if(c==='/'&&end==='}'){i++;alts.push(out);out=[''];continue}
      let part;
      if(c==='{'){i++;part=seq('}');i++}
      else if(c==='['){i++;let show=p[i]==='+'||p[i]===','||p[i]==='.';if(p[i]==='+')i++;const x=seq(']');i++;part=show?[...x,'']:['',...x]}
      else{let j=i;while(j<p.length&&!'{}[]/'.includes(p[j]))j++;if(j===i)j++;part=[p.slice(i,j)];i=j}
      const n=[];for(const a of out)for(const b of part)n.push(a+b);out=n;
    }
    alts.push(out);return alts.flat()};
  return seq('');
}
const tidy=(t,de)=>{t=t.replace(/\b(do|does|did|can) not\b/gi,(m,a)=>a.toLowerCase()==='can'?a+"'t":a+"n't").replace(/\s+/g,' ').replace(/ ([,.?!])/g,'$1').trim();t=t[0].toUpperCase()+t.slice(1).replace(/[.]$/,'');
  t=t.replace(/^(Yes|No|Excuse me|Good morning|Good evening|Great|Okay)(?= (?!problem|worries|way)[A-Za-z])/,'$1,').replace(/^Thank you(?= (?!very|so|for)[a-z])/,'Thank you,').replace(/(\w) (thank you|thanks)( and you)?$/i,(m,a,b,c)=>a+', '+b.toLowerCase()+(c?'. And you':'')).replace(/([.?!]) ([a-z])/g,(m,a,b)=>a+' '+b.toUpperCase());
  if(/bitte/i.test(de)&&!/please/i.test(t)&&!/^(here|there you go|no,)/i.test(t))t=t.replace(/([?!]?)$/,', please$1');
  const e=de.trim().slice(-1);return /[.?!]$/.test(t)?t:t+(/[?!]/.test(e)?e:'.')};

/* ---------- Gesprochenes großzügiger vergleichen ---------- */
// Klangbild: gleiche oder für die Erkennung kaum unterscheidbare Laute fallen zusammen (ship/sheep, bed/bet, wine/vine)
const FOLD=new Map();
const fold=w=>{let r=FOLD.get(w);if(r!=null)return r;
  r=w.toLowerCase().replace(/[^a-z]/g,'').replace(/^(kn|gn|pn)/,'n').replace(/^wr/,'r').replace(/^ps/,'s').replace(/mb$/,'m').replace(/^wh(?=o)/,'h').replace(/wh/g,'w')
   .replace(/igh/g,'I').replace(/(ough|augh)t/g,'Ot').replace(/ph/g,'f').replace(/tch|ch/g,'C').replace(/sh|(?<=.)ti(?=on)|ci(?=a|ous)/g,'S').replace(/th/g,'s').replace(/dg|j/g,'C')
   .replace(/c(?=[eiy])/g,'s').replace(/ck|c|q/g,'k').replace(/x/g,'ks')
   .replace(/([aiou])([bdfgklmnprstvzCS])e(s?)$/,(m,v,c,s)=>v.toUpperCase()+c+s).replace(/ai|ay|ey|eigh/g,'A').replace(/ow|ou/g,'W').replace(/oa/g,'O').replace(/oo|ew|ue/g,'u').replace(/ee|ea|ie/g,'i').replace(/^(.{1,2})y$/,'$1I').replace(/y$/,'i')
   .replace(/v|w/g,'v').replace(/z/g,'s').replace(/(.)\1+/g,'$1').replace(/d$/,'t').replace(/b$/,'p').replace(/g$/,'k').replace(/v$/,'f');
  FOLD.set(w,r);return r};
const alike=(a,b)=>{if(a===b)return true;const x=fold(a),y=fold(b);if(x.length<2)return false;return x===y||x.length>4&&(x+'s'===y||y+'s'===x)};
// Einzelwort: Füllwörter drumherum, getrennt geschriebene oder ähnlich klingende Wörter gelten
function heardWord(g,t){
  if(g.replace(/ /g,'')===t.replace(/ /g,''))return true;
  const a=g.split(' '),b=t.split(' ');
  if(t.length>2&&a.length<=b.length+3&&!a.includes('not')&&(' '+g+' ').includes(' '+t+' '))return true;
  return a.length===b.length&&a.every((x,i)=>x===b[i]||!BASIC.has(x)&&!BASIC.has(b[i])&&alike(x,b[i]));
}
// Satz: gleich viele Wörter, höchstens jedes fünfte klingt nur ähnlich. Kleine Wörter und Verbformen müssen stimmen.
function heardLine(g,t){
  const a=g.split(' '),b=t.split(' ');if(a.length!==b.length||a.length<3)return a.join('')===b.join('');
  let n=0;const max=Math.max(1,a.length/5|0);
  return a.every((x,i)=>x===b[i]||++n<=max&&!BASIC.has(x)&&!BASIC.has(b[i])&&!Object.hasOwn(IRREG,x)&&!Object.hasOwn(IRREG,b[i])&&stem(x)!==stem(b[i])&&alike(x,b[i]));
}
