(() => {
 const [work,about,contact]=document.querySelectorAll('#home .folder');
 const star=work.querySelector('.flare'),sun=star.children[0],rays=star.children[1];
 const photo=work.querySelector('.proof img');
 const portraits=about.querySelector('.id-card div');
 portraits.insertAdjacentHTML('beforeend','<svg class="patina" viewBox="0 0 90 130" preserveAspectRatio="none" aria-hidden="true"><filter id="dust"><feTurbulence type="fractalNoise" baseFrequency=".83" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#dust)"/><path stroke="#ece8df" fill="none" stroke-width=".8" d="M1 100l12-1 10 1 8-1 6 2 53-1M0 103h29l9 2 52-1M58 0l1 10-2 4 3 26-2 17 2 9-1 37"/></svg>');
 const poses=[
  [[76,85,86,85],[65,88,82,86],[77,84,83,90],[98,90,86,87]],
  [[66,87,84,92],[60,88,76,95],[90,89,80,96],[106,86,95,95]],
  [[55,87,73,98],[49,89,62,100],[97,88,91,100],[109,83,106,95]],
  [[48,86,52,102],[40,88,39,101],[99,87,108,103],[112,80,123,94]],
  [[40,85,32,102],[35,84,23,95],[106,86,121,98],[112,81,127,84]],
  [[38,82,20,92],[34,78,16,84],[101,91,118,99],[112,82,130,87]],
  [[36,81,21,86],[41,84,23,95],[90,91,100,103],[110,83,124,97]],
  [[43,84,34,98],[49,86,43,100],[86,91,85,102],[103,88,112,103]],
  [[53,88,54,102],[61,88,56,101],[77,88,69,99],[98,91,90,102]],
  [[66,85,68,100],[72,83,76,95],[74,83,64,95],[89,86,75,96]]
 ];
 const legs=[...about.querySelectorAll('.legs path')];
 function gallop(i){
   poses[i].forEach(([x,y,xx,yy],k)=>legs[k].setAttribute('d','M'+[55,61,89,95][k]+' 72L'+x+' '+y+' '+xx+' '+yy));
 }
 const frames=['still9-2','still7-1','still4-2','still2-1','still11-0','still6-1','still8-1','still3-2','3'];
 const caption=work.querySelector('.proof small');
 const initial=[sun.getAttribute('d'),rays.getAttribute('d')];
 function starburst(i){
   if(i<0){sun.setAttribute('d',initial[0]);rays.setAttribute('d',initial[1]);return}
   const pts=[],spokes=[];
   for(let j=0;j<10;j++){
     const a=j*Math.PI/5+i*.032,l=40+Math.round(19*Math.max(0,Math.cos(i*.84+j*3.84)));
     const pt=(r,b)=>[Math.round(66+Math.cos(b)*r),Math.round(68+Math.sin(b)*r)];
     pts.push(pt(30,a-.31),pt(l,a-.18),pt(l,a+.18));
     spokes.push('M66 68L'+pt(l-5,a));
   }
   sun.setAttribute('d','M'+pts.join('L')+'Z');rays.setAttribute('d',spokes.join(''));
 }
 const ring=contact.querySelector('.post span');
 ring.insertAdjacentHTML('beforeend','<svg viewBox="0 0 70 70" aria-hidden="true"><path d="M27 4H44V8H53V13H59V21H64V29H67V43H63V51H58V57H50V62H42V66H28V63H19V59H12V52H8V44H4V27H8V19H14V13H21V8H27Z" fill="none" stroke="#161616" stroke-width="4.3" pathLength="100"/></svg>');
 gallop(0);
 if(reduced)return;
 // The folder owns the loop, including pointer, keyboard and reset on navigation.
 function loop(folder,draw,reset){
   let raf=0;
   function sync(){
     cancelAnimationFrame(raf);
     if(!folder.classList.contains('raised')||document.hidden){reset();return}
     const start=performance.now();
     function run(now){draw(Math.max(0,now-start));raf=requestAnimationFrame(run)}
     run(start);
   }
   new MutationObserver(sync).observe(folder,{attributes:true,attributeFilter:['class']});
   document.addEventListener('visibilitychange',sync);
 }
 let lastPhoto=-1,lastRay=-1;
 loop(work,ms=>{
   const n=Math.floor(ms/335)%frames.length,k=Math.floor(ms/100)%14;
   if(n!==lastPhoto){
     caption.textContent=films.find(f=>f[0]===Number(frames[n].replace('still','').split('-')[0]))[1];
     lastPhoto=n;photo.src='media/'+frames[n]+'.jpg';
     photo.style.setProperty('--angle',[-9,3,6,-6,2,-4,6,-1,4][n]+'deg');
     photo.classList.toggle('square',[2,3,5].includes(n));
   }
   if(lastRay!==k){starburst(k);lastRay=k}
 },()=>{caption.textContent="Gorilla";lastPhoto=lastRay=-1;starburst(-1);photo.src='media/3.jpg';photo.classList.remove('square');photo.style.removeProperty('--angle')});
 let lastPose=-1,lastShot=-1;
 loop(about,ms=>{
   const pose=Math.floor(ms/88)%poses.length,shot=Math.floor(ms/350)%5;
   if(pose!==lastPose){gallop(pose);lastPose=pose}
   if(shot!==lastShot){portraits.dataset.cut=shot;lastShot=shot}
 },()=>{delete portraits.dataset.cut;gallop(0);lastPose=lastShot=-1});
})();

