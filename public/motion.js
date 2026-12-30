const bill=el('.bill'), receipt=el('#receipt');
const logs=[
 ['ONE MORE TAKE','FILMS             11\nWIDE FRAMES       06\nVERTICAL CUTS     05\nLAST CHANGES      ∞','WRAPPED'],
 ['THE GORILLA CUT','BASKETBALL COURT  01\nWAKEBOARD         01\nDJ SET            01\nSECONDS           30','ON AIR'],
 ['TIME STUDIES','WATCH FILMS       02\nDIALS             02\nMINUTE HANDS      02\nSECONDS           35','ON TIME'],
 ['LIGHTS OUT','DREAMS            01\nBEDSIDE LIGHT     01\nSLEEPY EYES       02\nSECONDS           25','GOOD NIGHT']
];
let entry=-1;
function printBill(){
 entry=(entry+1)%logs.length;
 const [title,lines,state]=logs[entry];
 bill.style.background=['#cbe5ef','#ff8758','#fff4b1','#f8d5eb'][entry];
 el('#serial').textContent='Ref. #HV'+String(Date.now()).slice(-6);
 el('#receipt time').textContent=new Date().toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'});
 el('#receipt b').textContent=title;el('#receipt pre').textContent=lines;
 [...bill.childNodes].find(n=>n.nodeType===3&&n.textContent.includes('STATUS')).textContent='STATUS     '+state;
 if(!reduced)bill.animate([{transform:'translateY(-18px)',opacity:.2},{transform:'translateY(0)',opacity:1}],{duration:340});
}
const corners=[[0,0],[1,0],[1,1],[0,1]],folds=[0,0,0,0];
function crease(){
 const w=receipt.offsetWidth,h=receipt.offsetHeight,points=[];
 corners.forEach(([x,y],i)=>{
 const k=folds[i],a=x*w,b=y*h,dx=k*(x?-1:1),dy=k*(y?-1:1);
 const pts=[[a+dx,b],[a,b+dy]];
 if(!(i%2))pts.reverse();
 points.push(...pts);
 const fold=receipt.querySelectorAll('.corner')[i];
 fold.style.width=fold.style.height=Math.max(22,k)+'px';
 fold.style.setProperty('--size',k+'px');
 fold.setAttribute('aria-pressed',k>2);
 });
 bill.style.clipPath='polygon('+points.map(p=>p.join('px ')+'px').join(',')+')';
}
corners.forEach(([x,y],i)=>{
 const c=document.createElement('button');c.className='corner';
 c.setAttribute('aria-label','Fold '+(y?'bottom':'top')+' '+(x?'right':'left')+' corner');
 c.style.cssText=(x?'right':'left')+':0;'+(y?'bottom':'top')+':0;transform:scale('+(x?-1:1)+','+(y?-1:1)+')';
 receipt.append(c);
 let start;
 c.onpointerdown=e=>{start=[e.clientX,e.clientY,folds[i]];c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{
 if(!start)return;
 const dx=(e.clientX-start[0])*(x?-1:1),dy=(e.clientY-start[1])*(y?-1:1);
 folds[i]=Math.min(receipt.offsetWidth*.48,Math.max(0,start[2]+(dx+dy)*.7));crease();
 };
 c.onpointerup=e=>{
 if(!start)return;
 if(Math.hypot(e.clientX-start[0],e.clientY-start[1])<5)toggle();
 start=null;
 };
 c.onpointercancel=()=>start=null;
 function toggle(){folds[i]=folds[i]>2?0:receipt.offsetWidth*.32;crease()}
 c.onclick=e=>{if(!e.detail)toggle()};
});
bill.onclick=()=>{folds.fill(0);printBill();crease()};
new ResizeObserver(()=>{if(receipt.offsetWidth)crease()}).observe(receipt);
printBill();
const hint=document.createElement('span');hint.id='paper-tip';document.body.append(hint);
function tip(node,label){
 node.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch')return;
 hint.textContent=label;hint.style.transform='translate('+Math.min(innerWidth-70,e.clientX+10)+'px,'+Math.min(innerHeight-33,e.clientY+8)+'px)';
 hint.hidden=false;
 });
 node.addEventListener('pointerleave',()=>hint.hidden=true);
}
hint.hidden=true;tip(bill,'Print');document.querySelectorAll('.corner').forEach(c=>tip(c,'Fold'));
el('.badges').removeAttribute('aria-hidden');
const peelables=[el('.mast label'),...document.querySelectorAll('.badges i')];
peelables.forEach((sticker,i)=>{
 sticker.classList.add('peelable');sticker.setAttribute('role','button');sticker.setAttribute('aria-label','Peel the sticker');sticker.tabIndex=0;
 const face=document.createElement('span');face.className='front';
 while(sticker.firstChild)face.append(sticker.firstChild);
 const under=document.createElement('span');under.className='under';
 under.textContent=['ONE MORE TAKE!','REC','ACTION!','CUT!'][i];
 const curl=document.createElement('span');curl.className='curl';
 sticker.append(under,face,curl);tip(sticker,'Peel');
 let drag,timer;
 const set=n=>sticker.style.setProperty('--peel',n+'%');
 function reveal(){clearTimeout(timer);set(104);timer=setTimeout(()=>set(0),1650)}
 sticker.onpointerdown=e=>{
 clearTimeout(timer);drag=[e.clientX,e.clientY];sticker.setPointerCapture(e.pointerId);
 sticker.classList.add('pulling');
 };
 sticker.onpointermove=e=>{
 if(!drag)return;
 set(Math.min(104,Math.hypot(e.clientX-drag[0],e.clientY-drag[1])*135/sticker.offsetWidth));
 };
 sticker.onlostpointercapture=()=>{if(!drag)return;drag=null;sticker.classList.remove('pulling');reveal()};
 sticker.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();reveal()}};
});
let messageTimer;
const brand=el('.mast b'),message=document.createElement('span');message.className='tickle';message.textContent='Hey! That tickles.';brand.after(message);
brand.onpointermove=()=>{message.classList.add('show');clearTimeout(messageTimer);messageTimer=setTimeout(()=>message.classList.remove('show'),900)};
function enterPage(){
 hint.hidden=true;
 if(reduced)return;
 if(document.body.dataset.page==='contact'){
  printBill();receipt.animate([{transform:'translateY(-24%) rotate(-18deg)',opacity:0},{transform:'rotate(4deg)',opacity:1,offset:.7},{transform:'rotate(0deg)'}],{duration:740,easing:'ease-out'});
 }
 if(el('#project video')){
 const pile=document.createElement('div');pile.className='pile';pile.setAttribute('aria-hidden',true);
 ['.flare','.lime','.heads','.post'].forEach((s,i)=>{const clone=el(s).cloneNode(true);clone.style.setProperty('--n',i);pile.append(clone)});
 document.body.append(pile);setTimeout(()=>pile.remove(),720);
 }
}
window.addEventListener('hashchange',enterPage);
enterPage();
