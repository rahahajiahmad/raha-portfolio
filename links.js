const get=id=>document.getElementById(id)
const gallery='https://www.behance.net/gallery/'
const profile='https://www.behance.net/rahahajiahmad'
const sections=[
 {name:'Case Studies',icon:'studies',links:[
  ['Sarnakh','Remote repair',gallery+'260207969/-Sarnakh-UXUI-Case-Study'],
  ['Kook','Student mental health',gallery+'258512745/-Case-study']]},
 {name:'Design Gallery',icon:'work',links:[
  ['Faraz Nikan','School transport',gallery+'258521293/-School-Service-Website'],
  ['Peyma','Personal finance',gallery+'258279479/Peyma-'],
  ['Dimora','Smart lighting',gallery+'260566819/-Smart-Lighting-Dashboard'],
  ['Jabeh Bazi','Toy store',gallery+'260508827/Toy-Store-websiteJabeh-Bazi-'],
  ['All projects','Behance',profile]]},
 {name:'Build Lab',icon:'lab',bio:'Nuvé is a 3D cake studio I built with Three.js and AI-assisted coding. Pick a size, mix flavors and place decorations to see your cake and its price change in real time.',links:[
  ['Nuvé','3D cake studio','https://nuve-ordering-cake.vercel.app/']]},
 {name:'Resume',icon:'resume'},
 {name:'About Me',icon:'about'},
 {name:'Contact',icon:'contact',links:[
  ['Email','rahahajiahmad2@gmail.com','mailto:rahahajiahmad2@gmail.com'],
  ['LinkedIn','Raha Haji Ahmad','https://www.linkedin.com/in/raha-hajiahmad/'],
  ['Behance','@rahahajiahmad',profile]]}
]