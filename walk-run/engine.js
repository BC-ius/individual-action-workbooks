(()=>{'use strict';
const C=window.FeedbackJourney;
if(!C){document.getElementById('app').innerHTML='<p>The journey content could not be loaded. Please refresh.</p>';return;}
const KEY='iaw.walk-run.make-feedback-useful.v1';
const blank=()=>({version:1,stage:'walk-start',focus:'notice',notes:{},reflections:{},attempts:[],runFocus:'repeat',nextChoice:'',jobAidReturn:'walk-prepare',crawl:null,updated:null});
let state=blank(),saveTimer=null;
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeParse=s=>{try{return JSON.parse(s)}catch(e){return null}};
function persist(){state.updated=new Date().toISOString();try{localStorage.setItem(KEY,JSON.stringify(state));$('#save-status').textContent='Saved on this device';}catch(e){$('#save-status').textContent='Could not save — export a backup';}}
function scheduleSave(){ $('#save-status').textContent='Saving…';clearTimeout(saveTimer);saveTimer=setTimeout(persist,250);}
function restore(){const s=safeParse(localStorage.getItem(KEY)||'');if(s&&s.version===1){state={...blank(),...s,notes:{...(s.notes||{})},reflections:{...(s.reflections||{})},attempts:Array.isArray(s.attempts)?s.attempts:[]};}if(!state.crawl||(!state.crawl.focus&&!state.crawl.value&&!state.crawl.workplace)){const prior=safeParse(localStorage.getItem('iaw.make-feedback-useful.prototype.v1')||'');const notes=safeParse(localStorage.getItem('iaw.make-feedback-useful.textfirst-notes.v0.9')||'');const f=prior?.fields||{};const imported={focus:notes?.['personal-focus']||f.focus||'',value:notes?.['personal-value']||'',workplace:notes?.['workplace-observation']||'',importedAt:new Date().toISOString()};if(imported.focus||imported.value||imported.workplace){state.crawl=imported;persist();}}}
function setStage(stage){state.stage=stage;persist();render();window.scrollTo({top:0,behavior:'smooth'});}
function nav(stage,label,secondary=false){return '<button class="'+(secondary?'secondary':'primary')+'" data-stage="'+esc(stage)+'">'+esc(label)+'</button>';}
function buttons(back,next,nextLabel='Continue'){return '<div class="actions">'+(back?nav(back,'Back',true):'')+(next?nav(next,nextLabel):'')+'</div>';}
function field(key,label,placeholder='A few words are enough…',value){const v=value!==undefined?value:state.notes[key]||'';return '<label class="field"><span>'+esc(label)+'</span><textarea data-note="'+esc(key)+'" rows="3" placeholder="'+esc(placeholder)+'">'+esc(v)+'</textarea></label>';}
function reflection(key,questions){return '<section class="reflect"><h3>Pause and reflect</h3><p class="muted">Think through the questions that fit. You do not need to answer each one.</p><ul>'+questions.map(q=>'<li>'+esc(q)+'</li>').join('')+'</ul>'+field(key,'What do you want to remember or try next?')+'</section>';}
function details(title,body){return '<details><summary>'+esc(title)+'</summary>'+body+'</details>';}
function shell(tag,title,lead,body,back,next,label){return '<div class="eyebrow">'+esc(tag)+'</div><h2>'+esc(title)+'</h2><p class="lead">'+esc(lead)+'</p>'+body+buttons(back,next,label);}
function cards(items){return '<div class="cards">'+items.map(x=>'<article class="card"><h3>'+esc(x.title)+'</h3><p>'+esc(x.detail)+'</p></article>').join('')+'</div>';}
function render(){
const stage=state.stage;let html='';
if(stage==='walk-start')html=shell('Walk · build your ability','Start using feedback in your own work',C.walk.purpose,
'<div class="callout"><strong>Carry forward your reason for developing</strong><p>'+esc(C.reasonPrompt)+'</p>'+(state.crawl&&(state.crawl.focus||state.crawl.value||state.crawl.workplace)?'<p><strong>Your earlier focus:</strong> '+esc(state.crawl.focus||'Not recorded')+'</p><p><strong>Why it matters:</strong> '+esc(state.crawl.value||'Not recorded')+'</p><p><strong>Situation you identified:</strong> '+esc(state.crawl.workplace||'Not recorded')+'</p>':'<p>Your earlier notes are not available in this browser. You can revisit the earlier part of the guide if you want to check your original focus.</p><p><a href="../index.html#s3">Return to the earlier part of the guide</a></p>')+'<p>'+esc(C.intro)+'</p></div><p>'+esc(C.walk.transition)+'</p>'+details('What if I cannot practise straight away?','<p>Think through a real situation, observe how feedback is handled around you or prepare for an opportunity that is likely to arise. Do not invent a conversation or create unnecessary risk. If no suitable opportunity appears, wait for one.</p>'),null,'walk-focus','Choose a starting focus');
else if(stage==='walk-focus')html=shell('Walk · choose your focus',C.walk.focus.title,C.walk.focus.task,
'<div class="option-list">'+C.walk.focus.options.map(o=>'<label class="option"><input type="radio" name="focus" value="'+esc(o.id)+'" '+(state.focus===o.id?'checked':'')+'><span><strong>'+esc(o.title)+'</strong><small>'+esc(o.detail)+'</small></span></label>').join('')+'</div>'+field('walk-focus-note','Optional note — why this focus matters to you'), 'walk-start','walk-opportunity','Continue');
else if(stage==='walk-opportunity')html=shell('Walk · find an opportunity',C.walk.opportunity.title,C.walk.opportunity.task,
'<ol class="question-list">'+C.walk.opportunity.prompts.map(q=>'<li>'+esc(q)+'</li>').join('')+'</ol>'+details('Examples and further guidance','<p>'+esc(C.walk.opportunity.support)+'</p>')+field('opportunity-note','Optional note — an opportunity or situation to look out for'),
'walk-focus','walk-prepare','Prepare');
else if(stage==='walk-prepare')html=shell('Walk · prepare',C.walk.prepare.title,C.walk.prepare.task,
'<div class="two-col"><section class="card"><h3>If you are giving feedback</h3><ol>'+C.walk.prepare.giving.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></section><section class="card"><h3>If you are receiving feedback</h3><ol>'+C.walk.prepare.receiving.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></section></div>'+details('If you are seeking another perspective','<p>'+esc(C.walk.prepare.seeking)+'</p>')+details('Quick reminder: the Feedback Job Aid','<p>Use the <button class="text-button" data-stage="job-aid">Feedback Job Aid</button> when it helps. You do not need to follow a script mechanically.</p>')+field('prepare-note','Optional note — what, if anything, do you want to prepare?'),
'walk-opportunity','walk-apply','I am ready to apply');
else if(stage==='walk-apply')html=shell('Walk · real-work application',C.walk.apply.title,C.walk.apply.task,
'<div class="callout"><strong>Now put the guide down.</strong><p>Use the relevant approach in a genuine workplace situation. Your application may be brief and may not involve a formal conversation.</p></div><ul>'+C.walk.apply.guidance.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+details('When should I return?','<p>'+esc(C.walk.apply.returnCue)+'</p>')+field('walk-apply-cue','Optional return cue — when might you review what happened?'),
'walk-prepare','walk-reflect','Return after the situation');
else if(stage==='walk-reflect')html=shell('Walk · learn from the attempt',C.walk.reflect.title,C.walk.reflect.task,
'<div class="callout"><p>'+esc(C.walk.reflect.noOpportunity)+'</p></div>'+reflection('walk-reflection',C.walk.reflect.questions)+field('walk-next-focus','What one thing will you keep or adjust next time?'),
'walk-apply','run-start','Continue into Run');
else if(stage==='run-start')html=shell('Run · normal work',C.run.title,C.run.purpose,
'<div class="callout"><strong>Walk and Run are connected.</strong><p>'+esc(C.walk.handoff)+'</p></div><p>In Run, use feedback selectively as part of normal work. You can continue improving the same aspect while broadening your experience.</p><div class="cycle">'+C.run.loop.map((x,i)=>'<span>'+esc(x)+'</span>'+(i<C.run.loop.length-1?'<b>→</b>':'')).join('')+'</div>'+field('run-focus-note','Optional note — what would you like to become more consistent at?'),
'walk-reflect','run-guidance','Continue');
else if(stage==='run-guidance')html=shell('Run · develop your judgement','Build consistency and adapt',C.run.cycleTask,
'<div class="guidance-list">'+C.run.guidance.map(g=>'<article><h3>'+esc(g.title)+'</h3><p>'+esc(g.text)+'</p></article>').join('')+'</div>'+details('Feedback Job Aid','<p>Open the <button class="text-button" data-stage="job-aid">Feedback Job Aid</button> for a short point-of-work reminder.</p>')+field('run-cue','Optional note — what genuine situations might help you broaden your experience?'),
'run-start','run-apply','Apply in normal work');
else if(stage==='run-apply')html=shell('Run · real-work application',C.run.application.title,C.run.application.task,
'<ol class="question-list">'+C.run.application.steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><div class="callout"><strong>Return when you have a useful pattern to review.</strong><p>'+esc(C.run.application.return)+'</p></div>'+field('run-application-cue','Optional note — when might you review your experience?'),
'run-guidance','run-review','I have experience to review');
else if(stage==='run-review')html=shell('Run · review across experience','What is becoming more consistent?',C.run.evaluation.task,
'<div class="callout"><p>'+esc(C.run.evaluation.caution)+'</p></div>'+reflection('run-review-note',C.run.reviewQuestions)+field('run-evidence-note','Optional note — one or two examples that support your judgement'),
'run-guidance','run-evaluation','Continue');
else if(stage==='run-evaluation')html=shell('Run · recognise development',C.run.evaluation.title,C.run.evaluation.task,
'<p>Look for examples such as these. They are possibilities, not a checklist or a score.</p><ul>'+C.run.evidence.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><div class="callout"><strong>Keep the evidence proportionate.</strong><p>'+esc(C.run.evaluation.caution)+'</p></div>'+field('development-conclusion','What, if anything, has changed in how you use feedback?')+field('development-evidence','What real-work examples support that conclusion?'),
'run-review','run-next','Decide what would help now');
else if(stage==='run-next')html=shell('Run · next steps',C.run.next.title,'Choose the response that fits your current need. Further deliberate development is not compulsory.',
'<div class="option-list">'+C.run.next.options.map((x,i)=>'<label class="option"><input type="radio" name="next-choice" value="'+i+'" '+(String(i)===state.nextChoice?'checked':'')+'><span>'+esc(x)+'</span></label>').join('')+'</div>'+field('next-step-note','Optional note — what will you do next?'),
'run-evaluation','complete','Finish');
else if(stage==='job-aid')html=shell('Point-of-work reference',C.jobAid.title,'Use this before, during if practical, or shortly after a feedback situation.',
'<div class="two-col"><section class="card"><h3>If you are thinking about giving feedback</h3>'+C.jobAid.giving.map(x=>'<p><strong>'+esc(x.heading)+'</strong><br>'+esc(x.text)+'</p>').join('')+'</section><section class="card"><h3>If you are receiving feedback</h3>'+C.jobAid.receiving.map(x=>'<p><strong>'+esc(x.heading)+'</strong><br>'+esc(x.text)+'</p>').join('')+'</section></div><div class="callout"><strong>Seeking feedback deliberately</strong><p>'+esc(C.jobAid.seeking)+'</p></div><p><strong>After a feedback situation that mattered:</strong> What happened? What did I learn? What will I keep or change next time?</p>'+buttons(null,null),
null,null);
else if(stage==='complete')html=shell('Your development summary','Your next useful step', 'The purpose is not to finish a guide; it is to recognise what you can now do and decide what would be useful next.',
'<div class="callout"><p><strong>Your chosen focus:</strong> '+esc(C.walk.focus.options.find(x=>x.id===state.focus)?.title||'Not recorded')+'</p><p><strong>Your next direction:</strong> '+esc(C.run.next.options[Number(state.nextChoice)]||'Not selected')+'</p></div><p>You can continue using feedback in normal work. Return to this guide if your needs change or you want to strengthen another aspect.</p>'+field('final-summary','Optional personal summary — what do you want to remember?')+'<div class="actions">'+nav('run-start','Review Run',true)+nav('data','Save or export my work')+'</div>',
'run-next','data','Save my work');
else if(stage==='data')html=dataView();
$('#main').innerHTML=html;$('#main').focus({preventScroll:true});updateNav();
}
function updateNav(){
document.querySelectorAll('[data-stage]').forEach(b=>{if(b.dataset.stage===state.stage)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');b.addEventListener('click',()=>{if(b.dataset.stage==='job-aid')state.jobAidReturn=state.stage;setStage(b.dataset.stage);});});
document.querySelectorAll('[data-note]').forEach(el=>{el.addEventListener('input',()=>{state.notes[el.dataset.note]=el.value;scheduleSave();});});
document.querySelectorAll('input[name="focus"]').forEach(el=>el.addEventListener('change',()=>{state.focus=el.value;persist();}));
document.querySelectorAll('input[name="next-choice"]').forEach(el=>el.addEventListener('change',()=>{state.nextChoice=el.value;persist();}));
}
function dataView(){return '<div class="eyebrow">Your information</div><h2>Save and manage your work</h2><p>Your notes are stored in this browser on this device. They are not sent to a server. You control what you retain and share.</p><div class="actions"><button id="export" class="primary">Export backup (.json)</button><label class="import-button">Import backup<input id="import" type="file" accept=".json,application/json" hidden></label><button id="print" class="secondary">Print / save as PDF</button><button id="clear" class="danger">Clear saved work</button></div><p class="muted small">Export a backup before changing device or browser. Import replaces the current saved work after confirmation.</p><div class="actions">'+nav('complete','Back to summary',true)+'</div>';}
function download(name,data,type){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([data],{type}));a.href=u;a.download=name;a.click();URL.revokeObjectURL(u);}
function bindData(){const e=$('#export');if(e)e.onclick=()=>download('make-feedback-useful-backup.json',JSON.stringify(state,null,2),'application/json');const p=$('#print');if(p)p.onclick=()=>window.print();const c=$('#clear');if(c)c.onclick=()=>{if(confirm('Clear the saved work for this digital guide on this device?')){localStorage.removeItem(KEY);state=blank();setStage('walk-start');}};const i=$('#import');if(i)i.onchange=async ev=>{const f=ev.target.files?.[0];if(!f)return;const s=safeParse(await f.text());if(!s||s.version!==1||!s.notes){alert('This file is not a recognised backup for this guide.');return;}if(confirm('Import this backup and replace the work currently saved in this browser?')){state={...blank(),...s};persist();render();}ev.target.value='';};}
const oldRender=render;render=function(){oldRender();bindData();};
restore();render();
})();