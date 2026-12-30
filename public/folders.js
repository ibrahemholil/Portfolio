const el=s=>document.querySelector(s);
const tabs=['work','about','contact'], colors=['#f18859','#cfe5ef','#f7d8eb'];
const curve='<svg class="curve" viewBox="0 0 500 70" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 70C55 70 24 0 89 0H411C476 0 445 70 500 70Z"/></svg>';
const stickers=[
`<svg class="decal flare" viewBox="0 0 180 130" aria-hidden="true">
<path fill="#b4b1fe" stroke="#161421" d="M5 84 43 75 14 64 22 44 42 54 17 24 32 12 57 43 54 27 75 22 78 44 99 1 119 11 100 49 117 38 129 56 100 72 128 76 124 99 87 91 102 105 86 120 72 100 68 127 46 124 50 102 39 113 30 99 9 106Z"/>
<path d="M15 94 118 48M28 22 94 113M24 54 118 89M65 31 56 116M108 9 65 78 38 105M65 78 123 87M65 78 16 94" stroke="#161421" stroke-width="6" fill="none"/>
<g stroke="#15111c" fill="none"><ellipse cx="151" cy="83" rx="29" ry="24" fill="#fad6eb"/><g stroke-width="1.9"><ellipse cx="151" cy="83" rx="20" ry="16"/><ellipse cx="151" cy="83" rx="10" ry="16"/><path d="M131 83h40M135 73q17 7 32 0M135 93q17-7 32 0"/></g></g></svg>
<div class="proof"><img src="media/3.jpg" alt=""><small>Gorilla</small><span>Concept</span><span>Direction</span><span>Final cut</span><svg viewBox="0 0 170 90" fill="none" stroke="#141414" stroke-width="1.7" aria-hidden="true"><path d="M37 8C-5 16 3 46 37 39l-7-5m7 5-8 6M69 73Q143 46 120 60L83 79q17-9 52-3"/></svg><i class="clip"></i></div>`,
`<svg class="decal lime" viewBox="0 0 165 122" aria-hidden="true"><path fill="#ceff87" stroke="#14151a" d="M16 37 11 19 36 20 44 5 66 12 80 1 94 14 118 9 124 25 146 28 141 43 162 54 147 69 154 83 131 88 126 109 105 101 83 120 64 108 44 116 36 95 16 96 18 79 1 68 12 55 1 43Z"/>
<g transform="rotate(7 80 60)" fill="#0e0e0e">
<text x="79" y="44" font-family="Arial" font-size="17" text-anchor="middle" font-weight="bold" letter-spacing="-1.4">Holil Visual</text>
<g class="gallop">
<path class="tail" d="M56 66Q43 59 27 66L30 73Q45 65 57 68Z"/>
<g class="legs" stroke="currentColor" fill="none" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path/><path/><path/><path/></g>
<path d="M48 69Q49 60 60 62L84 63Q90 61 96 56L110 48 113 43 116 48 120 46 119 51 130 62 127 66 115 61 111 58Q106 62 99 75 97 83 84 80L64 76Q53 83 48 69Z"/>
<path d="M92 61 88 56 95 57 93 53 99 54 103 49 110 50 105 57Z"/>
<g class="rider"><circle cx="83" cy="39" r="5"/><path d="M75 39Q81 29 88 36L92 39Z M80 43 85 47 76 57 87 63 82 75 76 75 79 66 67 60 68 52Z"/>
<path d="M81 47 90 53 102 45M101 46 112 54" fill="none" stroke="currentColor" stroke-width="3"/></g>
<path d="M67 63 65 73 80 76 83 66M99 66 87 57" stroke="#ceff87" stroke-width="1.5" fill="none"/>
</g></g></svg>
<div class="id-card"><div><img src="media/holil.webp" alt=""></div><span>Holil Visual<br>Creative Director</span><small>02</small></div>`,
`<svg class="decal heads" viewBox="0 0 140 140" aria-hidden="true"><polygon fill="#cfe4ec" stroke="#cfe4ec" stroke-width="9" points="${Array.from({length:40},(_,i)=>[70+(i%2?57:65)*Math.cos(i*Math.PI/20),70+(i%2?57:65)*Math.sin(i*Math.PI/20)].join(',')).join(' ')}"/><polygon fill="none" stroke="#211f24" points="${Array.from({length:40},(_,i)=>[70+(i%2?57:65)*Math.cos(i*Math.PI/20),70+(i%2?57:65)*Math.sin(i*Math.PI/20)].join(',')).join(' ')}"/><g stroke="#121318" fill="none" stroke-width="3" stroke-linejoin="round"><path id="face" d="M42 97Q19 80 31 56C42 35 73 45 73 63L81 74 75 78 78 84 72 86 73 94 61 95Q62 109 45 106Z"/><use href="#face" x="30" y="-10"/></g></svg>
<div class="post"><span>HV<br>FILMS</span><b>HOLIL<br>VISUAL</b><i>⚑</i></div>`
];
el('nav').innerHTML='<a href="#home" class="logo">Holil Visual</a>';
tabs.forEach((name,i)=>{

 el('.folders').insertAdjacentHTML('beforeend','<a href="#'+name+'" class="folder" style="--c:'+colors[i]+';--i:'+i+'"><div class="lip">'+curve+'<span>0'+(i+1)+' <u>'+name+'</u></span></div>'+stickers[i]+'</a>');
 el('nav').insertAdjacentHTML('beforeend','<a class="tab" style="--c:'+colors[i]+'" href="#'+name+'">'+curve+'<span>0'+(i+1)+' </span><u>'+name+'</u></a>');
});
const navTabs=[...document.querySelectorAll('.tab')];
document.querySelectorAll('.links').forEach(a=>a.innerHTML='<a href="mailto:holilvisual@gmail.com">holilvisual@gmail.com</a><a href="tel:+201277662582">012 7766 2582</a>');
const workGroups=groupFilms(el('#selected'));
const projects=[...workGroups.keys()];
const descriptions={
 3: 'A can passes from the basketball court to open water. The reflection in a rider’s sunglasses takes us straight into the crowd at a night show.',
 2: 'The sun disappears above the city. A quiet coffee break, a look up at the sky and a beach full of sunglasses tell the story of the eclipse.',
 9: 'A hand on the door of a vintage car gives us the first look at the watch in daylight. The final shots move closer to the dial and steel bracelet.',
 7: 'The pink bottle sits among white flowers in an open field. The camera moves between the landscape, the wearer and the petals around the glass.',
 4: 'A formal audience watches a figure cross a grand hall. The film holds back its only burst of colour for the red sole.',
 8: 'Headphones on, eyes closed, a moment on the grass. The setting shifts from daylight to a stone doorway after dark.',
 6: 'A pink gift box opens on a snowy night. A trail of light carries the story from a street lamp to the holiday reveal.',
 10: 'A bedside light turns a dark room into a dream. A ribbon of colour travels between the lamp and the sleeping child.',
 11:'A blue dial emerges from the ice. The camera follows the polished bezel and bracelet before pulling back for a full view of the watch.',
 5:'A walk past a café puts the burgundy bag in motion. The camera returns to the gold clasp and the way the strap falls against the dress.',
 1:'A night journey through Bahary moves from quiet streets to the waterfront, following a familiar figure in a red suit.'
};
projects.forEach((id,i)=>{
 const [,title,genre]=films.find(f=>f[0]===id),a=document.createElement('a');
 a.href='#work/'+id;
 a.innerHTML='<div><video muted playsinline loop preload="none" poster="media/'+id+'.jpg" src="media/p'+id+'.mp4"></video></div><span>'+title+'</span><span>'+genre+'</span>'+(i===0?'<i class="clip"></i>':'');
 const v=a.querySelector('video');
 v.ontimeupdate=()=>v.parentElement.style.setProperty('--progress',(100*v.currentTime/v.duration||0)+'%');
 a.onmouseenter=a.onfocus=()=>{if(!reduced)v.play().catch(()=>{})};
 a.onmouseleave=a.onblur=()=>{v.pause();v.load();v.parentElement.style.removeProperty("--progress")};
 workGroups.get(id).append(a);
});
const sceneTimes=[null,[5,28,47],[3,14,25],[3,13,19],[3,15,23],[1,8,12],[5,14,22],[4,11,19],[4,11,21],[1,6,12],[3,10,18],[2,9,16]];
const sceneNames=[null,['The shutter','The waterfront','The street'],['Morning coffee','The eclipse','The beach'],['On the court','On the water','At the decks'],['The hall','The audience','Red sole'],['Outside the café','The café table','The bag'],['A winter night','The gift','Fireworks'],['The bottle','The flowers','The scent'],['Headphones','In the field','After dark'],['The dial','Behind the wheel','The case'],['Lights out','Asleep','The dream'],['Ice','The bezel','Steel']];
function detail(id){
 const [,name,genre,d]=films.find(f=>f[0]===id),i=projects.indexOf(id);
 el('#project').dataset.format=workGroups.get(id).classList[1];
 el('#project').innerHTML='<a href="#work">← Back to Work</a><h1>'+name+'</h1><small>'+genre+' &nbsp; · &nbsp; 00:'+d+' &nbsp; · &nbsp; Holil Visual</small><video controls playsinline preload="none" poster="media/'+id+'.jpg" src="media/'+id+'.mp4"></video><article>Overview<p><mark>'+descriptions[id].split('. ')[0]+'.</mark><br><br>'+descriptions[id].split('. ').slice(1).join('. ')+'</p></article><a href="#work/'+projects[(i+1)%projects.length]+'">Next project →</a>';
 const next=el('#project a:last-child'),nextId=projects[(i+1)%projects.length];
 const nextFilm=films.find(f=>f[0]===nextId);
 next.className='next-film';
 next.innerHTML='<div><small>Next project</small><br><mark>'+nextFilm[1]+' →</mark></div><img src="media/'+nextId+'.jpg" alt="">';
 const frames=document.createElement('div');
 frames.className='frames';
 const names=sceneNames[id];
 const stamps=sceneTimes[id];
 names.forEach((name,j)=>{
 const button=document.createElement('button');
 button.innerHTML='<img loading="lazy" src="media/still'+id+'-'+j+'.jpg" alt=""><span>0'+(j+1)+' — '+name+'</span>';
 button.title='Play from 00:'+String(stamps[j]).padStart(2,'0');
 button.onclick=()=>{
 const v=el('#project video');v.currentTime=stamps[j];v.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});v.play().catch(()=>{});
 };
 frames.append(button);
 });
 next.before(frames);
}
let workPosition=0;
function route(){
 let [page,id]=location.hash.slice(1).split('/');
 if(!tabs.includes(page))page='home';
 const transit=window.startFolderMotion?.(page);
 const previousProject=!!el('#project video');
 if(document.body.dataset.page==='work'&&!previousProject)workPosition=window.scrollY;
 const active=tabs.indexOf(page),project=page==='work'&&projects.includes(+id);

 document.querySelectorAll('#selected video,#project video').forEach(v=>v.pause());
 el('#project').replaceChildren();
 if(project)detail(+id);
 document.title=(project?el('#project h1').textContent:page==='home'?'Portfolio Index':page[0].toUpperCase()+page.slice(1))+' — Holil Visual';
 document.body.dataset.page=page;
 el('#home').hidden=active!==-1;
 el('header').hidden=el('aside').hidden=active===-1;
 el('footer').hidden=page!=='work'||project;
 el('.logo').style.background=colors[active];
 navTabs.forEach((a,i)=>{
   a.href='#'+(i===active?(project?'work':'home'):tabs[i]);
   a.setAttribute('aria-current',i===active?'page':'false');
   a.title=i===active?(project?'Back to work':'Portfolio index'):tabs[i];
 });
 document.querySelectorAll('main').forEach(m=>m.hidden=m.id!==(project?'project':page));

 window.scrollTo({top:previousProject&&page==='work'&&!project?workPosition:0,behavior:'instant'});
 transit?.();
}
window.onhashchange=route;
history.scrollRestoration='manual';
route();

const sound=el('#sound'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

