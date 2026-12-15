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

// Full-length stances use a shared 600 × 900 stage. Each drawing has its own
// center of support, neck position, head angle and collar cut.
function donFrames(original,sheets){
 const poses=[
  // sheet, source range, chin x/y, stage x, top, roll, scale, collar relative to chin
  [0,26,417,245,130,324,11, 12,.684,[-31,-13,28,-25]], // 1 Greeting
  [0,470,861,635,130,268,12,-4,.69,[-37,-19,30,-34]], // 2 Folded arms
  [0,923,1271,1088,132,282,17,-12,.69,[-37,-19,23,-36]], // 3 Crossed ankles
  [0,1340,1755,1549,172,310,11,8,.747,[-41,-23,34,-34]], // 4 Lean in
  [1,30,414,223,129,310,13,16,.68,[-27,-18,27,-18]], // 9 Hands clasped
  [1,443,820,612,137,275,12,-6,.69,[-30,-18,28,-33]], // 10 Thinking
  [1,853,1273,1135,134,381,12,6,.686,[-32,-24,30,-32]], // 11 Present
  [1,1315,1747,1548,135,311,12,-8,.688,[-36,-18,23,-35]], // 12 Thumbs up
 ];
 // Extract the approved head once. Its angle changes independently of the
 // torso. A single face remains visible through every change of silhouette.
 const head=document.createElement('canvas');
 head.width=160;head.height=187;
 const h=head.getContext('2d');
 h.translate(-300,-5);
 h.clip(new Path2D('M300 5H460V129L447 137L442 146Q433 180 395 187Q366 190 344 168L335 148H300Z'));
 h.drawImage(original,0,0);
 // Knee pivot, inner trouser edge at knee and hem, entering and leaving
 // swing in degrees. Positive angles move the free shoe to the viewer's left.
 // The crossed-leg pose pivots lower to preserve the overlap at the knees.
 const steps=[
  [281,589,321,316, 4,8], [214,582,300,300,-11,-10],
  [356,741,328,342,-6,-7], [370,580,305,290,-7, 3],
  [244,586,310,310,-4, 9], [255,590,309,290,-8,-7],
  [311,594,358,331,-7, 7], [254,590,308,280,-9,-10]
 ];
 const layer=document.createElement('canvas');
 layer.width=600;layer.height=900;
 const ctx=layer.getContext('2d');
 const rig=poses.map((p,i)=>{
  const [sheet,left,right,x,y,anchor,top,roll,size,cut]=p;
  const [lx,ly,rx,ry]=cut;
  const mask=new Path2D();
  mask.rect(left,0,right-left,887);
  mask.moveTo(x-89,0);mask.lineTo(x-89,y-29);
  if(x===223)mask.lineTo(x-34,y-3);
  mask.lineTo(x+lx,y+ly);mask.lineTo(x+rx,y+ry);
  if(x===612||x===1548)mask.lineTo(x+44,y-17);
  mask.lineTo(x+85,y-32);mask.lineTo(x+85,0);mask.closePath();
  const [kx,ky,inner,hem,enter,exit]=steps[i];
  const outer=kx<inner?0:600;
  const leg=new Path2D();
  leg.moveTo(outer,ky);leg.lineTo(inner,ky);
  if(i===0){leg.lineTo(313,732);leg.lineTo(309,790);leg.lineTo(311,846)}
  if(i===3){leg.lineTo(280,754);leg.lineTo(281,804);leg.lineTo(303,829)}
  leg.lineTo(hem,900);leg.lineTo(outer,900);leg.closePath();
  const fixed=new Path2D(leg);
  fixed.rect(0,0,600,900);
  function paint(){
   ctx.save();
   ctx.translate(anchor-x,top);
   ctx.clip(mask,'evenodd');
   ctx.drawImage(sheets[sheet],left,0,right-left,887,left,0,right-left,887);
   ctx.restore();
  }
  return {anchor,chin:y+top,roll,size,kx,ky,enter,exit,leg,fixed,paint};
 });
 const mix=(a,b,t)=>a+(b-a)*t;
 // Start and finish each motion at rest.
 function ease(t){
  return .5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,t)));
 }
 function draw(canvas,from,to,t){
  const c=canvas.getContext('2d');
  const a=rig[from],b=rig[to];
  // Use the whole transition for the weight shift. Keep the two silhouettes
  // overlapping only around the midpoint so the face and hands stay readable.
  const travel=ease(t);
  const weight=ease((t-.38)/.24);
  const dip=Math.sin(Math.PI*travel);
  const cx=mix(a.anchor,b.anchor,travel);
  const cy=mix(a.chin,b.chin,travel)+dip*9;
  c.clearRect(0,0,600,900);
  function body(p,opacity,swing){
   if(opacity===0)return;
   ctx.clearRect(0,0,600,900);
   const turn=swing*Math.PI/180;
   if(!turn)p.paint();
   else{
    ctx.save();
    ctx.clip(p.fixed,'evenodd');
    p.paint();
    ctx.restore();
    // Swing the free lower leg in an arc, lifting the shoe during the step.
    // Paint over the knee overlap before compositing the entire stance.
    ctx.save();
    ctx.translate(p.kx,p.ky-16*Math.abs(swing)/12);
    ctx.rotate(turn);
    ctx.translate(-p.kx,-p.ky);
    ctx.clip(p.leg);
    p.paint();
    ctx.restore();
   }
   c.save();
   c.globalAlpha=opacity;
   c.globalCompositeOperation='lighter';
   // Transfer weight through the shoulders while the supporting sole stays put.
   const lean=(p.anchor-cx)/(885-p.chin),bend=(p.chin-cy)/(885-p.chin);
   c.translate(p.anchor,885);
   c.transform(1,0,lean,1+bend,0,0);
   c.drawImage(layer,-p.anchor,-885);
   c.restore();
  }
  body(a,1-weight,a.exit*ease((t-.045)/.53));
  body(b,weight,b.enter*(1-ease((t-.425)/.53)));
  c.save();
  c.translate(cx,cy);
  // The turn leads the shoulders and a short nod settles the head.
  const roll=mix(a.roll,b.roll,ease(t/.91))+Math.sin(2*Math.PI*t)*dip*1.25;
  const size=mix(a.size,b.size,travel);
  c.rotate(roll*Math.PI/180);
  c.scale(size,size*(1-.032*dip));
  c.drawImage(head,-94,-180);
  c.restore();
  // The thinking pose puts the index finger in front of the cheek.
  const hand=rig[5];
  if((a===hand&&weight<1)||b===hand){
   c.save();
   c.globalAlpha=a===b?1:a===hand?1-weight:weight;
   c.translate(cx,cy);
   c.transform(1,0,(hand.anchor-cx)/(885-hand.chin),1+(hand.chin-cy)/(885-hand.chin),0,0);
   c.translate(-612,-137);
   c.clip(new Path2D('M582 118Q582 111 588 116L600 138Q608 130 622 137L633 149L628 169L596 172Z'));
   c.drawImage(sheets[1],578,110,60,65,578,110,60,65);
   c.restore();
  }
 }
 return {count:rig.length,draw};
}

