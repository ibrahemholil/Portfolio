const profile = {name:"Holil Visual",role:"Commercial Films"};
const films = [
 [3,"Gorilla","Energy drink",30],
 [2,"Ray-Ban","Eyewear",28],
 [9,"Valmont","Watches",15],
 [7,"Gucci Flora","Fragrance",24],
 [4,"Louboutin","Fashion",26],
 [8,"DXLR","Streetwear",31],
 [6,"Midnight Can Wait","Beauty",28],
 [1,"Bahary","Short film",55],
 [5,"Café Walk","Accessories",16],
 [10,"Dreamlight","Product film",25],
 [11,"Valmont Ice","Watches",20]
];

const formats = [
 {name:'Landscape',ratio:'16:9',ids:[3,9,8,6,10,11]},
 {name:'Portrait',ratio:'9:16',ids:[2,7,4,5,1]}
];
function groupFilms(container){
 const groups=new Map();
 for(const {name,ratio,ids} of formats){
   const block=document.createElement('div');
   block.className='collection '+name.toLowerCase();
   block.innerHTML='<h3>'+name+' <small>'+ratio+'</small><span>'+String(ids.length).padStart(2,'0')+' films</span></h3>';
   container.append(block);
   ids.forEach(id=>groups.set(id,block));
 }
 return groups;
}
