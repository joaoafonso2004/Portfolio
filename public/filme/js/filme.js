(()=>{const $=q=>document.querySelector(q),z=K.t,FIM=z.fim,GH='https://github.com/joaoafonso2004/';
 const DUR=FIM;
 // projetos: nome, que e, quando aparece, ligacoes, momento para o indice
 const P=[
  ['Quiet Hours','Horror game, in the works. Unity, C#',[9.6,20.4],[['Follow the build',GH+'Quiet-Hours']],12],
  ['Siroco Tours','Booking site for tours in Morocco',[25.6,38.4],[['Open the site','https://siroco-tours-sandy.vercel.app/']],31],
  ['Duotone','Music app for iPhone and Windows. React Native, Tauri, Supabase',[43.4,56],[['Get it',GH+'duotone/releases'],['Code',GH+'duotone']],48],
  ['Red Bull Editions','Brand concept. Astro, JavaScript',[62.4,73.4],[['Open the site','https://redbullja.vercel.app/'],['Code',GH+'RedBull-Website']],66.4],
  ['Liminal','Horror game, out on itch.io. Godot 4',[z.lim+5,z.lim+14],[['Play it','https://joaoafonso.itch.io/liminal'],['Code',GH+'LIMINAL']],z.lim+3],
  ...[['JARVIS','Voice assistant for Windows. Tauri, React, Whisper',[['Code',GH+'JARVIS']]],
  ['MOG','Face report from one photo. Python, MediaPipe, Next.js',[['Try it','https://mog-lab.vercel.app/'],['Code',GH+'MOG']]],
  ['Neapolitan Space','Pizzeria site. HTML, CSS, JavaScript',[['Open the site','https://pizzaja.vercel.app/'],['Code',GH+'Pizzaria-']]],
  ['3D Asset Website','Scroll-driven 3D. Astro, GSAP, Blender',[['Open the site','https://3dassetwebsiteja.vercel.app/'],['Code',GH+'3DAssetWebsite']]],
  ['Google Maps Scraper','Finds local businesses worth calling. Next.js, TypeScript',[['Code',GH+'Google-Maps-Scraper']]]].map((p,i)=>[p[0],p[1],[z.peli+.7+i*2.6,i===4?z.noite+6.4:z.peli+3.1+i*2.6],p[2],i===4?z.noite+2.6:z.peli+2.2+i*2.6]),
  ['Mercedes E 320 CDI','A site about my own car. Blender, WebGL2',[z.carro+4.4,z.casa+.4],[['Open the site','https://e320ja.vercel.app/']],z.casa-.4]];
 const f0=z.peli+.8,N=z.noite,L=[[2.2,4.4,"Everything I've made is on the other side of these lenses."],
  [9.8,12.1,"The horror game I'm building."],[12.3,14.5,"You're Tomás, 22, and you rented the cheap room."],[15.1,16.5,K.rato?'The power does that. Use your cursor.':'The power does that. Use your finger.'],[18.8,20.2,'That was Rui.'],
  [26,29.6,'Next stop, Morocco.'],[30.4,34.4,'The siroco is the wind that comes off the Sahara.'],[34.9,38,'So I built the page out of it.'],
  [40.6,43.8,'A music app of my own.'],[46,49.4,'Duotone follows you from your iPhone to your PC.'],[50,54.2,'Same library, same queue, same equaliser.'],
  [61.2,63.6,'A concept for Red Bull Editions.'],[64.4,68.4,'One page, six flavours.'],[69,72.8,'The page takes the colour of the can in front of you.'],
  [z.lim+5.4,z.lim+7.7,'Yellow rooms that go on for too long.'],[z.lim+8.1,z.lim+10.4,'Somewhere in here there are five cans.'],[z.lim+11.6,z.lim+13.2,'Find them, press the button, get out.'],
  [f0,f0+2.3,'JARVIS lives on my PC. It answers out loud.'],[f0+2.6,f0+4.9,'MOG reads your face. 478 points, one photo.'],[f0+5.2,f0+7.5,'A pizzeria site that behaves like the oven.'],[f0+7.8,f0+10.1,'A skull that turns as you scroll.'],[f0+10.4,f0+13.2,'And a tool that works out who to call.'],
  [N+.6,N+4,'It finds local businesses all over Portugal, and picks the ones worth calling.'],[N+5.4,N+9,"This is Viana do Castelo, where I'm from."],
  [z.carro+.5,z.carro+2.7,'And this is my car.'],[z.carro+4.9,z.carro+8,'I rebuilt it in Blender, part by part, from my own photos.'],[z.carro+13.6,z.carro+17,'Then I made it a site of its own.']];
 const CAP=[['Start',0,.1],['Quiet Hours',10,11],['Siroco Tours',25,27.4],['Duotone',40,45.6],['Red Bull',60,64.2],['Liminal',z.lim,z.lim+2],['On paper',z.folha-.6,z.folha+.8],['Five more',z.peli,f0+1.3],['Portugal',N-.6,N+2.4],['My car',z.carro-.2,z.carro+6.4],['Contact',z.volta,FIM]];

 // interface
 const tp=$('#tempo'),bar=$('#tempo i'),leg=$('#legenda span'),cre=$('#credito'),ind=$('#indice'),fim=$('#fim'),pede=$('#pede');
 const caps=CAP.map(([n,a,v])=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<span>${n}</span>`;b.style.left=a/DUR*100+'%';b.onclick=()=>vai(v);tp.append(b);return b});caps.at(-1).style.cssText='right:0;left:auto;padding-right:0';caps.at(-1).classList.add('ult');
 const lista=$('#indice ol');P.forEach((p,i)=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.innerHTML=`${p[0]}<small>${p[1].split('. ')[0]}</small>`;b.onpointerenter=b.onfocus=()=>{if(!FICHA.aberta)esp=FICHA.P[p[5]].fi};b.onclick=()=>{const s=p[5],e=esp;fecha();esp=e;abre(s);esp=null};li.append(b);lista.append(li)});
 P.forEach((p,i)=>p[5]=FICHA.ORD[i]);let dia=false,alvo=0,t=0,esp=null,cr=-1,lg=-2,cp=-1,vivo=false,play=false,pronto=false;
 const max=()=>document.documentElement.scrollHeight-innerHeight,rola=v=>scrollTo(0,v/DUR*max());
 const le=()=>{alvo=CARTA.dentro()&&t>FIM-3.6?FIM:K.cl(scrollY/max())*DUR};addEventListener('scroll',le,{passive:true});
 const vai=(v,seco)=>{para();if(seco||Math.abs(v-t)>9)pisca(()=>{rola(v);alvo=t=v},.09,v);else if(K.calmo)rola(v);else scrollTo({top:v/DUR*max(),behavior:'smooth'})};
 // as palpebras fecham, o cenario muda, e abrem
 let pis=null;const pisca=(f,s=.09,q=null,sim)=>{if(pis){if(pis.f&&pis.preso){pis.f=f;pis.q=q;pis.sim=sim}return}pis={u:0,f,s,q,sim}};
 const palp=dt=>{if(!pis)return;pis.u+=dt;const a=.20,b=a+pis.s,c=b+.46;if(pis.u>=a&&pis.f){if(pis.q!=null&&!ha(pis.q)&&acabou&&!pis.sim){pis.f=null;alvo=t;rola(t);nota=6;return}if(pis.q!=null&&!ha(pis.q)&&!acabou){pis.preso=1;pis.u=a;K.pal=1;quero=pis.q;falta=1;return}const f=pis.f;pis.f=null;f();K.pal=1;return}K.pal=pis.u<a?K.ss(0,a,pis.u):pis.u<b?1:1-K.ss(b,c,pis.u);if(pis.u>=c){pis=null;K.pal=0}};
 const para=()=>{if(!play)return;play=false;$('#b-play').setAttribute('aria-pressed',false);$('#b-play').textContent='Play'};
 $('#b-play').onclick=()=>{if(play)return para();fecha();if(t>FIM-1){vai(0);return setTimeout(()=>$('#b-play').click(),700)}play=true;$('#b-play').setAttribute('aria-pressed',true);$('#b-play').textContent='Pause'};
 ['wheel','touchstart'].forEach(e=>addEventListener(e,x=>{if(!x.target.closest?.('#topo'))para()},{passive:true}));
 SOM.botao($('#b-som'));
 const fecha=()=>{if(ind.hidden)return;ind.hidden=true;esp=null;$('#b-ind').setAttribute('aria-expanded',false);$('#b-ind').textContent='Work'};
 $('#b-ind').onclick=()=>{if(!ind.hidden)return fecha();para();ind.hidden=false;ind.scrollTop=0;$('#b-ind').setAttribute('aria-expanded',true);$('#b-ind').textContent='Close'};
 addEventListener('keydown',e=>{if(e.key==='Escape'){if(!ind.hidden)fecha();else if(FICHA.aberta)ir('')}if(FICHA.aberta)return;if(e.target.closest?.('input,textarea,select,button,a'))return;if(e.key===' '){e.preventDefault();$('#b-play').click()}if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const d=e.key==='ArrowRight'?1:-1,i=K.cl(cp+d,0,CAP.length-1);vai(CAP[i][2])}});
 $('#nome').onclick=e=>{e.preventDefault();fecha();if(FICHA.aberta){ir('');return}vai(0)};$('#b-filme').onclick=()=>{fecha();ir('')};$('#rapido').onclick=$('#ver-tudo').onclick=()=>$('#b-ind').click();
 // escrever: vai para o fim, onde esta o formulario
 $('#escreve').onclick=()=>{vai(FIM,1);if(K.rato)setTimeout(CARTA.foca,1100)};
 // abrir um projeto: se a cena esta perto a camara desliza ate la, senao pisca
 let daqui=false;const ir=s=>{try{if(location.hash.slice(1)!==s){daqui=true;location.hash=s}}catch{}rota(s)};
 const abre=(s,ja)=>{para();const p=FICHA.P[s],v=esp??t;if(FICHA.aberta===s)return;if(FICHA.aberta){FICHA.P[FICHA.aberta]&&(ja===2?FICHA.abre(s):pisca(()=>FICHA.abre(s),.09,p.fi,1));grava(s);return}if(Math.abs(v-p.fi)<5){K.fi=v;FICHA.abre(s,1)}else pisca(()=>FICHA.abre(s),.09,p.fi,1);grava(s)};
 // as ancoras da pagina inicial anterior, que ainda andam por ai em links
 const ANTIGOS={work:()=>$('#b-ind').click(),capabilities:()=>$('#b-ind').click(),apps:()=>abre('duotone'),contact:()=>vai(FIM,1)};
 const grava=s=>{try{if(location.hash.slice(1)!==s){daqui=true;location.hash=s}}catch{}};
 const rota=s=>{if(FICHA.P[s]){if(FICHA.aberta!==s)abre(s)}else if(FICHA.aberta){const v=FICHA.fecha();rola(v);alvo=t=v;cr=-1}};
 addEventListener('hashchange',()=>{const s=location.hash.slice(1);if(daqui){daqui=false;return}rota(s)});K.abre=abre;
 document.addEventListener('click',e=>{const a=e.target.closest('a[data-ir]');if(!a)return;const s=a.getAttribute('href').slice(1);if(FICHA.P[s]){e.preventDefault();abre(s,2)}});
 // pegar: arrasta-se o que esta na cena; um toque curto abre o projeto
 let pg=null;const obj=()=>{if(FICHA.aberta)return 3;if(!vivo||!ind.hidden)return 0;const i=P.findIndex(p=>t>=p[2][0]&&t<p[2][1]),s=P[i]?.[5];if(!s||s==='quiet-hours'||s==='liminal'||s==='mercedes-e320'||s==='google-maps-scraper'&&t>z.radar)return 0;return t<z.boca&&s!=='siroco-tours'||i>4?2:1};
 const solta=()=>{K.g.on=false;K.g.solto=0;document.body.classList.remove('agarra')};
 addEventListener('pointerdown',e=>{pg=null;if(e.button||e.target.closest('a,button,input,form,label,#topo,#tempo,#indice'))return;if(!e.target.closest('#fita,.cena'))return;const o=obj();if(!o)return;pg={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,h:performance.now(),o,m:0};K.g.on=true;K.g.vx=K.g.vy=0;if(e.pointerType==='mouse')document.body.classList.add('agarra')});
 addEventListener('pointermove',e=>{if(!pg)return;const n=performance.now(),dt=Math.max(.004,(n-pg.h)/1000),k=5.2/Math.min(innerWidth,1100),dx=(e.clientX-pg.x)*k,dy=e.pointerType==='mouse'?(e.clientY-pg.y)*k:0;K.g.x+=dx;K.g.y=K.cl(K.g.y+dy,-1.2,1.2);K.g.vx=K.mix(K.g.vx,dx/dt,.35);K.g.vy=K.mix(K.g.vy,dy/dt,.35);pg.m=Math.max(pg.m,Math.hypot(e.clientX-pg.x0,e.clientY-pg.y0));pg.x=e.clientX;pg.y=e.clientY;pg.h=n});
 addEventListener('pointerup',()=>{if(!pg)return;const p=pg;pg=null;if(performance.now()-p.h>90)K.g.vx=K.g.vy=0;K.g.vx=K.cl(K.g.vx,-14,14);solta();if(p.m<6&&p.o===2&&!FICHA.aberta){const q=P.find(p=>t>=p[2][0]&&t<p[2][1]);if(q)abre(q[5])}});addEventListener('pointercancel',()=>{if(pg){pg=null;solta()}});
 let ob=-1;const ui=()=>{const idx=!ind.hidden||!!FICHA.aberta;{const o=FICHA.aberta?0:obj();if(o!==ob){ob=o;$('#fita').className=o?o===2?'pega':'pega':''}}bar.style.transform=`scaleX(${t/DUR})`;
  let c=0;CAP.forEach((x,i)=>{if(t>=x[1]-.4)c=i});if(c!==cp){cp=c;caps.forEach((b,i)=>b.classList.toggle('on',i===c))}
  const i=idx?-1:P.findIndex(p=>t>=p[2][0]&&t<p[2][1]);if(i!==cr){cr=i;if(i<0)cre.classList.remove('on');else{const p=P[i];cre.classList.remove('on');setTimeout(()=>{if(cr!==i)return;cre.children[0].textContent=p[0];cre.children[1].textContent=p[1];cre.children[2].innerHTML=`<button type="button" class="ver">See the project</button>`+p[3].map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('');cre.querySelector('.ver').onclick=()=>abre(p[5]);cre.classList.add('on')},cre.children[0].textContent?230:0)}}
  const l=idx||!vivo?-1:L.findIndex(p=>t>=p[0]&&t<p[1]);if(l!==lg){lg=l;leg.classList.remove('on');if(l>=0)setTimeout(()=>{if(lg===l){leg.textContent=L[l][2];leg.classList.add('on')}},leg.textContent?160:0)}
  const f=t>FIM-3.6&&!idx;if(f!==fim.classList.contains('on')){fim.classList.toggle('on',f);fim.inert=!f;if(!f&&fim.contains(document.activeElement))document.activeElement.blur()}
  const g=t<1.1&&!idx&&vivo&&(K.aberto||0)>2.4&&!play;if(g!==pede.classList.contains('on')){pede.classList.toggle('on',g);pede.inert=!g;document.body.classList.toggle('capa',g)}
  const di=!idx&&((t>z.folha-.5&&t<z.peli-.9)||t>z.volta+3);if(di!==dia){dia=di;document.body.classList.toggle('dia',di)}
  const ts=t;{const t=K.fi??ts;SOM.mundo(t<z.dentro||t>z.casa?'cabeca':t<z.fora?'casa':t<z.o+1?'deserto':t<z.botao?'seda':t<z.lim?'latas':t<z.sai?'quartos':t<z.peli?'folha':t<z.radar+1?'fita':t<z.carro-2?'noite':'carro')}
  if(K._ap&&!(t>z.apaga&&t<18.6))K._ap=0;if(!K._ap&&t>z.apaga&&t<18.6){K._ap=1;SOM.toque(46,.8,1.1)}
  // o carro toca no chao
  {const q=z.carro+(MUNDOS.carro.c?.toque??99),d=t>=q&&t<q+2;if(d&&K._qu<q&&vivo&&K.fi==null)SOM.toque(38,.9,.9);K._qu=t}};

 // o que cada cena traz, e os instantes com que se prepara. O filme abre so com o retrato; o resto chega por tras
 const CENAS={cabeca:[['retrato','relevo','lentes'],[2]],terra:[['corredor','deserto','areia0','rui',...['player','home','library','discover','eq'].map(k=>'d-'+k)],[11,15,24],[33,43,50,59]],noite:[[],[z.noite+4]],latas:[['blue','red','yellow','green','lime','orange'].map(k=>'lata-'+k),[59.5,66]],carro:[[],[z.carro+.6,z.carro+7]],quartos:[['quartos','clark'],[z.lim+2,z.lim+8,z.lim+13,z.lim+15]],fita:[['jarvis','mog','pizza','3d','radar'].map(k=>'p-'+k),[z.sai+.6,z.folha+5,z.peli+3,z.radar+.8]]};
 // que cenas tem de estar prontas para se ver o instante v: a que se ve, a que vem a seguir e as que aparecem dentro dela
 const usa=v=>{const s=K.plano(v).slice(0,2).filter(Boolean);if(v<z.dentro&&v>2.3)s.push('terra');if(v>=z.casa)s.push(MUNDOS.carro.feito||v<z.volta+3?'carro':'noite');if(s.includes('fita'))s.push('terra','noite','latas','quartos');return s};
 const ha=v=>K.tudo||usa(v).every(n=>MUNDOS[n].feito);let quero=null,falta=0,esperou=0,preso=false,falhou=false,acabou=false,nota=0;
 // ate onde se pode ir sem entrar numa cena por acabar
 const ate=(a,b)=>{const s=b>a?.1:-.1;let v=a;while((b-v)*s>0){const n=Math.abs(b-v)<=.1?b:v+s;if(!ha(n)&&ha(v)){quero=n;return v}v=n}return b};
 const avi=$('#aguarda'),aguarda=dt=>{esperou=falta?esperou+dt:0;K.urge=!!falta&&!acabou;nota-=dt;const l=esperou>.45||nota>0;if(l!==avi.classList.contains('on')){avi.classList.toggle('on',l);if(l)avi.textContent=falhou?'Something did not load. Refresh the page and it should continue.':'Loading'}falta=0};

 // relogio
 let ul=0,len=0,nq=0,ov=1;const passo=a=>{requestAnimationFrame(passo);if(!pronto)return;let dt=Math.min(.05,(a-ul)/1000||.016);const cru=a-ul;ul=a;if(document.hidden)return;
  if(vivo)K.aberto=(K.aberto||0)+dt;
  palp(dt);if(play&&vivo&&!pis){const v=Math.min(FIM,t+dt*1.7);if(ha(v)){alvo=t=v;rola(v);if(v>=FIM)para()}else{quero=v;falta=1}}
  else{const f=K.tudo?alvo:ate(t,alvo);if(f!==alvo){preso=true;if(Math.abs(f-t)<.25)falta=1}else if(preso){preso=false;if(Math.abs(alvo-t)>9)pisca(()=>{t=alvo},.09,alvo)}if(!pis||!pis.f||Math.abs(f-t)<9)t+=(f-t)*(K.calmo?1:1-Math.exp(-dt*5.2));if(Math.abs(f-t)<.0005)t=f}
  const m=K.m;if(!K.rato&&!m.ha||performance.now()-m.ha>9000&&!K.rato){m.x=Math.sin(a*.00052)*.55;m.y=Math.sin(a*.00071)*.35;m.px=m.x*.5+.5;m.py=.5-m.y*.5}
  const k=1-Math.exp(-dt*3.6);m.sx+=(m.x-m.sx)*k;m.sy+=(m.y-m.sy)*k;const kl=1-Math.exp(-dt*11);m.lx+=(m.x-m.lx)*kl;m.ly+=(m.y-m.ly)*kl;m.dx=m.px-(m.ax??m.px);m.dy=m.py-(m.ay??m.py);m.ax=m.px;m.ay=m.py;
  if(K.calmo){m.sx*=.3;m.sy*=.3}
  K.roda(dt);FICHA.frame(dt,a);if(!K.tapada||!ind.hidden&&esp!==null){let v=K.trava??(esp!==null&&!ha(esp)?(quero=esp,null):esp)??K.fi??t;const p=K.pal;if(!ha(v)){quero=v;falta=1;v=0;K.pal=1}K.pinta(v,dt);K.pal=p}aguarda(dt);ui();
  // qualidade: se a maquina nao aguenta, baixa a resolucao
  if(cru<200&&K.tudo&&!K.trava&&!K.tapada){len+=cru;nq++;if(nq>=45){const md=len/nq;nq=0;len=0;const q=K.q;if(md>24)K.q=Math.max(.5,K.q*.84);else if(md<13&&K.q<(K.leve?.9:1)&&ov++<4)K.q=Math.min(1,K.q*1.12);if(q!==K.q)K.mede()}}};
 let rz;addEventListener('resize',()=>{clearTimeout(rz);if(CARTA.dentro()&&!K.rato)return;rz=setTimeout(()=>{if(pronto){const h=K._h,w=K._w;if(w===innerWidth&&!K.rato&&Math.abs(h-innerHeight)<140)return;K._w=innerWidth;K._h=innerHeight;K.mede();rola(K.tudo?t:alvo)}},120)});

 // carregar: dois olhos no escuro, mais abertos quanto mais falta pouco
 const car=$('#carga'),olh=[...car.querySelectorAll('svg')].map(s=>({s,p:s.querySelector('clipPath path'),a:s.children[1],g:s.children[2],b:s.children[3]}));
 let pa=0,pv=0,oa=0,cerra=0,proj=null,pk=0,px=0,py=0,fecho=1.2,cor=0;
 const olhos=a=>{if(!car.isConnected)return;requestAnimationFrame(olhos);const w=innerWidth,h=innerHeight,lw=olh[0].s.clientWidth||130;pv+=(pa-pv)*.08;fecho-=.016;let pc=0;if(fecho<.16)pc=Math.sin(Math.max(0,fecho)/.16*Math.PI);if(fecho<0)fecho=.9+Math.random()*2.2;
  oa+=((cerra?0:K.mix(.42,1,pv/100)*(1-pc))-oa)*(cerra?.22:.5);const m=K.rato&&K.m.ha?[K.m.x,K.m.y]:[Math.sin(a*.0011)*.9*Math.sign(Math.sin(a*.0007)),Math.sin(a*.0017)*.4];px+=(m[0]*34-px)*.16;py+=(-m[1]*16-py)*.16;cor+=((proj?1:0)-cor)*.13;
  olh.forEach((o,i)=>{const e=58*oa,c=`M-96 0Q0 ${-e*1.75} 96 0Q0 ${e*1.75} -96 0Z`;o.a.setAttribute('d',c);o.b.setAttribute('d',c);o.p.setAttribute('d',c);o.g.children[0].setAttribute('transform',`translate(${px} ${py})`);o.g.children[1].setAttribute('transform',`translate(${px+13} ${py-13})`);const x0=w/2+(i?1:-1)*lw*.86,y0=h/2,P=proj?.[i]||[x0,y0,1,0],k=cor;o.s.style.transform=`translate(${K.mix(x0,P[0],k)-lw/2}px,${K.mix(y0,P[1],k)-lw*.35}px) scale(${K.mix(1,P[2]*2/lw,k)}) rotate(${P[3]*k}deg)`})};requestAnimationFrame(olhos);
 const js=(u,p)=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=u;if(p)s.fetchPriority=p;s.onload=ok;s.onerror=()=>{s.remove();ko(Error(u))};document.head.append(s)}),pausa=ms=>new Promise(r=>setTimeout(r,ms));
 // a rede falha as vezes: tres tentativas antes de desistir
 const teima=async f=>{for(let i=0;;i++)try{return await f()}catch(e){if(i>2)throw e;await pausa(700*2**i)}};
 const vem={},chegou={},perdido={},morada=k=>`/filme/js/dados/${k}.js`,traz=k=>vem[k]??=teima(()=>js(morada(k)));
 // o resto descarrega em segundo plano como texto; so se le na altura de o usar, para nao prender o filme
 const txt={},baixa=k=>txt[k]??=teima(()=>fetch(morada(k),{priority:'low'}).then(r=>{if(!r.ok)throw Error(k);return r.text()})).then(t=>{chegou[k]=1;return t},e=>{perdido[k]=1;throw e});
 const le_=async k=>{if(vem[k])return vem[k];const t=await baixa(k);if(DADOS.v[k])return;await K.folga();const v=t.slice(t.indexOf(',')+1,t.lastIndexOf(')')).trim();DADOS(k,v[0]==="'"?v.slice(1,-1):JSON.parse(v));txt[k]=null};
 const baixaTudo=()=>['terra','latas','quartos','fita'].reduce((p,n)=>p.then(()=>Promise.all(CENAS[n][0].filter(k=>!vem[k]).map(baixa))).catch(()=>{}),Promise.resolve());
 const folga=K.folga;
 const cria=async n=>{const m=MUNDOS[n];for(const k of CENAS[n][0])await le_(k);await folga();await m.cria();m.mede?.();await folga()};
 const faz=async n=>{const[,a,dep=[]]=CENAS[n],m=MUNDOS[n];await cria(n);await K.compila(n,a.slice(0,1),folga);await K.compilado(null,40);for(const v of a){await folga();await K.aquece(n,v,v===a[0])}await folga();m.mede?.();m.feito=true;for(const v of dep){await folga(1);await K.aquece(n,v)}};
 const tarde=[];
 const resto=async()=>{const F=['terra','latas','quartos','fita'].filter(n=>!MUNDOS[n].feito),ca=n=>CENAS[n][0].every(k=>vem[k]||chegou[k]),pede=n=>CENAS[n][0].forEach(k=>vem[k]||baixa(k).catch(()=>{})),corre=async n=>{try{await faz(n)}catch(e){console.error(e);falhou=true}};
  for(const[n,v]of tarde)for(const x of v){await folga(1);await K.aquece(n,x)}
  // Portugal nao precisa de descarregar nada: adianta-se enquanto as outras vem a caminho, e da-lhes a vez quando chegam
  const no=MUNDOS.noite.feito?null:corre('noite');
  while(F.length){const q=quero===null?[]:usa(quero);K.urgeNoite=!MUNDOS.noite.feito&&usa(quero??0).includes('noite')&&!q.includes('fita');const w=F.find(n=>q.includes(n)&&(n!=='fita'||F.length===1)),n=w??F[0];pede(n);
   if(!ca(n)){if(CENAS[n][0].some(k=>perdido[k])){F.splice(F.indexOf(n),1);falhou=true;continue}K.cede=false;await pausa(30);continue}
   F.splice(F.indexOf(n),1);if(n==='fita'){K.cede=false;await no}else K.cede=true;await corre(n);K.cede=false}
  const cr=MUNDOS.carro.feito?null:corre('carro');await no;await cr;acabou=falhou;if(!falhou){await folga(1);await K.aquece('cabeca',z.fim-4);K.tudo=true}};
 (async()=>{try{const ini=performance.now();if('scrollRestoration'in history)history.scrollRestoration='manual';scrollTo(0,0);
  // quem chega por um link a um projeto espera so pela cena dele
  const hx=location.hash.slice(1),vi=FICHA.P[hx==='apps'?'duotone':hx]?.fi,antes=vi?usa(vi):hx==='contact'?['noite']:[],D=[...CENAS.cabeca[0],...antes.flatMap(n=>CENAS[n][0])];let n=0;
  const mais=p=>p.then(x=>{n++;pa=n/(D.length+1)*62;return x});
  const [T]=await Promise.all([mais(import('/filme/js/three.module.min.js')),...D.map(k=>mais(traz(k))),Promise.all([300,500,650,700,800].map(p=>document.fonts.load(p+' 100px Archivo'))).catch(()=>{})]);
  baixaTudo();
  try{await K.arranca(T)}catch(e){console.error(e);$('#falha').hidden=false;return}
  const cb=MUNDOS.cabeca;await cb.cria();pa=70;K._w=innerWidth;K._h=innerHeight;cb.feito=true;K.mede();K.aberto=0;
  // a placa prepara tudo o que falta ao mesmo tempo; destas cenas so se aquece o instante que se vai ver, e os outros ficam para depois
  await K.compila();await K.compila('cabeca',[2]);const la=['terra','latas','quartos','noite','fita','carro'].filter(n=>antes.includes(n)).map(n=>[n,vi&&K.plano(vi)[0]===n?vi:CENAS[n][1][0]]);
  for(const[n]of la)await cria(n);for(const[n,v]of la){await K.compila(n,[v]);tarde.push([n,[...CENAS[n][1],...CENAS[n][2]||[]].filter(x=>x!==v)])}
  await K.compilado(k=>{pa=70+k*25});K.pinta(0,.016);
  for(const[n,v]of la){K.aquece(n,v);MUNDOS[n].feito=true}
  pa=100;const falta=1100-(performance.now()-ini);if(falta>0)await pausa(falta);
  // fecham-se, e abrem ja atras das lentes dele
  le();t=Math.min(alvo,2.3);K.pinta(t,.016);proj=t<1?cb.lentes.map(l=>{const v=new T.Vector3(l.ce.x,l.ce.y,l.z).project(cb.cam),u=new T.Vector3(l.ce.x+l.si.x/2,l.ce.y,l.z).project(cb.cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight,Math.abs(u.x-v.x)*innerWidth/2,-15.5]}):null;
  await new Promise(r=>setTimeout(r,620));cerra=1;await new Promise(r=>setTimeout(r,330));K.aberto=0;K.pinta(t,.016);
  pronto=true;ul=performance.now();document.body.classList.remove('espera');vivo=true;K.pronto=true;{const h=location.hash.slice(1),f=FICHA.P[h]?()=>abre(h):ANTIGOS[h];if(f)setTimeout(f,700)}setTimeout(()=>car.remove(),400);resto().catch(e=>{console.error(e);falhou=acabou=true});
 }catch(e){console.error(e);$('#falha').hidden=false;$('#falha').textContent='Something did not load. Refresh the page and it should start.'}})();
 requestAnimationFrame(passo);K.vai=v=>{rola(v);alvo=t=v};
})();
