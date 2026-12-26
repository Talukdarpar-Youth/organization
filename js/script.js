(function(){
const D=window.D,$=s=>document.querySelector(s),bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const nm=n=>n.replace(/[^\d+]/g,''),tl=n=>n[0]==='+'?nm(n):'+88'+nm(n),wa=n=>'https://wa.me/'+(n[0]==='+'?nm(n).slice(1):'88'+nm(n)),fm=n=>!n?'':n[0]==='+'?bn(n):bn(n.slice(0,5)+'-'+n.slice(5));
function el(t,c,h){const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.textContent=h;return e}
function avatar(name,photo){const a=el('span','av');if(photo){const i=el('img');i.src=photo;i.alt=name;a.append(i)}else a.textContent=[...name.replace('মো: ','')][0];return a}
// nav
const mb=$('.mb'),nav=$('#nav');mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=e=>{if(e.target.tagName==='A')nav.classList.remove('open')};
const links=[...nav.querySelectorAll('a')];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>so.observe(s));
// slider
const sl=[...document.querySelectorAll('.slide')],dots=$('.dots'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let i=0,t;
sl.forEach((_,n)=>{const b=el('button');b.setAttribute('aria-label','স্লাইড '+bn(n+1));b.onclick=()=>{go(n);play()};dots.append(b)});
function go(n){i=(n+sl.length)%sl.length;sl.forEach((s,k)=>s.classList.toggle('on',k===i));[...dots.children].forEach((b,k)=>b.setAttribute('aria-selected',k===i))}
function play(){clearInterval(t);if(!rm)t=setInterval(()=>go(i+1),5500)}
$('.pv').onclick=()=>{go(i-1);play()};$('.nx').onclick=()=>{go(i+1);play()};
$('.hero').onmouseenter=()=>clearInterval(t);$('.hero').onmouseleave=play;go(0);play();
// values
D.values.forEach(v=>{const d=el('div','v');const ic=el('i','',v[0]);ic.style.background=v[3];d.append(ic,el('b','',v[1]),el('p','',v[2]));$('#vals').append(d)});
// committee
const C=D.committee,P=C[0];$('#pAv').replaceWith(Object.assign(avatar(P[0],'images/committee/president.jpg'),{id:'pAv'}));$('#pName').textContent=P[0];$('#pRole').textContent=P[1];$('#pPh').textContent=fm(P[4]);$('#pCall').href='tel:'+tl(P[4]);$('#pWa').href=wa(P[4]);
let cf='সব';const cq=$('#cq');
['সব','শীর্ষ নেতৃত্ব','সাংগঠনিক ও অর্থ','বিভাগীয় সম্পাদক'].forEach(v=>{const b=el('button','',v);b.setAttribute('aria-pressed',v==='সব');b.onclick=()=>{cf=v;[...$('#cf').children].forEach(x=>x.setAttribute('aria-pressed',x===b));cdraw()};$('#cf').append(b)});
function cdraw(){const k=cq.value.trim();$('#cg').replaceChildren(...C.slice(1).filter(m=>(cf==='সব'||m[2]===cf)&&(m[0]+m[1]+m[2]+nm(m[4]||'')+bn(nm(m[4]||''))+(m[4]||'')).includes(k)).map(m=>{const d=el('div','cc'),h=el('div','h'),w=el('div');w.append(el('b','',m[0]),el('small','',m[1]));h.append(avatar(m[0],m[3]),w);const r=el('div','r');r.append(el('span','tg',m[2]),el('b','',fm(m[4])));const bt=el('div','btns');const a=el('a','','কল');a.href='tel:'+tl(m[4]);const g=el('a','','হোয়াটসঅ্যাপ');g.href=wa(m[4]);g.target='_blank';g.rel='noopener';bt.append(a,g);d.append(h,r,bt);return d}))}
cq.oninput=cdraw;cdraw();
// members
const M=D.members;const mq=$('#mq');
function mdraw(){const k=mq.value.trim();$('#mg').replaceChildren(...M.map((m,x)=>[m,x]).filter(([m])=>m.name.includes(k)).map(([m,x])=>{const d=el('div','mm');d.append(el('span','n',bn(x+1)),avatar(m.name,m.photo),el('b','',m.name),el('small','',m.role||'সদস্য'));return d}));$('#mc').textContent='মোট '+bn(M.length)+' জন সদস্য'}
mq.oninput=mdraw;mdraw();
// photo grids / videos
const caps=['ঈদের আনন্দে সবার মুখে হাসি','ঈদের জামাতে অংশ নেওয়া মুসল্লিরা','ঈদের দিনের শিশুরা','দাদার সাথে দুই শিশু','সবাই মিলে অপেক্ষায়','অনুষ্ঠানে অতিথিদের আলোচনা','খেলার মাঠে সবাই','প্যান্ডেলের নিচে একসাথে','ঈদের দিনের দলগত ছবি','আনন্দে এক ফ্রেমে','আনন্দের একটি মুহূর্ত','ঈদের স্মৃতি'];
caps.forEach((c,n)=>{const f=el('figure'),im=el('img');im.src='images/placeholders/p'+(n%8+1)+'.svg';im.alt=c;f.append(im,el('figcaption','',c));$('#eidPh').append(f)});
[['#eidV',['ঈদের দিনের খেলাধুলা: ভিডিও ১','ঈদের দিনের খেলাধুলা: ভিডিও ২'],[4,2]],['#yV',['ভিডিও ১: অনুষ্ঠানের মুহূর্ত','ভিডিও ২: যুব র‍্যালি ও আলোচনা সভা'],[8,6]]].forEach(([s,t,p])=>t.forEach((c,n)=>{const w=el('div'),v=el('figure','vid'),im=el('img');im.src='images/placeholders/p'+p[n]+'.svg';im.alt='';v.append(im,el('figcaption','',c));const a=el('a','','YouTube-এ দেখুন ↗');a.href='#';a.style.position='static';a.style.display='inline-block';w.append(v,a);w.style.paddingBottom='8px';$(s).append(w)}));
// gallery
const items=D.gallery.map(g=>({t:g[0],c:g[1],y:g[2],d:'সাল: '+g[2],img:g[3],pos:g[4]||''}));
let gc='সবগুলো',gy='সবগুলো';const gq=$('#gq');
D.cats.forEach(c=>{const b=el('button','',c);b.setAttribute('aria-pressed',c===gc);b.onclick=()=>{gc=c;[...$('#gcat').children].forEach(x=>x.setAttribute('aria-pressed',x===b));gdraw()};$('#gcat').append(b)});
['সবগুলো',...D.years].forEach(y=>{const b=el('button','',y);b.setAttribute('aria-pressed',y===gy);b.onclick=()=>{gy=y;[...$('#gyr').children].forEach(x=>x.setAttribute('aria-pressed',x===b));gdraw()};$('#gyr').append(b)});
function gdraw(){const k=gq.value.trim(),l=items.filter(x=>(gc==='সবগুলো'||x.c===gc)&&(gy==='সবগুলো'||x.y===gy)&&x.t.includes(k));
$('#gg').replaceChildren(...l.map(x=>{const d=el('div','gi'),im=el('img');im.src=x.img;im.alt=x.t;im.loading='lazy';if(x.pos)im.style.objectPosition=x.pos;d.append(im,el('b','',x.t),el('br'),el('small','',x.d));return d}));$('#gcnt').textContent=bn(l.length)+' টি ছবি'}
gq.oninput=gdraw;gdraw();
// lightbox
const lb=$('#lb'),li=lb.querySelector('img'),lp=lb.querySelector('p');
document.addEventListener('click',e=>{const im=e.target.closest('.mosaic img,.pg img,.two img,.wide img,.vid img,.ggrid img');if(im){li.src=im.src;lp.textContent=im.alt;lb.classList.add('on')}else if(lb.classList.contains('on'))lb.classList.remove('on')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
$('#yr').textContent=bn(new Date().getFullYear());
})();
