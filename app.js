const main=document.querySelector('main')
const email='ab.mateen.kh@gmail.com'
const upwork='https://www.upwork.com/freelancers/~016922cc03dd841127?mp_source=share'
const linkedin='https://www.linkedin.com/in/amateen-khan/'
const icon=name=>'<span class="icon" aria-hidden="true">'+icons[name]+'</span>'
const profiles=`<a href="${linkedin}" title="LinkedIn" aria-label="LinkedIn"><img src="linkedin.svg" width="24" height="24" alt=""></a>
<a href="${upwork}" title="Upwork" aria-label="Upwork"><img src="upwork.svg" width="28" height="24" alt=""></a>`
const social=profiles+`<a href="mailto:${email}" title="Email" aria-label="Email">${icon('mail')}</a>
<a href="resume.pdf" download title="Download resume" aria-label="Download resume">${icon('download')}</a>`
document.querySelector('header .social').innerHTML=profiles
const footerNav=document.querySelector('footer nav')
footerNav.innerHTML=`<a href="https://github.com/AbMateenKh" aria-label="GitHub"><img src="github.svg" width="24" height="24" alt=""></a>
 ${social}
 <button type="button" aria-label="Back to top">${icon('arrow-up')}</button>`
footerNav.querySelectorAll('[title]').forEach(link=>link.removeAttribute('title'))
document.querySelector('#year').textContent=new Date().getFullYear()
footerNav.querySelector('button').addEventListener('click',()=>{
 // Clear a section anchor without leaving the current project or archive filter.
 if(current==='home'&&location.hash)history.replaceState(history.state,'','#home')
 if(location.hash.startsWith('#project/')&&location.hash.includes('/work-')){
  history.replaceState(history.state,'',location.hash.split('/work-')[0])
  main.querySelector('li.selected')?.classList.remove('selected')
 }
 document.querySelector('header [aria-current]').focus({preventScroll:true})
 window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
})
const navLinks=document.querySelectorAll('header [aria-keyshortcuts]')
window.addEventListener('keydown',e=>{
 if(!e.altKey||e.ctrlKey||e.shiftKey||e.metaKey||e.repeat||e.target.closest('input,textarea,select,[contenteditable]'))return
 for(const a of navLinks){
  if(a.getAttribute('aria-keyshortcuts')==='Alt+'+e.key.toUpperCase()){
   e.preventDefault()
   a.click()
  }
 }
})
const groups=[
 ['AA titles',[1,2,3,4,12]],['Indie',[5,6,7,13]],['VR & XR',[8,9]],['Web3',[10,11]],['Client work',[14]]
]
const homeTitles=[['AA titles',[2,3,4,1]],['Indie',[6,5,13]]]
const effects={1:'sunlight',3:'snow',6:'embers',7:'embers'}
const disciplines=[
 ['gameplay','Gameplay Engineering','gamepad-2',[[1,'Farming & combat',6],[12,'Tournament play',1],[5,'Economy design',2],[6,'Tactical combat',1]]],
 ['console','Console Porting','monitor',[[4,'Handheld performance',2],[1,'Controller mapping',2],[3,'Console services',3],[2,'Lotcheck',3]]],
 ['multiplayer','Multiplayer & Backend','network',[[3,'Cross-play',0],[2,'Input prediction',1],[8,'Shared sessions',1],[6,'Online progression',2]]],
 ['performance','Performance Engineering','gauge',[[4,'Memory management',1],[7,'Asset optimisation',0],[1,'Switch optimisation',4],[5,'Rendering',3]]],
 ['xr','VR & XR','headset',[[8,'Standalone VR',2],[9,'Hand tracking',1]]],
 ['web3','Web3','boxes',[[10,'Decentraland',2],[11,'The Sandbox',1]]],
 ['client','Client Projects','code-2',[[12,'Shiba Eternity',0],[9,'Medical simulation',2]]]
]
games.forEach(g=>g.slug=g.title.toLowerCase().replace(/[^a-z0-9]+/g,'-'))
const route=id=>'#project/'+games[id-1].slug
const heading=(key,name)=>`<h2><a href="#${key}" aria-label="Link to ${name}">#</a> ${name}</h2>`
const link=(href,label,symbol='arrow-up-right')=>`<a class="action" href="${href}">${label} ${icon(symbol)}</a>`
// Official Steam covers where available; otherwise use supplied project art or captures.
const portfolioCovers={
 1:{src:'official-covers/1548910.jpg'},2:{src:'official-covers/2243580.jpg'},
 3:{src:'official-covers/1484180.jpg'},4:{src:'wrestlequest-card-art.png'},
 5:{src:'mythya-card-portrait.png',mythya:true},6:{src:'sacred-tails-portrait.png',portrait:true},
 7:{src:'inferni-card-art.png'},8:{src:'gosi-verse-card-art.png'},
 9:{src:'vr-mg-card-art.png'},10:{src:'decentraland-portrait.png',fullPortrait:true},
 11:{src:'sandbox-portrait.png',fullPortrait:true},12:{src:'shiba-eternity-portrait.png',fullPortrait:true},
 13:{src:'relic-raiders-cover.png'}
}
const wideSizes='max(100vw, 130vh)', portraitSizes='min(78vw, 480px)'
function candidatesFor(src){
 return imageSizes[src].widths.map(w=>`optimized/${src}-${w}.webp ${w}w`).join(', ')
}
function responsive(src,sizes,defer=false){
 const entry=imageSizes[src]
 if(!entry)return `loading="lazy" src="${escapeCase(src)}"`
 const candidates=candidatesFor(src)
 return `sizes="${sizes}" ${defer?'data-':''}srcset="${candidates}" data-original="${src}" decoding="async"`
}
const nearby='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue
  nearby.unobserve(target)
  target.srcset=target.dataset.srcset
 }
},{rootMargin:'300px 0px'}):null
function mountImages(){
 for(const img of main.querySelectorAll('img[data-original]')){
  img.addEventListener('error',()=>{
   img.removeAttribute('srcset')
   img.src=img.dataset.original
  },{once:true})
  if(!img.dataset.srcset)continue
  if(nearby)nearby.observe(img)
  else img.srcset=img.dataset.srcset
 }
}
function covers(rows){

 return '<div class="grid">'+rows.map(([name,ids])=>ids.map((id,i)=>{
  const g=games[id-1]
  const cover=portfolioCovers[id]||{src:g.image}
  const effect=effects[id]
  const motes=effect?Array.from({length:14},(_,n)=>`<i style="left:${(n*37+5)%100}%;animation-delay:-${n*.78}s;animation-duration:${5+n%5}s"></i>`).join(''):''
  return `<div><div class="marker ${i===0?'start':''}">${name}</div>
  <a class="cover" href="${route(id)}" title="${g.title}"><span class="face ${cover.framed?'authentic-framed':''} ${cover.portrait?'sacred-portrait':''} ${cover.mythya?'mythya-portrait':''} ${cover.fullPortrait?'full-portrait':''} ${effect||''}" style="--preview:url('${imageSizes[cover.src].preview}');--cover-position:${cover.position||'center'}">
  <img ${responsive(cover.src,'(max-width:719px) 46vw, (max-width:900px) 32vw, 280px',true)} alt="${g.title}">
  ${cover.framed?`<span class="cover-caption">${g.title}</span>`:''}
  ${effect?'<span class="motes" aria-hidden="true">'+motes+'</span>':''}</span></a></div>`
 }).join('')).join('')+'</div>'
}
function archive(filter){
 const group=groups.find((row,i)=>String(i+1)===filter)
 const rows=group?[group]:groups
 const count=rows.flatMap(row=>row[1]).length
 const filters=['All',...groups.map(row=>row[0])].map((label,i)=>{
  const selected=group?group===groups[i-1]:i===0
  return `<a href="#archive${i?'/'+i:''}" ${selected?'aria-current="page"':''}>${label}</a>`
 }).join('')
 return `<div class="layout archive"><aside>
 <a href="#titles">${icon('arrow-left')} Portfolio</a>
 <h1>Titles</h1><nav aria-label="Filter titles">${filters}</nav></aside>
 <article><h2>${group?.[0]||'All titles'} <span>(${count})</span></h2>${covers(rows)}</article></div>`
}
const compactTitles={
 'Conversation combat':'Dialogue',
 'Memory management':'Memory',
 'Handheld performance':'Handheld FPS',
 'Decentraland':'NFT access'
}
function section([key,name,symbol,items]){
 return `<section id="${key}">${heading(key,name)}
 <div class="panels">${items.map(([id,title,idx],position)=>{
 const g=games[id-1]
 const [glyph,summary,draw]=engineering[key][position]
 const label=compactTitles[title]?`<span class="full-label">${title}</span><span class="short-label">${compactTitles[title]}</span>`:title
 return `<a href="${route(id)}/work-${idx}" title="${g.title}">
 ${draw?diagram(draw):''}<h3>${icon(glyph||symbol)} ${label}</h3>
 <p>${summary}</p></a>`
 }).join('')}</div></section>`
}
function portfolio(){
 return `<div class="layout"><aside>
 <button class="pronounce" type="button" aria-label="Hear Mateen pronounced: ma-TEEN" title="Hear Mateen: ma-TEEN">
 <span>/məˈtiːn/</span><span class="track">${icon('play')}</span></button>
 <h1 aria-label="Abdul Mateen Khan"><span>M</span><span>A</span><span>T</span><span>E</span><span>E</span><span>N</span></h1>
 <div class="tag">The <strong>portfolio</strong> <br>of a <strong>Unity tech lead</strong></div>
 <div class="social">${social}</div>
 <nav aria-label="Contents">${[['titles','Titles'],...disciplines,['feedback','Client Feedback']].map(([key,name])=>`<a href="#${key}">${name}</a>`).join('')}</nav>
 </aside><article><button class="replay" type="button" title="Replay signature" aria-label="Replay Mateen’s signature">${document.querySelector('#signature').innerHTML}</button>
 <section id="titles"><h2><a href="#titles" aria-label="Link to Titles">#</a> Titles <span>(${games.length})</span></h2>
 <p>In <strong>7 years</strong> of Unity development, I’ve shipped <strong>15+ games</strong> across console, mobile, PC and VR.</p>
 ${covers(homeTitles)}
 <a class="action all-titles" href="#archive">${icon('gamepad-2')} See All Titles (${games.length})</a>
 </section>${disciplines.map(section).join('')}${feedbackSection()}</article></div>`
}
function willowdale(g){
 const steam='https://store.steampowered.com/app/1548910/Life_in_Willowdale_Farm_Adventures/'
 const topics=['Gameplay architecture','Nintendo Switch port','Controller assignment','Farming & quests','Rendering & memory','Save architecture','Combat & bosses']
 const shots=['Party battle in a wildflower meadow','Party selection and character stats','Combat in a desert canyon']
 const anchor=i=>'#project/'+g.slug+'/work-'+i
 const intro=projectVideoSection(g)
 return `<div class="willow">
 <div class="willow-film">
  <video muted loop playsinline preload="none" poster="willowdale/hero.jpg" aria-label="Willowdale gameplay: farming, exploration, combat and fishing">
   <source media="(max-width: 719px)" src="willowdale/gameplay-mobile.mp4" type="video/mp4">
   <source src="willowdale/gameplay.mp4" type="video/mp4">
  </video>
  <img class="willow-logo" src="willowdale/logo.png" alt="Life in Willowdale: Farm Adventures">
  <div class="willow-bar"><div>
   <button type="button" aria-label="Play gameplay">${icon('play')}</button>
   <a href="${steam}" target="_blank" rel="noopener">${icon('gamepad-2')} View on Steam ${icon('arrow-up-right')}</a>
  </div></div>
 </div>
 <div class="willow-body">
  <a href="#archive">${icon('arrow-left')} All titles</a>
  <h1>${g.title} <span>(2022)</span></h1>
  <div class="willow-overview">
   <img src="${g.image}" alt="Willowdale cover art">
   <div><div class="willow-tags">${['Gameplay','Console port','Unity','C#'].map(t=>`<span>${t}</span>`).join('')}</div>
   <p>${g.summary}</p>
   <strong>${g.role}</strong> · ${g.team} · FRAG Games
   <p class="production-note">Production: ${g.duration} · approximately 25 people across disciplines.</p>
   </div>
  </div>
  <div class="willow-highlights" aria-label="Project highlights">
   ${g.wins.map(w=>`<div><strong>${w.val}</strong><span>${w.label}</span></div>`).join('')}
  </div>
  <div class="layout">
   <aside><nav aria-label="Willowdale contributions">${intro?`<a href="#project/${g.slug}/intro-video">Project introduction</a>`:''}${topics.map((t,i)=>`<a href="${anchor(i)}">${t}</a>`).join('')}</nav></aside>
   <article>
    ${intro}
    ${topics.map((t,i)=>`<section id="work-${i}">
     <h2><a href="${anchor(i)}" aria-label="Link to ${t}">#</a> ${t}</h2>
     <p>${g.contributions[i]}.</p>
     ${i===1?'<p>The team built the PC game together. I owned the Switch port independently, including the path to Lotcheck approval.</p>':''}
     ${i===0?`<div class="willow-shots">${shots.map((alt,j)=>`<a href="willowdale/scene-${j}.jpg" target="_blank" rel="noopener"><img ${responsive('willowdale/scene-'+j+'.jpg','(max-width:719px) 94vw, 590px',true)} alt="${alt}"></a>`).join('')}</div>`:''}
     ${i===2?diagram(controller):''}
     ${i===4?'<div class="target-note"><strong>Switch targets</strong><span>35 FPS minimum · under 2.8 GB runtime memory</span></div>':''}
     ${i===6?'<p>The four wilderness zones each end in a distinct boss encounter.</p>':''}
    </section>`).join('')}
    <h2>Tech stack</h2><p>${g.tech.join(' · ')}</p>
    <div class="actions">${link('#contact','Discuss similar work')}${link(upwork,'Upwork')}</div>
    <small>Gameplay and artwork: <a href="${steam}">Mindscape and FRAG Games on Steam</a></small>
    <a class="next" href="${route(2)}">Next: ${games[1].title} ${icon('arrow-right')}</a>
   </article>
  </div>
 </div></div>`
}
let filmObserver
function setupFilm(){
 const film=main.querySelector('.willow-film')
 const video=film.querySelector('video')
 const button=film.querySelector('button')
 const sync=()=>{
  button.innerHTML=icon(video.paused?'play':'pause')
  button.title=video.paused?'Play gameplay':'Pause gameplay'
  button.setAttribute('aria-label',button.title)
 }
 const play=()=>video.play().catch(sync)
 video.addEventListener('play',sync)
 video.addEventListener('pause',sync)
 video.querySelector('source:last-of-type').onerror=()=>{button.hidden=true}
 let wanted=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData
 button.onclick=()=>{
  wanted=video.paused
  if(wanted)play()
  else video.pause()
 }
 sync()
 if(!('IntersectionObserver' in window)){
  if(wanted)play()
  return
 }
 filmObserver=new IntersectionObserver(([entry])=>{
  if(!video.isConnected)return
  if(!entry.isIntersecting)video.pause()
  else if(wanted)play()
 })
 filmObserver.observe(video)
}
function project(g){
 if(g.slug==='life-in-willowdale')return willowdale(g)
 return caseStudy(g)
}
function resume(){
 const jobs=[
  {company:'Self-Employed',role:'Senior Unity Developer & Consultant',dates:'March 2026 – Present',intro:'Full-time independent Unity developer and technical consultant working with studios and founders on new and existing games.',bullets:[
   'Unity game architecture and modular C# systems',
   'Gameplay systems and end-to-end game development',
   'Photon Fusion, Photon Quantum and Unity multiplayer',
   'Performance profiling, optimization and project rescue',
   'Cross-platform development across mobile, WebGL, PC, VR and consoles',
   'Technical planning, architecture reviews and hands-on implementation'
  ],closing:'Taking ownership from technical planning and architecture through development, debugging, optimization and delivery.'},
  {company:'Morra Games',role:'Senior Unity Developer',dates:'May 2024 – November 2025',bullets:[
   'Took ownership of stabilizing an inherited Unity architecture, contributing to core gameplay systems including AI, economy, and army control.',
   'Contributed to performance optimization and cross-platform stability across iOS, Android, and PC in a distributed team.'
  ]},
  {company:'Tensei Games',role:'Unity Team Lead',dates:'January 2024 – March 2026',bullets:[
   'Led team building, technical direction, and system architecture across multiple Unity projects while driving core platform and gameplay design decisions.',
   'Owned end-to-end delivery, contributing hands-on to gameplay and multiplayer systems while ensuring cross-platform performance, scalability, and production stability.'
  ]},
  {company:'Game Train',role:'Technical Mentor',dates:'October 2022 – December 2023',bullets:[
   'Mentored over 50 junior developers through structured programs, leading to a 75% success rate in securing entry-level positions within the competitive game industry.',
   'Evaluated student progress through performance metrics and feedback loops, ensuring continuous improvement and adaptation of teaching methods based on industry needs.'
  ]},
  {company:'FRAG Games',role:'Senior Game Developer',dates:'December 2019 – December 2023',bullets:[
   'Contributed as a core gameplay programmer on four AA titles across platforms including PS5, PS4, Nintendo Switch, Xbox, and Steam.',
   'Designed and implemented engaging gameplay systems, combat mechanics, and player feedback loops in Unity.',
   'Led optimization efforts to adapt complex gameplay for Nintendo Switch, enhancing performance and user experience.'
  ]},
  {company:'The Game Storm Studios (Pvt.) Ltd.',role:'Unity Game Developer',dates:'July 2019 – December 2019',bullets:[
   'Delivered core gameplay features for a hyper-casual mobile game that achieved 3rd place out of 32 studios in the Telenor GameLauncher program, showcasing strong competitive performance.',
   'Collaborated with cross-functional teams to design and implement engaging game mechanics within strict deadlines, ensuring on-time delivery in a fast-paced development environment.'
  ]}
 ]
 return `<article class="detail"><small>Resume / Lahore, Pakistan</small><h1>Abdul Mateen Khan</h1>
 <p>Lead Unity Developer with 7 years of experience building and shipping games across console, mobile, PC, WebGL, and XR platforms.</p>
 <a class="action" href="resume.pdf" download>${icon('download')} Download resume</a>
 <h2>Production Experience</h2>${jobs.map(job=>`<div class="job"><small>${job.dates}</small><h3>${job.role}</h3><strong class="job-company">${job.company}</strong>${job.intro?`<p>${job.intro}</p>`:''}<ul>${job.bullets.map(bullet=>`<li>${bullet}</li>`).join('')}</ul>${job.closing?`<p>${job.closing}</p>`:''}</div>`).join('')}
 <h2>Education</h2><p>BS Computer Science, Information Technology University, Lahore · 2015 – 2019</p>
 ${link('#contact','Contact me')}</article>`
}
function contact(){
 return `<article class="detail"><small>Contact</small><h1>Let’s build something worth shipping.</h1>
 <p>Open to remote full-time and contract Unity opportunities worldwide.</p>
 <div class="actions">${link(upwork,'Upwork')}${link(linkedin,'LinkedIn')}${link('mailto:'+email,email,'mail')}</div>
 <h2>Send me an email</h2><form>
 <label>Subject<input name="subject" required minlength="2"></label>
 <label>Message<textarea name="message" rows="6" required minlength="10"></textarea></label>
 <button class="action">Compose in Gmail ${icon('arrow-up-right')}</button></form></article>`
}
main.addEventListener('submit',e=>{
 e.preventDefault()
 const data=new FormData(e.target)
 window.open('https://mail.google.com/mail/?'+new URLSearchParams({view:'cm',fs:1,to:email,su:data.get('subject'),body:data.get('message')}),'_blank','noopener')
})
let current=''
let sections=[],sectionLinks=[],activeSection,scrollFrame
function track(){
 if(!sections.length||!sectionLinks.length)return
 const threshold=innerHeight*.34
 const active=sections.findLast(s=>s.getBoundingClientRect().top<threshold)
 if(active===activeSection)return
 activeSection=active
 sectionLinks.forEach(a=>{
  if(active&&a.hash.split(/[\/#]/).pop()===active.id)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 })
}
// Add a local recording path here if one is supplied; otherwise use speech synthesis.
const recordings=[].map(src=>{
 const audio=new Audio()
 audio.preload='none'
 audio.src=src
 return audio
})
async function pronounce(button){
 if(button.disabled)return
 button.disabled=true
 const finish=()=>{button.disabled=false}
 const unavailable=()=>{
  finish()
  button.outerHTML='<span class="pronounce">ma-TEEN</span>'
 }
 const speak=()=>{
  if(!button.isConnected)return
  if(!('speechSynthesis' in window))return unavailable()
  const voice=new SpeechSynthesisUtterance('muh teen')
  voice.lang='en-US'
  voice.onend=finish
  voice.onerror=unavailable
  speechSynthesis.speak(voice)
 }
 for(const audio of recordings){
  if(audio.error)continue
  audio.onended=finish
  try{await audio.play();return}catch{ /* Try the next recording format. */ }
 }
 speak()
}
main.addEventListener('click',event=>{
 const preview=event.target.closest('[data-feedback-image]')
 if(preview){
  const dialog=main.querySelector('.feedback-dialog')
  const image=dialog.querySelector('img')
  image.src=preview.dataset.feedbackImage
  image.alt=preview.dataset.feedbackAlt||'Client feedback screenshot'
  dialog.showModal()
 }
 const dialog=event.target.closest('.feedback-dialog')
 if(dialog&&(event.target===dialog||event.target.closest('[data-close-feedback]')))dialog.close()
 const button=event.target.closest('.pronounce')
 if(button?.matches('button'))pronounce(button)
 const replay=event.target.closest('.replay')
 if(replay)replay.getAnimations({subtree:true}).forEach(animation=>{
  animation.currentTime=0
  animation.play()
 })
})
const particles='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const entry of entries)entry.target.classList.toggle('resting',!entry.isIntersecting)
},{rootMargin:'80px 0px'}):null
document.addEventListener('visibilitychange',()=>main.classList.toggle('backgrounded',document.hidden))
function render(){
 const [name,slug,part]=location.hash.slice(1).split('/')
 const game=name==='project'&&games.find(g=>g.slug===slug)
 const isArchive=name==='archive'
 const key=game?slug:isArchive?location.hash:['resume','contact'].includes(name)?name:'home'
 if(current!==key){
  main.querySelectorAll('video').forEach(video=>{
   video.pause()
   video.removeAttribute('src')
   video.querySelectorAll('source').forEach(source=>source.remove())
   video.load()
  })
  particles?.disconnect()
  filmObserver?.disconnect()
  filmObserver=null
  nearby?.disconnect()
  main.innerHTML=game?project(game):isArchive?archive(slug):key==='resume'?resume():key==='contact'?contact():portfolio()
  mountImages()
  sections=Array.from(main.querySelectorAll('section'))
  sectionLinks=main.querySelectorAll('aside nav a')
  activeSection=null
  if(particles)main.querySelectorAll('.motes').forEach(el=>particles.observe(el.parentElement))
  if(main.querySelector('.willow-film'))setupFilm()
  document.title=(game?.title|| (isArchive?'All Titles':key==='home'?'Portfolio':key))+' | Abdul Mateen Khan'
  main.querySelectorAll('.face img').forEach(img=>{
   const reveal=()=>img.classList.add('ready')
   if(img.complete&&img.naturalWidth)reveal()
   else img.addEventListener('load',reveal,{once:true})
  })
  navLinks.forEach(a=>{
   if(a.hash==='#'+(game||isArchive?'home':key))a.setAttribute('aria-current','page')
   else a.removeAttribute('aria-current')
  })
 }
 const dest=document.getElementById(game?part:name)
 main.querySelectorAll('li').forEach(el=>el.classList.toggle('selected',el===dest))
 if(dest)dest.scrollIntoView({behavior:key===current&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'})
 else scrollTo(0,0)
 current=key
 track()
}
window.addEventListener('scroll',()=>{
 if(!scrollFrame&&sections.length)scrollFrame=requestAnimationFrame(()=>{
  scrollFrame=0
  track()
 })
},{passive:true})
window.addEventListener('hashchange',render)
if(location.protocol!=='file:' && 'serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js').catch(error=>console.warn('Media cache unavailable',error))
}

// Warm only the same responsive image the destination would select.
let intentTimer, warming
const warmed=new Set()
function projectIntent(event){
 const card=event.target.closest('.cover')
 if(!card || card.contains(event.relatedTarget) || event.pointerType==='touch')return
 clearTimeout(intentTimer)
 if(event.type==='pointerout'||event.type==='focusout')return
 intentTimer=setTimeout(()=>{
  const connection=navigator.connection
  if(document.hidden || !card.isConnected || warming || warmed.size>=4 ||
     connection?.saveData || /2g|3g/.test(connection?.effectiveType))return
  const slug=card.hash.split('/')[1]
  const game=games.find(g=>g.slug===slug)
  if(!game || warmed.has(slug))return
  const profile=caseProfiles[slug]
  const wide=profile?.steam||profile?.wide
  const src=profile?.steam?'case-media/'+profile.steam+'/library_hero.jpg':wide?game.banner:game.image
  warming=new Image()
  warming.fetchPriority='low'
  warming.onload=()=>{warmed.add(slug);warming=null}
  warming.onerror=()=>{warming=null}
  if(slug==='life-in-willowdale')warming.src='willowdale/hero.jpg'
  else if(imageSizes[src]){
   warming.sizes=wide?wideSizes:portraitSizes
   warming.srcset=candidatesFor(src)
  }else warming.src=src
 },240)
}
for(const type of ['pointerover','pointerout','focusin','focusout'])main.addEventListener(type,projectIntent)
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
let pointerFrame,pointer
main.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||reducedMotion.matches)return
 const item=e.target.closest('.cover,.panels a')
 if(!item)return
 pointer={item,x:e.clientX,y:e.clientY}
 if(!pointerFrame)pointerFrame=requestAnimationFrame(updatePointer)
},{passive:true})
function updatePointer(){
 pointerFrame=0
 const {item,x:clientX,y:clientY}=pointer
 pointer=null
 if(!item.isConnected)return
 if(!item.matches('.cover')){
  const grid=item.parentElement
  const bounds=grid.getBoundingClientRect()
  grid.style.setProperty('--spot-x',clientX-bounds.left+'px')
  grid.style.setProperty('--spot-y',clientY-bounds.top+'px')
  return
 }
 const r=item.getBoundingClientRect()
 const x=(clientX-r.left)/r.width,y=(clientY-r.top)/r.height
 item.style.setProperty('--x',x*100+'%')
 item.style.setProperty('--y',y*100+'%')
 item.style.setProperty('--rx',(0.5-y)*16+'deg')
 item.style.setProperty('--ry',(x-0.5)*20+'deg')
}
render()
