const pages=[['index.html','GALLERY'],['experience.html','TENTEN'],['designs.html','LIST VIEW'],['slides.html','SLIDES']];
const here=location.pathname.split('/').pop().replace('.html','')||'index';
document.querySelector('nav').innerHTML=pages.map(([u,t])=>`<a href="${u}" class="${u===here+'.html'?'on':''}">${t}</a>`).join('');
const deck=document.querySelector('.deck');
if(deck){
  let list=[],now=0;const no=document.querySelector('#no');
  const show=k=>{if(!list.length)return;now=(k+list.length)%list.length;list.forEach((im,i)=>im.classList.toggle('on',i===now));no.textContent=`${now+1} / ${list.length}`};
  const load=i=>{const im=new Image();im.alt='Slide '+i;
    im.onload=()=>{if(i===1)deck.innerHTML='';deck.append(im);list.push(im);show(now);load(i+1)};
    im.src=`slides/slide${i}.jpg`};
  load(1);
  document.querySelector('#prev').onclick=()=>show(now-1);
  document.querySelector('#next').onclick=()=>show(now+1);
}
