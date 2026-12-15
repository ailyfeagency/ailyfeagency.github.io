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
 ],
 [
 ['Read the ticket','Support inbox','A delivery is late','A customer wants to know why a parcel hasn’t arrived. The system identifies an order reference and checks for an open ticket.'],
 ['Find the right policy','Support assistant','The tracking link has expired','The assistant pulls the current delivery policy and drafts a reply. It flags the missing tracking update so nobody has to guess a delivery date.'],
 ['Handle the exception','Service desk','A teammate takes over','The agent checks with the carrier and reviews the message before sending it. The customer’s next reply stays with the same ticket.']
 ],
 [
 ['Capture preferences','Booking request','A client needs a new time','A client asks to move a Tuesday appointment to Friday afternoon. The assistant identifies the day, time range and service.'],
 ['Compare calendars','Availability check','Two times fit','The workflow checks service length, staff availability and the travel buffer. It prepares two options without moving the original appointment.'],
 ['Confirm the change','Scheduling team','The client picks a slot','A coordinator confirms the choice, checks availability again and updates the calendar. Only then does the reminder schedule change.']
 ],
 [
 ['Collect updates','Weekly reporting','Three lists come together','Every Friday the workflow combines open orders, overdue tasks and support requests into a draft operations report.'],
 ['Flag changes','Reporting assistant','A pattern needs attention','Four overdue jobs have the same missing part. The assistant groups them together and links each observation to a source record.'],
 ['Check and circulate','Operations lead','A manager adds context','A manager verifies the figures, adds the expected shipment date and assigns a follow-up. The approved summary goes to the team.']
 ]
];
const nodeSymbols={"mail":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 5h18v14H3zM3 5l9 8 9-8\"/></svg>","people":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M16 20v-2a6 6 0 0 0-12 0v2M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM16 12l2 2 4-5\"/></svg>","file":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 3h10l4 4v14H5zM9 11h6M9 15h5M14 3v5h5\"/></svg>","cal":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 5h18v16H3zM7 3v4M17 3v4M3 10h18M9 15l2 2 4-4\"/></svg>","bot":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 7h16v13H4zM12 7V3M10 3h4M9 12v1M15 12v1M10 16h4M2 12v3M22 12v3\"/></svg>","list":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M10 6h11M10 12h11M10 18h11M3 5l2 2 2-3M3 11l2 2 2-3M3 17l2 2 2-3\"/></svg>","audit":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6M7 11l2-2 2 2 2-3\"/></svg>","chat":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M21 11a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11ZM8 11h.1M12 11h.1M16 11h.1\"/></svg>","send":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m3 3 18 9-18 9 3-9zM6 12h14\"/></svg>","build":"<svg class=\"i\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5\"/></svg>"};
const routes=[['mail','bot','people'],['file','audit','people'],['list','bot','people'],['chat','audit','people'],['mail','cal','people'],['build','audit','send']];
const switches=all('.switch button');
let path=0,stage=0;
function step(n){
 stage=n;
 all('.route span').forEach((el,i)=>{
  el.classList.toggle('lit',i<=n);
  el.classList.toggle('now',i===n);
 });
 all('#steps button').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)));
 const [,who,title,desc]=paths[path][n];
 $('#result').innerHTML='<small>'+who+'</small><h3>'+title+'</h3><p>'+desc+'</p>';
 $('#next').firstChild.textContent=n===2?'Start again ':'Next step ';
}
function choose(n){
 path=n;
 $('.route').innerHTML=routes[n].map(key=>'<span>'+nodeSymbols[key]+'</span>').join('');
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
// Visitors choose the format. Changing formats always pauses playback.
const formats=all('.formats button'), pieces=all('.piece');
const captions=[
 ['Open house invitation','Warm window light puts the morning spread at the center of an invitation.'],
 ['Social video · 9 sec','A dusting of sugar on fresh berry tarts makes a short, silent clip for a social feed.'],
 ['Background music · 30 sec','An upbeat acoustic track for the bakery’s event reel.'],
 ['Brand concept','A maple leaf and a stalk of wheat give the bakery a mark for bags, menus and signs.']
];
let currentFormat=0;
function feature(n){
 currentFormat=(n+formats.length)%formats.length;
 formats.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===currentFormat)));
 pieces.forEach((piece,i)=>{
  piece.hidden=i!==currentFormat;
  if(piece.hidden)piece.querySelectorAll('audio').forEach(media=>media.pause());
  if(piece.hidden&&piece.tagName==='VIDEO')piece.pause();
 });
 const [name,description]=captions[currentFormat];
 $('.caption strong').textContent=name;
 $('.caption p').textContent=description;
 $('.browse b').textContent='0'+(currentFormat+1);
}
formats.forEach((button,i)=>{
 button.onclick=()=>feature(i);
 button.onkeydown=e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
  e.preventDefault();
  feature(i+(e.key==='ArrowRight'?1:-1));
  formats[currentFormat].focus();
 };
});
$('.browse button').onclick=()=>feature(currentFormat-1);
$('.browse button+button').onclick=()=>feature(currentFormat+1);
feature(0);
const sound=$('.soundtrack audio'),bars=$('.soundBars');
for(let i=0;i<52;i++){
 const bar=document.createElement('i');
 bar.style.height=(12+73*Math.abs(Math.sin(i*.254)*Math.cos(i*.72))+11*Math.sin(i*3.65))+'%';
 bar.style.animationDelay=-i*.137+'s';
 bars.append(bar);
}
sound.onplaying=()=>bars.classList.add('playing');
sound.onpause=sound.onended=sound.onwaiting=()=>bars.classList.remove('playing');

