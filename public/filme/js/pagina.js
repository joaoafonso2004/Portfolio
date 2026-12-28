// As paginas /work/*, fora do filme. O HTML ja vem escrito; aqui so se da vida ao que mexe.
(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const el=$('#ficha'),calm=K.calmo,topo=$('#topo'),F=()=>topo.offsetHeight;
// as seccoes medem-se pela janela do filme: aqui a janela e' o ecra por baixo da barra
const regua=document.createElement('i');regua.className='regua';document.body.append(regua);
Object.defineProperty(el,'clientHeight',{get:()=>regua.offsetHeight});el.getBoundingClientRect=()=>({top:F()});

const frame=FICHA.P[el.dataset.projeto].mount?.(el);

// o plano filmado entra por cima da fotografia quando ja esta a andar
const alto=matchMedia('(max-aspect-ratio:1/1)'),planos=$$('.plano').map(p=>({p,v:null}));
const poe=c=>{if(calm||navigator.connection?.saveData)return;const v=c.v||document.createElement('video');if(!c.v){c.v=v;v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.addEventListener('playing',()=>v.classList.add('on'));c.p.append(v)}
 const u=`/filme/cena/${c.p.dataset.cena}-${alto.matches?'v':'h'}.mp4`;if(c.u!==u){c.u=u;v.classList.remove('on');v.src=u}v.play().catch(()=>{})};
const vp=new IntersectionObserver(es=>es.forEach(({target,isIntersecting:i})=>{const c=planos.find(c=>c.p===target);c.a=i;i?poe(c):c.v?.pause()}),{rootMargin:'25% 0px'});planos.forEach(c=>vp.observe(c.p));
alto.addEventListener('change',()=>planos.forEach(c=>c.a&&poe(c)));

// videos: andam quando se veem; com movimento reduzido ficam parados e com comandos
const io=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:i})=>{if(i&&!calm)v.play().catch(()=>{});else v.pause()}),{rootMargin:'10% 0px'});
$$('video.v',el).forEach(v=>{io.observe(v);if(calm&&!v.closest('.film'))v.controls=true});
if(calm){const b=$('.film button',el);if(b)b.textContent='Play it with sound'}
{const v=$('video[src*="quiethours"]',el);if(v&&!calm){const b=document.createElement('button');b.type='button';b.className='bt of som';const d=()=>{b.textContent=v.muted?'Turn the sound on':'Turn the sound off';b.setAttribute('aria-pressed',!v.muted)};b.onclick=()=>{v.muted=!v.muted;if(!v.muted)v.currentTime=0;v.play().catch(()=>{});d()};d();v.after(b);for(const n of['play','pause','volumechange'])v.addEventListener(n,()=>SOM.cala(!v.muted&&!v.paused))}}

// a lista dos dez
const ind=$('#indice'),bi=$('#b-ind'),resto=[el,$('.pe')];let volta=bi;
const abre=(on,de=bi)=>{if(on===!ind.hidden)return;ind.hidden=!on;bi.setAttribute('aria-expanded',on);bi.textContent=on?'Close':'Work';document.documentElement.classList.toggle('preso',on);resto.forEach(x=>x.inert=on);if(on){volta=de;$('a',ind).focus({preventScroll:true})}else volta.focus({preventScroll:true})};
bi.onclick=()=>abre(ind.hidden);$('[data-lista]').onclick=e=>abre(true,e.currentTarget);addEventListener('keydown',e=>{if(e.key==='Escape')abre(false)});addEventListener('pageshow',e=>{if(e.persisted)abre(false)});
$$('a[href="#get"]',el).forEach(a=>a.onclick=e=>{e.preventDefault();$('#get').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})});
// ao passar ao seguinte, a cena do fim continua como topo da pagina nova
$('[data-seguinte]').addEventListener('click',()=>{planos[0].p.style.viewTransitionName='none';planos[1].p.style.viewTransitionName='plano'});
addEventListener('pageshow',()=>planos.forEach(c=>c.p.style.viewTransitionName=''));

const TOM={'quiet-hours':'casa','siroco-tours':'deserto',duotone:'seda','red-bull-editions':'latas',liminal:'quartos','google-maps-scraper':'noite','mercedes-e320':'carro'};SOM.botao($('#b-som'));
let ul=0;const passo=a=>{requestAnimationFrame(passo);const dt=Math.min(.05,(a-ul)/1000||.016);ul=a;if(document.hidden)return;
 if(!calm)for(const {p} of planos){const r=p.parentNode.getBoundingClientRect(),h=innerHeight;if(r.bottom<0||r.top>h)continue;const y=F()-r.top;p.firstElementChild.style.transform=p.lastElementChild.style.transform=`translateY(${(y*.45).toFixed(1)}px)`}
 {const c=planos[+(planos[1].p.getBoundingClientRect().top<innerHeight*.5)].p.dataset.cena;SOM.mundo(TOM[c]||'fita')}
 frame?.(dt,a)};requestAnimationFrame(passo);
})();