const reduced=matchMedia('(prefers-reduced-motion:reduce)');

// One animation clock serves the hero, launcher and dialog. Each switch
// plays once, then the canvases rest until the next 4.5 second beat.
(()=>{
 const hosts=[...all('.donActor')];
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
 // The hero button retains its accessible name while the visual copy
 // changes at the center of the same animation as Don's posture.
 const caption=$('#donLine');
 const messages=[
  ["Welcome!","What could AI do for your business?"],
  ["Don’t worry.","We’ve got your back."],
  ["Relax.","We’ll teach you step by step."],
  ["Come on,","what are you waiting for?"],
  ["We’re here to help.","Just ask me!"],
  ["Not sure what to ask?","We hear that a lot."],
  ["Need examples?","I can show you a few."],
  ["Learning AI takes time.","We’ll train you and your team."]
 ];
 let message=0;
 function speak(n,opacity=1){
  if(message!==n){
   const [intro,line]=messages[n];
   caption.firstElementChild.textContent=intro;
   caption.lastElementChild.textContent=line;
   message=n;
  }
  caption.style.opacity=opacity;
 }
 // The 4.5 s cadence is independent of the 1.84 s movement.
 const delay=4500,duration=1840;
 let frames,layers,loading,timer,raf,pose=0;
 function paint(previous,next,t){
  const master=layers[0];
  frames.draw(master,previous,next,t);
  // Ease the copy out and in without fading the Ask Don button.
  const fade=Math.min(1,Math.abs(t-.5)/.14);
  speak(t<.5?previous:next,fade*fade*(3-2*fade));
  for(const layer of layers.slice(1)){
   const c=layer.getContext('2d');
   c.clearRect(0,0,layer.width,layer.height);
   c.drawImage(master,0,0,layer.width,layer.height);
  }
 }
 function show(n){
  pose=n;
  hosts.forEach(el=>el.dataset.pose=n);
 }
 function advance(){
  const previous=pose;
  show((pose+1)%frames.count);
  const start=performance.now();
  function step(now){
   const t=Math.min(1,Math.max(0,(now-start)/duration));
   paint(previous,pose,t);
   raf=t<1?requestAnimationFrame(step):null;
  }
  raf=requestAnimationFrame(step);
  timer=setTimeout(advance,delay);
 }
 function restore(){
  hosts.forEach(host=>{
   host.querySelector('canvas')?.remove();
   delete host.dataset.pose;
  });
  speak(0);
  layers=null;
 }
 async function prepare(){
  const sheets=['don-stances-1.webp','don-stances-2.webp'].map(src=>{
   const img=new Image();
   img.src=src;
   return img;
  });
  await Promise.all([original,...sheets].map(img=>img.decode()));
  if(sheets.some(img=>img.naturalWidth!==1774||img.naturalHeight!==887))throw new Error('Incomplete pose sheet');
  return donFrames(original,sheets);
 }
 async function sync(){
  clearTimeout(timer);
  if(raf!=null){
   cancelAnimationFrame(raf);
   raf=null;
   paint(pose,pose,1);
  }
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
   layers=hosts.map((host,i)=>{
    const cv=document.createElement('canvas');
    cv.width=i===1?300:600;
    cv.height=cv.width*1.5;
    cv.setAttribute('aria-hidden','true');
    host.append(cv);
    return cv;
   });
   try{paint(0,0,1);show(0)}catch{restore();return}
  }
  timer=setTimeout(advance,delay);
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