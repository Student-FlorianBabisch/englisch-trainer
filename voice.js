// Dauerhaft offenes Mikrofon: einmal antippen, dann hört es Karte für Karte zu, bis man es ausschaltet.
//
// iPhone: Ab iOS 27 ist die Spracherkennung nach der ersten Sitzung taub (bugs.webkit.org/show_bug.cgi?id=321436).
// Was laut den Berichten dort hilft: vor jeder Sitzung eine Sprachausgabe (hier stumm), kurz danach starten,
// continuous=false, und eine Sitzung möglichst nicht mit stop() oder abort() abbrechen, sondern ausreden lassen.
const Voice=(()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition,ua=navigator.userAgent;
  const ios=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1;
  // Android wiederholt im Dauerbetrieb Ergebnisse, dort wird stattdessen nach jeder Äußerung neu gestartet
  const cont=!ios&&!/Android/i.test(ua);
  let r=null,want=false,h=null,armed=false,idx=0,words=0,last={i:0,n:0},quiet=0,again=0,idle=0,err='',buf=null,worked=false,long=false,carry='';
  let warm=false,job=0,busy=false,heard=false,stale=false,watch=0;
  const split=t=>t.trim().split(/\s+/).filter(Boolean);
  const state=(s,m='')=>h&&h.state(s,m);
  // Wie lange auf mehr gewartet wird: kurz, wenn die Äußerung fertig ist, länger, wenn die Antwort bis hierher stimmt
  const patience=(alts,fin)=>h.partial(alts)?(long?2600:1500):long?(fin&&ios?600:1500):fin?250:900;
  function open(){
    if(r||!want)return;
    err='';idx=words=0;last={i:0,n:0};heard=stale=warm=false;
    const me=r=new SR();me.lang='en-US';me.continuous=cont;me.interimResults=true;me.maxAlternatives=8;
    me.onstart=()=>{if(r===me){worked=true;if(want&&!stale)state('on')}};
    me.onspeechstart=()=>{heard=true};
    me.onresult=e=>{
      if(r!==me)return;idle=0;heard=true;
      const i=e.results.length-1,x=e.results[i],all=[...x].map(a=>split(a.transcript));
      last={i,n:all[0].length};
      if(!armed)return;
      const cut=(j,w)=>w.slice(j===idx?words:0).join(' ');
      let alts=all.map(w=>cut(i,w));
      if(long){
        // Ganze Sätze kommen oft in mehreren Stücken an
        let pre=carry;for(let j=idx;j<i;j++)pre+=' '+cut(j,split(e.results[j][0].transcript));
        pre=pre.trim();if(pre)alts=[...alts.map(a=>(pre+' '+a).trim()),...alts];
      }
      alts=[...new Set(alts.filter(Boolean))];
      if(!alts.length)return;
      // Reste der vorigen Antwort dürfen nur bestätigen, nie als falsch zählen
      if(stale){h.hear(alts,false,true);return}
      clearTimeout(quiet);buf=alts;
      // Sofort weiter, sobald etwas Richtiges dabei ist; sonst kurz auf mehr warten
      if(h.hear(alts,false))return;
      quiet=setTimeout(flush,patience(alts,x.isFinal));
    };
    me.onerror=e=>{if(r===me)err=e.error};
    me.onend=()=>{
      if(r!==me)return;r=null;clearTimeout(watch);
      if(!want)return;
      if(/not-allowed|service|audio-capture|language/.test(err)){want=false;
        return state('off',worked?'Tippe einmal auf das Mikrofon, dann höre ich weiter zu.':'Das Mikrofon ist hier nicht erlaubt. Erlaube es im Browser oder tippe die Antwort ein.')}
      if(ios&&armed&&!stale&&!heard&&++idle>2)return tired();
      if(armed&&!stale&&buf){if(long&&!ios)carry=buf[0];else flush()}
      if(ios)return loop();
      if(armed&&++idle>6){want=false;return state('off','Das Mikrofon macht Pause. Tippe darauf, dann geht es weiter.')}
      again=setTimeout(open,err==='network'?1500:80);
    };
    // Eine taube Sitzung meldet weder Ergebnis noch Ende
    if(ios)watch=setTimeout(()=>{if(r!==me)return;r=null;try{me.abort()}catch{}
      if(want&&armed&&!heard)tired();else loop()},14000);
    try{me.start()}catch{err='service';me.onend()}
  }
  function tired(){want=false;armed=false;state('off','Ich höre nichts. Tippe noch einmal auf das Mikrofon. Hilft das nicht: App ganz schließen und neu öffnen.')}
  // iPhone: erst die alte Sitzung ausreden lassen, dann stumme Sprachausgabe, dann zuhören
  function loop(){
    if(!want||r||busy||!armed&&!warm)return;
    busy=true;const me=++job;if(armed)state('wait');
    h.silent(()=>{if(me===job)again=setTimeout(()=>{busy=false;if(want&&(armed||warm))open()},400)});
  }
  const cancel=()=>{job++;busy=warm=false;clearTimeout(again)};
  function flush(){clearTimeout(quiet);const b=buf;buf=null;carry='';if(armed&&b)h.hear(b,true)}
  const mute=()=>{armed=false;buf=null;carry='';clearTimeout(quiet);if(ios)cancel()};
  const api={ok:!!SR,ios,
    get on(){return want},
    use(handler){h=handler},
    start(){if(!SR)return;want=true;idle=0;clearTimeout(again);if(ios){cancel();state('wait')}else{state('on');open()}},
    stop(){want=false;mute();clearTimeout(again);if(!ios){const x=r;r=null;if(x)try{x.abort()}catch{}}state('off')},
    mute,
    // iPhone: kurz vor der nächsten Karte schon vorbereiten, damit das Mikrofon dort gleich offen ist
    prepare(){if(ios&&want){warm=true;loop()}},
    // Solange das iPhone zuhört, bleibt die Sprachausgabe stumm. Deshalb erst die Sitzung enden lassen.
    free(done){let n=0;const go=()=>{if(!ios||!r)return done();if(++n>12){const x=r;r=null;clearTimeout(watch);try{x.abort()}catch{}return setTimeout(done,150)}setTimeout(go,100)};go()},
    // Ab jetzt zählt nur noch, was neu gesagt wird. sentence=true: Stücke zu einem Satz zusammensetzen
    arm(sentence=false){long=sentence;buf=null;carry='';clearTimeout(quiet);idx=last.i;words=last.n;armed=true;
      if(ios&&want){if(r){stale=heard;state(stale?'wait':'on')}else if(busy)state('wait');else loop()}}};
  // Ein Fehler der Spracherkennung darf die Übung nicht anhalten
  for(const k of ['start','stop','mute','prepare','arm']){const f=api[k];api[k]=(...a)=>{try{return f(...a)}catch(e){console.error(e)}}}
  return api;
})();
