// Add approved client feedback here. Screenshots can live in v3/feedback/.
// Example entry (replace every value with real feedback before uncommenting):
// { name: 'Client name', role: 'Role / company', project: 'Project name',
//   quote: 'Exact approved feedback', image: 'feedback/client-1.png',
//   alt: 'Screenshot of feedback from Client name' }
// quote and image are both optional; provide at least one. Use an approved
// display name or a label such as "Independent client" for private work.
const clientFeedback=[
 {
  name:'Cyril Barrow',role:'Head of Games / Client',platform:'LinkedIn',
  quote:'Mateen impressed me with his Unity and C# skills during his contract work. I saw exceptional problem-solving, debugging abilities, and a strong grasp of technical concepts.',
  image:'feedback/linkedin-cyril.png',alt:'Provided LinkedIn feedback from Cyril Barrow'
 },
 {
  name:'Upwork client',platform:'Upwork',rating:5,project:'Roblox development',
  quote:'Very good, communication was very good',
  image:'feedback/upwork-roblox.png',alt:'Upwork feedback card for the Roblox contract'
 },
 {
  name:'Upwork client',platform:'Upwork',rating:5,
  project:'Unity Developer (C#) - Build 3 Research-Based Mini Games with Telemetry & AI Integration',
  quote:'Working with Mateen was an excellent experience. He is professional, responsive, highly skilled, and delivered high-quality work exactly as requested. Communication was clear throughout the project, and he completed everything before time. I\'m very happy with the results and would definitely recommend him to anyone looking for a reliable and talented freelancer. I look forward to working with him again!',
  image:'feedback/upwork-unity.png',alt:'Upwork rating and feedback for the Unity developer contract'
 }
]

const feedbackText=value=>String(value||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')
function feedbackSection(){
 const entries=clientFeedback.filter(item=>item&&(item.quote||item.image))
 return `<section id="feedback" class="feedback-section">
  <h2><a href="#feedback" aria-label="Link to Client Feedback">#</a> Client Feedback</h2>
  ${entries.length?`<div class="feedback-grid">${entries.map(item=>{
   const name=feedbackText(item.name||'Client')
   const alt=feedbackText(item.alt||'Feedback screenshot from '+(item.name||'client'))
   return `<article class="feedback-card ${item.quote?.length>300?'feedback-wide':''}">
    <div class="feedback-source"><span>${feedbackText(item.platform)}</span>
     ${item.rating?`<span class="feedback-rating" aria-label="${Number(item.rating)} out of 5 stars">${'&#9733;'.repeat(Math.min(5,Math.max(0,Number(item.rating))))}</span>`:''}</div>
    ${item.quote?`<blockquote><p>${feedbackText(item.quote)}</p></blockquote>`:''}
    <div class="feedback-credit"><strong>${name}</strong>
     ${item.role?`<span>${feedbackText(item.role)}</span>`:''}
     ${item.project?`<span>${feedbackText(item.project)}</span>`:''}
    </div>
    ${item.image?`<button class="feedback-preview" type="button" data-feedback-image="${feedbackText(item.image)}" data-feedback-alt="${alt}" aria-label="View feedback attachment from ${name}">
     ${icon('arrow-up-right')} View attachment</button>`:''}</article>`
  }).join('')}</div>`:`<div class="feedback-empty">${icon('messages-square')} <p>Client testimonials will appear here when added.</p></div>`}
  <dialog class="feedback-dialog" aria-label="Client feedback screenshot">
   <button type="button" data-close-feedback aria-label="Close screenshot">${icon('x')}</button>
   <img alt="">
  </dialog>
 </section>`
}
