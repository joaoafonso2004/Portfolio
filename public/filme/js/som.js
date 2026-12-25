// Som feito na hora: vento, uma nota grave e um acorde. Vem ligado: comeca no primeiro clique, toque
// ou tecla, que antes disso os browsers nao deixam. O botao Sound desliga-o, e fica desligado para a proxima.
window.SOM=(()=>{let a,G,ru,rf,rg,su,sg,ac=[],af,ag,on=false,ult='',mudo=false,bt=null;
 const quer=()=>{try{return localStorage.getItem('som')!=='0'}catch{return true}},guarda=v=>{try{localStorage.setItem('som',v?'1':'0')}catch{}};
 const vol=(t=.35)=>{if(a)G.gain.setTargetAtTime(on&&!mudo?.8:0,a.currentTime,t)},poe=(v,t)=>{on=v;ult='';vol(t);bt?.setAttribute('aria-pressed',v)};
 const tenta=()=>{if(!a)liga();a.resume().then(()=>{if(a.state==='running'&&!on&&quer())poe(true,.9)}).catch(()=>{})};
 const M={cabeca:[.02,420,.10,55,.05,[110,164.8,220,277.2],520],casa:[.035,240,.24,49,.012,[98,103.8,146.8,196],260],deserto:[.17,620,.06,55,.035,[110,146.8,220,293.7],600],seda:[.02,900,.14,55,.075,[110,138.6,207.7,329.6],1300],latas:[.05,3200,.08,65.4,.06,[130.8,196,261.6,329.6],1700],quartos:[.045,240,.15,60,.016,[120,180,240,360.5],700],fita:[.10,1900,.16,46.2,.03,[92.5,138.6,185,277.2],520],folha:[.03,4200,.02,82.4,.05,[164.8,246.9,329.6,415.3],2300],ecras:[.02,300,.20,46.2,.04,[92.5,138.6,185,277.2],480],noite:[.035,500,.09,49,.065,[98,146.8,246.9,293.7],950]};
 const liga=()=>{a=new(window.AudioContext||window.webkitAudioContext)();G=a.createGain();G.gain.value=0;G.connect(a.destination);
  const b=a.createBuffer(1,a.sampleRate*4,a.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.03*(Math.random()*2-1))/1.03;d[i]=l*3.2}ru=a.createBufferSource();ru.buffer=b;ru.loop=true;rf=a.createBiquadFilter();rf.type='bandpass';rf.Q.value=.7;rg=a.createGain();rg.gain.value=0;ru.connect(rf).connect(rg).connect(G);ru.start();
  const lf=a.createOscillator(),lg=a.createGain();lf.frequency.value=.11;lg.gain.value=180;lf.connect(lg).connect(rf.frequency);lf.start();
  su=a.createOscillator();sg=a.createGain();sg.gain.value=0;su.connect(sg).connect(G);su.start();af=a.createBiquadFilter();af.type='lowpass';ag=a.createGain();ag.gain.value=0;af.connect(ag).connect(G);
  for(let i=0;i<4;i++)for(const x of[-4,5]){const o=a.createOscillator();o.type='sawtooth';o.detune.value=x+i;const g=a.createGain();g.gain.value=.25;o.connect(g).connect(af);o.start();ac.push([o,i])}};
 return{
  botao(b){bt=b;b.onclick=()=>{const v=!on;guarda(v);if(v)tenta();else poe(false)};
   const E=['pointerdown','pointerup','click','keydown'],g=e=>{if(on||!quer())return;if(e.target.closest?.('#b-som')||e.key==='Escape'||navigator.userActivation?.isActive===false)return;tenta()};E.forEach(n=>addEventListener(n,g,{passive:true,capture:true}));
   document.addEventListener('visibilitychange',()=>{if(a&&on)document.hidden?a.suspend():a.resume()})},
  // quando um video ou um jogo da pagina tem som proprio, este cala-se
  cala(v){if(v!==mudo){mudo=v;vol()}},
  mundo(n){if(!on||n===ult)return;ult=n;const m=M[n],t=a.currentTime,k=1.1;rg.gain.setTargetAtTime(m[0],t,k);rf.frequency.setTargetAtTime(m[1],t,k);sg.gain.setTargetAtTime(m[2],t,k);su.frequency.setTargetAtTime(m[3],t,k);ag.gain.setTargetAtTime(m[4],t,k);af.frequency.setTargetAtTime(m[6],t,k);ac.forEach(([o,i])=>o.frequency.setTargetAtTime(m[5][i],t,.7))},
  toque(f=70,q=.5,d=.5){if(!on)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(f*2.2,t);o.frequency.exponentialRampToValueAtTime(f,t+.12);g.gain.setValueAtTime(q,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(G);o.start();o.stop(t+d)}}})();
