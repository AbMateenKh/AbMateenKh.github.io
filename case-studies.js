// Topic positions follow the contribution order in games.js: discipline links use these indices.
const caseProfiles={
 'foodfight-culinary-combat':{
  steam:'food-fight',topics:['Network stability','Input prediction','Lobbies & sessions','Switch certification','Memory leaks','Platform release'],
  systems:{0:['Photon Bolt','Input sync','Desync profiling'],1:['Player input','Prediction','Rollback']}
 },
 'goons-legends-mayhem':{
  steam:'goons',topics:['Cross-play matchmaking','Friend invites','Console porting','Platform services','Character performance'],
  systems:{0:['Photon Quantum','EOS lobby','Cross-platform sessions'],1:['PlayStation','Xbox','Nintendo Switch']}
 },
 'wrestlequest':{
  steam:'wrestlequest',topics:['Console port leadership','Memory reduction','Handheld performance','Unified input','Certification fixes'],
  systems:{1:['Texture atlases','Compression','Streaming'],3:['Joy-Con','Input layer','DualSense']}
 },
 'mythya':{
  topics:['Dependency architecture','AI behaviour trees','Economy design','Rendering optimisation','Technical mentorship','Build pipeline'],
  systems:{1:['Pathing','Combat','Retreat'],2:['6 resources','12 production chains','Player & AI systems']}
 },
 'sacred-tails':{
  wide:true,topics:['Codebase recovery','Tactical combat','Creature progression','Mobile porting','Performance profiling','Store certification'],
  systems:{2:['Creature mechanics','Progression','Azure PlayFab'],4:['Device profiling','Memory & shaders','30% FPS gain']}
 },
 'inferni-hope-fear':{
  steam:'inferni',topics:['Asset optimisation','Combat feedback','Rendering polish','Multiplayer fixes'],
  systems:{0:['Assets & shaders','Memory','Load times & FPS'],1:['Hit feedback','Camera shake','VFX & animation']}
 },
 'gosi-verse':{
  topics:['Platform delivery','Shared multiplayer sessions','VR interactions','Cross-platform performance','LEAP showcase'],
  systems:{1:['WebGL','Photon Fusion','PC & Quest 3'],2:['Controller input','VR interaction','Learning experience']}
 },
 'vr-mg-simulation':{
  topics:['Technical delivery','Hand tracking','Training environments','Spatial guidance','Clinical data backend','Quality & profiling'],
  systems:{1:['Hand tracking','Gestures','VR interaction'],2:['Driving','Park','Apartment'],4:['Quest 3','Azure PlayFab','Clinical telemetry']}
 },
 'decentraland':{
  topics:['Studio qualification','Scene interactions','Ownership checks','Wearable publishing','Scene budgets'],
  systems:{2:['Ethereum ownership','OpenSea API','Gated content'],4:['Scene assets','Triangle budget','WebGL deployment']}
 },
 'the-sandbox':{
  topics:['Meloverse delivery','Quests & mini-games','Wearable assets','NFT publishing','Platform launch'],
  systems:{1:['Game Maker SDK','19 quests','Mini-games'],3:['Asset creation','IPFS & Polygon','On-chain publishing']}
 },
 'shiba-eternity':{
  wide:true,topics:['Live project takeover','Tournaments & UI','Android optimisation','Multiplayer debugging','Web3 integration'],
  systems:{2:['Card textures','UI memory','Garbage collection'],4:['Wallets','NFTs','Web3 V3']}
 },
 'relic-raiders':{
  topics:['Gameplay architecture','Character abilities','Reusable world mechanics','Level authoring','Spline-based terrain','Loading & persistence'],
  systems:{1:['Shared abilities','Character movement','Traversal'],3:['Unity editor','JSON level data','Runtime content'],5:['Addressables','Game state','Persistence']}
 }
}

