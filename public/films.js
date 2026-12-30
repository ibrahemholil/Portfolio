const $=s=>document.querySelector(s), pad=n=>String(n).padStart(2,'0');
const strip=$('#strip'), catalog=$('#catalog'), cinema=$('#cinema'), video=$('video'), cover=$('#cover');
$('#name').textContent=profile.name;
$('#role').textContent=profile.role;
document.title=profile.name+' — Selected Films';
$('#contact').onclick=()=>$('#details').showModal();
let current=0;
films.forEach(([id,title,genre,seconds],i)=>{
 const thumb=document.createElement('button');
 thumb.innerHTML='<img src="media/t'+id+'.jpg" alt="">';
 thumb.title=title;thumb.setAttribute('aria-label',title);
 thumb.onclick=()=>select(i);
 strip.append(thumb);
 const card=document.createElement('button');
 card.innerHTML='<img src="media/'+id+'.jpg" alt=""><div><small>'+pad(i+1)+'</small>'+title+'<small>00:'+pad(seconds)+'</small></div>';
 card.onclick=()=>{catalog.close();select(i);play()};
 $('#grid').append(card);
});
function select(n){
 current=(n+films.length)%films.length;
 const [id,title,genre,seconds]=films[current];
 const img=new Image();img.alt='';
 img.onload=()=>{if(films[current][0]===id){cover.replaceChildren(img)}};
 img.src='media/'+id+'.jpg';
 $('h1').textContent=title;
 $('h1').style.setProperty('--size',Math.min(12,105/title.length)+'vw');
 $('#genre').textContent=genre; $('#duration').textContent='00:'+pad(seconds);
 $('.count b').textContent=pad(current+1);
 [...strip.children].forEach((el,i)=>el.setAttribute('aria-pressed',i===current));
 const active=strip.children[current];
 strip.scrollLeft=active.offsetLeft-(strip.clientWidth-active.clientWidth)/2;
}
function play(){
 video.src='media/'+films[current][0]+'.mp4';
 video.setAttribute('aria-label',films[current][1]);
 cinema.showModal();video.play().catch(()=>{});
}
$('#prev').onclick=()=>select(current-1);
$('#next').onclick=()=>select(current+1);
$('#indexBtn').onclick=()=>catalog.showModal();
$('#play').onclick=play;
document.querySelectorAll('.close').forEach(btn=>btn.onclick=()=>btn.parentElement.closest('dialog').close());
cinema.onclose=()=>{video.pause();video.removeAttribute('src');video.load()};
document.onkeydown=e=>{
 if(document.querySelector('dialog[open]'))return;
 if(e.key==='ArrowLeft')select(current-1);
 if(e.key==='ArrowRight')select(current+1);
};
let start;
$('main').ontouchstart=e=>{start=e.target.closest('#strip')?null:e.touches[0]};
$('main').ontouchend=e=>{if(!start)return;const end=e.changedTouches[0],dx=start.clientX-end.clientX;
 if(Math.abs(dx)>Math.max(50,Math.abs(start.clientY-end.clientY)))select(current+Math.sign(dx))};
select(0);


