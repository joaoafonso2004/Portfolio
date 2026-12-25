// O formulario do fim: os mesmos campos e o mesmo servico do site. Ele le o que se escreve.
window.CARTA=(()=>{const $=q=>document.querySelector(q),f=$('#carta'),est=$('#c-est'),b=f.querySelector('button'),fim=$('#fim'),MAIL='joaorsafonsoapple@gmail.com';
 const CHAVE='1accd3f1-1dbe-4078-83e7-f35b5b9a3e51',base=est.textContent;let env=false;
 const diz=(m,c='')=>{est.textContent=m;est.className=c};
 // onde esta o cursor de escrita, para os olhos dele o seguirem
 const cx=document.createElement('canvas').getContext('2d');
 const olha=()=>{const e=document.activeElement;if(!fim.contains(e)||!K.pronto){K.olhar=null;return}const r=e.getBoundingClientRect();let x=r.x+Math.min(r.width/2,40),y=r.y+r.height/2;
  if(e.matches('input,textarea')&&e.type!=='checkbox'){let s=e.value;try{s=s.slice(0,e.selectionEnd??s.length)}catch{}const L=s.split('\n'),st=getComputedStyle(e);cx.font=`${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;let w=cx.measureText(L.at(-1)).width,n=L.length-1;if(e.matches('textarea')){n+=Math.floor(w/r.width);w%=r.width;y=r.y+Math.min(r.height-10,14+n*24)}x=r.x+Math.min(w,r.width)}
  K.olhar=[x/innerWidth*2-1,1-y/innerHeight*2]};
 for(const e of['focusin','input','keyup','pointerup'])fim.addEventListener(e,olha);fim.addEventListener('focusout',()=>setTimeout(olha,0));
 f.addEventListener('input',e=>{e.target.removeAttribute('aria-invalid');if(est.className==='mal')diz(base)});
 f.addEventListener('submit',async ev=>{ev.preventDefault();if(env)return;
  const mau=[...f.elements].filter(e=>e.willValidate&&!e.checkValidity());mau.forEach(e=>e.setAttribute('aria-invalid','true'));
  if(mau.length){const m=mau[0];m.focus();return diz(m.id==='c-mail'&&m.value?'That email does not look right.':`I still need your ${{'c-nome':'name','c-mail':'email','c-msg':'message'}[m.id]}.`,'mal')}
  const d=new FormData(f),nome=String(d.get('name')).trim(),emp=String(d.get('company')||'').trim();d.set('access_key',CHAVE);d.set('subject',`Project inquiry: ${nome}${emp?` (${emp})`:''}`);d.set('from_name',nome);
  env=true;b.setAttribute('aria-disabled','true');b.textContent='Sending';diz('Sending your message.');
  try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{Accept:'application/json'},body:d}),j=await r.json();if(!j.success)throw Error(j.message);
   f.reset();b.textContent='Sent';diz("Thanks. I'll be in touch shortly.");K.pisca?.();setTimeout(()=>{b.textContent='Send message';env=false;b.removeAttribute('aria-disabled');diz(base)},6000)}
  catch(e){b.textContent='Send message';env=false;b.removeAttribute('aria-disabled');diz(`It did not go through. Your text is still here, or write to ${MAIL}.`,'mal')}});
 return{dentro:()=>f.contains(document.activeElement),foca:()=>$('#c-nome').focus({preventScroll:true})}})();
