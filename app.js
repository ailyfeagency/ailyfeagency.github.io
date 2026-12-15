'use strict';
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
function fitGuide(){
 const boundary=$('#services').getBoundingClientRect().top;
 $('#ask').classList.toggle('compact',boundary<innerHeight-20);
}
fitGuide();addEventListener('resize',fitGuide);addEventListener('scroll',fitGuide,{passive:true});
const menu=$('#menu'),nav=$('#nav');
function toggle(open){
 menu.setAttribute('aria-expanded',String(open));
 nav.classList.toggle('open',open);
}
menu.onclick=()=>{
 toggle(!nav.classList.contains('open'));
 if(nav.classList.contains('open'))nav.querySelector('a').focus()
};
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && nav.classList.contains('open')){toggle(false);menu.focus()}
});
document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&e.target!==menu)toggle(false)});
all('dialog').forEach(d=>{
 d.append($('#x').content.cloneNode(true));
 d.querySelector('.x').onclick=()=>d.close();
 d.addEventListener('click',e=>{
  const r=d.getBoundingClientRect();
  if(e.target===d && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()
 });
});
$('#privacyBtn').onclick=()=>$('#privacy').showModal();

const paths=[
 [
 ['Capture the inquiry','Website form','A new lead comes in','“Can your team service two locations next month?” The form collects the request once and checks for an existing contact.'],
 ['Prepare a reply','AI assistant','A draft is ready','AI identifies a multi-site request and drafts a reply asking for location details. It leaves pricing and availability for your team.'],
 ['Review and follow up','Sales team','A rep takes it from here','The rep checks the draft, confirms capacity and sends the reply. A follow-up task appears in the CRM with an owner and due date.']
 ],
 [
 ['Read the invoice','Accounts inbox','A supplier sends a PDF','The system recognizes an invoice, saves it for review and extracts the vendor, date, total and purchase order number.'],
 ['Check the numbers','Matching rules','A mismatch surfaces','The invoice shows $810. The purchase order shows $780. A rule flags the $30 difference and routes it to accounts payable.'],
 ['Resolve the exception','Accounts team','A person checks the charge','The reviewer compares the source documents and requests a correction if needed. No payment goes out through this workflow.']
 ],
 [
 ['Assign a roadmap','New hire record','A coordinator joins','The role selects an approved training checklist, the correct resource library and an assigned mentor.'],
 ['Guide the next step','Training assistant','The right lesson appears','A new coordinator asks how to log a lead. The assistant points to the approved tutorial. The coordinator marks it complete.'],
 ['Notify the mentor','Manager review','A mentor gets the update','The system records completion once, checks who is currently assigned and alerts that mentor. A person decides when the new hire is ready.']
 ]
];
const switches=all('.switch button');
let path=0,stage=0;
function step(n){
 stage=n;
 all('#steps button').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
 const [,who,title,desc]=paths[path][n];
 $('#result').innerHTML='<small>'+who+'</small><h3>'+title+'</h3><p>'+desc+'</p>';
 $('#next').firstChild.textContent=n===2?'Start again ':'Next step ';
}
function choose(n){
 path=n;
 switches.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
 $('#steps').replaceChildren();
 paths[path].forEach(([label],i)=>{
  const b=document.createElement('button');
  b.innerHTML='<span>'+(i+1)+'</span>'+label;
  b.onclick=()=>step(i);
  $('#steps').append(b)
 });
 step(0);
}
switches.forEach((b,i)=>b.onclick=()=>choose(i));
$('#next').onclick=()=>step((stage+1)%3);
choose(0);
const samples=[
 'Hi Sam! A quick reminder that your cut and color is tomorrow at 2 pm. If you need to change your time, just reply here. See you soon!',
 '0–3 sec   Show the finished look in daylight.\n4–9 sec   Demonstrate one pump of styling serum on damp hair.\n10–15 sec   Reveal the result and invite viewers to ask their stylist.',
 '1. Meet your mentor and set a first-week goal.\n2. Walk through a sample customer handoff.\n3. Practice with a teammate and schedule a check-in.'
];
$('#sample').onchange=()=>$('#sampleOut').textContent=samples[$('#sample').selectedIndex];
$('#sample').onchange();

const mail='ailyfeagency@gmail.com',interest=$('#interest'),task=$('#task'),statusLine=$('#status'),hint=statusLine.textContent;
function draft(){
 const subject=interest.value+' — website inquiry';
 const body='Hello AI Lyfe Agency,\n\nI’m interested in '+['exploring AI for my business','an AI audit','AI automation','AI implementation','a branded AI Studio'][interest.selectedIndex]+'.\n\n'+(task.value.trim()||'Could we arrange a conversation about the first steps?')+'\n\nThank you!';
 return {subject,body};
}
function talk(topic){
 if($('#guide').open)$('#guide').close();
 interest.selectedIndex=Math.max(0,[...interest.options].findIndex(o=>o.value===topic));
 statusLine.textContent=hint;
 $('#inquiry').showModal();
}
all('[data-talk]').forEach(b=>b.onclick=()=>talk(b.dataset.talk));
$('#brief').oninput=()=>statusLine.textContent=hint;
function mailLink({subject,body}){
 return 'mailto:'+mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
}
$('#brief').onsubmit=e=>{
 e.preventDefault();
 const {subject,body}=draft();
 statusLine.textContent='If your email app didn’t open, copy the draft and send it to the address below.';
 window.location.href=mailLink({subject,body})
};
$('#copy').onclick=async()=>{
 const {subject,body}=draft(),text='To: '+mail+'\nSubject: '+subject+'\n\n'+body;
 try{
  await navigator.clipboard.writeText(text);
  statusLine.textContent='Draft copied. Paste it into your email app to review and send.'
 }catch{
  const fallback=document.createElement('textarea');fallback.readOnly=true;fallback.rows=6;
  fallback.setAttribute('aria-label','Draft to copy manually');fallback.value=text;
  statusLine.replaceChildren('Select and copy this draft.',fallback);
  fallback.select()
 }
};

const guide=$('#guide'),log=$('#log'),query=$('#query'),welcome=log.firstElementChild.cloneNode(true);
const topics=[
 [/estimate time|calculate|time spent|^hours?$/,'Try typing “15 minutes, 12 times a week” with your own numbers. I’ll estimate how much time that task takes.',['AI audit','Examples']],
 [/price|pricing|cost|budget|quote|how much|fee|expensive/,'Pricing depends on the number of steps, connections and people involved. Tell us how often the task happens and which tools you use so the team can scope a pilot.',['Contact the team','How long?']],
 [/how long|timeline|time frame|duration|weeks|months/,'A single handoff takes less work than a system spanning multiple departments. We’ll check access, test cases and approvals before agreeing on dates.',['Request an audit','Contact the team']],
 [/privacy|data|safe|secure|security|sensitive|confidential/,'This guide matches topics in your browser. It doesn’t send your questions to the agency. Please use general examples only. For a project, we agree on access and human review first.',['What is an audit?','Contact the team']],
 [/studio|marketing|social|content|video|flyer|images?|presentations?/,'A branded AI Studio puts tools for writing, visuals, video and presentations in one workspace. We can adapt its examples and guide for your team.',['See Studio preview','Pricing']],
 [/who (are|leads|is|runs)|about (you|the team)|\bdon\b(?!['’]t)|\bdan\b|founder|human|real person/,'I’m an automated guide using prepared answers. Don Martin leads client relationships and Dan Herlehy leads AI and technology. You can reach the team directly by email.',['Contact the team','Services']],
 [/invoice|billing|receipt|accounts payable/,'A good pilot could read invoice totals and compare them with purchase orders. People handle mismatches and retain payment control.',['View invoices','Request an audit']],
 [/lead|sales|prospect|customer|follow.?up|inbox|e-?mails?|crm/,'Try a lead workflow that creates a CRM record and prepares a reply. A rep checks it before sending. Start with one source of inquiries and measure time to first response.',['View sales leads','Request an audit']],
 [/onboard|mentor|train|hire|employee/,'A role-specific guide can surface the next lesson, record completion and alert a mentor. A useful first measure is how often a new hire needs help finding the right resource.',['View onboarding','Request an audit']],
 [/audit|assess|where.*start|first step|opportunit|priorit|begin|\bready\b/,'An audit follows a task from start to finish. We check volume, delays, errors and access. You get a ranked list of opportunities and a plan for the first pilot.',['Request an audit','Pricing','Examples']],
 [/implement|integrat|connect|software|\bapps?\b|tools?|custom|build|systems?/,'We start with your current tools, check what they can share and build a small pilot. Your team tests it with us before wider rollout and training.',['Examples','How long?','Contact the team']],
 [/automat|repetit|example|manual|saving|save time|busywork|workflow|contact form|schedul|reminder/,'Good first tasks have clear inputs and repeatable steps. Which example is closest to your work?',['Sales leads','Invoices','Onboarding']],
 [/services|what.*do|help|offer|business|\bai\b|^(hi|hey|hello)\b/,'We find opportunities through AI audits, automate recurring work and build custom AI tools. Which would you like to explore?',['AI audit','Automation','AI Studio','Implementation']]
];
function prompts(list){
 $('#prompts').replaceChildren();
 [...new Set([...list,'Contact the team'])].forEach(t=>{
  const b=document.createElement('button');b.textContent=t;b.onclick=()=>answer(t);
  $('#prompts').append(b)
 })
}
function say(s,who=''){
 const p=document.createElement('p');p.textContent=s;p.className=who;log.append(p);log.scrollTop=log.scrollHeight
}
function answer(t){
 const key=t.trim().toLowerCase();if(!key)return;
 const duration=key.match(/^(\d{1,5}(?:\.\d{1,3})?)\s*(?:minutes?|mins?)\b[\s,;x×]+([1-9]\d{0,4}|[1-9]\d?,\d{3})\s*(?:times?\s*)?(?:per |a |each |every |\/)?(week|day|month)[.!?]?$/);
 if(/\d/.test(key)&&/\b(?:minutes?|mins?)\b/.test(key)&&(!duration||Number(duration[1])<=0)){
  say(t,'user');say('Please use just the minutes per task and the number of repetitions, like “1.5 minutes, 12 times a week”. Convert any hours to minutes first.');return;
 }
 if(duration){
  const [,minutes,count,period]=duration;
  const hours=Number(minutes)*Number(count.replace(',',''))/60;
  say(t,'user');say('That task takes about '+(hours<.01?'under 0.01':Number(hours.toFixed(2)))+(Number(hours.toFixed(2))===1?' hour per ':' hours per ')+period+' at the current pace. That’s total time, not guaranteed savings. We can separate repeatable steps from decisions that need a person.');prompts(['Request an audit','Examples']);return;
 }
 if(key==='request an audit'||/^(?:contact|contact us|let.s talk|call me|book a call|schedule a call|contact the team)$|\b(?:talk to|speak to|contact|reach) (?:your team|the team|you|don|dan|a person|a human)\b|\b(?:get in touch|your e-?mail address|book a meeting)\b/.test(key)){
  say(t,'user');say('I’ll open the inquiry form so you can prepare an email. Review it before sending.');
  return talk(key==='request an audit'?'AI audit':'');
 }
 const destination=['view sales leads','view invoices','view onboarding','see studio preview'].indexOf(key);
 if(destination!==-1){
  guide.close();if(destination<3)choose(destination);
  const target=destination===3?$('#studio'):$('#workflow');
  target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView();return;
 }
 say(t,'user');
 const match=topics.find(([pattern])=>pattern.test(key));
 if(match){say(match[1]);prompts(match[2])}
 else {say('I’m limited to agency topics. Try one below, or share a brief description with the team by email.');prompts(['Services','Examples','Pricing'])}
 if(!matchMedia("(pointer:coarse)").matches)query.focus({preventScroll:true});else query.blur()
}
function reset(){
 log.replaceChildren(welcome.cloneNode(true));query.value='';
 prompts(['AI audit','Examples','Estimate time','Pricing'])
}
reset();
$('#reset').onclick=reset;
all('[data-chat]').forEach(b=>b.onclick=()=>{guide.showModal();$('#prompts button').focus({preventScroll:true})});
$('#question').onsubmit=e=>{e.preventDefault();const q=query.value;query.value='';answer(q)};
