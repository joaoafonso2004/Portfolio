// Som feito na hora: vento, uma nota grave e um acorde. Vem ligado: comeca no primeiro clique, toque
// ou tecla, que antes disso os browsers nao deixam. O botao Sound desliga-o, e fica desligado para a proxima.
window.SOM=(()=>{let a,G,E,P,BN,rb,fs,sonda,ganhos=null,mexeu=false,sala=false,pn=0,pt=0,ru,rf,rg,su,sg,ac=[],af,ag,on=false,ult='',mudo=false,bt=null;
 const quer=()=>{try{return localStorage.getItem('som')!=='0'}catch{return true}},guarda=v=>{try{localStorage.setItem('som',v?'1':'0')}catch{}};
 const vol=(t=.35)=>{if(a)G.gain.setTargetAtTime(on&&!mudo?.8:0,a.currentTime,t)},poe=(v,t)=>{on=v;ult='';vol(t);bt?.setAttribute('aria-pressed',v)};
 const tenta=()=>{if(!a)liga();a.resume().then(()=>{if(a.state==='running'&&!on&&quer())poe(true,.9)}).catch(()=>{})};
 const M={cabeca:[.02,420,.10,55,.05,[110,164.8,220,277.2],520],casa:[.035,240,.24,49,.012,[98,103.8,146.8,196],260],deserto:[.17,620,.06,55,.035,[110,146.8,220,293.7],600],seda:[.02,900,.14,55,.075,[110,138.6,207.7,329.6],1300],latas:[.05,3200,.08,65.4,.06,[130.8,196,261.6,329.6],1700],quartos:[.045,240,.15,60,.016,[120,180,240,360.5],700],fita:[.10,1900,.16,46.2,.03,[92.5,138.6,185,277.2],520],folha:[.03,4200,.02,82.4,.05,[164.8,246.9,329.6,415.3],2300],ecras:[.02,300,.20,46.2,.04,[92.5,138.6,185,277.2],480],carro:[.045,420,.13,55,.035,[82.4,123.5,164.8,246.9],780],noite:[.035,500,.09,49,.065,[98,146.8,246.9,293.7],950],banda:[.03,2400,.13,55,.05,[110,138.6,207.7,329.6],2600]};
 // o equalizador do Duotone: as mesmas dez bandas, filtros e larguras da aplicacao, com o som do site inteiro a passar por la
 const BD=[[64,'peaking'],[105,'lowshelf'],[125,'peaking'],[250,'peaking'],[500,'peaking'],[1e3,'peaking'],[2e3,'peaking'],[4e3,'peaking'],[8e3,'peaking'],[1e4,'highshelf']];
 const filtros=()=>BD.map(([f,t])=>{const b=a.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=1;return b});
 // vale na seccao do equalizador; depois de alguem lhe mexer, vale no site todo.
 // Subir uma banda sobe mesmo essa banda; o conjunto so baixa quando, com o que esta a tocar, ficava mais de 5 dB acima
 const TEM=[-30,-42,-41,-48,-50,-52,-54,-56,-55,-55]
 const aplica=()=>{if(!a)return;const g=ganhos&&(sala||mexeu)?ganhos:BD.map(()=>0),t=a.currentTime;let sobe=0;
  if(g.some(v=>v>0)){const n=BD.length,F=Float32Array.from(BD,x=>x[0]),m=new Float32Array(n),f=new Float32Array(n),d=[...TEM];sonda.forEach((b,i)=>{b.gain.value=g[i];b.getFrequencyResponse(F,m,f);m.forEach((v,j)=>d[j]+=20*Math.log10(v))});const e=x=>x.reduce((s,v)=>s+10**(v/10),0);sobe=Math.max(0,10*Math.log10(e(d)/e(TEM))-5)}
  fs.forEach((b,i)=>b.gain.setTargetAtTime(g[i],t,.03));P.gain.setTargetAtTime(10**(-sobe/20),t,.05)};
 // uma batida calma, para haver graves, meios e agudos onde mexer: baixo, acordes, notas soltas, pratos
 const AC=[[55,[110,138.6,207.7,329.6]],[46.2,[92.5,138.6,220,329.6]],[73.4,[146.8,185,220,277.2]],[61.7,[123.5,164.8,207.7,277.2]]],PS=60/76/4;
 const nota=(n,t,v,d,...L)=>{const g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0004,t+d);[n,...L,g,BN].reduce((x,y)=>(x.connect(y),y));n.start(t);n.stop(t+d+.02)};
 const sopro=()=>{const s=a.createBufferSource();s.buffer=rb;s.loop=true;s.loopStart=Math.random()*.5;return s},filtro=(t,f,q=.7)=>{const b=a.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;return b};
 const passo=(n,t)=>{const s=n%16,[r,c]=AC[(n>>4)%4];
  if(!s){su.frequency.setTargetAtTime(r,t,.05);ac.forEach(([o,i])=>o.frequency.setTargetAtTime(c[i],t,.09))}
  if(s===0||s===10){const o=a.createOscillator();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(52,t+.09);nota(o,t,s?.26:.36,.30)}
  if(s===4||s===12)nota(sopro(),t,.17,.13,filtro('bandpass',2300,.6));
  if(!(s%2))nota(sopro(),t,s%4?.17:.10,s===14?.20:.055,filtro('highpass',7000));
  const k=[0,3,6,8,11,14].indexOf(s);if(k>=0){const o=a.createOscillator(),f=filtro('lowpass',5200,.9),p=a.createStereoPanner();o.type='sawtooth';o.frequency.value=c[[0,2,3,1,3,2][k]]*(k===4?4:2);f.frequency.setValueAtTime(5200,t);f.frequency.exponentialRampToValueAtTime(700,t+.4);p.pan.value=k%2?.35:-.35;nota(o,t,.105,.6,f,p)}};
 const banda=()=>{const h=a.currentTime;if(pt<h)pt=h+.08;while(pt<h+.3){passo(pn++,pt);pt+=PS}};
 const liga=()=>{a=new(window.AudioContext||window.webkitAudioContext)();G=a.createGain();G.gain.value=0;G.connect(a.destination);
  E=a.createGain();P=a.createGain();BN=a.createGain();BN.gain.value=0;BN.connect(E);fs=filtros();sonda=filtros();
  // ate .7 nao toca no som; dai para cima arredonda os picos em vez de os cortar
  const X=4,cv=Float32Array.from({length:8193},(_,i)=>{const x=(i/4096-1)*X,m=Math.abs(x);return m<.7?x:Math.sign(x)*(.7+.28*Math.tanh((m-.7)/.28))}),ws=a.createWaveShaper(),en=a.createGain();en.gain.value=1/X;ws.curve=cv;[E,...fs,P,en,ws,G].reduce((x,y)=>(x.connect(y),y));
  rb=a.createBuffer(1,a.sampleRate,a.sampleRate);{const w=rb.getChannelData(0);for(let i=0;i<w.length;i++)w[i]=Math.random()*2-1}
  const b=a.createBuffer(1,a.sampleRate*4,a.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.03*(Math.random()*2-1))/1.03;d[i]=l*3.2}ru=a.createBufferSource();ru.buffer=b;ru.loop=true;rf=a.createBiquadFilter();rf.type='bandpass';rf.Q.value=.7;rg=a.createGain();rg.gain.value=0;ru.connect(rf).connect(rg).connect(E);ru.start();
  const lf=a.createOscillator(),lg=a.createGain();lf.frequency.value=.11;lg.gain.value=180;lf.connect(lg).connect(rf.frequency);lf.start();
  su=a.createOscillator();sg=a.createGain();sg.gain.value=0;su.connect(sg).connect(E);su.start();af=a.createBiquadFilter();af.type='lowpass';ag=a.createGain();ag.gain.value=0;af.connect(ag).connect(E);
  for(let i=0;i<4;i++)for(const x of[-4,5]){const o=a.createOscillator();o.type='sawtooth';o.detune.value=x+i;const g=a.createGain();g.gain.value=.25;o.connect(g).connect(af);o.start();ac.push([o,i])}aplica()};
 return{
  botao(b){bt=b;b.onclick=()=>{const v=!on;guarda(v);if(v)tenta();else poe(false)};
   const E=['pointerdown','pointerup','click','keydown'],g=e=>{if(on||!quer())return;if(e.target.closest?.('#b-som')||e.key==='Escape'||navigator.userActivation?.isActive===false)return;tenta()};E.forEach(n=>addEventListener(n,g,{passive:true,capture:true}));
   document.addEventListener('visibilitychange',()=>{if(a&&on)document.hidden?a.suspend():a.resume()})},
  // quando um video ou um jogo da pagina tem som proprio, este cala-se
  cala(v){if(v!==mudo){mudo=v;vol()}},
  // sem nada devolve o que o visitante la deixou; `dele` diz que foi ele que mexeu
  eq(g,dele){if(g){ganhos=[...g];mexeu||=!!dele;aplica()}return mexeu?[...ganhos]:null},
  sala(v){if(v!==sala){sala=v;aplica()}},
  mundo(n){if(sala)n='banda';if(!on)return;if(n==='banda'){if(n!==ult)pt=pn=0;banda()}if(n===ult)return;ult=n;BN.gain.setTargetAtTime(n==='banda'?1:0,a.currentTime,n==='banda'?.5:.35);const m=M[n],t=a.currentTime,k=1.1;rg.gain.setTargetAtTime(m[0],t,k);rf.frequency.setTargetAtTime(m[1],t,k);sg.gain.setTargetAtTime(m[2],t,k);su.frequency.setTargetAtTime(m[3],t,k);ag.gain.setTargetAtTime(m[4],t,k);af.frequency.setTargetAtTime(m[6],t,k);ac.forEach(([o,i])=>o.frequency.setTargetAtTime(m[5][i],t,.7))},
  toque(f=70,q=.5,d=.5){if(!on)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(f*2.2,t);o.frequency.exponentialRampToValueAtTime(f,t+.12);g.gain.setValueAtTime(q,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(E);o.start();o.stop(t+d)}}})();
