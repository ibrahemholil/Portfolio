(() => {
 const home=el('#home'),folders=[...document.querySelectorAll('.folder')];
 if(reduced)return;
 const easing='cubic-bezier(.22,.65,.18,1)';
 function intro(){
   const screen=document.createElement('div');screen.className='boot';screen.setAttribute('aria-hidden','true');
   document.body.append(screen);
   ['.heads','.post','.lime','.flare','#sound svg'].forEach((sel,i)=>{
     const item=el(sel).cloneNode(true);item.classList.add('decal');screen.append(item);
     item.animate([{opacity:0,transform:'scale(1.3)'},{opacity:1,transform:'rotate('+(i%2?-16:12)+'deg) translate('+(i-2)*9+'px)'}],{duration:160,delay:65*i,fill:'both',easing});
   });
   screen.animate([{opacity:1},{opacity:0}],{duration:150,delay:520,fill:'both'}).onfinish=()=>screen.remove();
   home.addEventListener('pointerdown',()=>screen.remove(),{once:true});
 }
 if(!home.hidden)intro();

 const fine=matchMedia("(hover:hover) and (pointer:fine)");
 let finish;
 const tracks=new WeakMap();
 // Displacement relative to the resting hover position, sampled over time.
 const lift=[[0,0],[17,.56],[34,1.04],[50,1.45],[67,1.73],[84,1.91],[101,1.96],[117,1.91],[150,1.63],[183,1.2],[201,1],[233,.72],[267,.63],[300,.69],[334,.83],[367,1],[400,1.09],[434,1.14],[483,1.08],[534,1],[584,.94],[650,.98],[720,1.02],[820,1]];
 function move(folder,up){
   const current=new DOMMatrixReadOnly(getComputedStyle(folder).transform).m42;
   tracks.get(folder)?.cancel();
   const rest=-Math.min(innerWidth*.01096,innerHeight*.032);
   const frames=up?lift.map(([ms,d])=>({offset:ms/820,transform:'translateY('+(current+(rest-current)*d)+'px)'})):
    [{transform:'translateY('+current+'px)'},{transform:'translateY(0px)'}];
   const track=folder.animate(frames,{duration:up?820:320,easing:up?'linear':'cubic-bezier(.23,.64,.34,1)',fill:'forwards'});
   tracks.set(folder,track);
   if(!up)track.onfinish=()=>track.cancel();
   folder.classList.toggle('raised',up);
 }
 function settle(){
   folders.forEach(f=>{tracks.get(f)?.cancel();f.classList.remove('raised')});
 }
 folders.forEach(f=>{
   f.addEventListener('pointerenter',e=>{if(fine.matches&&e.pointerType!=='touch'&&!finish)move(f,true)});
   f.addEventListener('pointerleave',()=>{if(!finish&&f.classList.contains('raised'))move(f,false)});
   f.addEventListener('focus',()=>{if(f.matches(':focus-visible')&&!finish)move(f,true)});
   f.addEventListener('blur',()=>{if(f.classList.contains('raised')&&!finish)move(f,false)});
 });
 function labels(isHome){
   return (isHome?folders:navTabs).map(tab=>{
     const title=tab.querySelector('u'),r=document.createRange();
     r.selectNodeContents(title);
     const box=r.getBoundingClientRect();
     return {numbered:isHome||getComputedStyle(tab.querySelector('span')).display!=='none',x:box.x,y:box.y,width:box.width,fs:parseFloat(getComputedStyle(title).fontSize)};
   });
 }
 function captureSheet(){
   const sheet=document.createElement('div');sheet.className='return-sheet';sheet.inert=true;
   const head=el('header').cloneNode(true),content=document.createElement('div');
   content.className='return-content';
   const current=el('main:not([hidden])'),copy=current.cloneNode(true);
   copy.querySelectorAll('video').forEach(video=>{video.removeAttribute('src');video.preload='none'});
   content.append(copy);
   if(!el('footer').hidden)content.append(el('footer').cloneNode(true));
   content.style.marginTop=-window.scrollY+'px';
   sheet.append(head,content);
   return sheet;
 }
 function flight(a,b,i,opening){
   const ghost=document.createElement('div');
   ghost.className='fly-title';ghost.setAttribute('aria-hidden','true');
   const num=document.createElement('span');
   num.textContent='0'+(i+1)+' ';ghost.append(num,tabs[i]);
   Object.assign(ghost.style,{left:a.x+'px',top:a.y+'px',fontSize:a.fs+'px',lineHeight:'1.2'});
   document.body.append(ghost);
   const showNumber=opening?b.numbered:a.numbered;
   const options={duration:opening?400:395,easing:'cubic-bezier(.22,.65,.24,1)',delay:opening?42:0,fill:'both'};
   ghost.animate([{transform:'translate(0,0)'},{transform:'translate('+(b.x-a.x)+'px,'+(b.y-a.y)+'px) scale('+b.width/a.width+')'}],options);
   if(!showNumber&&opening)num.style.visibility='hidden';
   return ghost;
 }
 window.startFolderMotion=page=>{
   finish?.();
   const opening=!home.hidden;
   if(opening===(page==='home'))return;
   const origin=labels(opening),outgoing=opening?null:captureSheet();
   settle();
   return ()=>{
     const dest=labels(!opening),anims=[];
     const slide=(node,a,b,ms,delay,curve)=>{
       anims.push(node.animate([{transform:'translateY('+a+'px)'},{transform:'translateY('+b+'px)'}],{duration:ms,delay,easing:curve,fill:'both'}));
     };
     const height=innerHeight;
     const ghosts=origin.map((a,i)=>flight(a,dest[i],i,opening));
     if(opening){
       const main=el('main:not([hidden])');
       main.getAnimations().forEach(a=>a.cancel());
       document.body.classList.add('opening-folder');
       [main,...navTabs].forEach(node=>slide(node,height,0,420,0,'cubic-bezier(.65,0,.22,1)'));
     }else{
       document.body.classList.add('returning-home');
       document.body.append(outgoing);
       slide(outgoing,0,height+10,455,55,'cubic-bezier(.73,0,.5,1)');
     }
     const end=setTimeout(()=>finish?.(),opening?450:520);
     finish=()=>{
       clearTimeout(end);
       outgoing?.remove();ghosts.forEach(g=>g.remove());
       anims.forEach(a=>a.cancel());
       document.body.classList.remove('opening-folder','returning-home');
       finish=null;
       if(!home.hidden&&fine.matches)folders.forEach(f=>{if(f.matches(':hover'))move(f,true)});
     };
   };
 };
 window.addEventListener('resize',()=>{finish?.();settle()});
})();

