'use strict';
const work = window.PROJECTS;
const $ = s => document.querySelector(s);
const svg = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const arrow = svg('out');
const play = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m8 5 12 7-12 7z"/></svg>';
const code = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/></svg>';
const esc = value => String(value).replace(/[&<>"']/g, char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const external = (url,label,icon=arrow,klass='card-action') => '<a class="'+klass+'" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+icon+'<span>'+esc(label)+'</span></a>';
const categories = [['all','All'],['fullstack','Full Stack'],['aiml','AI / ML'],['rag','RAG'],['networking','Networking'],['extensions','Browser Extensions']];
const filterBar = $('#filters');

categories.forEach(([id,label])=>{
  const button=document.createElement('button');
  button.className='filter';button.dataset.filter=id;
  button.setAttribute('aria-pressed',String(id==='all'));
  const count=id==='all'?work.length:work.filter(p=>p.filters.includes(id)).length;
  button.innerHTML=esc(label)+' <span>'+count+'</span>';
  filterBar.append(button);
  button.onclick=()=>setFilter(id);
});
const grid=$('#projects');
work.forEach((item,index)=>{
 const node=document.createElement('article');
 node.className='project-card'+(!item.release?' prototype':'');
 node.dataset.id=item.id;node.dataset.filters=item.filters.join(' ');
 const tags=item.stack.map(t=>'<li>'+esc(t)+'</li>').join('');
 const feature=item.highlights.map(t=>'<li>'+esc(t)+'</li>').join('');
 const hasVideo=Boolean(item.demoVideo);
 node.innerHTML='<button class="project-image" data-case="'+esc(item.id)+'" aria-haspopup="dialog" aria-label="View '+esc(item.name)+' case study"><img src="'+esc(item.preview)+'" alt="'+esc(item.previewLabel)+' of '+esc(item.name)+'" width="1440" height="900" loading="lazy"><span class="project-status'+(!item.release?' experimental':'')+'"><i></i>'+esc(item.status)+'</span><span class="image-action">Case study '+arrow+'</span></button>'+
 '<div class="card-content"><small class="project-category">'+esc(item.category)+'</small><h3><button data-case="'+esc(item.id)+'" aria-haspopup="dialog">'+esc(item.name)+'</button></h3><p>'+esc(item.summary)+'</p><ul class="highlights">'+feature+'</ul><ul class="tech-tags" aria-label="Technologies">'+tags+'</ul>'+
 '<div class="card-actions">'+external(item.repo,'Code',code)+(item.live?external(item.live,item.liveLabel):'')+'<button class="card-action demo-action" data-demo="'+esc(item.id)+'" aria-haspopup="dialog">'+play+'<span>'+(hasVideo?'Demo · '+esc(item.videoDuration):'Walkthrough')+'</span></button></div></div>';
 grid.append(node);
});
function setFilter(id){
 filterBar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===id)));
 let n=0;
 grid.querySelectorAll('.project-card').forEach(card=>{
   const match=id==='all'||card.dataset.filters.split(' ').includes(id);
   card.hidden=!match;
   if(match)n++;
 });
 $('#result-count').textContent=n+' '+(n===1?'project':'projects');
}
setFilter('all');
const caseDialog=$('#case-dialog'), demoDialog=$('#demo-dialog');
let returningFocus=null;
let currentDemo=null, step=0;
function openDialog(dialog,trigger){
 returningFocus=trigger;
 const key=dialog.id==='case-dialog'?'case':'demo';
 const id=trigger.dataset.case||trigger.dataset.demo;
 dialog.dataset.link='#'+key+'/'+id;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function closeDialog(dialog){
 if(dialog.open)dialog.close();
}
function renderCase(item,trigger){
 const tags=item.stack.map(t=>'<li>'+esc(t)+'</li>').join('');
 const arch=item.architecture.map((t,i)=>'<li><span>'+esc(t)+'</span>'+(i<item.architecture.length-1?'<span class="arch-next" aria-hidden="true">→</span>':'')+'</li>').join('');
 $('#case-body').innerHTML='<img class="case-cover" src="'+esc(item.preview)+'" alt="'+esc(item.previewLabel)+'"><div class="case-content"><small>'+esc(item.category)+'</small><h3 id="case-title">'+esc(item.name)+'</h3><p class="case-lead">'+esc(item.summary)+'</p><ul class="tech-tags">'+tags+'</ul><section class="case-section"><h4>The challenge</h4><p>'+esc(item.challenge)+'</p></section><section class="case-section"><h4>Engineering approach</h4><p>'+esc(item.design)+'</p><ol class="architecture" aria-label="Architecture flow">'+arch+'</ol></section><section class="case-section"><h4>Outcome &amp; scope</h4><p>'+esc(item.outcome)+'</p><p class="case-caveat">'+esc(item.caveat)+'</p></section><div class="card-actions">'+external(item.repo,'Source code',code)+(item.live?external(item.live,item.liveLabel):'')+(item.releaseUrl?external(item.releaseUrl,'GitHub release'):'')+'<button class="card-action demo-action" data-demo="'+esc(item.id)+'">'+play+'<span>'+(item.demoVideo?'Demo video':'Walkthrough')+'</span></button></div></div>';
 openDialog(caseDialog,trigger);
}
function walkthrough(){
 const slides=currentDemo.walkthrough||[];
 const slide=slides[step];
 $('#demo-body video')?.pause();
 const body=$('#demo-body');
 if(!slide)return;
 body.innerHTML='<div class="demo-intro"><small>Screenshot walkthrough</small><h3 id="demo-title">'+esc(currentDemo.name)+'</h3><p>Explore the interface step by step.</p></div><figure class="walk-image"><img src="'+esc(slide.image)+'" alt="'+esc(slide.title)+'" width="1440" height="900"><figcaption><strong>'+esc(slide.title)+'</strong><p>'+esc(slide.caption)+'</p></figcaption></figure><div class="walk-controls"><button class="card-action" id="prev-slide" '+(step===0?'disabled':'')+'>← Previous</button><span role="status">'+(step+1)+' / '+slides.length+'</span><button class="card-action" id="next-slide" '+(step===slides.length-1?'disabled':'')+'>Next →</button></div><div class="demo-links">'+(currentDemo.live?external(currentDemo.live,currentDemo.liveLabel):'')+external(currentDemo.repo,'Source code',code)+'</div>';
 $('#prev-slide').onclick=()=>{step--;walkthrough();(step===0?$('#next-slide'):$('#prev-slide')).focus()};
 const back=document.createElement('button');
 back.className='card-action'; back.textContent='Back to video';
 back.onclick=()=>{ renderDemo(currentDemo,returningFocus); $('#demo-body video').focus() };
 body.querySelector('.demo-links').prepend(back);
 $('#next-slide').onclick=()=>{step++;walkthrough();(step===slides.length-1?$('#prev-slide'):$('#next-slide')).focus()};
}
function renderDemo(item,trigger){
 const originalTrigger=caseDialog.open?returningFocus:trigger;
 if(caseDialog.open)caseDialog.close();
 currentDemo=item;step=0;
 if(item.demoVideo){
  const kind=item.videoKind==='recording'?'Recorded walkthrough':item.videoKind==='screenshots'?'Screenshot-based video':'Project demo';
  const duration=item.videoDuration?' · '+esc(item.videoDuration):'';
  $('#demo-body').innerHTML='<div class="demo-intro"><small>'+esc(kind)+duration+'</small><h3 id="demo-title">'+esc(item.name)+'</h3></div><video controls muted playsinline preload="metadata" aria-label="'+esc(item.name)+' demo video" poster="'+esc(item.preview)+'" src="'+esc(item.demoVideo)+'"></video><p class="video-help" role="status">'+(item.videoKind==='screenshots'?'A short, silent walkthrough of project screens. ':'')+'Muted by default. Use the volume control for sound.</p><div class="demo-links"><button class="card-action" id="show-walk">Screenshot walkthrough</button>'+(item.live?external(item.live,item.liveLabel):'')+external(item.repo,'Source code',code)+(item.releaseUrl?external(item.releaseUrl,'GitHub release'):'')+'</div>';
  const video=$('#demo-body video');
  video.defaultMuted=video.muted=true;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
    video.play().catch(()=>{ /* Native play remains available when autoplay is blocked. */ });
  }
  $('#show-walk').onclick=()=>{walkthrough();const heading=$('#demo-title');heading.tabIndex=-1;heading.focus()};
  $('#demo-body video').addEventListener('error',()=>{
   const help=$('.video-help');
   if(help)help.textContent='The video could not be loaded. Use the screenshot walkthrough to explore the project instead.';
  },{once:true});
 } else walkthrough();
 openDialog(demoDialog,originalTrigger);
}
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-case],[data-demo]');
 if(!trigger)return;
 const item=work.find(p=>p.id===(trigger.dataset.case||trigger.dataset.demo));
 if(!item)return;
 trigger.dataset.case?renderCase(item,trigger):renderDemo(item,trigger);
});
$('#close').onclick=()=>closeDialog(caseDialog);
$('#close-demo').onclick=()=>closeDialog(demoDialog);
for(const d of [caseDialog,demoDialog]){
 d.addEventListener('click',e=>{if(e.target===d)closeDialog(d)});
 d.addEventListener('close',()=>{
   if(d.open)return;
   d.querySelectorAll('video').forEach(v=>v.pause());
   if(d===demoDialog)$('#demo-body').replaceChildren();
   if(!caseDialog.open&&!demoDialog.open && returningFocus?.isConnected)returningFocus.focus();
 });
}
demoDialog.addEventListener('keydown',e=>{
 if(!currentDemo||!$('#next-slide'))return;
 if(e.key==='ArrowRight'&&!$('#next-slide').disabled){e.preventDefault();$('#next-slide').click()}
 if(e.key==='ArrowLeft'&&!$('#prev-slide').disabled){e.preventDefault();$('#prev-slide').click()}
});
document.querySelectorAll('.profiles a').forEach(a=>{a.innerHTML+=arrow;a.target='_blank';a.rel='noopener noreferrer'});
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',String(open))}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('#nav').classList.contains('open')){menu(false);$('#menu').focus()}});
$('#copy').onclick=async()=>{
 const status=$('.email small'),email=$('.email a').getAttribute('href').replace('mailto:','');
 try{await navigator.clipboard.writeText(email);status.textContent='Copied'}
 catch{const range=document.createRange();range.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(range);status.textContent='Email selected — copy manually'}
 setTimeout(()=>status.textContent='',3200);
};
const root=document.documentElement,motion=$('#motion'),preference=matchMedia('(prefers-reduced-motion: reduce)');
function pause(value){
 root.classList.toggle('paused',value);
 motion.title=value?'Play animation':'Pause animation';motion.setAttribute('aria-label',motion.title);motion.setAttribute('aria-pressed',String(value));
 motion.querySelector('path').setAttribute('d',value?'M7 4l12 8-12 8Z':'M8 5v14M16 5v14');
}
pause(preference.matches);preference.addEventListener('change',e=>pause(e.matches));motion.onclick=()=>pause(!root.classList.contains('paused'));
function progress(){root.style.setProperty('--progress',100*scrollY/Math.max(1,root.scrollHeight-innerHeight)+'%')}
let pending=false;
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{progress();pending=false})}},{passive:true});
addEventListener('resize',progress);progress();
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!root.classList.contains('paused')){$('.ambient').style.setProperty('--x',e.clientX+'px');$('.ambient').style.setProperty('--y',e.clientY+'px')}},{passive:true});

