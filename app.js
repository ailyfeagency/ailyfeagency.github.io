'use strict';
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
const menu=$('#menu'),nav=$('#nav'),roots=[...all('.rootLink')];
function reveal(root){
 roots.forEach(b=>{
  b.setAttribute('aria-expanded',String(root===b));
  b.nextElementSibling.hidden=root!==b;
 });
}
function toggle(open){
 reveal(null);
 menu.setAttribute('aria-expanded',String(open));
 nav.classList.toggle('open',open);
}
menu.onclick=()=>{
 const open=!nav.classList.contains('open');
 toggle(open);
 if(open)roots[0].focus();
};
roots.forEach((b,i)=>{
 b.onclick=()=>{
  reveal(b.nextElementSibling.hidden?b:null);
  if(nav.classList.contains('open')&&!b.nextElementSibling.hidden){
   nav.scrollTop+=b.getBoundingClientRect().top-nav.getBoundingClientRect().top-8;
  }
 };
 b.onkeydown=e=>{
  if(e.key==='ArrowDown'){
   e.preventDefault();reveal(b);b.nextElementSibling.querySelector('a').focus();
  }else if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();reveal(null);roots[(i+(e.key==='ArrowLeft'?-1:1)+roots.length)%roots.length].focus();
  }
 };
 b.onfocus=()=>{if(b.matches(':focus-visible')&&b.nextElementSibling.hidden)reveal(null)};
});
nav.addEventListener('keydown',e=>{
 if(e.target.tagName!=='A'||!['ArrowUp','ArrowDown'].includes(e.key))return;
 const list=[...e.target.closest('.fly').querySelectorAll('a')];
 e.preventDefault();
 (list[list.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)]||e.target.closest('.branch').firstElementChild).focus();
});
function dismiss(e){if(!nav.contains(e.target)&&!menu.contains(e.target))toggle(false)}
document.addEventListener('click',dismiss);
document.addEventListener('focusin',dismiss);
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const active=roots.find(b=>!b.nextElementSibling.hidden);
 if(active){reveal(null);active.focus()}
 else if(nav.classList.contains('open')){toggle(false);menu.focus()}
});
matchMedia('(max-width:930px)').addEventListener('change',()=>toggle(false));
nav.querySelectorAll('a').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 const to=$(a.hash);
 toggle(false);
 if(to.tagName==='DETAILS')to.open=true;
 if(a.dataset.path!==undefined)choose(+a.dataset.path);
 if(a.dataset.piece!==undefined)feature(+a.dataset.piece);
 if(!to.matches('select'))to.tabIndex=-1;
 to.focus({preventScroll:true});to.scrollIntoView({block:'start'});
 if(a.dataset.sheet)all('.guideCard')[+a.dataset.sheet].click();
});
function dockHost(){
 const docked=$('.speech').getBoundingClientRect().bottom<110;
 $('#companion').hidden=!docked;
}
addEventListener('scroll',dockHost,{passive:true});
addEventListener('resize',dockHost);dockHost();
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
 ['A logo customers take home','A maple leaf and a wheat stalk form the logo. Its honey gold and espresso brown reappear on the box ribbon and cup lid.']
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