const samples=[
 'Hi Sam! A quick reminder that your cut and color is tomorrow at 2 pm. If you need to change your time, just reply here. See you soon!',
 '0–3 sec   Show the finished look in daylight.\n4–9 sec   Demonstrate one pump of styling serum on damp hair.\n10–15 sec   Reveal the result and invite viewers to ask their stylist.',
 '1. Meet your mentor and set a first-week goal.\n2. Walk through a sample customer handoff.\n3. Practice with a teammate and schedule a check-in.',
 'Hi Taylor, I’d like to introduce Jamie, who helps local retailers keep track of supplier orders. Would you be open to a short call next week?',
 'Thanks for calling the studio. Please leave your name, number and preferred appointment day. We’ll call back to help you find a time.',
 'Headline — Meet your new stylist.\nVisual — A close-up of the finished cut against a warm, neutral wall.\nAction — Leave space below the image for the booking link.'
];
$('#sample').onchange=()=>$('#sampleOut').textContent=samples[$('#sample').selectedIndex];
$('#sample').onchange();


const frequency=$('#frequency'), minutes=$('#minutes'), share=$('#share');
const attach=$('#includeScenario'), scenarioLabel=$('#scenarioLabel');
const timeLabel=n=>{
 const total=Math.round(n);
 if(n>0&&!total)return 'Under 1 min';
 const h=Math.floor(total/60),m=total%60;
 return [h?h+' hr':'',m||!h?m+' min':''].filter(Boolean).join(' ');
};
function refreshEstimate(){
 const count=Number(frequency.value),length=Number(minutes.value),percent=Number(share.value);
 const total=count*length,back=total*percent/100;
 $('#qty').value=count;
 $('#duration').value=length;
 $('#percent').value=percent+'%';
 $('#today').textContent=timeLabel(total);
 $('#saved').textContent=timeLabel(back);
 $('.meter span').style.width=percent+'%';
 for(const range of [frequency,minutes,share])range.style.setProperty('--progress',100*(range.value-range.min)/(range.max-range.min)+'%');
 return count+' tasks per week at '+length+' min each. A '+percent+'% reduction would free up '+timeLabel(back)+' each week.';
}
[frequency,minutes,share].forEach(r=>r.oninput=refreshEstimate);
refreshEstimate();
$('#sendCalc').onclick=()=>talk('AI audit',true);
all('.guideCard').forEach(card=>{
 const sheet=document.getElementById(card.dataset.open);
 const boxes=[...sheet.querySelectorAll('input')];
 function report(){sheet.querySelector('small').textContent=boxes.filter(b=>b.checked).length+' of '+boxes.length+' checked · Resets on reload'}
 sheet.onchange=report;
 sheet.querySelector('.clear').onclick=()=>{boxes.forEach(b=>b.checked=false);report()};
 card.onclick=()=>sheet.showModal();
});

const mail='ailyfeagency@gmail.com',interest=$('#interest'),task=$('#task'),statusLine=$('#status'),hint=statusLine.textContent;
function draft(){
 const subject=interest.value+' — website inquiry';
 const body='Hello AI Lyfe Agency,\n\nI’m interested in '+['exploring AI for my business','an AI audit','AI automation','AI implementation','a branded AI Studio'][interest.selectedIndex]+'.\n\n'+(attach.checked?'My time estimate — '+refreshEstimate()+'\n\n':'')+(task.value.trim()||'Could we arrange a conversation about the first steps?')+'\n\nThank you!';
 return {subject,body};
}
function talk(topic,withEstimate=false){
 attach.checked=withEstimate;
 scenarioLabel.hidden=!withEstimate;
 if(withEstimate)scenarioLabel.querySelector('span').textContent='Include this estimate — '+refreshEstimate();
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
 [/scheduling|schedule|reminders?|appointments?/,'We can turn a request into a few available time slots and keep your team in control of the final booking.',['View scheduling','Request an audit']],
 [/reports?|summari[ez]/,'A report workflow can collect updates, flag missing data and prepare a summary with links for a manager to verify.',['View reports','Request an audit']],
 [/support|tickets?/,'A support assistant can find the right policy and prepare a reply. When it lacks a reliable answer it can hand the ticket to your team.',['View support','Request an audit']],
 [/estimate time|calculate|time spent|^hours?$/,'Try typing “15 minutes, 12 times a week” with your own numbers. I’ll estimate how much time that task takes.',['Time calculator','AI audit','Examples']],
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
 const destination=['view sales leads','view invoices','view onboarding','view support','view scheduling','view reports','see studio preview','time calculator'].indexOf(key);
 if(destination!==-1){
  guide.close();if(destination<paths.length)choose(destination);
  const target=destination===paths.length?$('#studio'):destination===paths.length+1?$('#calculator'):$('#workflow');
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