// Share the active view without mutating navigation history while browsing.
for (const dialog of [caseDialog,demoDialog]) {
 const share=document.createElement('button');
 share.className='share'; share.textContent='Copy link';
 share.setAttribute('aria-live','polite');
 dialog.querySelector('.dialog-bar').children[0].after(share);
 share.onclick=async()=>{
  const url=new URL(location.href);
  url.hash=dialog.dataset.link;
  try {
   await navigator.clipboard.writeText(url.href);
   share.textContent='Copied';
   setTimeout(()=>share.textContent='Copy link',2000);
  } catch { window.prompt('Copy this project link',url.href) }
 };
 dialog.addEventListener('close',()=>{
  if(!dialog.open && location.hash===dialog.dataset.link) history.replaceState(null,'','#work');
 });
}
function visitProject(){
 const [,kind,id]=location.hash.match(/^#(demo|case)\/([a-z-]+)$/)||[];
 const item=work.find(p=>p.id===id);
 if(!item)return;
 setFilter('all');
 const trigger=grid.querySelector('[data-'+kind+'="'+id+'"]');
 trigger.closest('article').scrollIntoView({block:'center',behavior:'instant'});
 if(kind==='case') {closeDialog(demoDialog); renderCase(item,trigger)}
 else renderDemo(item,trigger);
}
addEventListener('hashchange',visitProject);
visitProject();
