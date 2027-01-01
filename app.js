const desk=get('desk'),room=get('room'),monitorButton=get('monitor'),menu=get('menu')
const windows={},titles=['Raha’s Workspace','Sketch.bmp — Paint','Notes.txt — Notepad'],icons=['pc','work','resume']
function burst(){
 for(let i=0;i<16;i++){
 const dot=document.createElement('i')
 dot.style.cssText='position:absolute;left:856px;top:720px;width:10px;height:10px;background:'+['#fff8b5','#ff8a87','#fff'][i%3]
 room.append(dot)
 dot.animate([{transform:'translate(0,0)'},{transform:'translate('+(Math.random()*200-100)+'px,-125px)'},{transform:'translate(-60px,-340px)',opacity:0}],{duration:420+i*12}).onfinish=()=>dot.remove()
 }
}
let z=1,page=-1,project=-1,W,H,busy=false
let roomEntryAnimation=null
let fromSelectedWork=false
const hints=['A little detective work.','Pixels I’ve carefully arranged.','Things you can actually try.','The professional stuff.','Meet the person behind the pixels.','Let’s make something together.']
function layout(){
 const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight,mobile=portrait.matches
 const [rw,rh,sx,sy,sw,sh]=mobile?[874,1799,107,645,518,378]:[1672,941,534,150,511,376]
 const scale=Math.min(Math.max(w/rw,h/rh),w/(rw*(mobile ? .92 : .97)),h/(mobile?1760:834))
 const l=(w-rw*scale)/2
 const top=mobile?Math.min(0,(h-rh*scale)/2):Math.min((h-rh*scale)/2,h-890*scale)
 
 const compact=mobile&&open
 desk.classList.toggle('compact',compact)
 const f=Math.min(Math.max(1,Math.min(w/1520,h/850)),w/1040,h/670)
 W=compact?w:mobile?1040:w/f
 H=compact?h:mobile?760:h/f
 const screenScale=compact?1:f
 Object.assign(desk.style,{width:W+'px',height:H+'px',transform:open?'scale('+screenScale+')':'translate('+(l+sx*scale)+'px,'+(top+sy*scale)+'px) scale('+sw*scale/W+','+sh*scale/H+')'})
 room.style.transform=open?'scale('+w/sw+','+h/sh+') translate(-'+sx+'px,-'+sy+'px)':'translate('+l+'px,'+top+'px) scale('+scale+')'
 Object.assign(monitorButton.style,{width:sw+'px',height:sh+'px',transform:'translate('+(l+sx*scale)+'px,'+(top+sy*scale)+'px) scale('+scale+')'})
 const actors=get('actors')
 actors.style.transform=room.style.transform
 actors.style.width=rw+'px'
 actors.style.height=rh+'px'
 cameraScale=scale
 cameraTop=top
 for(const a of Object.values(windows))position(a)
 positionRoomHint()
}
function position(a){
 if(desk.classList.contains('compact')){
  Object.assign(a.el.style,{left:'',top:'',width:'',height:''})
  return
 }
 const [u,v,k,r]=[[.525,.54,740,520],[.36,.41,592,436],[.68,.56,558,370]][a.id]
 const width=Math.min(k,W*.64),height=Math.min(r,H-145)
 const x=Math.max(0,Math.min(W-width,(a.x??u)*W-width/2)),y=Math.max(0,Math.min(H-height-49,(a.y??v)*H-height/2))
 Object.assign(a.el.style,{width:width+'px',height:height+'px',left:x+'px',top:y+'px'})
}
function rememberDesk(){
 if(portrait.matches&&!history.state?.workspace)history.pushState({workspace:true},'')
}
window.addEventListener('popstate',()=>{
 if(sheet.open){dismissSheet(false);return}
 if(!portrait.matches||busy)return
 if(!open){
  if(history.state?.workspace)zoom(true)
  return
 }
 if(front()?.id!==0&&front())hide(front().id,true)
 else if(page>=0)closeWin(0)
 else {zoom(false);return}
 rememberDesk()
})
function zoom(inward,quick=false){
 if(busy||inward===open)return
 if(inward)rememberDesk()
 else if(history.state?.workspace)history.back()
 resetInput();panCamera(0);
 document.body.classList.add('moving');busy=true;menu.hidden=true;takeoff=inward
 monitorButton.hidden=true
 coffee(false)
 const instant=quick||quiet.matches
 const delay=instant?0:inward?480:0
 if(delay){

 const mobile=portrait.matches
 const dest=(mobile?370:790)-x
 const drop=(mobile?960:460)-feet
 const lift=0
 sprite.style.transform='none'
 girl(sprite,'jump',0,Math.sign(dest)||1)
 roomEntryAnimation=tiny.animate([
  {transform:'translate(-50%,'+lift+'px)'},
  {transform:'translate(calc(-50% + '+dest*.45+'px),'+(drop*.55-110)+'px)',offset:.55},
  {transform:'translate(calc(-50% + '+dest+'px),'+drop+'px) scale(.1)',opacity:0}
 ],{duration:630,fill:'forwards'})
 }
 setTimeout(async()=>{
 if(inward&&!instant&&!portrait.matches)burst()
 if(portrait.matches&&!instant){
  document.body.animate([{opacity:1,scale:1},{opacity:0,scale:inward?1.32:.86},{opacity:1,scale:1}],{duration:600,easing:'ease-in-out'})
  await new Promise(resolve=>setTimeout(resolve,300))
 }
 // Cancel the filled entry animation even while its layer is hidden.
 // Some browsers omit animations on hidden elements from getAnimations().
 roomEntryAnimation?.cancel()
 roomEntryAnimation=null
 open=inward
 desk.inert=true
 room.inert=true
 layout()
 if(!open)returnToDesk()
 get('actors').hidden=open
 setTimeout(()=>{
 document.body.classList.remove("moving");busy=takeoff=false;desk.inert=!open;room.inert=open;monitorButton.hidden=open
 if(open){const pet=document.querySelector('.pet');if(pet&&!quiet.matches)pet.animate([{transform:'translateY(-46px)'},{transform:'translateY(0)'}],{duration:280})}
 },instant?0:portrait.matches?310:930)
 },delay)
}
monitorButton.onclick=()=>{if(!entering)zoom(true)}
let coffeeTimer
function coffee(visible){
 clearTimeout(coffeeTimer)
 get('coffee').hidden=!visible
 tiny.classList.toggle('sipping',visible)
 get('mug').setAttribute('aria-expanded',String(visible))
 if(visible){
  sipAt=performance.now()
  positionCoffee()
  coffeeTimer=setTimeout(()=>coffee(false),2400)
 }
}
addEventListener('keydown',e=>{if(e.key==='Escape')coffee(false)})
get('exit').onclick=()=>zoom(false)
function icon(name){return '<canvas width="24" height="24" data-icon="'+name+'"></canvas>'}
function paintIcons(root){
 root.querySelectorAll('[data-icon]').forEach(c=>{
 if(c.dataset.icon==='about'){c.width=32;c.height=32;girl(c);const ctx=c.getContext('2d');ctx.drawImage(c,3,1,26,26,0,0,32,32)}
 else drawIcon(c,c.dataset.icon)
 })
}
function add(parent,html,action){
 const el=document.createElement('button');el.innerHTML=html;el.onclick=action;parent.append(el);return el
}
function focusWin(i){
 for(const a of Object.values(windows)){
 a.el.classList.toggle('active',a.id===i)
 a.task.classList.toggle('pressed',a.id===i)
 }
 if(i==null)return
 const a=windows[i];a.el.hidden=a.task.hidden=false;a.el.style.zIndex=++z
}
function front(){return Object.values(windows).filter(a=>!a.el.hidden).sort((a,b)=>b.el.style.zIndex-a.el.style.zIndex)[0]}
function hide(i,close=false){
 const a=windows[i];a.el.hidden=true;a.task.hidden=close;focusWin(front()?.id)
}
function closeWin(i){
 if(i===0&&page>=0)show(fromSelectedWork?6:project>=0?page:-1)
 else hide(i,true)
}
function create(i){
 const el=document.createElement('article');el.className='win'
 el.innerHTML='<div class="title">'+icon(icons[i])+'<strong>'+titles[i]+'</strong></div>'+(i?'':'<canvas class="pet" width="32" height="38"></canvas><nav><button id="back" class="key">← Back</button><div class="path"></div></nav>')+'<div class="content"></div><div class="bar"><span></span><span>Windows 95</span></div>'
 get('windows').append(el)
 const task=add(get('tasks'),icon(icons[i])+['Workspace','Paint','Notes'][i],()=>front()?.id===i?hide(i):focusWin(i))
 const a=windows[i]={id:i,el,task,area:el.querySelector('.content'),status:el.querySelector('.bar span')}
 const title=el.firstChild
 const maximize=()=>el.classList.toggle('max')
 ;[()=>hide(i),maximize,()=>closeWin(i)].forEach((fn,k)=>{const b=add(title,['_','□','×'][k],fn);b.title=['Minimize','Maximize / Restore','Close'][k];b.setAttribute('aria-label',b.title)})
 el.onpointerdown=()=>focusWin(i)
 title.ondblclick=e=>{if(!e.target.closest('button'))maximize()}
 title.onpointerdown=e=>{
 if(portrait.matches||e.target.closest('button')||el.classList.contains('max'))return
 title.setPointerCapture(e.pointerId)
 const dx=el.offsetLeft+el.offsetWidth/2-e.clientX*W/innerWidth,dy=el.offsetTop+el.offsetHeight/2-e.clientY*H/innerHeight
 title.onpointermove=m=>{a.x=dx/W+m.clientX/innerWidth;a.y=dy/H+m.clientY/innerHeight;position(a)}
 title.onlostpointercapture=()=>title.onpointermove=null
 }
 add(get('shortcuts'),icon(icons[i])+['My Work','Paint','Notes'][i],()=>{if(!i)show();else focusWin(i)})
 focusWin(i)
}
const info={
 Sarnakh:['sarnakh-cover.jpg',"When do people give up on a DIY repair? After interviews and a survey, I prototyped a way to book a technician in the same chat."],
 Kook:['kook.png',"Students needed to revisit self-care resources. After usability testing, I separated saved items from new recommendations."],
 'Nuvé':['cake',"Nuvé is a working prototype for ordering a custom cake. Choose a size, design each tier in 3D and see the price update as you go."],
 'Faraz Nikan':['faraz-cover.jpg',"Faraz Nikan is a school transport platform concept. Families can check route coverage and get a fare estimate before applying. Drivers and administrators have their own dashboards."],
 Peyma:['peyma-cover.jpg',"Peyma is a personal finance app concept for budgeting and saving. Its assistant lets people ask about their spending by voice or text."],
 'Jabeh Bazi':['jabeh-cover.jpg',"Jabeh Bazi is a toy store website concept focused on product presentation and browsing."],
 Dimora:['dimora-cover.jpg',"Dimora is a smart lighting dashboard concept that brings room controls and lighting settings into one place."]
}
const link=(url,label)=>'<a class="key primary" target="_blank" rel="noopener" href="'+url+'">'+label+' ↗</a>'
// Link rectangles in PDF points, measured from the top left of the rendered page.
const resumeLinks = [
 [
  "rahahajiahmad2@gmail.com",
  "mailto:rahahajiahmad2@gmail.com",
  42,
  90,
  135.35,
  13
 ],
 [
  "Portfolio",
  "https://raha-portfolio-three.vercel.app/",
  195.35,
  90,
  41.11,
  13
 ],
 [
  "LinkedIn",
  "https://www.linkedin.com/in/raha-hajiahmad/",
  254.46,
  90,
  41.12,
  13
 ],
 [
  "Behance",
  "https://www.behance.net/Raha-Hajiahmad",
  313.58,
  90,
  41.68,
  13
 ],
 [
  "Sarnakh live demo",
  "https://sarnakh.vercel.app/",
  503.82,
  223,
  49.46,
  13
 ],
 [
  "Sarnakh case study",
  "https://www.behance.net/gallery/260207969/-Sarnakh-UXUI-Case-Study",
  436.47,
  223,
  53.35,
  13
 ],
 [
  "Nuvé live demo",
  "https://nuve-ordering-cake.vercel.app/",
  503.82,
  295,
  49.46,
  13
 ],
 [
  "Kook case study",
  "https://www.behance.net/gallery/258512745/-Case-study",
  499.93,
  367,
  53.35,
  13
 ]
]
function renderResume(area){
 const page = document.createElement('div')
 page.className = 'resume-page'
 const image = document.createElement('img')
 image.className = 'cv'
 image.alt = 'Raha’s full UI/UX résumé'
 image.src = 'cv-page.png'
 page.append(image)
 for(const [label, url, left, top, width, height] of resumeLinks){
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.title = label
  anchor.setAttribute('aria-label', label)
  if(url.startsWith('https:')){
   anchor.target = '_blank'
   anchor.rel = 'noopener'
  }
  anchor.style.left = left / 595.2756 * 100 + '%'
  anchor.style.top = top / 841.8898 * 100 + '%'
  anchor.style.width = width / 595.2756 * 100 + '%'
  anchor.style.height = height / 841.8898 * 100 + '%'
  page.append(anchor)
 }
 const mobileResume=document.createElement('section')
 mobileResume.className='resume-mobile'
 mobileResume.innerHTML='<h1>Raha Haji Ahmad</h1><p>Junior Product Designer</p>'
 const contact=document.createElement('div')
 contact.className='actions'
 for(const [label,url] of resumeLinks.slice(0,4)){
  const anchor=document.createElement('a')
  anchor.href=url
  anchor.textContent=url.startsWith('mailto:')?'Email':label
  if(url.startsWith('https:')){anchor.target='_blank';anchor.rel='noopener'}
  contact.append(anchor)
 }
 mobileResume.append(contact)
 mobileResume.insertAdjacentHTML('beforeend','<h2>Selected Practice Projects</h2>')
 for(const [name,description,summary,links] of [
  ['Sarnakh','Remote repair assistance','Prototyped in-chat technician booking so users could carry the problem they had already described into the request.',[resumeLinks[5],resumeLinks[4]]],
  ['Nuvé','3D cake ordering','Designed a responsive cake builder with live pricing. Built the demo with AI-assisted coding and Three.js for the 3D preview.',resumeLinks.slice(6,7)],
  ['Kook','Student mental health','After usability testing, split saved resources from new recommendations so students could revisit saved content.',resumeLinks.slice(7)]
 ]){
  const entry=document.createElement('article')
  entry.innerHTML='<h3>'+name+' <span>'+description+'</span></h3><p>'+summary+'</p>'
  for(const [label,url] of links){
   entry.insertAdjacentHTML('beforeend',name==='Sarnakh'&&url===resumeLinks[4][1]?prototypeLink():link(url,label.replace(name+' ','')))
  }
  mobileResume.append(entry)
 }
 mobileResume.insertAdjacentHTML('beforeend','<h2>Skills</h2><p><b>UX research</b> · Interviews, surveys, usability testing, card sorting, journey mapping<br><b>Product design</b> · Information architecture, user flows, wireframing, interaction design, design systems<br><b>Prototyping</b> · Interactive prototypes, responsive web design, AI-assisted coding<br><b>Tools</b> · Figma (Auto Layout, components, variants, variables), FigJam, Miro, Adobe Illustrator (basic)</p><h2>Education and Training</h2><p>B.Sc. in Computer Engineering · Islamic Azad University, West Tehran Branch · 2022–2026<br>ROBOTYPE, UX Design and UI Design · Melina Design School · 2026<br>Adobe Illustrator · Maktabkhooneh · 2025</p><h2>Languages</h2><p>Persian (native) · English (fluent)</p>')
 area.replaceChildren(page,mobileResume)
}
const aboutCopy='<h1>'+icon('about')+'Hi, I’m Raha.</h1><p>I’m a UI/UX designer who loves understanding how people think, what makes them hesitate, and what makes things feel effortless.</p><p>I enjoy the entire journey of creating a product, from asking questions and sketching ideas to designing the smallest details and bringing them to life.</p><p>Recently, I’ve been exploring how far I can take an idea on my own, from the first sketch to a working product.</p>'
function show(i=-1,j=-1,selected=false){
 fromSelectedWork=selected
 page=i;project=j;focusWin(0)
 const {el,area,status}=windows[0],s=sections[i],item=s?.links?.[j]
 get('back').disabled=i<0
 el.querySelector('.path').textContent=['C:','Raha','Workspace',i===6?'Selected Work':s?.name,item?.[0]].filter(Boolean).join('\\')
 el.querySelector('strong').textContent=item?.[0]||['Case Studies','Design Gallery','Build Lab','Raha — System Properties','About Raha.txt','Contact','Selected Work'][i]||titles[0]
 area.innerHTML='';area.scrollTop=0
 status.textContent=i===6?'3 selected projects':i<0?'6 objects':hints[i]
 if(i===6){
 const decisions=[
  'From DIY troubleshooting to booking a technician in the same chat',
  'Building and pricing a custom cake in 3D',
  'Separating saved resources after usability testing'
 ]
 for(const [order,[section,index]] of featured.entries()){
  const decision=decisions[order]
  const name=sections[section].links[index][0]
  const row=add(area,icon(sections[section].icon)+name+'<small>'+decision+'</small> →',()=>show(section,index,true))
  row.className='row'
 }
 }else if(!s){
 const grid=document.createElement('div');grid.className='grid';area.append(grid)
 sections.forEach((section,k)=>{
 const tile=add(grid,icon(section.icon)+'<span>'+section.name+'</span>',()=>show(k))
 tile.className='tile'
 tile.onmouseenter=tile.onfocus=()=>status.textContent=hints[k]
 tile.onmouseleave=tile.onblur=()=>status.textContent='6 objects'
 })
 }else if(item){
 const [name,desc,url]=item,[src,copy]=info[name]
 const actions=link(url,['Read Case Study','Explore the Design','Try the Cake Builder'][i])+(name==='Sarnakh'?prototypeLink():'')
 const context='<div class="project-type">Personal practice project</div>'
 const text='<div>'+context+'<h1>'+name+'</h1><div class="subject">'+desc+'</div><p>'+copy+'</p></div>'
 const buttons='<div class="actions">'+actions+'</div>'
 if(src==='cake')area.innerHTML='<div class="cake-stage"><canvas class="cake" width="120" height="72" aria-label="Three-tier strawberry cake"></canvas></div>'+context+'<h1>Nuvé · 3D cake studio</h1><p>'+copy+'</p>'+buttons
 else if(src){
 const isKook=name==='Kook'
 const preview='<img class="'+(isKook?'':'cover')+'" alt="'+name+' project preview" src="'+src+'">'
 const artwork=isKook?'<figure class="kook-cover">'+preview+'</figure>':preview
 area.innerHTML='<div class="project">'+artwork+text+buttons+'</div>'
 }
 else area.innerHTML=text+buttons
 }else if(i===4){
 area.innerHTML=aboutCopy
 }else if(i===3){
 area.innerHTML='<h1>'+icon('about')+'Raha · Junior Product Designer</h1><p>Tehran, Iran</p><p><b>Design</b> &nbsp; User interviews, usability testing, interface design and interactive prototypes.</p><p><b>Tools</b> &nbsp; Figma and AI-assisted development.</p><p><b>Personal practice projects</b> &nbsp; Sarnakh, Nuvé and Kook.</p>'
 add(area,'View full résumé',showFullResume).className='key primary'
  add(area,'Get in Touch',()=>show(5)).className='key';status.textContent='Powered by curiosity & Ctrl+Z'
 }else{
 area.innerHTML='<h1>'+icon(s.icon)+s.name+'</h1>'
 if(i<3){
  const note=document.createElement('p')
  note.className='practice-note'
  note.textContent='Self-initiated practice projects.'
  area.append(note)
 }
 s.links.forEach(([name,desc,url],k)=>{
 const external=i===5||url===profile
 const row=document.createElement(external?'a':'button');row.className='row'
 row.innerHTML=icon(i===5?s.icon:'studies')+name+'<small>'+desc+'</small>'+(external?' ↗':' →')
 if(external){row.href=url;row.target='_blank';row.rel='noopener'}else row.onclick=()=>show(i,k)
 area.append(row)
 })
 }
 if(area.querySelector(".cake"))drawCake(area.querySelector(".cake"))
 paintIcons(area)
}
;[1,2,0].forEach(create)
function showFullResume(){
 const {area,status}=windows[0]
 renderResume(area)
 area.scrollTop=0
 status.textContent='Résumé · 1 page'
 project=0
}
const sheet=get('sheet'),paper=get('paper')
const prototypeLink=()=>'<a class="secondary" href="'+resumeLinks[4][1]+'" target="_blank" rel="noopener">Try Prototype ↗</a>'
const featured=[[0,0],[2,0],[0,1]]
const galleryItems=sections[1].links.filter(item=>item[2]!==profile)
function dismissSheet(back=true){
 if(!sheet.open)return
 sheet.close()
 paper.replaceChildren()
 resetInput()
 updateNearby()
 if(back&&history.state?.roomSheet)history.back()
}
get('shut').onclick=()=>dismissSheet()
sheet.oncancel=e=>{e.preventDefault();dismissSheet()}
sheet.onclick=e=>{if(e.target===sheet)dismissSheet()}
function contactButtons(skipEmail=false){
 return '<div class="social">'+sections[5].links.slice(skipEmail?1:0).map(([name,,url])=>'<a href="'+url+'" target="_blank" rel="noopener">'+name+' ↗</a>').join('')+'</div>'
}
function study(k){
 const [name,desc,url]=sections[0].links[k], [src,copy]=info[name]
 return '<article><img src="'+src+'" alt="'+desc+'"><h2>'+name+'</h2><span class="topic">'+desc+'</span><p>'+copy+'</p><div class="actions">'+link(url,'Read Case Study')+(k?'':prototypeLink())+'</div></article>'
}
function galleryView(index){
 paper.innerHTML=''
 if(index==null){
  const grid=document.createElement('div')
  grid.className='prints'
  paper.append(grid)
  galleryItems.forEach(([name,desc],k)=>add(grid,'<img src="'+info[name][0]+'" alt=""><b>'+name+'</b><small>'+desc+'</small>',()=>galleryView(k)))
  paper.insertAdjacentHTML('beforeend','<div class="social"><span>Practice projects</span><a href="'+profile+'" target="_blank" rel="noopener">All on Behance ↗</a></div>')
 }else{
  const [name,,url]=galleryItems[index],[src,copy]=info[name]
  const controls=document.createElement('div')
  controls.className='pager'
  add(controls,'‹ All designs',()=>galleryView())
  add(controls,'←',()=>galleryView((index+galleryItems.length-1)%galleryItems.length)).ariaLabel='Previous design'
  add(controls,'→',()=>galleryView((index+1)%galleryItems.length)).ariaLabel='Next design'
  paper.append(controls)
  paper.insertAdjacentHTML('beforeend','<img class="print" src="'+src+'" alt="'+name+'"><h2>'+name+'</h2><p>'+copy+'</p>'+link(url,'Explore the Design'))
 }
 paper.scrollTop=0
 if(sheet.open)paper.querySelector('button').focus({preventScroll:true})
}
let localPdf
function renderSheet(i){
 sheet.dataset.kind=['journal','folio','lab','cv','bio','mail','work'][i]
 get('sheetName').textContent=['Case Studies','Design Gallery','Build Lab','Résumé','About Me','Contact','Selected Work'][i]
 paper.replaceChildren()
 if(i===0){
  paper.innerHTML='<div class="spread">'+study(0)+study(1)+'</div><small>Self-initiated practice projects</small>'
 }else if(i===1)galleryView()
 else if(i===2){
  const [name,desc,url]=sections[2].links[0]
  paper.innerHTML='<div class="cake-stage"><canvas class="cake" width="120" height="72" aria-label="Three-tier strawberry cake"></canvas></div><small>Personal practice project</small><h2>'+name+' · '+desc+'</h2><p>'+info[name][1]+'</p>'+link(url,'Try the Cake Builder')
  drawCake(paper.querySelector('.cake'))
 }else if(i===3){
  renderResume(paper)
  paper.insertAdjacentHTML('beforeend','<div class="social"><a href="Raha-Haji-Ahmad-CV.pdf" target="_blank" rel="noopener">Open PDF ↗</a></div>')
  const pdf=paper.querySelector('.social a')
  if(pdf.protocol==='data:'){
   if(!localPdf){
    const bytes=Uint8Array.from(atob(pdf.href.split(',')[1]),c=>c.charCodeAt(0))
    localPdf=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}))
   }
   pdf.href=localPdf
  }
 }else if(i===4){
  paper.innerHTML=aboutCopy+contactButtons()
  paintIcons(paper)
 }else if(i===5){
  const email=sections[5].links[0][1]
  paper.innerHTML='<h2>Let’s get in touch.</h2><p>I’m open to junior product design opportunities.</p><div class="address"><a href="mailto:'+email+'">'+email+'</a><button class="key" aria-live="polite">Copy email</button></div>'+contactButtons(true)
  const copy=paper.querySelector('button')
  copy.onclick=async()=>{
   try{await navigator.clipboard.writeText(email);copy.textContent='Copied!'}
   catch{
    const range=document.createRange()
    range.selectNodeContents(paper.querySelector('.address a'))
    getSelection().removeAllRanges();getSelection().addRange(range)
    copy.textContent=document.execCommand('copy')?'Copied!':'Select & copy'
   }
  }
 }else{
  for(const [section,k] of featured){
   const [name,desc,url]=sections[section].links[k]
   const src=info[name][0]
   const art=src==='cake'?'<canvas class="cake" width="120" height="72"></canvas>':'<img alt="" src="'+src+'">'
   paper.insertAdjacentHTML('beforeend','<article>'+art+'<div><h2>'+name+'</h2><p>'+desc+'</p><a target="_blank" rel="noopener" href="'+url+'">'+(section?'Try the Cake Builder':'Read Case Study')+' ↗</a></div></article>')
  }
  drawCake(paper.querySelector('.cake'))
  paper.insertAdjacentHTML('beforeend','<small>Self-initiated practice projects</small>')
 }
 paper.scrollTop=0
}
function openSheet(i){
 if(open||busy||sheet.open)return
 coffee(false)
 resetInput()
 renderSheet(i)
 sheet.showModal()
 updateNearby()
 if(portrait.matches&&!history.state?.roomSheet)history.pushState({roomSheet:true},'')
}

