/* IAW SCORM 1.2 feasibility adapter. Administrative metadata only. */
(function(w){
'use strict';
const STAGES=["start","s1","s2","s3","s4","s4-give","s4-receive","s4-use","bridge","prepare-practice","prepare-give","prepare-receive","organise-practice","s5","weekly-review","period-review","purposeful-practice","continued-practice","final-review","next-development"],POS='iaw.make-feedback-useful.last-stage.v1',KEYS=['iaw.make-feedback-useful.prototype.v1',POS,'iaw.make-feedback-useful.textfirst-notes.v0.9'];
function locate(start){let x=start;for(let i=0;x&&i<32;i++){try{if(x.API&&typeof x.API.LMSInitialize==='function')return x.API;if(!x.parent||x.parent===x)break;x=x.parent;}catch(e){break;}}return null;}
let api=locate(w);if(!api){try{api=locate(w.opener);}catch(e){}}
let active=false,finished=false,issue='',status='',mode='',learner='',resume='',lastStage='',durable=false,backend=null;const mem=new Map();
const yes=v=>v===true||String(v).toLowerCase()==='true';
function call(name,...args){try{return api[name](...args);}catch(e){issue='LMS communication failed.';return null;}}
function read(k){if(!active)return '';const v=call('LMSGetValue',k);return typeof v==='string'?v:'';}
function set(k,v){if(!active||finished)return false;const allowed=(k==='cmi.core.lesson_location'&&STAGES.includes(v))||(k==='cmi.core.lesson_status'&&['incomplete','completed'].includes(v))||(k==='cmi.core.exit'&&v==='suspend');if(!allowed)return false;const ok=yes(call('LMSSetValue',k,v));if(!ok)issue='LMS did not accept an administrative update.';return ok;}
function commit(){if(!active||finished)return false;const ok=yes(call('LMSCommit',''));if(!ok)issue='LMS could not confirm saving administrative progress.';return ok;}
if(api){active=yes(call('LMSInitialize',''));if(!active)issue='LMS session could not be initialised.';}else issue='No SCORM 1.2 LMS interface was detected.';
if(active){mode=read('cmi.core.lesson_mode');learner=read('cmi.core.student_id').trim();status=read('cmi.core.lesson_status');const loc=read('cmi.core.lesson_location');if(STAGES.includes(loc))resume=loc;}
const normal=active&&(!mode||mode==='normal');
const prefix='iaw.scorm12.feedback.v1:'+encodeURIComponent(learner)+':';
if(normal&&learner){try{backend=w.localStorage;const probe=prefix+'probe';backend.setItem(probe,'1');backend.removeItem(probe);durable=true;}catch(e){backend=null;}}
const storage={
 getItem(k){if(!KEYS.includes(k))return null;if(k===POS&&resume&&!lastStage)return resume;try{if(backend){const v=backend.getItem(prefix+k);if(v!==null)mem.set(k,v);return v;}}catch(e){backend=null;durable=false;render();}return mem.has(k)?mem.get(k):null;},
 setItem(k,v){if(!KEYS.includes(k))throw Error('Unsupported local key');v=String(v);mem.set(k,v);if(backend){try{backend.setItem(prefix+k,v);}catch(e){backend=null;durable=false;render();}}if(k===POS&&STAGES.includes(v))lastStage=v;},
 removeItem(k){if(!KEYS.includes(k))return;mem.delete(k);if(backend){try{backend.removeItem(prefix+k);}catch(e){backend=null;durable=false;render();}}}
};
function render(){const doc=w.document;if(!doc)return;const b=doc.getElementById('iaw-lms-status');if(b)b.textContent=(normal?'LMS delivery trial. Only administrative status and journey position are sent to the LMS. ':'LMS reporting inactive. ')+(durable?'Private notes stay in this browser under your LMS learner identifier. Export a backup before changing devices. ':'Private notes are temporary in this session. Export a backup before leaving. ')+(issue?issue+' ':'')+(['completed','passed'].includes(status)?'Administrative completion recorded.':'');const button=doc.getElementById('iaw-lms-complete');if(button)button.disabled=!normal||finished||['completed','passed'].includes(status);}
function start(){if(normal&&['','not attempted','browsed'].includes(status)){if(set('cmi.core.lesson_status','incomplete')&&commit())status='incomplete';}render();}
function position(stage){if(!STAGES.includes(stage)||!normal||finished)return false;lastStage=stage;const ok=set('cmi.core.lesson_location',stage);const saved=ok&&commit();render();return saved;}
function complete(){if(!normal||finished||lastStage!=='next-development')return false;if(['completed','passed'].includes(status))return true;const ok=set('cmi.core.lesson_status','completed')&&commit();if(ok)status='completed';render();return ok;}
function close(){if(!active||finished)return;if(normal){set('cmi.core.exit','suspend');commit();}call('LMSFinish','');finished=true;render();}
w.IAW_SCORM={storage,resumeStage:resume,position,complete,close,start,render,get status(){return status;},get durable(){return durable;}};
start();
if(w.document){w.document.addEventListener('DOMContentLoaded',()=>{render();const b=w.document.getElementById('iaw-lms-complete');if(b)b.addEventListener('click',()=>{if(w.confirm('Confirm that you have undertaken your final development review and decided what to do next. This records administrative completion, not competence.'))complete();});});}
if(w.addEventListener)w.addEventListener('pagehide',e=>{if(!e.persisted)close();else if(normal)commit();});
})(window);