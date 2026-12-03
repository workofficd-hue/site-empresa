const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#yr').textContent=new Date().getFullYear();
const menu=$('#menu'),bg=$('#bg');bg.onclick=()=>{const o=menu.classList.toggle('open');bg.setAttribute('aria-expanded',o)};menu.onclick=e=>{if(e.target.tagName==='A'){menu.classList.remove('open');bg.setAttribute('aria-expanded',false)}};
try{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{threshold:.12});$$('.rv').forEach(e=>io.observe(e))}catch(e){$$('.rv').forEach(e=>e.classList.add('v'))}
/* galeria — para adicionar fotos, inclua novos itens nesta lista */
const G=[['images/ab.jpg','Carretinha aberta amarela — vista traseira'],['images/ab2.jpg','Carretinha aberta — assoalho de madeira'],['images/fe.jpg','Carretinha fechada prateada — vista lateral'],['images/in.jpg','Interior metálico com piso amadeirado'],['images/hi.jpg','Engate dianteiro e chassi preto'],['images/duo.jpg','Os dois modelos Eliseu Generoso']];
const gal=$('#gal'),lb=$('#lb');let gi=0;
G.forEach((g,i)=>{const f=document.createElement('figure');f.tabIndex=0;f.innerHTML=`<img loading="lazy" src="${g[0]}" alt="${g[1]}"><figcaption>${g[1]}</figcaption>`;f.onclick=()=>show(i);f.onkeydown=e=>{if(e.key==='Enter')show(i)};gal.appendChild(f)});
function show(i){gi=(i+G.length)%G.length;$('#lbi').src=G[gi][0];$('#lbi').alt=G[gi][1];$('#lbc').textContent=G[gi][1]+' ('+(gi+1)+'/'+G.length+')';lb.classList.add('open')}
lb.querySelector('.x').onclick=()=>lb.classList.remove('open');lb.querySelector('.p').onclick=()=>show(gi-1);lb.querySelector('.n').onclick=()=>show(gi+1);lb.onclick=e=>{if(e.target===lb)lb.classList.remove('open')};
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowLeft')show(gi-1);if(e.key==='ArrowRight')show(gi+1)});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(gi+(d<0?1:-1))});
/* orçamento */
$$('[data-pick]').forEach(a=>a.addEventListener('click',()=>{$('#fm').value=a.dataset.pick}));
$('#orcamento').onsubmit=e=>{e.preventDefault();const f=[['#fn',v=>v.trim().length>=2,'Informe seu nome.'],['#ft',v=>v.replace(/\D/g,'').length>=10,'Informe um telefone com DDD.'],['#fm',v=>v,'Escolha um modelo.'],['#fd',v=>v.trim().length>=5,'Descreva brevemente o projeto.']];let ok=true;
f.forEach(([s,t,m])=>{const el=$(s),er=el.parentElement.querySelector('.err'),good=t(el.value);el.classList.toggle('bad',!good);er.textContent=good?'':m;if(!good)ok=false});if(!ok)return;
const msg=`Olá, Eliseu! Meu nome é ${$('#fn').value.trim()}.\n\nGostaria de solicitar um orçamento.\n\nModelo desejado: ${$('#fm').value}.\n\nDescrição: ${$('#fd').value.trim()}.\n\nMeu telefone: ${$('#ft').value.trim()}.\n\nAguardo seu retorno!`;
const u='https://wa.me/5548999913776?text='+encodeURIComponent(msg);if(!window.open(u,'_blank','noopener'))location.href=u};