function openQuickSection(section){
 if(open||busy||entering)return
 openSheet(section)
}
get('closeQuickAccess').onclick=()=>{
 get('quickAccess').hidden=true
 monitorButton.focus({preventScroll:true})
 positionRoomHint()
}
get('selectedWork').onclick=()=>openQuickSection(6)
get('quickResume').onclick=()=>openQuickSection(3)
get('back').onclick=()=>closeWin(0)
windows[2].area.innerHTML='<h1>Things to do today</h1>✓ Make something useful<br><br>✓ Fix that tiny spacing issue<br><br>□ Stop moving things by 1px'
windows[2].status.textContent='2 of 3 done'
const palette=windows[1].area
palette.innerHTML='<canvas id="paint" width="96" height="48"></canvas>'
const pad=get('paint'),ctx=pad.getContext('2d')
let color='#332347'
function clearPad(){ctx.fillStyle='#fffaf0';ctx.fillRect(0,0,pad.width,pad.height)}
clearPad()
const sketch=document.createElement('canvas');sketch.width=32;sketch.height=38;girl(sketch)
ctx.drawImage(sketch,30,5)
;[color,'#ff6769','#ffb932','#499577','#3674e1','#9756bf','#fffaf0'].forEach((v,i)=>{
 const b=add(palette,'',()=>{palette.querySelector('.selected')?.classList.remove('selected');b.classList.add('selected');color=v})
 b.className='swatch'+(!i?' selected':'');b.style.background=v;b.title='Ink '+v
})
palette.append(document.createElement('br'))
add(palette,'Clear',clearPad).className='key'
function saveSketch(){
 const a=document.createElement('a')
 a.href=pad.toDataURL()
 a.download='Sketch.png'
 a.click()
}
// Some touch browsers suppress the click immediately after a drawing gesture.
let lastTouchSave=-Infinity
const saveButton=add(palette,'Save PNG',()=>{
 if(performance.now()-lastTouchSave>600)saveSketch()
})
saveButton.className='key'
saveButton.onpointerup=e=>{
 if(e.pointerType!=='touch'||!e.isPrimary||document.elementFromPoint(e.clientX,e.clientY)!==saveButton)return
 lastTouchSave=performance.now()
 saveSketch()
}
function fitPad(){
 // Expand once, retaining existing strokes across device rotations.
 if(portrait.matches&&pad.height===48){
  const drawing=ctx.getImageData(0,0,96,48)
  pad.height=96
  clearPad()
  ctx.putImageData(drawing,0,24)
  pad.classList.add('square')
 }
 windows[1].status.textContent=pad.width+' × '+pad.height+' pixels'
}
fitPad()
portrait.addEventListener('change',fitPad)
pad.onpointerdown=e=>{
 pad.setPointerCapture(e.pointerId)
 const b=pad.getBoundingClientRect();let x,y
 function dab(m){
 const u=Math.floor((m.clientX-b.left)*pad.width/b.width),v=Math.floor((m.clientY-b.top)*pad.height/b.height)
 x??=u;y??=v;const n=Math.max(1,Math.abs(u-x),Math.abs(v-y));ctx.fillStyle=color
 for(let k=1;k<=n;k++)ctx.fillRect(Math.round(x+(u-x)*k/n),Math.round(y+(v-y)*k/n),2,2)
 x=u;y=v
 }
 dab(e);pad.onpointermove=dab;pad.onlostpointercapture=()=>pad.onpointermove=null
}
get('start').innerHTML=icon('pc')+' Start'
get('start').onclick=()=>menu.hidden=!menu.hidden
sections.forEach((s,i)=>add(menu,icon(s.icon)+' '+s.name,()=>{show(i);menu.hidden=true}))
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#start,#menu'))menu.hidden=true})
addEventListener('keydown',e=>{
 if(busy)return
 if(!open&&e.key==='Enter'&&document.activeElement===document.body)monitorButton.click()
 if(open&&e.key==='Escape'){
 if(!menu.hidden)menu.hidden=true
 else if(front())closeWin(front().id)
 else zoom(false)
 }
})
function tick(){document.querySelector('time').textContent=new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}
tick();setInterval(tick,10000)
show();paintIcons(desk);layout();addEventListener('resize',layout)
requestAnimationFrame(animate)
