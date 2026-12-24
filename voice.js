// Dauerhaft offenes Mikrofon: einmal antippen, dann hört es Karte für Karte zu, bis man es ausschaltet.
//
// iPhone: Ab iOS 27 ist die Spracherkennung nach der ersten Sitzung taub (bugs.webkit.org/show_bug.cgi?id=321436).
// Was laut den Berichten dort hilft: vor jeder Sitzung etwas vorlesen, kurz danach starten,
// continuous=false, und eine Sitzung nie mit stop() oder abort() abbrechen, sondern ausreden lassen.
const Voice=(()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition,ua=navigator.userAgent;
  const ios=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1;
  // Android wiederholt im Dauerbetrieb Ergebnisse, dort wird stattdessen nach jeder Äußerung neu gestartet
  const cont=!ios&&!/Android/i.test(ua);
  let r=null,want=false,h=null,armed=false,idx=0,words=0,last={i:0,n:0},quiet=0,again=0,idle=0,err='',pause=1300,buf=null,worked=false,long=false,carry='';
  let cue=null,turn=0,cueing=false,heard=false,watch=0;
  const split=t=>t.trim().split(/\s+/).filter(Boolean);
  const state=(s,m='')=>h&&h.state(s,m);
  function open(){
    if(r||!want)return;
    err='';idx=words=0;last={i:0,n:0};heard=false;
    const me=r=new SR(),mine=turn;me.lang='en-US';me.continuous=cont;me.interimResults=true;me.maxAlternatives=5;
    me.onstart=()=>{if(r===me){worked=true;if(want)state('on')}};
    me.onspeechstart=()=>{heard=true};
    me.onresult=e=>{
      if(r!==me)return;idle=0;heard=true;
      const i=e.results.length-1,x=e.results[i],all=[...x].map(a=>split(a.transcript));
      last={i,n:all[0].length};
      if(!armed||ios&&mine!==turn)return;
      const cut=(j,w)=>w.slice(j===idx?words:0).join(' ');
      let alts=all.map(w=>cut(i,w));
      if(long){
        // Ganze Sätze kommen oft in mehreren Stücken an
        let pre=carry;for(let j=idx;j<i;j++)pre+=' '+cut(j,split(e.results[j][0].transcript));
        pre=pre.trim();if(pre)alts=[...alts.map(a=>(pre+' '+a).trim()),...alts];
      }
      alts=[...new Set(alts.filter(Boolean))];
      if(!alts.length)return;
      clearTimeout(quiet);buf=alts;
      // Sofort weiter, sobald etwas Richtiges dabei ist; sonst kurz auf mehr warten
      if(h.hear(alts,false))return;
      quiet=setTimeout(flush,x.isFinal&&!long?Math.min(700,pause):pause);
    };
    me.onerror=e=>{if(r===me)err=e.error};
    me.onend=()=>{
      if(r!==me)return;r=null;clearTimeout(watch);
      if(!want)return;
      const live=!ios||mine===turn;
      if(live&&armed&&buf){if(long&&!ios)carry=buf[0];else flush()}
      if(/not-allowed|service|audio-capture|language/.test(err)){want=false;
        return state('off',worked?'Tippe einmal auf das Mikrofon, dann höre ich weiter zu.':'Das Mikrofon ist hier nicht erlaubt. Erlaube es im Browser oder tippe die Antwort ein.')}
      if(ios){if(cueing||!armed||mine!==turn)return;
        if(++idle>2)return tired();cue={t:'Ich höre zu.',l:'de-DE'};return ready()}
      if(armed&&++idle>6){want=false;return state('off','Das Mikrofon macht Pause. Tippe darauf, dann geht es weiter.')}
      again=setTimeout(open,err==='network'?1500:250);
    };
    // Eine taube Sitzung meldet weder Ergebnis noch Ende
    if(ios)watch=setTimeout(()=>{if(r!==me)return;r=null;try{me.abort()}catch{}
      if(want&&armed&&!cueing&&mine===turn){if(heard)ready();else tired()}},14000);
    try{me.start()}catch{err='service';me.onend()}
  }
  function tired(){want=false;armed=false;state('off','Ich höre nichts. Tippe noch einmal auf das Mikrofon. Hilft das nicht: App ganz schließen und neu öffnen.')}
  // iPhone: erst die alte Sitzung ausreden lassen, dann vorlesen, dann zuhören
  function ready(){
    if(!want||!armed)return;clearTimeout(again);const at=turn;
    if(r){again=setTimeout(ready,150);return}
    const c=cue;cue=null;cueing=true;
    const listen=()=>{again=setTimeout(()=>{cueing=false;if(want&&armed&&at===turn){state('on');open()}},400)};
    if(c){state('wait');h.say(c.t,c.l,()=>{if(at===turn)listen()})}else listen();
  }
  function flush(){clearTimeout(quiet);const b=buf;buf=null;carry='';if(armed&&b)h.hear(b,true)}
  const mute=()=>{armed=false;turn++;cueing=false;buf=null;carry='';clearTimeout(quiet);if(ios)clearTimeout(again)};
  return{ok:!!SR,ios,
    get on(){return want},
    use(handler){h=handler},
    start(){if(!SR)return;want=true;idle=0;clearTimeout(again);state(ios?'wait':'on');if(!ios)open()},
    stop(){want=false;mute();clearTimeout(again);if(!ios){const x=r;r=null;if(x)try{x.abort()}catch{}}state('off')},
    mute,
    // Ab jetzt zählt nur noch, was neu gesagt wird. sentence=true: Stücke zu einem Satz zusammensetzen
    // spoken: was auf dem iPhone vorher vorgelesen wird, {t:Text,l:Sprache}, oder null, wenn gerade schon etwas vorgelesen wurde
    arm(ms=1300,sentence=false,spoken=null){pause=ms;long=sentence;buf=null;carry='';clearTimeout(quiet);idx=last.i;words=last.n;armed=true;
      if(ios){turn++;cueing=false;cue=spoken;if(want)ready()}}};
})();
