const pages=[['index.html','Utama'],['designs.html','Design saya'],['experience.html','Pengalaman Tenten'],['slides.html','Slides']];
const here=location.pathname.split('/').pop()||'index.html';
document.querySelector('nav').innerHTML=pages.map(([u,t])=>`<a href="${u}" class="${u===here?'on':''}">${t}</a>`).join('');

// Galeri: <div class="grid" data-set="poster" data-n="5" data-label="Poster"></div>
const box=document.createElement('dialog');box.innerHTML='<img alt="">';document.body.append(box);box.onclick=()=>box.close();
document.querySelectorAll('.grid').forEach(g=>{
  for(let i=1;i<=g.dataset.n;i++){
    const c=document.createElement('button'),src=`img/${g.dataset.set}${i}.jpg`;
    c.className='card';c.innerHTML=`<img src="${src}" alt="${g.dataset.label} ${i}"><span>${g.dataset.label} ${i}</span>`;
    c.onclick=()=>{box.firstChild.src=src;box.showModal()};
    c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      c.style.transform=`rotateY(${x*22}deg) rotateX(${-y*22}deg) scale(1.04)`};
    c.onpointerleave=()=>c.style.transform='';
    g.append(c);
  }
});

// Carousel 3D
const ring=document.querySelector('.ring');
if(ring)[...ring.children].forEach((im,i,a)=>im.style.transform=`rotateY(${i*360/a.length}deg) translateZ(340px)`);

// Slides: baca slides/slide1.jpg, slide2.jpg ... sampai tiada lagi
const deck=document.querySelector('.deck');
if(deck){
  let list=[],now=0;
  const no=document.querySelector('#no');
  const show=k=>{if(!list.length)return;now=(k+list.length)%list.length;list.forEach((im,i)=>im.classList.toggle('on',i===now));no.textContent=`${now+1} / ${list.length}`};
  const load=i=>{const im=new Image();im.alt='Slide '+i;
    im.onload=()=>{if(i===1)deck.innerHTML='';deck.append(im);list.push(im);if(i===1)show(0);else show(now);load(i+1)};
    im.src=`slides/slide${i}.jpg`};
  load(1);
  document.querySelector('#prev').onclick=()=>show(now-1);
  document.querySelector('#next').onclick=()=>show(now+1);
  addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(now-1);if(e.key==='ArrowRight')show(now+1)});
}