const escapeCase=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const foodStudyTitles=['Food Fight: Culinary Combat','What release depended on','From 5–10 FPS to around 50','One arena, four viewpoints','The corner that stopped players','A disconnect, two different fixes','What I took from the port']
function foodStudy(){
 return `<section id="switch-case-study"><h2><a href="#project/foodfight-culinary-combat/switch-case-study">#</a> Nintendo Switch engineering case study</h2>
 <p>I took Atari’s multiplayer shooter from PC to Nintendo Switch as the sole engineer on the port. I raised frame rates in demanding arenas from 5–10 FPS to around 50 and secured Nintendo’s approval.</p>
 <div class="case-highlights"><div><strong>5–10 → ~50 FPS</strong><span>Frame rate in demanding arenas</span></div><div><strong>Passed</strong><span>Nintendo certification</span></div><div><strong>6+ months</strong><span>Leading the Switch port</span></div></div>
 <p>I handled local and online play, controller assignment, player profiles and save data. Frame rates are estimates from the same demanding Switch scenes before and after optimization.</p>
 <p><a href="food-fight-study/Food-Fight-Switch-Case-Study-v4.pdf" target="_blank" rel="noopener">View original PDF</a></p></section>
 ${foodCaseSections.map(part=>`<section class="food-integrated" id="food-${part.id}">${part.html.replaceAll('<img ', '<img loading="lazy" decoding="async" ')}</section>`).join('')}`
}
const spinPages=[
 ['The first prediction','I got stuck in the tutorial myself. The game asked me to pick a color below the instructions. The buttons were at the top of the screen. I almost left before my first spin. I put the bonus next to each choice and anchored the tutorial prompt to the prediction bar.','The choice and its bonus compete with the scene.','Each option shows its bonus before the player taps.'],
 ['Follow the controls','The owner was buying ads, but the average session lasted just 1.4 minutes. I recommended working on the first round before adding content. My first test was simple. Could I follow the instructions without searching the screen?','The guide sat on the left while the player’s choices were at the top. Even the wording pointed in the wrong direction.','I placed the guide directly beneath the choices. When the player moves on to Spin, the next card follows the button.'],
 ['One interface, many screens','The client built most of the interface at runtime. It also handled input, animation and game state. Moving a menu meant checking where controller focus went when that menu disappeared. I scaled the layout from this canvas, kept tutorial cards within the safe area and excluded hidden controls from navigation. I checked smaller laptop windows and landscape phones.','Reference: 1366 × 768 canvas.','Responsive layout and safe-area navigation.'],
 ['What did I earn?','Both spins below missed. Both still paid out. I wanted players to see what they earned, how close they were to the next unlock and what to press next. After collecting a reward, players had to pick the same color again. I traced the issue to the Spin button. The game still had the original selection, but the button hadn’t refreshed. I fixed that refresh so players could keep their pick and spin again.','Before: prediction missed.','After: rewards and next unlock are visible.'],
 ['What I changed and why','Players could see the wheel for two to three seconds before the room lit up. I added a loading screen and checked that the scene and controls were ready when it cleared. I reproduced a predictable result three times. The server tied the outcome to wheel position. Choosing it independently would turn timing into chance. I explained that trade-off to the owner and left the mechanic unchanged.','A two-second first impression','Where I stopped'],
 ['The first hour after the update','The owner reported 40 players online at once within an hour of publishing the update. The previous peak was 15. Ads and promotions changed too. We couldn’t isolate the effect of the redesign. Long-term retention remains unknown. “very pleased with your work and we’re on the right timeline” I delivered the updated Roblox place after testing the tutorial, rewards, replay and controller navigation.','15 to 40 concurrent players','Client feedback: SPIN Drop!']
]
function spinDropStudy(g){
 const anchor=i=>'#project/spin-drop/page-'+i
 return `<div class="layout case-layout spin-study"><aside><a href="#archive">All titles</a><nav aria-label="SPIN Drop sections">${spinPages.map(([title],i)=>`<a href="${anchor(i+1)}">${escapeCase(title)}</a>`).join('')}</nav></aside>
 <article><small>${escapeCase(g.category)}</small><h1>SPIN Drop</h1>
 ${spinPages.map(([title,body,before,after],i)=>`<section id="page-${i+1}"><h2>${escapeCase(title)}</h2><p>${escapeCase(body)}</p>
 <figure><a href="spin-drop/page-${i+1}.png" target="_blank" rel="noopener"><img ${responsive('spin-drop/page-'+(i+1)+'.png','(max-width:719px) 94vw, 800px',true)} alt="${escapeCase(title)}: original presentation page"></a>
 <figcaption>${escapeCase(before)} ${escapeCase(after)}</figcaption></figure></section>`).join('')}
 <a href="spin-drop/Spin-Drop-Engineering.pdf">Original PDF</a>
 <div class="actions">${link('#contact','Discuss similar work')}</div></article></div>`
}
// Context is drawn from the supplied project descriptions and results.
const caseContext={
 'foodfight-culinary-combat':{0:'With up to eight players in a match, network consistency was a key release concern. The reported desync rate fell from 18% to under 2%.',1:'Prediction supported responsive local input while keeping the networking layer compatible with rollback.'},
 'goons-legends-mayhem':{0:'Photon Quantum remained the existing multiplayer foundation; EOS supplied the lobby and matchmaking layer needed for cross-platform sessions.',1:'Friend invitations needed to work through each console family’s native overlay rather than a single platform-independent interface.'},
 'wrestlequest':{1:'The memory work combined asset-level changes with streaming changes, reclaiming 340 MB for the console release.',2:'Handheld mode was the performance constraint for the Switch port. The target was a stable 30 frames per second.'},
 'mythya':{1:'The behaviour trees covered the unit lifecycle from pathing through combat and retreat.',2:'The economy connected six resources and twelve production chains to both AI decisions and player control.'},
 'sacred-tails':{0:'The project began with an inherited codebase. Stabilising that foundation gave the team a basis for completing combat, progression and platform delivery.',4:'Hands-on profiling on low-end devices informed the memory, asset and shader work behind the approximately 30% FPS gain.'},
 'inferni-hope-fear':{0:'The optimisation work focused on assets, shaders and memory. Level loading improved by 30%, with a reported 50% FPS increase.',1:'Combat feedback combined camera shake, hit impacts, VFX, screen feedback and animation polish.'},
 'gosi-verse':{1:'The same multiplayer experience connected browser, desktop and standalone VR users through Photon Fusion.',4:'The LEAP demonstration ran across WebGL, PC and Meta Quest 3 simultaneously.'},
 'vr-mg-simulation':{2:'Driving, Park and Apartment provided three first-person contexts for learning about Myasthenia Gravis symptoms.',4:'The cloud architecture used Azure PlayFab for authentication, telemetry and clinical data handling.'},
 'decentraland':{2:'Ownership checks connected Ethereum assets to access inside the experience, using OpenSea APIs.',4:'Scene optimisation was measured against a triangle budget of under 2,000 per scene.'},
 'the-sandbox':{1:'The Meloverse included 19 unique quests alongside interactive mini-games built in Game Maker.',3:'The publishing work covered the path from wearable asset creation to on-chain deployment.'},
 'relic-raiders':{0:'The game-specific engineering layer extended Corgi Engine while keeping licensed framework code separate from project systems.',3:'The editor workflow supported mechanics, enemies, checkpoints and spawn points, with JSON data used to reconstruct level content.',4:'SpriteShape and splines let the team reuse textures while editing smooth platform curves.'}
}
function caseSystem(nodes){
 return `<div class="case-system" aria-label="System components">${nodes.map((n,i)=>`<div class="case-node"><span>0${i+1}</span><strong>${escapeCase(n)}</strong></div>`).join('')}</div>`
}
function caseStudy(g){
 if(g.slug==='spin-drop')return spinDropStudy(g)
 const profile=caseProfiles[g.slug]||{topics:g.contributions.map((_,i)=>'Contribution '+(i+1)),systems:{}}
 const index=games.indexOf(g)
 const next=games[(index+1)%games.length]
 const anchor=part=>'#project/'+g.slug+'/'+part
 const art=profile.steam?'case-media/'+profile.steam:null
 const wide=Boolean(art||profile.wide)
 const hero=art?art+'/library_hero.jpg':g.banner
 const media=art?Array.from({length:3},(_,i)=>({src:art+'/scene-'+i+'.jpg',alt:g.title+' gameplay screenshot '+(i+1),caption:'Gameplay screenshot '+(i+1)})):g.media||[]
 const external=g.link?.startsWith('https:')
 const action=external?`<a class="case-action" href="${escapeCase(g.link)}" target="_blank" rel="noopener">${icon(g.link.includes('steampowered')?'gamepad-2':'arrow-up-right')} ${g.link.includes('steampowered')?'View on Steam':'Visit website'}</a>`:`<a class="case-action" href="#contact">${icon('mail')} Discuss similar work</a>`
 const intro=projectVideoSection(g)
 const nav=[['overview','Overview'],...(g.slug==='foodfight-culinary-combat'?[['switch-case-study','Switch case study'],['food-s3','Frame rate'],['food-s4','Four viewpoints'],['food-s5','Movement prediction'],['food-s6','Certification'],['food-s7','Lessons']]:[]),...(intro?[['intro-video',g.slug==='relic-raiders'?'Gameplay':'Project introduction']]:[]),...(media.length?[['gameplay','Gameplay']]:[]),...profile.topics.map((t,i)=>['work-'+i,t]),['tech','Tech stack']]
 return `<div class="case-study">
 <div class="case-hero ${wide?'wide-art':'cover-art'}" style="--case-art:url('${imageSizes[hero]?.preview||escapeCase(hero)}')">
  ${wide?`<img class="case-backdrop" fetchpriority="high" ${responsive(hero,wideSizes)} alt="">`:`<img class="case-cover" fetchpriority="high" ${responsive(g.image,portraitSizes)} alt="${escapeCase(g.title)} cover art">`}
  <div class="case-hero-content">${art?`<img class="case-logo" src="${art}/logo.png" alt="${escapeCase(g.title)}">`:`<div class="case-hero-title">${escapeCase(g.title)}</div>`}</div>
  <div class="case-bar"><div>${action}<a href="${anchor('overview')}">Explore case study ${icon('arrow-right')}</a></div></div>
 </div>
 <div class="case-body">
  <a class="case-back" href="#archive">${icon('arrow-left')} All titles</a>
  <section id="overview" class="case-overview">
   <small>${escapeCase(g.category)}</small><h1>${escapeCase(g.title)}</h1>
   <div class="case-intro"><img ${responsive(g.image,'240px',true)} alt="${escapeCase(g.title)} cover art"><div>
    <p>${escapeCase(g.summary)}</p>
    <div class="case-meta">${[['Role',g.role],['Duration',g.duration],['Team',g.team]].map(([k,v])=>`<span>${k} <strong>${escapeCase(v)}</strong></span>`).join('')}</div>
   </div></div>
   ${g.wins?.length?`<div class="case-highlights" aria-label="Project highlights">${g.wins.map(w=>`<div><strong>${escapeCase(w.val)}</strong><span>${escapeCase(w.label)}</span></div>`).join('')}</div>`:''}
  </section>
  <div class="layout case-layout"><aside><nav aria-label="${escapeCase(g.title)} case study">${nav.map(([id,t])=>`<a href="${anchor(id)}">${escapeCase(t)}</a>`).join('')}</nav></aside>
  <article>
   ${g.slug==='foodfight-culinary-combat'?foodStudy():''}
   ${intro}
   ${media.length?`<section id="gameplay"><h2><a href="${anchor('gameplay')}" aria-label="Link to gameplay">#</a> Gameplay</h2>
    <div class="case-gallery">${media.map(m=>m.type==='video'?`<figure><video controls playsinline src="${escapeCase(m.src)}"></video><figcaption>${escapeCase(m.caption||'Gameplay video')}</figcaption></figure>`:`<figure><a href="${escapeCase(m.src)}" target="_blank" rel="noopener"><img ${responsive(m.src,'(max-width:719px) 94vw, 640px',true)} alt="${escapeCase(m.alt)}"></a><figcaption>${escapeCase(m.caption||'Gameplay screenshot')}</figcaption></figure>`).join('')}</div>
    ${art?`<small>Gameplay imagery: <a href="${escapeCase(g.link)}" target="_blank" rel="noopener">Steam store page</a></small>`:''}
   </section>`:''}
   ${profile.topics.map((t,i)=>`<section id="work-${i}"><h2><a href="${anchor('work-'+i)}" aria-label="Link to ${escapeCase(t)}">#</a> ${escapeCase(t)}</h2>
    <p>${escapeCase(g.contributions[i])}.</p>${caseContext[g.slug]?.[i]?`<p class="case-context">${escapeCase(caseContext[g.slug][i])}</p>`:''}${profile.systems[i]?caseSystem(profile.systems[i]):''}</section>`).join('')}
   <section id="tech"><h2><a href="${anchor('tech')}" aria-label="Link to tech stack">#</a> Tech stack</h2>
    <div class="case-tech">${g.tech.map(t=>`<span>${escapeCase(t)}</span>`).join('')}</div></section>
   <div class="actions">${link('#contact','Discuss similar work')}${link(upwork,'Upwork')}</div>
   <a class="next" href="#project/${next.slug}">Next: ${escapeCase(next.title)} ${icon('arrow-right')}</a>
  </article></div>
 </div></div>`
}