// The packaging shows the finished design. Keep technical color values optional.
const brandViews=all('.brandSwitch button');
brandViews.forEach(view=>{
 view.onclick=()=>{
  brandViews.forEach(button=>{
   button.setAttribute('aria-pressed',String(button===view));
   document.getElementById(button.getAttribute('aria-controls')).hidden=button!==view;
  });
 };
});
const colorToggle=$('.paletteHead button');
colorToggle.onclick=()=>{
 const show=colorToggle.getAttribute('aria-expanded')==='false';
 colorToggle.setAttribute('aria-expanded',String(show));
 colorToggle.querySelector('span').textContent=show?'Hide color codes':'Show color codes';
 colorToggle.getAttribute('aria-controls').split(' ').forEach(id=>document.getElementById(id).hidden=!show);
};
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
 $('#dialPct').textContent=percent+'%';
 $('.dial').style.setProperty('--amount',percent+'%');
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
let subject=null;
const cases=[
 [/invoice|billing|receipt|accounts payable|purchase order/,'invoices','Read the vendor, amount and order number from a sample invoice. Compare the total against purchase orders, then show a reviewer both documents when a figure differs. People retain payment control.','vendor formats, monthly invoice volume and accounting software','minutes per invoice and the number of corrections','View invoices'],
 [/appointment|schedul|calendars?|booking|reminder/,'scheduling','Start with rescheduling requests. Check staff availability and buffers, draft two available time slots and ask the customer to choose. Keep the existing booking until a coordinator confirms the change.','calendar systems, staff rules and reminder channels','time to reschedule and double bookings','View scheduling'],
 [/onboard|mentor|new hire|new employee/,'onboarding','Start with one role. Turn the first week into a checklist with a named mentor, a practice task and links to current training material. Route any question the guide cannot answer to the mentor.','roles, source documents and existing training tools','time to complete a task without help','View onboarding'],
 [/ticket|help desk|customer (service|support)|late (order|delivery)|\bsupport\b|complaint|customer feedback/,'support','For late orders, look up the tracking record and approved delivery policy. Prepare a response with the source and flag missing information. A teammate confirms any refund or delivery promise.','support channels, order lookups and escalation rules','first response time and cases reopened after a reply','View support'],
 [/report|summari[sz]|spreadsheet|dashboard|excel/,'reporting','Pick one recurring report. Combine the source lists, flag missing fields and draft an explanation for each change. Let a manager open the original records, correct the summary and decide when it goes out.','data sources, report formats and review steps','time per report and corrections after review','View reports'],
 [/e-?commerce|shopify|online store|retail|order fulfil|inventory/,'online orders','A useful first test is to compare unfulfilled orders with available stock. Group delays by product and draft an internal exception list. Staff confirm inventory before updating customers or changing an order.','store platforms, fulfillment tools and product volume','orders stuck past the target date and manual lookups','View reports'],
 [/real estate|realtor|property management|construction|contractor|plumber|landscap|home service/,'service inquiries','Turn a new request into a draft job brief. Collect the service type, location and preferred time, then flag missing details. A coordinator checks service area, price and availability before contacting the customer.','forms, territories and scheduling rules','time to first reply and requests still unassigned','View sales leads'],
 [/studio|marketing|social|logos?|content|video|flyer|image|presentations?|copywriting|voiceover|music|brand|creative/,'AI Studio','A branded AI Studio puts writing, visuals, voice and video tools in one workspace. Start with an approved brief and brand examples. Turn them into a draft, check the facts and usage rights, then have your team approve the final version. The bakery gallery shows prepared samples.','media formats, team size and generation volume','review time and revisions per approved asset','See Studio preview'],
 [/chat ?bot|knowledge base|internal assistant|virtual assistant|website assistant/,'a custom assistant','Collect recurring questions and give each an approved answer or a source document. Decide who can see which answers. Test a question with no answer and make sure it goes to a person. This site uses a local guide with prepared replies.','number of sources, permissions and handoff channels','correct answers on a test set and appropriate escalations','Implementation'],
 [/leads?|sales|prospect|follow.?up|inbox|e-?mails?|crm|outreach/,'sales leads','Collect an inquiry once, check for duplicates in the CRM and prepare a reply using the details provided. A rep checks availability and pricing before sending. Assign the next follow-up to one person so the lead does not sit in the inbox.','lead sources, CRM access and routing rules','time to first response and leads without an owner','View sales leads'],
 [/audit|assess|where.*start|first step|opportunit|priorit|begin|\bready\b/,'an AI audit','An audit follows a task from start to finish. We look at volume, delays, errors and access with the people doing the work. You get a workflow map, a shortlist ranked by effort and impact, and a pilot plan with a baseline.','workflows, departments and decision makers','the baseline for one bottleneck and the effort to change it','Request an audit'],
 [/implement|roll.?out|deploy|adoption|training|train my|staff training/,'implementation','Start with one team and one task. Define permissions, build a pilot, run normal and unusual cases, and train staff with a real example. Name an owner, document how to pause it and compare results with the original process.','user roles, connections and training needs','staff adoption, error rate and time per completed task','Pilot checklist'],
 [/automat|repetit|manual|busywork|workflow|contact form|data entry|copy and paste/,'automation','Good first tasks have clear inputs and repeatable steps. For example, a form can check for missing information, create a record and route it to a teammate. Use rules for fixed decisions, AI for interpreting text and a person for exceptions.','handoffs, connected tools and exceptions','manual touches and minutes per completed request','Examples']
];
const topics=[
 ['cost',/price|pricing|cost|charge|budget|quote|how much(?! time)|\bfees?\b|expensive|pay for/,'Pricing depends on scope. Separate one-time setup and training from ongoing software or usage fees. For a useful estimate, share the tools you use, weekly volume and who reviews the output. The team confirms a quote after scoping.',['How long?','What should I prepare?']],
 ['time',/how long|timeline|time frame|duration|how many weeks|how many months|how fast/,'We set dates after checking access and reviewing example inputs. First map the task, then test a small pilot beside your normal process. Agree on a review date and expand only if the team is comfortable with the results.',['How do we measure it?','Pricing']],
 ['privacy',/privac|secure|security|sensitive|confidential|permission|safe|my data|our data|store data|data protection|hipaa|gdpr/,'This guide runs locally. Your questions stay on this page until cleared or reloaded. Avoid private details here. For a project, map what each tool can read or write, who approves actions and how long records are kept. Start with fictional samples and confirm any compliance needs separately.',['Human review','What should I prepare?']],
 ['control',/human review|approval|control|automatically send|without approval|supervis|who approves|mistake|wrong|hallucinat|accuracy|reliable/,'Define what the tool can prepare, what it can write and what needs approval. Test an incomplete record and a contradictory one. If the evidence is missing, pause the action and give a reviewer the source material. Keep a manual fallback.',['Pilot checklist','Privacy']],
 ['software',/software|integrat|connect.*(?:tools|system)|work with (?:the |my |our )?(?:apps|systems|tools|crm)|existing tools|current tools|connect.*(?:crm|spreadsheet|excel|apps?|database)|zapier|quickbooks|hubspot|salesforce|microsoft|google workspace/,'We review your current tools first. Look for supported connections, permission limits and costs. If direct access is unavailable, a sample export can test the idea. A specific integration needs a compatibility check before anyone promises it.',['Privacy','Pricing']],
 ['prep',/prepar|first call|bring|need from|what do you need/,'Bring one recurring task, an example with private details removed, how often it happens and the applications involved. Include an exception and tell us who can approve the result. No passwords or live customer files are needed for the first discussion.',['Request an audit','Examples']],
 ['pilot',/\bpilot\b|proof of concept|test it|trial/,'A pilot is a small working version of one task. Choose an owner, define a baseline, then test normal cases, missing fields and unusual requests. Run it alongside the existing process before deciding whether to expand.',['Pilot checklist','How do we measure it?']],
 ['measure',/measur|success|roi|return on|worth it|value|payback|results/,'Record a typical week before the pilot. Repeat with the same kind of work, including review and correction time. Compare the difference with setup and running costs. Time recovered only creates value if your team can use it.',['Time calculator','Pricing']],
 ['estimate',/estimate time|calculate|time spent|how much time|save time|saving|^hours?$/,'Try typing “15 minutes, 12 times a week” with your own numbers. I’ll calculate the current workload. The calculator then lets you test a possible reduction and account for review time.',['Time calculator','AI audit']],
 ['maintenance',/after (?:the )?launch|maintenan|ongoing|support plan|post.launch|after implementation|breaks|monitor/,'Agree on an owner, an escalation route and a review schedule before launch. Keep sample cases for retesting when a tool changes. Any ongoing monitoring or support should be specified in the project scope.',['Human review','Pricing']],
 ['jobs',/replace|jobs|layoff/,'Start with what staff spend time copying, checking or looking up. Let them choose a task and test the new process alongside the old one. Decide who handles exceptions and how any time recovered will be used.',['Implementation','Human review']],
 ['compare',/difference|compare.*service|which service/,'An audit identifies the bottleneck. Automation connects the steps. Implementation gets the tool into daily use with testing, training and ownership. If you know the problem but have no baseline, begin with an audit.',['AI audit','Automation','Implementation']],
 ['team',/your name|who (are|leads|is|runs)|about (you|the team)|\bdon\b(?!['’]t)|\bdan\b|founder|real person|are you (a )?(bot|human|ai)/,'I’m Don’s virtual guide using prepared answers. Don Martin leads client relationships and Dan Herlehy leads AI and technology. Use Contact the team to open a draft addressed to the agency. A person can discuss the specifics there.',['Services','What should I prepare?']],
 ['examples',/examples?|use cases?|what can i automate/,'Pick a task to see a possible first pilot. You can also ask about scheduling, onboarding, reporting, online orders or a custom assistant. Each walkthrough shows where a person makes a decision.',['Sales leads','Invoices','Support']],
 ['services',/services|what (?:do you do|can you|is ai lyfe)|help|offer|small business|^(hi|hey|hello|ai)[!?. ]*$/,'We identify slow tasks with AI audits, connect repeatable work through automation and help teams implement new tools. AI Studio supports branded content. Which area would you like to explore?',['AI audit','Automation','AI Studio','Implementation']]
];
function respond(key){
 const topic=topics.find(([,re])=>re.test(key));
 const named=/chat ?bot/.test(key)?'a custom assistant':/ai studio/.test(key)?'AI Studio':null;
 const example=named?cases.find(([,name])=>name===named):cases.find(([re])=>re.test(key));
 const intent=topic?.[0];
 const follow=['cost','time','prep','measure'].includes(intent);
 if(example)subject=example;
 if(subject&&follow){
  const [,name,,scope,metric,action]=subject;
  const lead=intent==='measure'?'For '+name+', track '+metric+'.':'For '+name+', start with '+scope+'.';
  say(lead+'\n\n'+topic[2]);prompts([action,...topic[3]]);return;
 }
 if(example&&(!topic||['examples','services'].includes(intent))){
  subject=example;say(example[2]);prompts([example[5],'Pricing','How do we measure it?']);return;
 }
 if(topic){
  if(['compare','team','examples','services'].includes(intent))subject=null;
  say(topic[2]);prompts(topic[3]);return;
 }
 if(subject&&/^(?:(?:can you |please )?(?:tell me more|more|explain(?: that)?|next|then what|what(?:’s|'s| is) next|what about it|yes)|how (?:does|would|do) (?:this|it|that|we) (?:work|start|look|proceed))[.!? ]*$/.test(key)){
  say('For '+subject[1]+', map '+subject[3]+'. Compare '+subject[4]+' before and after the pilot. Try one case with a missing detail and decide who should take it over.');
  prompts([subject[5],'Pricing','What should I prepare?']);return;
 }
 subject=null;
 say('I’m limited to AI Lyfe services and workflow examples. Try describing a routine task like matching invoices, drafting replies or creating a weekly report. The team can help with more specific questions.');
 prompts(['Services','Examples','Pricing']);
}
function prompts(list){
 $('#prompts').replaceChildren();
 [...new Set([...list,'Contact the team'])].forEach(t=>{
  const b=document.createElement('button');b.textContent=t;b.onclick=()=>answer(t);
  $('#prompts').append(b)
 });
 const last=log.lastElementChild;
 if(last)log.scrollTop=last===log.firstElementChild?0:Math.max(0,last.offsetTop-log.offsetTop-4);
}
function say(s,who=''){
 const p=document.createElement('p');p.textContent=s;p.className=who;log.append(p);log.scrollTop=who?log.scrollHeight:Math.min(log.scrollHeight-log.clientHeight,p.offsetTop-log.offsetTop)
}
function answer(t){
 const key=t.trim().toLowerCase();if(!key)return;
 const duration=key.match(/^(\d{1,5}(?:\.\d{1,3})?)\s*(?:minutes?|mins?)\b[\s,;x×]+([1-9]\d{0,4}|[1-9]\d?,\d{3})\s*(?:times?\s*)?(?:per |a |each |every |\/)?(week|day|month)[.!?]?$/);
 if(/^(?:[\d,.;×/ x]|hours?|hrs?|minutes?|mins?|times?|a|per|each|every|week|day|month|[!?])+$/i.test(key)&&/\d/.test(key)&&/\b(?:minutes?|mins?)\b/.test(key)&&(!duration||Number(duration[1])<=0)){
  say(t,'user');say('Please use just the minutes per task and the number of repetitions, like “1.5 minutes, 12 times a week”. Convert any hours to minutes first.');prompts(['Time calculator','Examples']);return;
 }
 if(duration){
  const [,minutes,count,period]=duration;
  const hours=Number(minutes)*Number(count.replace(',',''))/60;
  say(t,'user');say('That task takes about '+(hours<.01?'under 0.01':Number(hours.toFixed(2)))+(Number(hours.toFixed(2))===1?' hour per ':' hours per ')+period+' at the current pace. That’s total time, not guaranteed savings. We can separate repeatable steps from decisions that need a person.');prompts(['Request an audit','Examples']);return;
 }
 if(/\b(?:your|agency|team|don.s) (?:e-?mail(?: address)?|phone number|contact details)\b/.test(key)){
  say(t,'user');say('The team’s contact address is '+mail+'. You can draft an email here to request a call. Nothing is sent automatically.');prompts(['Contact the team','What should I prepare?']);return;
 }
 if(key==='request an audit'||/^(?:contact|contact us|let.s talk|call me|contact the team)[.!? ]*$|\b(?:(?:talk|speak|connect) (?:with|to)|contact|reach) (?:your team|the team|you|don|dan|a person|a human|someone|somebody)\b|\b(?:get in touch|(?:schedule|arrange|book|set up) (?:a |an )?(?:discovery |quick |phone |introductory )?(?:call|meeting|consultation))\b/.test(key)){
  say(t,'user');say('I’ll open the inquiry form so you can prepare an email. Review it before sending.');
  return talk(key==='request an audit'?'AI audit':'');
 }
 if(key==='pilot checklist'){guide.close();all('.guideCard')[2].click();return}
 const destination=['view sales leads','view invoices','view onboarding','view support','view scheduling','view reports','see studio preview','time calculator'].indexOf(key);
 if(destination!==-1){
  guide.close();if(destination<paths.length)choose(destination);
  const target=destination===paths.length?$('#studio'):destination===paths.length+1?$('#calculator'):$('#workflow');
  target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView();return;
 }
 say(t,'user');
 respond(key);
 if(!matchMedia("(pointer:coarse)").matches)query.focus({preventScroll:true});else query.blur()
}
function reset(){
 subject=null;
 log.replaceChildren(welcome.cloneNode(true));log.scrollTop=0;query.value='';
 prompts(['AI audit','Examples','AI Studio','Estimate time','Pricing'])
}
reset();
$('#reset').onclick=reset;
all('[data-chat]').forEach(b=>b.onclick=()=>{guide.showModal();if(log.children.length===1)log.scrollTop=0;if(!matchMedia('(pointer:coarse)').matches)query.focus({preventScroll:true})});
$('#question').onsubmit=e=>{e.preventDefault();const q=query.value;query.value='';answer(q)};

// Each step shows an example in place, keeping the rest of the roadmap still.
all('.road button').forEach(button=>{
 button.onclick=()=>button.setAttribute('aria-expanded',String(button.getAttribute('aria-expanded')!=='true'));
});

// Register each 627px sprite cell on the original 820 x 1230 figure.
// Paths follow the suit seams. The original head, glasses and legs never change.
function donFrames(original,sheets){
 const arm='M72 98H297V215L340 295 347 400 273 501H72Z';
 const thumb='M76 150H277L288 220 371 231 411 342 386 401 335 442 266 497H76Z';
 const chest='M90 151H280L291 217 362 267 423 263 457 291 510 282 523 345 430 415 341 444 268 503H90Z';
 const pockets='M84 175H269L288 220 364 284 423 360 458 455 444 536 426 585 414 685H84Z';
 const folded='M58 163H257L288 220 360 298 407 345 430 350 484 355 489 305 486 274 496 225 561 155H761V683H58Z';
 const open=arm+' M511 170H758V683H485L506 588 513 500 537 319 557 252Z';
 const poses=[
  null,
  [0,0,42,1.125,arm],       // Wave
  [1,0,45,1.08,arm],        // One idea
  [0,1,42,1.125,thumb],      // Thumbs up
  [0,2,42,1.125,chest],     // Hand over heart
  [1,1,45,1.08,folded],     // Folded arms
  [0,3,40,1.126,pockets],   // At ease
  [1,3,45,1.08,open],       // Open palms
 ];
 const layer=document.createElement('canvas');
 layer.width=820;layer.height=720;
 const mask=layer.getContext('2d');
 function draw(canvas,n){
  const c=canvas.getContext('2d');
  c.clearRect(0,0,820,1230);
  c.drawImage(original,0,0);
  if(n===0)return;
  const [sheet,cell,x,sx,outline]=poses[n];
  mask.clearRect(0,0,820,720);
  mask.save();
  mask.filter=outline===folded?'blur(2.5px)':'blur(5px)';
  mask.fill(new Path2D(outline));
  mask.clearRect(305,0,160,198); // Exclude even the soft edge from the face.
  c.save();
  c.globalCompositeOperation='destination-out';
  c.drawImage(layer,0,0);
  mask.filter='none';
  mask.globalCompositeOperation='source-in';
  mask.drawImage(sheets[sheet],(cell%2)*627,cell<2?0:627,627,627,x,0,627*sx,627*1.15);
  mask.restore();
  c.globalCompositeOperation='lighter';
  c.drawImage(layer,0,0);
  c.restore();
  if(outline===folded){
   // Reuse Don's navy watch dial at the new wrist angle.
   c.save();
   c.translate(409.5,366);
   c.rotate(-1.08);
   c.beginPath();
   c.ellipse(0,0,12,12,0,0,Math.PI*2);
   c.clip();
   c.drawImage(original,560,582,22,27,-12,-12,24,24);
   c.restore();
  }
 }
 return {count:poses.length,draw};
}

// Pointer highlights and one-time section entrances are decorative.
const reduced=matchMedia('(prefers-reduced-motion:reduce)');

// Use one clock for all three placements. Two isolated layers cross-dissolve
// without dimming shared details. No canvas draws between pose changes.
(()=>{
 const hosts=[...all('.donActor')];
 // Only request the independent static copy if the base image fails.
 hosts.forEach(host=>{
  const img=host.querySelector('img');
  function fallback(){
   img.removeEventListener('error',fallback);
   img.src='don-backup.webp';
  }
  img.addEventListener('error',fallback);
  if(img.complete&&!img.naturalWidth)fallback();
 });
 const original=hosts[0].querySelector('img');
 const delay=4500;
 let frames,layers,loading,timer,pose=0;
 function display(n){
  const slot=n%2;
  const master=layers[0][slot];
  frames.draw(master,n);
  layers.forEach((pair,i)=>{
   const dst=pair[slot];
   if(i){
    const ctx=dst.getContext('2d');
    ctx.clearRect(0,0,dst.width,dst.height);
    ctx.drawImage(master,0,0,dst.width,dst.height);
   }
   hosts[i].dataset.pose=n;
   hosts[i].classList.toggle('alternate',slot===1);
  });
  pose=n;
 }
 function schedule(){
  clearTimeout(timer);
  if(reduced.matches||document.hidden||document.body.hasAttribute('data-still'))return;
  timer=setTimeout(()=>{
   display((pose+1)%frames.count);
   schedule();
  },delay);
 }
 function restore(){
  clearTimeout(timer);
  hosts.forEach(host=>{
   host.querySelectorAll('canvas').forEach(c=>c.remove());
   delete host.dataset.pose;
   host.classList.remove('alternate');
  });
  layers=null;
 }
 async function prepare(){
  const sheets=['don-gestures-1.webp','don-gestures-2.webp'].map(src=>{
   const img=new Image();
   img.src=src;
   return img;
  });
  await Promise.all([original,...sheets].map(img=>img.decode()));
  if(sheets.some(img=>img.naturalWidth!==1254||img.naturalHeight!==1254))throw new Error('Incomplete gesture sheet');
  return donFrames(original,sheets);
 }
 async function sync(){
  clearTimeout(timer);
  if(reduced.matches){restore();return}
  if(document.hidden||document.body.hasAttribute('data-still'))return;
  if(!frames){
   if(loading)return;
   loading=true;
   try{frames=await prepare()}catch{return}
   sync();
   return;
  }
  if(!layers){
   layers=hosts.map((host,i)=>[0,1].map(()=>{
    const cv=document.createElement('canvas');
    cv.width=[820,340,720][i];
    cv.height=cv.width*1.5;
    cv.setAttribute('aria-hidden','true');
    host.append(cv);
    return cv;
   }));
   try{display(0)}catch{restore();return}
  }
  schedule();
 }
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',sync);
 const chatMotion=$('#guideMotion');
 const toggle=$('#backgroundMotion');
 function updateMotion(){
  const label=document.body.hasAttribute('data-still')?'Resume motion':'Pause motion';
  chatMotion.title=label;
  chatMotion.setAttribute('aria-label',label);
 }
 chatMotion.addEventListener('click',()=>toggle.click());
 toggle.addEventListener('click',()=>{updateMotion();sync()});
 updateMotion();
 sync();
})();
all('.offering,.guideCard,.road li').forEach(card=>{
 card.addEventListener('pointermove',e=>{
  if(reduced.matches||e.pointerType!=='mouse')return;
  const box=card.getBoundingClientRect();
  const x=e.clientX-box.left,y=e.clientY-box.top;
  card.style.setProperty('--x',x+'px');
  card.style.setProperty('--y',y+'px');
  card.style.setProperty('--ry',6*(x/box.width-.5)+'deg');
  card.style.setProperty('--rx',5*(.5-y/box.height)+'deg');
 });
});
if(!reduced.matches&&'IntersectionObserver' in window){
 const entrances=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{
  if(!isIntersecting)return;
  entrances.unobserve(target);
  target.classList.add('arrive');
  target.addEventListener('animationend',e=>{if(e.target===target)target.classList.remove('arrive')});
 }),{threshold:.08});
 all('.services,.road,.guides').forEach(group=>[...group.children].forEach((el,n)=>{
  el.style.setProperty('--lag',n*85+'ms');entrances.observe(el)
 }));
 all('.demo,.calc,.example,.feature,.portrait,.closer').forEach(el=>entrances.observe(el));
}