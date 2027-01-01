// Tiny Raha: pixel poses on a 32 x 38 grid
function girl(canvas,pose='sit',t=0,dir=1){
 const c=canvas.getContext('2d'),ink='#281935',hair='#422442',shine='#69384d',skin='#ffce98',pink='#ff7877',red='#d44455',cream='#fff2cf',denim='#56558a'
 c.clearRect(0,0,32,38)
 c.save()
 if(dir<0){c.translate(32,0);c.scale(-1,1)}
 const box=(x,y,w,h,col=ink)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 const shape=(x,y,w,h,col)=>{box(x+1,y,w-2,h);box(x,y+1,w,h-2);box(x+1,y+1,w-2,h-2,col)}
 const sit=pose==='sit',walk=pose==='walk',step=Math.floor(t/215)%4
 const lift=pose==='land'?-2:walk?step%2:Math.floor(t/1100)%2
 for(let i of [-1,1]){
   const x=14+i*3+(pose==='jump'?i*2:0)+(walk?i*[2,0,-2,0][step]:0), y=32-(pose==='jump'?3:sit?(Math.floor(t/340)%2===+(i>0)?2:0):walk&&step===(i<0?1:3)?2:0)
   shape(x,26,5,y-24,denim);shape(x-1,y,7,5,cream);box(x,y+1,4,1,pink)
 }
 c.translate(0,-lift)
 shape(5,11,22,19,hair);box(4,18,3,10);box(25,18,3,10);box(6,22,2,6,shine);box(24,22,2,6,shine);box(4,19,3,6);box(25,18,3,8)
 shape(9,18,14,12,red);box(10,21,12,6,pink);box(11,21,2,5,'#ffb08a')
 box(14,23,4,1,cream);box(15,22,2,3,cream)
 shape(6,20,6,8,pink);box(7,25,3,2,skin)
 if(pose==='wave'||pose==='jump'||pose==='shades'){
   shape(21,19,7,6,pink);shape(25,15+Math.floor(t/160)%2,5,7,skin)
 }else{shape(20,20,6,8,red);box(21,22,4,3,pink);box(21,25,3,2,skin)}
 shape(6,5,20,13,hair);shape(8,3,16,8,hair);box(11,2,10,2);box(10,4,12,4,hair)
 shape(8,9,16,11,skin);box(10,18,12,2);box(12,19,8,2);box(11,18,10,1,skin);box(13,19,6,1,skin)
 box(8,8,16,4);box(8,7,16,3,hair)
 for(let x of [9,13,18,22]){box(x,9,2,4);box(x,8,1,3,hair)}
 box(7,10,2,6);box(23,10,2,6)
 box(9,6,6,1,shine);box(10,5,3,1,'#a45d5a');box(17,6,3,1,shine)
 for(let x of [12,19]){box(x,14,2,t%3900>3720?1:3);if(t%3900<=3720)box(x,14,1,1,cream)}
 box(10,16,2,1,pink);box(21,16,2,1,pink);box(16,17,2,1,red)
 // Sunglasses resting above the bangs
 if(pose==="shades")c.translate(0,10)
 box(6,5,20,1);box(14,6,4,1)
 for(const a of [8,17]){
   box(a,3,7,4);box(a+1,7,5,1);box(a+1,4,5,2,'#373063')
   box(a+1,4,2,1,'#fff5db');box(a+1,5,1,1,'#8acce3');box(a+4,5,2,1,'#8c69b0')
 }
 c.restore()
}
const tiny=get('tiny'),quiet=matchMedia('(prefers-reduced-motion: reduce)')
const stops=[
 {id:'disk',section:3},{id:'mug'},{id:'books',section:0},
 {id:'tower',section:2},{id:'artwork',section:1},
 {id:'identity',section:4},{id:'letter',section:5}
]
let x=630,feet=813,dir=1,open=false,takeoff=false
const sprite=tiny.querySelector('canvas')
function marker(rows){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=13
 const ctx=canvas.getContext('2d')
 rows.forEach((row,y)=>[...row].forEach((v,x)=>{
  if(v==='.')return
  ctx.fillStyle=['#412049','#ffb234','#ffea73','#fffdf2','#65efad'][v]
  ctx.fillRect(x,y,1,1)
 }))
 return 'url('+canvas.toDataURL()+')'
}
const stage=get('room')
stage.style.setProperty('--marker',marker([
 '......0......','.....020.....','.....030.....','....03220....','0000322220000','0123222222210','.01222222210.','..012222210..','...0222220...','...0221220...','..021000120..','..010...010..','..00.....00..'
]))
stage.style.setProperty('--check',marker([
 '.............','..........00.','.........0440','........04440','.......04440.','.00...04440..','0440.04440...','044404440....','.0444440.....','..04440......','...040.......','....0........'
]))
const portrait=matchMedia('(max-aspect-ratio: 1/1)')
let shadesUntil=0,entering=false
function visit(section){
 const stop=stops.find(s=>s.section===section)
 get(stop.id).classList.add('visited')
 show(section)
 zoom(true)
}
get('blinds').onclick=event=>{
 const night=document.body.classList.toggle('night')
 event.currentTarget.setAttribute('aria-pressed',String(night))
}
function activate(button,section){
 if(busy||open||entering)return
 entering=true
 button.classList.add('discovering')
 if(!quiet.matches&&button.id==='disk'){
  const drive=get('tower').getBoundingClientRect()
  const start=button.getBoundingClientRect()
  const disk=document.createElement('div')
  disk.className='flying-disk'
  document.body.append(disk)
  const path=disk.animate([
   {left:start.left+start.width/2+'px',top:start.top+'px',transform:'rotate(-15deg)'},
   {left:drive.left+drive.width/2+'px',top:drive.top+drive.height*.15+'px',transform:'scaleY(.1)',opacity:0}
  ],{duration:470,easing:'ease-in'})
  path.onfinish=()=>disk.remove()
 }

 setTimeout(()=>{
  button.classList.remove('discovering')
  entering=false
  visit(section)
 },quiet.matches?0:480)
}
girl(get('identity').querySelector('canvas'),'wave',500)
// Trace the visible edges in each room's native pixel coordinates.
// The generous hit areas stay independent of the decorative outlines.
const contours={
 disk:[
  'M65 780 L203 754 Q213 752 221 760 L300 817 V837 L134 875 L66 792 Z',
  'M48 1494 L182 1461 Q189 1459 196 1464 L281 1540 V1562 L124 1609 L48 1508 Z'
 ],
 letter:[
  'M1386 753 L1584 744 L1641 839 L1427 854 Z',
  'M315 1482 H535 L556 1598 H307 Z'
 ],
 mug:[
  'M244 625 Q257 615 302 617 Q349 614 357 624 L358 737 Q356 758 304 758 Q252 758 245 744 L244 724 H228 Q202 720 202 685 V672 Q202 639 231 638 H244 Z M244 654 H230 Q218 655 218 675 V688 Q218 709 232 709 H244 Z',
  'M47 1223 Q61 1213 102 1215 Q145 1212 154 1220 V1334 Q152 1356 105 1356 Q55 1356 48 1343 V1321 H36 Q13 1319 13 1295 V1268 Q14 1238 38 1238 H47 Z M47 1254 H38 Q27 1254 27 1268 V1293 Q27 1305 38 1305 H47 Z'
 ],
 books:[
  'M115 668 V466 L128 457 H182 V478 H207 V472 L217 468 H253 V489 L276 487 V470 L285 467 H319 V493 L349 490 L358 532 M365 562 L394 663 L362 667 M115 668 H201',
  'M48 548 V379 L79 375 H91 V405 H117 V379 H154 V390 L185 389 V401 L224 396 L258 538 L226 548 H48 Z'
 ],
 tower:[
  'M1110 180 L1133 175 H1325 Q1355 175 1355 202 V682 Q1354 706 1336 706 H1167 Q1152 706 1140 698 L1110 680 Z',
  'M688 598 H829 Q856 599 856 626 V1176 Q856 1200 832 1200 H721 Q706 1200 694 1191 L655 1174 V1120 Q688 1118 688 1087 Z'
 ],
 artwork:[
  'M5 94 V68 L4 67 V50 L7 46 V10 L14 5 H91 L94 8 V93 L87 95 Z'
 ],
 identity:['M0 0 H100 V100 H0 Z']
}
function fitContours(){
 for(const {id} of stops){
  const button=get(id)
  const svg=button.querySelector('.contour')
  const paths=contours[id]
  const local=paths.length===1
  const left=local?0:button.offsetLeft
  const top=local?0:button.offsetTop
  svg.setAttribute('viewBox',local?'0 0 100 100':[left,top,button.offsetWidth,button.offsetHeight].join(' '))
  svg.querySelector('path').setAttribute('d',paths[portrait.matches&& !local?1:0])
 }
}
stops.forEach((stop,index)=>{
 const button=get(stop.id)
 button.insertAdjacentHTML('beforeend','<svg class="contour" aria-hidden="true" preserveAspectRatio="none"><path/></svg>')
 button.setAttribute('aria-label',button.dataset.hint)
 button.style.setProperty('--delay',(-index*.23)+'s')
 button.onclick=()=>{
  if(busy||open||entering)return
  if(stop.id==='mug')coffee(get('coffee').hidden)
  else activate(button,stop.section)
 }
})
// Platforms are measured from the original room artwork: left, right, top.
const scenes={
 desktop:{width:1672,depth:[735,842],spawn:[630,813],speed:265,gravity:2080,impulse:1010,
  platforms:[[533,1044,525],[472,1100,77],[547,1000,678],[1118,1350,182],
   [1380,1648,500],[1380,1630,264],[85,448,410],[206,356,623],[1120,1350,520],[1160,1330,355]]},
 phone:{width:874,depth:[1250,1620],spawn:[392,1389],speed:345,gravity:2490,impulse:1260,
  platforms:[[105,624,1022],[35,678,572],[203,577,1200],[684,854,604],
   [683,841,820],[683,849,1060],[653,825,379],[21,284,351],[20,145,1228],[12,283,555]]}
}
let scene, floor, depth, vx=0,vy=0,jumps=0,landed=0,walkTime=0
let queuedJump=false
let cameraScale=1,cameraTop=0,pan=0,stickId=null,drag=null,ignoreClick=false
const pressed=new Set()
const axis={x:0,y:0}
const useItem=get('useItem')
const roomHint=get('roomHint')
const touchRoom=matchMedia('(pointer: coarse), (max-aspect-ratio: 1/1)')
let nearby=null
const interactive=stops.map(stop=>get(stop.id))
function positionRoomHint(){
 if(roomHint.hidden||!nearby)return
 const anchor=nearby.getBoundingClientRect()
 const low=get('quickAccess').getBoundingClientRect().bottom+8
 const high=get('controls').getBoundingClientRect().top-8
 const w=roomHint.offsetWidth,h=roomHint.offsetHeight
 const center=anchor.left+anchor.width/2
 const above=anchor.top-h-8
 const top=above>=low?above:anchor.bottom+8
 roomHint.style.left=clamp(center-w/2,8,document.documentElement.clientWidth-w-8)+'px'
 roomHint.style.top=clamp(top,low,Math.max(low,high-h))+'px'
}
touchRoom.addEventListener('change',()=>{
 roomHint.hidden=!nearby||!touchRoom.matches
 positionRoomHint()
})
function updateNearby(){
 let closest=null
 let score=Infinity
 const center=feet-(portrait.matches?78:54)
 if(floor&&playing()){
  for(const item of interactive){
   const left=item.offsetLeft,top=item.offsetTop
   const w=item.offsetWidth,h=item.offsetHeight
   const dx=x-clamp(x,left,left+w)
   const dy=center-clamp(center,top,top+h)
   const distance=Math.hypot(dx,dy)
   if(distance>(portrait.matches?92:68))continue
   const rank=distance+.12*Math.hypot(x-left-w/2,center-top-h/2)
   if(rank<score){closest=item;score=rank}
  }
 }
 if(closest===nearby)return
 nearby?.classList.remove('nearby')
 nearby=closest
 nearby?.classList.add('nearby')
 useItem.hidden=!nearby
 useItem.textContent=nearby?.dataset.hint||''
 roomHint.hidden=!nearby||!touchRoom.matches
 roomHint.textContent=useItem.textContent
 positionRoomHint()
}
useItem.onclick=()=>nearby?.click()
const stick=get('stick')
const jumpButton=get('jump')
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const playing=()=>!open&&!busy&&!entering&&get('coffee').hidden
function panCamera(offset){
 pan=offset
 for(const id of ['room','desk','monitor','actors'])get(id).style.translate=offset?'0 '+offset+'px':''
 positionRoomHint()
}
function resetInput(){
 queuedJump=false
 pressed.clear()
 axis.x=axis.y=0
 stickId=drag=null
 stick.firstElementChild.style.transform=''
 vx=0
}
function setScene(){
 resetInput()
 document.body.classList.toggle('portrait',portrait.matches)
 fitContours()
 scene=portrait.matches?scenes.phone:scenes.desktop
 x=scene.spawn[0]
 depth=feet=scene.spawn[1]
 floor='desk'
 vy=jumps=0
 panCamera(0)
}
function returnToDesk(){
 resetInput()
 if(portrait.matches){
  ;[x,depth]=scene.spawn
  feet=depth
  floor='desk'
  vy=jumps=0
  dir=1
  landed=0
 }else if(!floor){
  feet=depth
  floor='desk'
  vy=jumps=0
 }
 drawRoomCharacter(performance.now())
}
portrait.addEventListener('change',setScene)
setScene()
function jump(){
 if(!playing()||jumps>=2||queuedJump)return
 if(jumps===1&&vy < -100){
  queuedJump=true
  return
 }
 jumps++
 floor=null
 vy=-scene.impulse
}
function drop(){
 if(!playing()||!floor||floor==='desk')return
 feet+=3
 floor=null
 vy=100
 jumps=1
}
const directions={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down'}
addEventListener('keydown',e=>{
 if(!playing()||e.ctrlKey||e.altKey||e.metaKey||e.target.closest?.('#quickAccess'))return
 const direction=directions[e.code]
 if(!direction&&e.code!=='Space')return
 e.preventDefault()
 if(e.repeat)return
 if(!direction){jump();return}
 pressed.add(direction)
 if(direction==='down')drop()
})
addEventListener('keyup',e=>pressed.delete(directions[e.code]))
addEventListener('blur',resetInput)
document.addEventListener('visibilitychange',resetInput)
function moveStick(e){
 if(stickId!==e.pointerId)return
 const b=stick.getBoundingClientRect()
 const dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2
 const radius=Math.max(25,Math.hypot(dx,dy))
 const oldY=axis.y
 axis.x=Math.abs(dx/radius)<.22?0:dx/radius
 axis.y=Math.abs(dy/radius)<.26?0:dy/radius
 stick.firstElementChild.style.transform='translate('+axis.x*18+'px,'+axis.y*18+'px)'
 if(oldY<.6&&axis.y>=.6)drop()
}
stick.onpointerdown=e=>{
 if(stickId!==null)return
 stickId=e.pointerId
 stick.setPointerCapture(stickId)
 moveStick(e)
}
stick.onpointermove=moveStick
stick.onlostpointercapture=e=>{
 if(e.pointerId!==stickId)return
 stickId=null
 axis.x=axis.y=0
 stick.firstElementChild.style.transform=''
}
jumpButton.onpointerdown=e=>{e.preventDefault();jump()}
jumpButton.onclick=e=>{if(!e.detail)jump()}
const roomTargets='#room,#monitor'
addEventListener('pointerdown',e=>{
 ignoreClick=false
 if(!playing()||e.button!==0||!e.target.closest(roomTargets)||e.target.closest('aside'))return
 if(e.pointerType==='touch'&&drag)return
 const rect=sprite.getBoundingClientRect()
 const onGirl=e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom
 drag={id:e.pointerId,left:e.clientX,top:e.clientY,moving:false,onGirl,start:performance.now()}
})
addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId||!playing())return
 if(!drag.moving&&Math.hypot(e.clientX-drag.left,e.clientY-drag.top)<7)return
 drag.moving=true
 const b=stage.getBoundingClientRect()
 drag.x=(e.clientX-b.left)/cameraScale
 drag.y=(e.clientY-b.top)/cameraScale
})
function release(e){
 if(!drag||drag.id!==e.pointerId)return
 ignoreClick=drag.moving||drag.hold
 if(drag.moving)vx=0
 drag=null
}
addEventListener('pointerup',release)
addEventListener('pointercancel',release)
addEventListener('click',e=>{
 if(ignoreClick&&e.detail&&e.target.closest(roomTargets)){
  e.preventDefault()
  e.stopImmediatePropagation()
  ignoreClick=false
 }
},true)
stage.addEventListener('click',e=>{if(e.target===stage)jump()})
function physics(dt,t){
 if(drag?.onGirl&&!drag.moving&&!drag.hold&&t-drag.start>430){
  drag.hold=true
  shadesUntil=t+1800
 }
 let dx=axis.x+Number(pressed.has('right'))-Number(pressed.has('left'))
 let dy=axis.y+Number(pressed.has('down'))-Number(pressed.has('up'))
 if(drag?.moving){
  dx=clamp((drag.x-x)/48,-1,1)
  dy=clamp((drag.y-depth)/32,-1,1)
 }
 if(portrait.matches&&floor&&floor!=='desk'&&dy>.65&&t-landed>195)drop()
 const goal=clamp(dx,-1,1)*scene.speed
 const acceleration=dt*(goal?2150:3300)
 vx+=clamp(goal-vx,-acceleration,acceleration)
 if(Math.abs(vx)>8)dir=Math.sign(vx)
 x=clamp(x+vx*dt,60,scene.width-60)
 if(floor==='desk'){
  const previous=depth
  depth=clamp(depth+clamp(dy,-1,1)*dt*(portrait.matches?290:185),...scene.depth)
  feet=depth
  movingDepth=Math.abs(previous-depth)>.01
 }else movingDepth=false
 if(floor&&floor!=='desk'&&(x<floor[0]||x>floor[1])){
  floor=null
  jumps=1
 }
 if(!floor){
  const previous=feet
  if(queuedJump&&vy>=-100){
   queuedJump=false
   jump()
  }
  vy+=scene.gravity*dt
  feet+=vy*dt
  const ceiling=portrait.matches?181:30
  if(feet<ceiling){feet=ceiling;vy=0}
  if(vy>0){
   let surface=depth,hit='desk'
   // A jump toward the keyboard from the front row lands on the keys.
   if(portrait.matches&&depth>1460&&previous<=1390&&feet>=1390&&x>=116&&x<=808&&dy<.5){
    depth=surface=1390
   }
   for(const platform of scene.platforms){
    const [left,right,y]=platform
    if(x>=left&&x<=right&&previous<=y&&y<surface){hit=platform;surface=y}
   }
   if(feet>=surface){
    feet=surface
    floor=hit
    jumps=vy=0
    landed=t
   }
  }
 }
}
let movingDepth=false,lastFrame=0
function animate(t){
 const dt=Math.min(.05,(t-lastFrame)/1000)
 lastFrame=t
 if(open){
  const pet=document.querySelector('.pet')
  if(pet)girl(pet,'sit',quiet.matches?0:t)
 }else if(!takeoff){
  if(playing()){
   const steps=Math.ceil(dt*120)
   for(let i=0;i<steps;i++)physics(dt/steps,t)
   const above=Math.max(0,(portrait.matches?197:160)*cameraScale-cameraTop-feet*cameraScale)
   const below=portrait.matches?Math.min(0,innerHeight-86-cameraTop-feet*cameraScale):0
   const target=above+below
   if(Math.abs(target-pan)>.1||pan)panCamera(target)
  }
  updateNearby()
  if(Math.abs(vx)>9||movingDepth)walkTime+=dt*1000
  drawRoomCharacter(t)
 }
 requestAnimationFrame(animate)
}

function drawRoomCharacter(t){
  const walking=Math.abs(vx)>9||movingDepth
  const pose=t<shadesUntil?'shades':!floor?'jump':t-landed<105?'land':walking?'walk':'sit'
  tiny.style.left=Math.round(x)+'px'
  tiny.style.top=Math.round(feet-(portrait.matches?177:130))+'px'
  get('shadow').hidden=!floor
  girl(sprite,pose,walking?walkTime:quiet.matches?0:t,dir)
}
