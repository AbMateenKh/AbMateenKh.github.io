// Add your own project introductions here after placing the files in project-videos/.
// Keys are project slugs from games.js. Example:
// 'voice-verdict': [{
//   title: 'Voice & Verdict project introduction',
//   src: 'project-videos/voice-verdict-intro.mp4',
//   poster: 'project-videos/voice-verdict-poster.jpg', // optional
//   captions: 'project-videos/voice-verdict-en.vtt' // optional WebVTT
// }],
// Use one or more entries per project. Videos are never autoplayed.
const projectVideos={
 'relic-raiders':[{
  title:'Relic Raiders MVP gameplay',
  src:'project-videos/relic-raiders-web.mp4',
  poster:'project-videos/relic-raiders-poster.jpg'
 }],
 'wrestlequest':[{
  title:'WrestleQuest project introduction',
  src:'project-videos/wrestlequest-intro.mp4',
  mobile:'project-videos/wrestlequest-intro-mobile.mp4',
  poster:'project-videos/wrestlequest-poster.jpg'
 }],
 'sacred-tails':[{
  title:'Sacred Tails project introduction',
  src:'project-videos/sacred-tails-intro.mp4',
  mobile:'project-videos/sacred-tails-intro-mobile.mp4',
  poster:'project-videos/sacred-tails-poster.jpg'
 }],
 'shiba-eternity':[{
  title:'Shiba Eternity project introduction',
  src:'project-videos/shiba-eternity-intro.mp4',
  mobile:'project-videos/shiba-eternity-intro-mobile.mp4',
  poster:'project-videos/shiba-eternity-poster.jpg'
 }]
}

function projectVideoSection(g){
 const videos=(projectVideos[g.slug]||[]).filter(video=>video.src)
 if(!videos.length)return ''
 const anchor='#project/'+g.slug+'/intro-video'
 const heading=g.slug==='relic-raiders'?'Gameplay':'Project introduction'
 return `<section id="intro-video" class="project-videos">
  <h2><a href="${anchor}" aria-label="Link to project videos">#</a> ${heading}</h2>
  ${videos.map(video=>`<figure>
   <video controls playsinline preload="none" aria-label="${escapeCase(video.title||g.title+' project introduction')}" ${video.poster?`poster="${escapeCase(video.poster)}"`:''}>
    ${video.mobile?`<source media="(max-width: 719px)" src="${escapeCase(video.mobile)}" type="video/mp4">`:''}
    <source src="${escapeCase(video.src)}" type="video/mp4">
    ${video.captions?`<track kind="captions" src="${escapeCase(video.captions)}" srclang="${escapeCase(video.language||'en')}" label="${escapeCase(video.captionLabel||'English')}" default>`:''}
    Your browser does not support video playback. <a href="${escapeCase(video.src)}">Open video</a>.
   </video>
   <figcaption>${escapeCase(video.title||g.title+' project introduction')}${video.mobile?` · <a href="${escapeCase(video.src)}" target="_blank" rel="noopener">Original 1080p</a>`:''}</figcaption>
  </figure>`).join('')}
 </section>`
}
