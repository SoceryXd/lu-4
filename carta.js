const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const music=$('#music'),play=$('#play'),slider=$('input')
let chosen=false
function volume(v){
 slider.value=v
 music.volume=slider.value/100
 slider.style.setProperty('--v',slider.value+'%')
 slider.title='Volume '+slider.value+'%'
}
slider.oninput=()=>volume(slider.value)
$('#minus').onclick=()=>volume(+slider.value-10)
$('#plus').onclick=()=>volume(+slider.value+10)
volume(45)
function toggle(){
 chosen=true
 if(music.paused) music.play().catch(()=>$('.song').textContent='Tente de novo')
 else music.pause()
}
play.onclick=toggle
$('#read').onclick=()=>{if(!chosen)toggle()}
music.onplay=music.onpause=()=>{
 $('.player').classList.toggle('playing',!music.paused)
 play.setAttribute('aria-label',music.paused?'Tocar música':'Pausar música')
 $('#play path').setAttribute('d',music.paused?'M6 3L17 10L6 17Z':'M5 4H8V16H5ZM12 4H15V16H12Z')
}
const album=$('#album'),photos=[8,6,10,7,1,3,9,4,2,5],captions=['esse sorriso... ♡','o sol no seu rosto','esse seu jeito','seu olhar','você, do seu jeito','um dia de praia','essa carinha','um pouco de paz','sol e sardinhas','sorriso de canto']
photos.forEach((n,i)=>album.insertAdjacentHTML('beforeend','<button class="photo" aria-label="Ver próxima foto"><span class="frame"><img src="midia/'+n+'.png" alt=""></span><span>'+captions[i]+'</span></button>'))
let idx=0,start=null,swipe=false
function slide(d){
 idx=(idx+d+10)%10
 all('.photo').forEach((el,i)=>{
 const pos=(i-idx+10)%10
 el.dataset.pos=pos
 el.tabIndex=pos?-1:0
 el.setAttribute('aria-hidden',!!pos)
 })
 $('output').textContent=String(idx+1).padStart(2,'0')+' / 10'
}
slide(0)
$('.controls button').onclick=()=>slide(-1)
$('.controls button:last-child').onclick=()=>slide(1)
album.onpointerdown=e=>{start=e.clientX;swipe=false}
album.ondragstart=()=>false
album.onpointerup=e=>{if(start!==null && Math.abs(start-e.clientX)>35){swipe=true;slide(Math.sign(start-e.clientX))}start=null}
album.onclick=e=>{if(!swipe||!e.detail)slide(1)}
album.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();slide(e.key==='ArrowLeft'?-1:1);$('.photo[data-pos="0"]').focus({preventScroll:true})}}
const memories=['Às vezes é uma besteira que eu vejo no celular. Eu já tô indo te mandar quando me dou conta. Fico ali, imaginando o que você ia responder.','Tem música que eu escuto e, antes mesmo de chegar no refrão, já tô pensando se você ia gostar.','À noite, quando as coisas ficam mais quietas, eu me pego querendo saber como foi seu dia. Até as partes que você diria que não têm graça.','E às vezes não acontece nada demais. Eu tô fazendo qualquer coisa e, do nada, lembro de você. Hoje foi assim.']
let m=0
$('#memory').textContent=memories[0]
$('#change').onclick=()=>{
 $('#memory').textContent=memories[++m%memories.length]
 if(!reduced)$('#memory').animate([{opacity:0,translate:'15px 0'},{}],550)
}
;['Do seu olhar. Aquele de quem já entendeu a piada antes de eu terminar de contar.','Da sua risada. Até de quando eu acabava rindo só porque você tava rindo.','De ficar de papo com você e perder a noção da hora.'].forEach((s,i)=>{
 const b=document.createElement('button')
 b.className='card'
 b.style.setProperty('--r',[-6,3,-3][i]+'deg')
 b.innerHTML='<span class="flip"><span class="frame"><img src="midia/'+[7,10,9][i]+'.png" alt=""></span></span><span class="flip back">'+s+'</span>'
 b.setAttribute('aria-label','Ler bilhete '+(i+1))
 b.onclick=()=>b.setAttribute('aria-label',b.classList.toggle('turned')?s+' Voltar à foto':'Ler bilhete '+(i+1))
 $('.prints').append(b)
})
const env=$('.envelope'),openBtn=$('#open')
env.onclick=openBtn.onclick=()=>{
 if(!$('#end').hidden){$('#inicio').scrollIntoView();return}
 env.setAttribute('aria-expanded',true)
 env.disabled=openBtn.disabled=true
 setTimeout(()=>{
 env.style.display='none'
 $('#end').hidden=false
 openBtn.textContent='Voltar ao começo ↑'
 openBtn.disabled=false
 $('#fim').scrollIntoView()
 },reduced?0:600)
}
for(let i=0;i<22;i++){
 let petal=document.createElement('i')
 petal.style.cssText='left:'+([0,4,8,15,32,49,54,76,87,95,98][i%11]+Math.random()*4)+'%;font-size:'+(8+Math.random()*16)+'px;animation-duration:'+(18+Math.random()*17)+'s;animation-delay:-'+(i*4.71)+'s;opacity:'+(i%3?.52:.29)+';filter:blur('+(i%3?0.7:3)+'px)'
 $('#petals').append(petal)
}
document.addEventListener('click',e=>{
 if(reduced||!e.detail)return
 for(let i=0;i<6;i++){
 let dot=document.createElement('span')
 dot.textContent=i%2?'♡':'✧'
 dot.style.cssText='position:fixed;z-index:12;color:#b13049;pointer-events:none;left:'+e.clientX+'px;top:'+e.clientY+'px'
 document.body.append(dot)
 dot.animate([{transform:'scale(.4)'},{opacity:0,transform:'translate('+ (Math.random()*150-75)+'px,'+(-40-Math.random()*80)+'px) rotate(35deg) scale(1.6)'}],900).onfinish=()=>dot.remove()
 }
})
const sections=all('section')
sections.forEach(s=>$('nav').insertAdjacentHTML('beforeend','<a aria-label="'+s.getAttribute('aria-label')+'" href="#'+s.id+'"></a>'))
const dots=all('nav a')
function update(){
 const h=innerHeight
 $('#progress').style.width=100*scrollY/(document.documentElement.scrollHeight-h)+'%'
 sections.forEach((s,i)=>{
 const r=s.getBoundingClientRect(),dist=r.top+r.height/2-h/2
 s.classList.toggle('visible',r.top<h*.92&&r.bottom>0)
 dots[i].classList.toggle('active',r.top<=h*.5&&r.bottom>h*.5)
 if(!reduced){
 s.style.setProperty('--lift',Math.max(-65,Math.min(65,-dist*.12))+'px')
 if(i===3)all('.card').forEach((b,j)=>b.style.setProperty('--lift',Math.max(-32,Math.min(32,dist*(j===1?.08:-.07)))+'px'))
 }
 })
}
addEventListener('scroll',update,{passive:true})
addEventListener('resize',update)
update()
if(!reduced)document.onpointermove=e=>{
 album.style.setProperty('--x',(e.clientX/innerWidth-.5)*22+'px')
 album.style.setProperty('--y',(e.clientY/innerHeight-.5)*20+'px')
}
if(!reduced&&'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>entry.target.classList.toggle('waiting',!entry.isIntersecting))
 },{threshold:.08})
 all('.letter p,.card,.thought p,.sign').forEach(el=>observer.observe(el))
}
