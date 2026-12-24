// Each illustration uses a 360 x 248 drawing surface. Text below it carries the accessible explanation.
function diagram(draw){
 return `<svg class="schematic" viewBox="0 0 360 248" aria-hidden="true" focusable="false">${draw()}</svg>`
}
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const box=(x,y,w,h,r=5,c='tile')=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`
const dot=(x,y,r=4,c='port')=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`
const wire=(d,c='wire')=>`<path class="${c}" d="${d}"/>`
function glyph(name,x,y,size=22){
 return `<g transform="translate(${x} ${y}) scale(${size/24})">${icons[name]}</g>`
}
function nodeBox(x,y,name,rows=2,w=108){
 return box(x,y,w,32+rows*20,6)+glyph(name,x+9,y+6,17)+box(x+33,y+12,w-49,5,2,'bar')+
 repeat(rows,i=>box(x+12,y+36+20*i,w-25-(i%2)*16,8,3,'slot')+dot(x+w,y+40+i*20))+
 dot(x,y+15)
}
function farming(){
 return wire('M126 60 C170 60 143 145 204 145 M126 80 C177 80 140 205 204 205 M126 100 C172 100 159 50 204 50 M154 183 Q183 183 204 145')+
 wire('M126 100 C172 100 159 50 204 50 M126 80 C177 80 140 205 204 205','signal')+
 nodeBox(7,20,'gamepad-2',4,119)+nodeBox(60,143,'backpack',2,94)+nodeBox(204,35,'sprout',2,141)+
 nodeBox(204,130,'swords',1,141)+nodeBox(204,190,'heart',1,141)
}
function conversation(){
 return wire('M180 52V68 M56 85V79Q56 68 69 68H291Q304 68 304 79V85 M180 68V85 M56 140V156Q56 166 68 166H292Q304 166 304 156V140 M180 140V191')+
 wire('M180 52V68H291Q304 68 304 79V140Q304 166 292 166H180V191','signal')+
 box(92,5,176,47,12)+glyph('messages-square',105,16,25)+box(144,20,98,5,2,'bar')+box(144,32,66,4,2,'slot')+
 ['shield','heart','swords'].map((item,i)=>box(9+i*124,85,94,55,9)+glyph(item,20+i*124,99,25)+
 repeat(3,j=>dot(61+i*124+j*11,112,4,j<=i?'port':'bar'))).join('')+
 box(108,189,144,49,10)+glyph('speech',119,200,26)+box(156,204,80,6,2,'bar')+box(156,217,48,5,2,'bar')
}
function chart(x,y,w,h){
 const line=repeat(55,i=>`${i?'L':'M'}${x+i*w/54} ${y+h*(.5+.12*Math.sin(i*2.8)+.1*Math.sin(i/2)-(i%13===0?.42:0))}`)
 return repeat(5,i=>wire('M'+x+' '+(y+i*h/4)+'h'+w,'gridline'))+wire(line)+wire(line,'signal')
}
function handheld(){
 return box(7,38,346,171,42)+box(51,38,258,171,1,'slot')+box(63,51,234,145,9)+
 chart(76,99,208,79)+glyph('activity',78,62,22)+repeat(5,i=>box(112+34*i,69,25,7,2,'bar'))+
 dot(30,92,14,'bar')+dot(330,155,14,'bar')+
 repeat(4,i=>dot(30+Math.sin(i*1.57)*12,151+Math.cos(i*1.57)*12)+dot(330+Math.sin(i*1.57)*12,95+Math.cos(i*1.57)*12))
}
function controller(){
 const outline='M180 68 C137 68 104 41 73 83 C50 114 27 201 58 212 C78 221 105 169 129 166 H231 C255 169 282 221 302 212 C333 201 310 114 287 83 C256 41 223 68 180 68Z'
 return wire(outline,'tile')+box(141,85,78,40,8,'slot')+dot(137,145,17,'bar')+dot(223,145,17,'bar')+
 wire('M87 108H117 M102 93V123','pad')+
 repeat(4,i=>dot(258+Math.sin(i*1.57)*18,108+Math.cos(i*1.57)*18,7))+
 wire('M276 108 H332V27H292 M102 93V28H50 M137 145V227H89 M223 145V227H279')+
 wire('M276 108 H332V27H292 M137 145V227H89','signal')+
 box(3,16,64,22)+box(230,16,65,22)+box(30,216,62,22)+box(274,216,72,22)
}
function hub(devices,central){
 return devices.map((name,i)=>{
 const x=[42,318,42,318][i],y=i<2?46:202
 const d=`M${x} ${y} C180 ${y} ${x} 124 180 124`
 return wire(d)+wire(d,'signal')+box(x-34,y-31,68,62,10)+glyph(name,x-17,y-17,34)
 }).join('')+dot(180,124,53,'halo')+dot(180,124,41,'tile')+glyph(central,159,103,42)
}
function prediction(){
 return repeat(3,i=>box(8,24+i*72,344,54,6)+repeat(10,j=>box(20+j*32,37+i*72,26,28,4,(i+j)%5===2?'port':'slot')))+
 wire('M32 51H180L241 123H113L176 195H324')+wire('M32 51H180L241 123H113L176 195H324','signal')+
 box(198,12,31,222,4,'halo')
}
function memory(){
 return box(8,12,344,222,10)+glyph('memory-stick',21,22,26)+repeat(3,i=>box(62+i*94,30,78,7,3,'bar'))+
 repeat(80,i=>box(22+i%16*20,63+Math.floor(i/16)*19,16,15,2,i%11<3?'slot':i%3?'bar':'port'))+
 chart(22,170,316,52)
}
function atlas(){
 return repeat(9,i=>box(8+i%3*42,65+Math.floor(i/3)*42,36,36)+glyph(['sprout','carrot','axe','fish','apple','leaf','shovel','wheat','gem'][i],14+i%3*42,71+Math.floor(i/3)*42,24))+
 wire('M144 124H188 M178 114L188 124L178 134','signal')+box(203,49,149,149)+
 repeat(16,i=>box(211+i%4*34,57+Math.floor(i/4)*34,31,31,2,i%7===0?'port':i%2?'slot':'bar'))
}
function hand(){
 const fingers=[[[108,179],[68,150],[36,115]],[[121,115],[102,73],[89,38],[83,16]],[[163,103],[157,56],[154,25],[152,6]],[[205,108],[215,66],[221,39],[227,20]],[[243,122],[260,93],[273,75],[282,59]]]
 return wire('M121 115 L163 103 L205 108 L243 122 L215 221 L149 232 L108 179Z','tile')+
 fingers.map((points,i)=>{
 const d='M'+(149+16*i)+' 225 L'+points.map(p=>p.join(' ')).join('L')
 return wire(d)+wire(d,'signal')+points.map(([x,y])=>dot(x,y,6)).join('')
 }).join('')+dot(89,38,26,'halo')+dot(282,59,24,'halo')
}
function quests(){
 const d='M46 189H288Q336 189 336 148Q336 110 288 110H77Q30 110 30 73Q30 36 76 36H290'
 return wire(d)+wire(d,'signal')+repeat(9,i=>{
 const x=[46,153,260,278,181,82,96,193,290][i],y=[189,110,36][Math.floor(i/3)]
 return dot(x,y,26,'tile')+glyph(['flag','gem','lock','key-round','map','star','gem','shield','trophy'][i],x-13,y-13,26)
 })
}
function dialogueUI(){
 return box(7,13,346,222,10)+box(20,25,320,138,8,'slot')+
 glyph('user',37,43,86)+glyph('user',235,43,86)+box(38,119,284,32)+
 repeat(2,i=>box(49,127+i*10,244-i*60,5,2,'bar'))+wire('M49 129H293 M49 139H233','signal')+
 repeat(3,i=>box(21+109*i,175,99,45,6)+glyph(['heart','shield','swords'][i],58+i*109,185,24))
}
function scenes(){
 return repeat(3,i=>{
 const x=6+118*i
 return box(x,49,111,148,10)+box(x+9,58,93,85,6,'slot')+glyph(['gamepad-2','sprout','monitor'][i],x+34,78,43)+
 box(x+11,155,83,7,3,'bar')+box(x+11,172,53,6,3,'bar')
 })+repeat(3,i=>dot(160+i*20,219,5,i===1?'port':'bar'))+wire('M16 182H344','signal')
}
// Two illustrated features followed by compact, text-only links.
const engineering={
 gameplay:[
  ['sprout','Unity architecture linking farming, inventory, combat and quests in Willowdale.',farming],
  ['gamepad-2','Tournament play and events for a live multiplayer card game.',conversation],
  ['coins','Six resources and twelve production chains in Mythya.'],
  ['swords','Core battle systems for Sacred Tails.']],
 console:[
  ['gamepad-2','WrestleQuest running at a stable 30 fps in Switch handheld mode.',handheld],
  ['joystick','One input layer for Joy-Con, DualSense and Xbox controllers.',controller],
  ['trophy','Native achievements and trophies for Goons.'],
  ['badge-check','Switch port and certification for Food Fight.']],
 multiplayer:[
  ['network','EOS matchmaking and lobbies on top of Photon Quantum.',()=>hub(['monitor','gamepad-2','smartphone','users'],'server')],
  ['timer','Rollback-friendly prediction for eight simultaneous players.',prediction],
  ['users','Shared sessions across WebGL, PC and Quest 3.'],
  ['cloud','Creature progression backed by PlayFab.']],
 performance:[
  ['memory-stick','Texture atlasing, compression and streaming reclaimed 340 MB.',memory],
  ['package','Asset and shader changes cut Inferni’s level load times by 30%.',atlas],
  ['layers','Shader and memory optimisation against a 35 FPS target and a runtime budget below 2.8 GB.'],
  ['monitor','Scene-level GPU profiling for Android and PC.']],
 xr:[
  ['headset','Controller interactions for the GOSI Verse learning experience.',()=>hub(['joystick','gamepad-2','user','globe'],'headset')],
  ['hand','Gesture-based interactions across three Quest 3 training environments.',hand]],
 web3:[
  ['wallet','Ethereum ownership checks through OpenSea for gated content.',()=>hub(['wallet','database','key-round','user'],'lock')],
  ['map','Nineteen quests and mini-games built for the Meloverse.',quests]],
 client:[
  ['gamepad-2','Live card battler development, tournaments and Android delivery in Unity.',dialogueUI],
  ['activity','Driving, park and apartment scenarios for medical training in VR.',scenes]]
}
