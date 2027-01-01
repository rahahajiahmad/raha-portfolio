function drawIcon(canvas,type){
 const ctx=canvas.getContext('2d')
 const ink='#272044', white='#fffdf4', blue='#4677e8', light='#8de2ff', red='#fa5160', gold='#ffba41'
 function box(x,y,w,h,color=ink){
   ctx.fillStyle=color
   ctx.fillRect(x,y,w,h)
 }
 function frame(x,y,w,h,color){
   box(x+1,y,w-2,h)
   box(x,y+1,w,h-2)
   box(x+1,y+1,w-2,h-2,color)
 }
 function heart(x,y){
   const sprite=['0110110','1221221','1322221','1222221','0122210','0012100','0001000']
   sprite.forEach((row,j)=>[...row].forEach((n,i)=>{if(+n)box(x+i,y+j,1,1,[null,ink,red,white][n])}))
 }
 if(type==='studies'){
   frame(1,4,10,8,gold);frame(1,6,21,14,'#e4812f')
   box(2,6,8,1,gold);box(3,8,17,3,white);frame(1,10,21,10,gold)
   box(2,11,18,1,'#fff39f');box(2,18,18,1,'#ef8630')
   frame(10,6,10,10,ink);frame(11,7,8,8,light)
   box(13,8,4,1,white);box(12,9,1,3,white);box(16,12,2,1,blue)
   for(let i=0;i<6;i++)box(15+i,14+i,3,3)
   for(let i=0;i<5;i++)box(16+i,15+i,1,1,'#9660d9')
 }else if(type==='work'){
   frame(1,2,18,16,'#aa8ef5');box(2,3,16,1,white)
   frame(4,5,19,16,white);box(6,7,15,10,ink);box(7,8,13,8,light)
   box(16,9,3,3,gold)
   for(let i=0;i<6;i++)box(11-i,10+i,2*i+1,1,'#328975')
   for(let i=0;i<4;i++)box(16-i,12+i,2*i+1,1,'#74ce78')
   box(10,11,3,1,white);box(11,10,1,1,white);box(6,18,4,1,red)
 }else if(type==='lab'){
   frame(8,4,8,4,light)
   box(9,7,6,6)
   box(10,6,4,6,white)
   for(let y=0;y<9;y++){
     const edge=Math.max(3,9-y)
     box(edge,11+y,24-2*edge,1)
     box(edge+2,11+y,20-2*edge,1,y<3?'#b2eaff':'#9949ed')
   }
   box(4,20,16,2)
   box(5,19,14,1,'#6934bf')
   box(8,14,8,1,'#f599ff')
   box(8,16,2,2,white);box(13,17,1,1,white)
   box(10,1,2,2,'#9054e4');box(15,0,1,1,'#ce59a7')
   box(18,7,5,1,'#d66d21');box(20,5,1,5,'#d66d21')
 }else if(type==='resume'){
   frame(4,1,16,22,white);ctx.clearRect(15,0,8,6)
   for(let i=0;i<5;i++){box(14,1+i,i+1,1,light);box(14+i,1+i,1,1)}
   box(14,1,1,6);box(14,6,6,1);box(5,20,14,2,'#c5cdf2')
   box(7,5,5,2,blue)
   for(let i=0;i<4;i++)box(7,9+i*2,i===3?6:10,1,'#544b77')
   frame(13,16,9,5,red);box(15,18,5,1,white)
 }else if(type==='about'){
   frame(2,2,20,20,'#b8a2fa');box(3,3,18,1,white);box(3,19,18,2,'#8061cc')
   for(let i=0;i<5;i++){box(5,5+i,i+1,1);box(18-i,5+i,i+1,1)}
   frame(5,9,14,10,white);box(6,7,1,4,white);box(17,7,1,4,white)
   box(8,11,2,3);box(14,11,2,3);box(7,14,2,1,'#ff9097');box(15,14,2,1,'#ff9097')
   box(11,14,2,1);box(10,15,1,1);box(13,15,1,1)
   box(3,13,3,1);box(18,13,3,1)
 }else if(type==='contact'){
   frame(1,6,22,14,'#ffb6bc');box(2,7,20,4,white)
   for(let i=0;i<10;i++){
    const dy=Math.floor(i*.7)
    box(2+i,7+dy,1,1);box(21-i,7+dy,1,1)
    box(2+i,18-dy,1,1,'#b65873');box(21-i,18-dy,1,1,'#b65873')
   }
   heart(9,10)
 }else{
   frame(2,2,20,16,'#ffe5b2');frame(4,4,16,11,blue)
   box(8,18,8,3);box(5,21,14,1);box(9,18,6,3,'#d1a69a')
   box(8,7,2,2,white);box(14,7,2,2,white);box(10,11,4,1,white)
 }
}
function drawCake(canvas){
 const c=canvas.getContext('2d'),ink='#482444',milk='#fff9dc',berry='#ee4565'
 function r(x,y,w,h,color=ink){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function round(x,y,w,h,col){r(x+2,y,w-4,h,col);r(x+1,y+1,w-2,h-2,col);r(x,y+2,w,h-4,col)}
 function heart(x,y){
 ;['0110110','1221221','1322221','1222221','0122210','0012100','0001000'].forEach((l,j)=>[...l].forEach((v,i)=>{if(+v)r(x+i,y+j,1,1,[null,ink,berry,milk][v])}))
 }
 round(22,63,76,5,'#edc3bd');round(25,58,70,8,ink);round(26,59,68,6,'#7a93d4');r(27,60,66,2,'#c8edff')
 for(const [y,w] of [[44,56],[29,40],[14,24]]){
 const x=60-w/2
 round(x,y,w,18,ink);round(x+1,y+1,w-2,16,'#f48a99');r(x+2,y+3,w-7,12,'#ffb5b2')
 r(x+2,y+14,w-4,2,'#d45774')
 round(x+1,y+1,w-2,6,milk)
 for(let i=x+2;i<x+w-3;i+=8){
 const h=i===x+2?6:4
 round(i,y+3,5,h+1,'#ec7589');round(i,y+2,5,h+1,milk)
 r(i+1,y+2,2,1,berry)
 }
 for(let i=x+4;i<x+w-2;i+=8)r(i,y+11,2,2,milk)
 }
 r(49,51,21,7,'#ffb5b2')
 for(const x of [52,65]){r(x,52,2,4);r(x,52,1,1,milk)}
 r(58,54,1,2);r(62,54,1,2);r(59,56,3,1);r(48,55,3,2,berry);r(68,55,3,2,berry)
 heart(57,5);r(60,12,1,2);heart(33,24);heart(81,17)
 for(const [x,y] of [[19,42],[44,11],[95,34],[76,7],[102,52],[21,15]]){
 r(x-3,y,7,1,'#de833b');r(x,y-3,1,7,'#de833b');r(x-1,y-1,3,3,'#ffcb47')
 }
}
