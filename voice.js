// Dauerhaft offenes Mikrofon: einmal antippen, dann hört es Karte für Karte zu, bis man es ausschaltet.
//
// iPhone: In iOS 27 bekommt nur die erste Sitzung sicher Ton, jede weitere kann taub sein (bugs.webkit.org 321436, 326069;
// Ursache in github.com/WebKit/WebKit/pull/84786). Deshalb bleibt dort eine einzige Sitzung über alle Karten offen.
// Endet sie doch, hilft laut den Berichten eine Sprachausgabe davor (hier stumm) und ein Start rund 0,4 s danach.
// Bleibt das Gerät so wiederholt taub, gilt der vorsichtige Modus: kurze Sitzungen, die nie abgebrochen werden.
const Voice=(()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition,ua=navigator.userAgent,KEY='wortschatz-mikro';
  const ios=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1;
  let fast=ios;
  try{const c=JSON.parse(localStorage.getItem(KEY));if(c&&c.ua===ua&&Date.now()-c.t<6048e5)fast=false}catch{}
  // Android wiederholt im Dauerbetrieb Ergebnisse, dort wird stattdessen nach jeder Äußerung neu gestartet
  const cont=()=>ios?fast:!/Android/i.test(ua);
  let r=null,want=false,h=null,armed=false,idx=0,words=0,last={i:0,n:0,t:[]},quiet=0,again=0,idle=0,err='',buf=null,worked=false,long=false,carry='';
  let warm=false,job=0,busy=false,heard=false,stale=false,watch=0,count=0,pre='',hold=false,cued=false,close=0,deaf=0;
  const split=t=>t.trim().split(/\s+/).filter(Boolean);
  const state=(s,m='')=>h&&h.state(s,m);
  // Wie lange auf mehr gewartet wird: kurz, wenn die Äußerung fertig ist, länger, wenn die Antwort bis hierher stimmt
  const patience=(alts,fin)=>h.partial(alts)?(long?2600:1500):long?(fin&&ios?(fast?1000:600):1500):fin?250:900;
  const drop=how=>{const x=r;r=null;clearTimeout(watch);if(x)try{x[how]()}catch{}};
  function open(){
    if(r||!want)return;
    err='';idx=words=0;last={i:0,n:0,t:[]};pre='';heard=stale=warm=cued=false;count++;
    const me=r=new SR();me.lang='en-US';me.continuous=cont();me.interimResults=true;me.maxAlternatives=8;
    me.onstart=()=>{if(r===me){worked=true;if(want&&!stale)state('on')}};
    me.onspeechstart=()=>{if(r===me)heard=true};
    me.onresult=e=>{
      if(r!==me)return;idle=deaf=0;heard=true;clearTimeout(watch);
      const i=e.results.length-1,x=e.results[i],all=[...x].map(a=>split(a.transcript));
      last={i,n:all[0].length,t:all[0]};
      if(!armed)return;
      const cut=(j,w)=>w.slice(j===idx?words:0).join(' ');
      let alts=all.map(w=>cut(i,w));
      // Hat die Erkennung Wörter der vorigen Karte nachträglich geändert, stimmt die Zählung vielleicht nicht mehr
      const moved=ios&&i===idx&&words>0&&all[0].slice(0,words).join(' ').toLowerCase()!==pre;
      if(moved)alts.push(...all.flatMap(w=>[w.slice(words-1).join(' '),w.slice(words+1).join(' ')]));
      if(long){
        // Ganze Sätze kommen oft in mehreren Stücken an
        let p=carry;for(let j=idx;j<i;j++)p+=' '+cut(j,split(e.results[j][0].transcript));
        p=p.trim();if(p)alts=[...alts.map(a=>(p+' '+a).trim()),...alts];
      }
      alts=[...new Set(alts.filter(Boolean))];
      if(!alts.length)return;
      // Reste der vorigen Antwort dürfen nur bestätigen, nie als falsch zählen
      if(stale){h.hear(alts,false);return}
      clearTimeout(quiet);buf=alts;
      // Sofort weiter, sobald etwas Richtiges dabei ist; sonst kurz auf mehr warten
      if(h.hear(alts,false))return;
      quiet=setTimeout(flush,moved?2500:patience(alts,x.isFinal));
    };
    me.onerror=e=>{if(r===me)err=e.error};
    me.onend=()=>{
      if(r!==me)return;r=null;clearTimeout(watch);
      if(!want)return;
      if(/not-allowed|service|audio-capture|language/.test(err)){want=false;
        return state('off',worked?'Tippe einmal auf das Mikrofon, dann höre ich weiter zu.':'Das Mikrofon ist hier nicht erlaubt. Erlaube es im Browser oder tippe die Antwort ein.')}
      if(ios&&armed&&!stale&&!heard&&++idle>2)return tired();
      if(armed&&!stale&&buf){if(long&&(!ios||fast))carry=buf[0];else flush()}
      if(ios)return loop();
      if(armed&&++idle>6){want=false;return state('off','Das Mikrofon macht Pause. Tippe darauf, dann geht es weiter.')}
      again=setTimeout(open,err==='network'?1500:80);
    };
    guard();
    try{me.start()}catch{err='service';me.onend()}
  }
  // Eine taube Sitzung meldet weder Ergebnis noch Ende. Die erste Sitzung ist nie taub.
  function guard(){
    clearTimeout(watch);if(!ios||!r||fast&&(count<2||heard||!armed))return;const me=r;
    watch=setTimeout(()=>{if(r!==me)return;drop('abort');if(want&&armed&&!heard&&(!fast||++idle>1))tired();else loop()},fast?12000:14000);
  }
  function tired(){want=false;armed=false;
    if(fast&&count>1&&++deaf>1){fast=false;try{localStorage.setItem(KEY,JSON.stringify({ua,t:Date.now()}))}catch{}}
    state('off','Ich höre nichts. Tippe noch einmal auf das Mikrofon. Hilft das nicht: App ganz schließen und neu öffnen.')}
  // iPhone, neue Sitzung: erst die stumme Sprachausgabe, dann zuhören. Nach echtem Vorlesen ist die stumme überflüssig.
  function loop(){
    if(!want||r||busy||hold||!armed&&!warm&&!fast)return;
    busy=true;const me=++job;if(armed)state('wait');
    const go=()=>{if(me===job)again=setTimeout(()=>{busy=false;if(want&&(armed||warm||fast))open()},400)};
    if(cued)go();else h.silent(go);
  }
  const cancel=()=>{job++;busy=warm=false;clearTimeout(again)};
  function flush(){clearTimeout(quiet);const b=buf;buf=null;carry='';if(armed&&b)h.hear(b,true)}
  const mute=()=>{armed=false;buf=null;carry='';clearTimeout(quiet);if(ios&&!(fast&&busy))cancel()};
  const release=()=>{if(hold){hold=false;cued=true}};
  const api={ok:!!SR,ios,
    get on(){return want},
    use(handler){h=handler},
    // direct: gleich beim Tippen öffnen, ohne Vorlauf. Geht auf dem iPhone bei der ersten Sitzung.
    start(direct){if(!SR)return;want=true;idle=0;hold=false;clearTimeout(again);clearTimeout(close);
      if(!ios){state('on');return open()}
      cancel();state(r?'on':'wait');if(!r&&direct&&!count)open()},
    // now: sofort schließen. Sonst bleibt es auf dem iPhone kurz offen, falls gleich die nächste Übung beginnt.
    stop(now){want=false;mute();cancel();clearTimeout(close);
      if(!ios)drop('abort');else if(fast){if(now)drop('stop');else close=setTimeout(()=>{if(!want)drop('stop')},15000)}state('off')},
    mute,
    // iPhone: das Mikrofon schon vor der nächsten Karte bereit machen
    prepare(){release();if(ios&&want){warm=true;loop()}},
    // Solange das iPhone zuhört, bleibt die Sprachausgabe stumm. Deshalb erst die Sitzung beenden.
    free(done){let n=0;if(ios){hold=true;cancel()}
      const go=()=>{if(!ios||!r)return done();if(fast||++n>12){drop('abort');return setTimeout(done,150)}setTimeout(go,100)};go()},
    // Ab jetzt zählt nur noch, was neu gesagt wird. sentence=true: Stücke zu einem Satz zusammensetzen
    arm(sentence=false){long=sentence;buf=null;carry='';clearTimeout(quiet);idx=last.i;words=last.n;pre=last.t.join(' ').toLowerCase();armed=true;release();
      if(ios&&want){if(r){stale=!fast&&heard;state(stale?'wait':'on');if(fast)guard()}else if(busy)state('wait');else loop()}}};
  // Ein Fehler der Spracherkennung darf die Übung nicht anhalten
  for(const k of ['start','stop','mute','prepare','arm']){const f=api[k];api[k]=(...a)=>{try{return f(...a)}catch(e){console.error(e)}}}
  return api;
})();
