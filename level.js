// Sicherheitsstufen je Wort und Wortvergleich über Grundformen (für "Welche Texte passen zu den gelernten Wörtern?")
const LV=[['neu','Neu'],['unsicher','Unsicher'],['geht','Geht so'],['sicher','Sicher'],['sitzt','Sitzt']];
// Fach 0–5 aus der Vokabelübung: 0 zuletzt falsch, 5 fünfmal in Folge richtig
const lvOf=s=>!s?0:s.box<1?1:s.box<3?2:s.box<5?3:4;
// Kleine Wörter, die jeder Satz braucht. Sie zählen weder als bekannt noch als unbekannt.
const BASIC=new Set(`a an the i you he she it we they me him her us them my your his its our their mine yours hers ours theirs this that these those
am is are was were be been being do does did done have has had having will would can could may might must shall should not no yes and or but if so as than then to of in on at by for from with into out up down off over about
what who where when why how which there here all some any let please oh ok okay mr mrs dr s t ll re ve d m one two three four five six seven eight nine ten`.split(/\s+/));
const IRREG={};for(const l of `go went gone goes|see saw seen|eat ate eaten|drink drank drunk|buy bought|bring brought|think thought|take took taken|give gave given|get got gotten|come came|make made|say said|tell told|find found|know knew known|speak spoke spoken|write wrote written|leave left|meet met|feel felt|sleep slept|keep kept|lose lost|sit sat|stand stood|understand understood|run ran|swim swam swum|sing sang sung|begin began begun|break broke broken|steal stole stolen|forget forgot forgotten|drive drove driven|ride rode ridden|fly flew flown|wear wore worn|wake woke woken|fall fell fallen|send sent|spend spent|build built|pay paid|hear heard|read|sell sold|hold held|teach taught|catch caught|win won|grow grew grown|show showed shown|choose chose chosen|child children|man men|woman women|foot feet|tooth teeth|mouse mice|person people|life lives|wife wives|knife knives|leaf leaves|good better best|bad worse worst`.split('|')){const a=l.split(' ');for(const x of a)IRREG[x]=a[0]}
const STEM=new Map();
const stem=w=>{let r=STEM.get(w);if(r)return r;r=Object.hasOwn(IRREG,w)?IRREG[w]:w;
  if(r===w){if(/ies$|ied$/.test(r)&&r.length>4)r=r.slice(0,-3)+'y';
    else if(/(s|x|z|ch|sh|o)es$/.test(r))r=r.slice(0,-2);
    else if(/[^su]s$/.test(r)&&r.length>3)r=r.slice(0,-1);
    else if(/[aeiouy].*ing$/.test(r)&&r.length>5)r=r.slice(0,-3);
    else if(/[aeiouy].*ed$/.test(r)&&r.length>4)r=r.slice(0,-2)}
  if(Object.hasOwn(IRREG,r))r=IRREG[r];
  r=r.replace(/([bdgkmnprt])\1$/,'$1').replace(/([^e])e$/,'$1');STEM.set(w,r);return r};
// Die inhaltlichen Wörter eines englischen Textes als Grundformen
const stems=t=>new Set(basic(t).replace(/'(s|re|ll|ve|d|m)\b/g,' ').replace(/n't\b/g,' ').replace(/'/g,'').split(' ').filter(w=>w.length>1&&!BASIC.has(w)).map(stem));
