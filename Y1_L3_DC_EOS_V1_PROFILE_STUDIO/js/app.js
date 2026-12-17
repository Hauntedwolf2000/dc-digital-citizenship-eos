"use strict";
/* Profile Studio. Questions live in questions.js.
   The learner builds their own online profile. Each ILM is a section of it (inbox, persona, trail, shield, balance),
   and each question arrives in a window that looks like the thing it is about. Every answer raises the
   profile strength; the strength counts answers, never right or wrong. */
const POINTS={"Recall/Understand":4,"Application":6,"HOTS":10};
const TOTAL=QUESTIONS.length;                              // 22
const ILMS=ILM_NAMES.length;                               // 5 ILMs of 4, 5, 5, 5 and 3 questions
const ILM_OF=QUESTIONS.map(q=>q.ilm);
const SIZE=ILM_NAMES.map((_,k)=>ILM_OF.filter(x=>x===k).length);
const START=SIZE.map((_,k)=>SIZE.slice(0,k).reduce((a,b)=>a+b,0));
const READ_LONG=8000,READ_SHORT=5000,LONG_QUESTION=85;     // reading time before the options open
const MULTI="Multi-select";
const isAnswered=i=>{const a=answers[i];return Array.isArray(a)?a.length>0:a!==null&&a!==undefined;};

const $=id=>document.getElementById(id);
const stage=$("stage"),nextBtn=$("nextBtn"),backBtn=$("backBtn"),prog=$("prog"),win=$("win"),me=$("me");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
let screen="intro",index=0,answers=[],order=[],sound=false,readTimer=null;

const SECTION=[
  {name:"Inbox",title:"E-tidiness",topic:"Manners for the digital age",col:"#3fa9f5",gain:"Mail ready"},
  {name:"Persona",title:"Socially you!",topic:"Your authentic online presence",col:"#ff5d8f",gain:"Real voice"},
  {name:"Trail",title:"The Digital Trail",topic:"The power of digital footprints",col:"#ff9a3c",gain:"Trail managed"},
  {name:"Shield",title:"Phishing and identity theft",topic:"Staying one step ahead of scams",col:"#2fc46b",gain:"Shield up"},
  {name:"Balance",title:"Screen Harmony",topic:"Media balance for well-being",col:"#9b7bff",gain:"In balance"}
];
/* How each question is answered. Every question has its own window and its own way of answering.
   k = widget (see inputs.js); the other fields are the words shown on it. */
const UI=[
  {"k":"drop","shape":"mail","title":"Drag an opening line into your email","slot":"Drop the greeting here"},
  {"k":"traffic","title":"Switch on the lamp beside your answer"},
  {"k":"slider","title":"Slide the dial to your answer"},
  {"k":"carousel","title":"Flip through the drafts","use":"Send this one","noun":"Draft"},
  {"k":"pin","title":"Pin one note to your profile board"},
  {"k":"sheet","title":"Your classmate's post: choose what to do"},
  {"k":"dropdown","title":"Profile setting","ph":"Choose an answer","pick":"Your focus"},
  {"k":"chat","title":"Tap a reply to send it"},
  {"k":"stairs","title":"Climb to the step you choose"},
  {"k":"padlock","title":"Tap the lock you want to open"},
  {"k":"notify","app":"Messages","title":""},
  {"k":"stamp","title":"Stamp your answer","mark":"CHOSEN"},
  {"k":"swipe","title":"Swipe right to choose, left for another","noun":"Idea"},
  {"k":"thumbs","title":"Give a thumbs up to every true statement"},
  {"k":"bin","title":"Drag the odd one out into the bin"},
  {"k":"hold","title":"Press and hold your answer until the ring fills"},
  {"k":"switches","title":"Security settings: switch on every right answer"},
  {"k":"connect","title":"Plug in your answer"},
  {"k":"bars","title":"Tap a bar to raise it"},
  {"k":"balloons","title":"Tap the balloon to lift it"},
  {"k":"ballot","title":"Tick one box"},
  {"k":"tabs","title":"Open the tab you choose","opened":"You opened"}
];
const REWARDS=["Newcomer","Member","Verified Member","Trusted Digital Citizen"];
const LEVEL_NAME=["","Level 1 of 4","Level 2 of 4","Level 3 of 4","Level 4 of 4"];

/* ---------- Icons, 48 x 48 ---------- */
const ICON=[
  `<rect x="6" y="12" width="36" height="26" rx="5"/><path d="M8 16l16 13 16-13"/>`,
  `<circle cx="24" cy="24" r="17"/><path d="M16 28q8 8 16 0M17 19v2M31 19v2"/>`,
  `<path d="M8 38c8-2 6-12 14-14s6-12 18-14"/><circle cx="8" cy="38" r="3"/><circle cx="40" cy="10" r="3"/>`,
  `<path d="M24 6l15 6v12q0 12-15 18-15-6-15-18V12Z"/><path d="M17 24l5 5 9-11"/>`,
  `<path d="M24 8v32M12 40h24M10 16h28"/><path d="M10 16l-5 14h10ZM38 16l-5 14h10Z"/>`
];
const icon=(k,size=40)=>`<svg class="ico" viewBox="0 0 48 48" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

/* ---------- The window each question arrives in: a different one for each ILM ---------- */
const CHROME=[
  // Inbox: a new email
  k=>`<div class="chrome mail"><div class="row"><span>To</span><i>Teacher or principal</i></div><div class="row"><span>Subject</span><i>A question about school</i><em>Send</em></div></div>`,
  // Persona: a post box
  k=>`<div class="chrome post"><span class="face"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="15" r="8"/><path d="M5 38q2-14 15-14t15 14Z"/></svg></span><i>What do you want to share?</i><u>Public</u><em>Post</em></div>`,
  // Trail: a timeline that keeps going back in time
  k=>`<div class="chrome trail"><span><b></b>Today</span><span><b></b>Last year</span><span><b></b>5 years ago</span><i>Still here</i></div>`,
  // Shield: a browser with a security warning
  k=>`<div class="chrome alert"><span class="lock"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none"/></svg></span><i>account-check.example/login</i><em>Security alert</em></div>`,
  // Balance: this week's screen time
  k=>`<div class="chrome time"><span>This week</span><div>${[40,64,34,78,52,90,70].map((h,i)=>`<b style="height:${h}%"></b>`).join("")}</div><em>Screen time</em></div>`
];

/* ---------- The profile: grows section by section ---------- */
const avatar=(done,tier)=>{
  const full=k=>done>=START[k]+SIZE[k];
  const cls=[0,1,2,3,4].map(k=>full(k)?`s${k+1}`:"").join(" ");
  return `<svg class="av ${cls}" viewBox="0 0 320 320" aria-hidden="true">
    <circle class="halo" cx="160" cy="160" r="146"/>
    <path class="shirt" d="M52 318q6-100 108-100t108 100Z"/>
    <path class="collar" d="M126 222q34 30 68 0"/>
    <circle class="skin" cx="160" cy="138" r="66"/>
    <path class="hair" d="M92 134q-2-72 68-72t68 72q-34-36-68-36t-68 36Z"/>
    <g class="face"><circle cx="138" cy="142" r="7"/><circle cx="182" cy="142" r="7"/><path d="M136 166q24 22 48 0" fill="none"/></g>
    <g class="mail"><rect x="226" y="56" width="68" height="48" rx="9"/><path d="M230 62l30 24 30-24" fill="none"/></g>
    <g class="trail">${Array.from({length:4},(_,i)=>`<g transform="translate(${30+i*24} ${116-i*24}) rotate(35)"><ellipse cx="0" cy="0" rx="6" ry="10"/><ellipse cx="11" cy="-5" rx="6" ry="10"/></g>`).join("")}</g>
    <g class="shield"><path d="M40 150l34-14 34 14v30q0 30-34 44-34-14-34-44Z"/><path d="M58 182l12 12 22-26" fill="none"/></g>
    <g class="tick"><circle cx="248" cy="226" r="26"/><path d="M236 226l9 9 17-20" fill="none"/></g></svg>`;
};
const BADGE=k=>`<i>${icon(k,34)}</i>`;
function drawMe(done,pts){
  const pct=Math.round(done/TOTAL*100);
  const tier=pts?pts.reward:0;
  me.innerHTML=`<div class="meh"><span>YOUR PROFILE</span><em>${pts?esc(REWARDS[tier-1]):done>=TOTAL?"Profile complete":"Under construction"}</em></div>
    <div class="avwrap">${avatar(done,tier)}</div>
    <div class="who"><h2>You</h2><p>@digital.citizen${tier>=3?'<svg class="vf" viewBox="0 0 24 24" aria-label="Verified"><circle cx="12" cy="12" r="11"/><path d="M7 12.5l3.5 3.5 6.5-7.5" fill="none"/></svg>':""}</p></div>
    <div class="strength"><div><span>Profile strength</span><strong>${pct}%</strong></div><i><b style="width:${pct}%"></b></i></div>
    <div class="badges">${SECTION.map((s,k)=>{const on=done>=START[k]+SIZE[k];return `<div class="badge${on?" on":""}" style="--c:${s.col}">${BADGE(k)}<span>${on?esc(s.gain):"Locked"}</span></div>`;}).join("")}</div>`;
  me.setAttribute("aria-label",`Your profile is ${pct} percent complete.`);
}
/* The progress bar between Back and Next: one group of blocks for each section, one block for each question. */
function drawProg(){
  const got=QUESTIONS.reduce((n,_,i)=>n+(isAnswered(i)?1:0),0);
  prog.innerHTML=SECTION.map((s,k)=>{
    const full=Array.from({length:SIZE[k]},(_,j)=>isAnswered(START[k]+j)).every(Boolean);
    return `<div class="pg${full?" full":""}" style="--c:${s.col};--n:${SIZE[k]}" title="${esc(s.name)}"><span class="pi">${icon(k,44)}</span><span class="sg">${Array.from({length:SIZE[k]},(_,j)=>{const i=START[k]+j;return `<i class="${isAnswered(i)?"on":""}${screen==="question"&&index===i?" now":""}"></i>`;}).join("")}</span></div>`;
  }).join("")+`<span class="pct">${Math.round(got/TOTAL*100)}%</span>`;
  prog.setAttribute("aria-valuenow",got);
}
const paint=(done,pts)=>drawMe(done,pts);
/* After each answer the profile card slides in, updates, and slides out; then the next question slides in. */
let moving=false;
const EASE="cubic-bezier(.25,.9,.3,1)";
const glideEl=document.createElement("div");glideEl.className="glide";glideEl.hidden=true;stage.appendChild(glideEl);
const slideIn=el=>{if(!still&&el.animate)el.animate([{transform:"translateX(70%)",opacity:0},{transform:"none",opacity:1}],{duration:460,easing:EASE});};
function glide(k,done,go){
  if(still||!win.animate){go();return;}
  moving=true;nextBtn.disabled=true;backBtn.disabled=true;
  if("speechSynthesis" in window)speechSynthesis.cancel();
  const out=win.animate([{transform:"none",opacity:1},{transform:"translateX(-70%)",opacity:0}],{duration:380,easing:"ease-in",fill:"forwards"});
  setTimeout(()=>{
    paint(done);
    const r=me.getBoundingClientRect(),sc=CTX.scale(),blk=me;
    const c=blk.cloneNode(true);c.removeAttribute("id");c.style.cssText="width:"+r.width/sc+"px;height:"+r.height/sc+"px;margin:0";
    blk.style.visibility="hidden";
    glideEl.innerHTML="";glideEl.appendChild(c);glideEl.hidden=false;
    const shade=glideEl.animate([{background:"rgba(10,8,20,0)"},{background:"rgba(10,8,20,.55)"}],{duration:420,fill:"forwards"});
    c.animate([{transform:"translateX(120%)"},{transform:"none"}],{duration:520,easing:EASE});
    const was=Math.round((done-1)/TOTAL*100),now=Math.round(done/TOTAL*100),bar=c.querySelector(".strength b"),num=c.querySelector(".strength strong");
    if(bar&&num){num.textContent=was+"%";bar.animate([{width:was+"%"},{width:now+"%"}],{duration:700,delay:600,fill:"both"});setTimeout(()=>{num.textContent=now+"%";},1000);}
    const av=c.querySelector(".avwrap");if(av)av.animate([{transform:"scale(1)"},{transform:"scale(1.05)"},{transform:"scale(1)"}],{duration:500,delay:600});
    setTimeout(()=>{
      c.animate([{transform:"none"},{transform:"translateX(-120%)"}],{duration:450,easing:"ease-in",fill:"forwards"});
      glideEl.animate([{background:"rgba(10,8,20,.55)"},{background:"rgba(10,8,20,0)"}],{duration:450,fill:"forwards"});
    },2020);
    setTimeout(()=>{
      glideEl.hidden=true;glideEl.innerHTML="";shade.cancel();blk.style.visibility="";out.cancel();
      moving=false;backBtn.disabled=false;
      go();slideIn(win);
    },2470);
  },380);
}

/* ---------- Result badge: a profile card that gains a check for each level ---------- */
const PRIZE=[1,2,3,4].map(t=>{
  const col=["#9aa0b8","#3fa9f5","#2fc46b","#ffc400"][t-1];
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="30" y="20" width="140" height="160" rx="22" fill="#fff" stroke="#1d1b2b" stroke-width="7"/>
    <rect x="30" y="20" width="140" height="54" rx="22" fill="${col}" stroke="#1d1b2b" stroke-width="7"/><rect x="32" y="52" width="136" height="22" fill="${col}"/>
    <circle cx="100" cy="82" r="28" fill="#ffcfa3" stroke="#1d1b2b" stroke-width="7"/><path d="M82 78q18-16 36 0" fill="#1d1b2b"/>
    ${Array.from({length:t},(_,n)=>`<circle cx="${100+(n-(t-1)/2)*30}" cy="146" r="11" fill="${col}" stroke="#1d1b2b" stroke-width="5"/>`).join("")}</svg>`;
});

/* ---------- Screens ---------- */
function window_(title,inner,cls=""){
  win.className="win "+cls;
  win.innerHTML=`<div class="bar"><i></i><i></i><i></i><span>${esc(title)}</span></div><div class="body">${inner}</div>`;
}
const say=(html,title="Profile Studio")=>window_(title,`<div class="say">${html}</div>`);
// A row of the five section badges, all earned.
const earned=()=>`<div class="earned">${SECTION.map((s,k)=>`<div style="--c:${s.col}"><i>${icon(k,52)}</i><span>${esc(s.gain)}</span></div>`).join("")}</div>`;
function intro(){
  show("intro","","Start assessment");
  paint(0);
  say(`<p class="sub">End of Skill assessment, about 25 minutes</p>
    <h1>Profile Studio</h1>
    <p>Your online profile is almost empty. Five sections need building: your inbox, your persona, your digital trail, your shield and your balance.</p>
    <p>Each question has its own window and its own way to answer: drag, slide, flip, switch, pin or tap. Every answer lifts your profile strength.</p>
    <ol class="steps"><li><b>1</b>Read the question as the window loads. Listen is there if you need it.</li><li><b>2</b>Answer it the way the window asks, then press Next. Back lets you change your mind.</li><li><b>3</b>Finish a section to unlock its badge on your profile.</li></ol>`);
}
function question(){
  const q=QUESTIONS[index],k=ILM_OF[index],s=SECTION[k],u=UI[index];
  show("question","","Next");
  paint(index);
  const again=isAnswered(index);                       // coming back to a question already answered: no waiting
  const how=q.type===MULTI?"Choose all the right answers.":"";
  window_(s.title,`${CHROME[k](k)}
    <div class="ask${q.question.length>100?" long":""}">
    <div class="meta"><span class="tag">${esc(s.name)}</span>${"speechSynthesis" in window?`<button class="listen" id="listen" type="button" aria-label="Read the question aloud"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 15h8l9-8v26l-9-8H6Z" fill="currentColor"/><path d="M29 14q6 6 0 12M33 9q10 11 0 22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>Listen</button>`:""}</div>
    <div class="qtext" id="qtext" tabindex="-1">${esc(q.question)}</div>
    <div class="status${again?" ready":""}" id="status"><i></i><span>${again?"Ready: change your answer if you like":"Loading the window"}</span><div class="wait"><b id="wait"></b></div></div>
    ${how?`<p class="how">${how}</p>`:""}
    <div class="inp k-${u.k}${again?"":" locked"}" id="inp" role="${q.type===MULTI?"group":"radiogroup"}" aria-labelledby="qtext"${again?"":" inert"}>${Inputs.html(CTX,u,order[index])}</div></div>`,`q q${k}`);
  win.style.setProperty("--c",s.col);
  const host=$("inp");
  host.querySelectorAll(".opt[data-i]:not(.drg)").forEach(b=>{b.onclick=()=>choose(+b.dataset.i);});
  Inputs.bind(CTX,host,u,order[index]);
  const w=$("wait");
  if(again){w.style.transform="scaleX(1)";refresh();}
  else{
    const time=q.question.length>LONG_QUESTION?READ_LONG:READ_SHORT;
    if(!still)w.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:time,easing:"linear",fill:"forwards"});else w.style.transform="scaleX(1)";
    nextBtn.disabled=true;
    $("qtext").focus({preventScroll:true});
    readTimer=setTimeout(()=>{host.classList.remove("locked");host.inert=false;$("status").classList.add("ready");$("status").querySelector("span").textContent=q.type===MULTI?"Ready: pick every right answer":"Ready: pick your answer";refresh();},time);
  }
  const l=$("listen");if(l)l.onclick=speak;
}
function milestone(k){
  const done=START[k]+SIZE[k],s=SECTION[k],nxt=SECTION[k+1];
  show("milestone",`Section ${k+1} of ${ILMS} complete`,"Continue");
  paint(done);
  say(`<div class="unlock" style="--c:${s.col}"><i>${icon(k,96)}</i><div><b>Badge earned</b><strong>${esc(s.gain)}</strong><span>${esc(s.title)}</span></div></div>
    <p class="sub">Section ${k+1} of ${ILMS} built</p>
    <h1>${esc(s.name)} unlocked!</h1>
    <p>Badge earned: <b>${esc(s.gain)}</b>. You have answered ${done} of ${TOTAL} questions.</p>
    <p>Next section: <b>${esc(nxt.name)}</b>. ${esc(nxt.topic)}.</p>`,"Profile Studio");
}
function confirmScreen(){
  show("confirm","Final submission","Confirm submit");
  paint(TOTAL);
  say(`${earned()}<p class="sub">Assessment complete</p>
    <h1>Ready to submit?</h1>
    <p>You have answered all ${TOTAL} questions. Once submitted, your answers are locked and cannot be changed.</p>
    <p>Your result summary will be displayed after submission.</p>`);
}
function report(){
  const s=score();
  show("report","Result report","End");
  paint(TOTAL,s);
  window_("Result report",`<div class="result"><h1>You scored ${s.pct.toFixed(1)}%</h1>
    <div class="card prize"><div class="award">${PRIZE[s.reward-1]}<div><strong>${REWARDS[s.reward-1]}</strong><span>${LEVEL_NAME[s.reward]}</span></div></div>
      <div class="points"><strong>${s.points}/${s.max}</strong><span>Profile points</span></div></div>
    <div class="card levels"><h2>Results by thinking level</h2>${levelBars(s)}</div>
    <div class="secs">${SECTION.map((c,k)=>`<div style="--c:${c.col}"><i>${icon(k,34)}</i><b>${esc(c.name)}</b><span>${s.ilm[k].p}/${s.ilm[k].max}</span></div>`).join("")}</div></div>`,"res");
}
function end(){
  show("end","","");
  paint(TOTAL);
  say(`${earned()}<h1>Thank you!</h1><p>Your profile is built. You have completed your Digital Citizenship assessment. Keep your voice real, your trail tidy and your accounts safe.</p>`);
}

/* ================= Assessment engine ================= */
function fit(){                               // fixed 1920 x 1080 stage, scaled to fit the window
  const s=Math.min(innerWidth/1920,innerHeight/1080);
  stage.style.transform=`translate(-50%,-50%) scale(${s})`;
}
const SPK='<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/>';
function setSound(on){
  sound=on;
  const b=$("soundBtn");
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+SPK+(on?'<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>':'<path d="M17 9l5 6M22 9l-5 6"/>')+'</svg>';
  b.setAttribute("aria-pressed",on);
  b.setAttribute("aria-label",on?"Sound on":"Sound off");
  const a=$("bgm");
  if(!on){a.pause();return;}
  a.volume=.16;
  const p=a.play();
  if(p)p.catch(()=>{if(sound)setSound(false);});
}
function show(name,label,button){
  clearTimeout(readTimer);
  if("speechSynthesis" in window)speechSynthesis.cancel();
  screen=name;
  stage.dataset.screen=name;
  nextBtn.hidden=!button;
  nextBtn.textContent=button;
  nextBtn.disabled=false;
  backBtn.style.visibility=(name==="question"&&index>0)||name==="milestone"||name==="confirm"?"visible":"hidden";
  drawProg();
}
function shuffle(list,seed){
  const a=list.slice();
  let x=(seed>>>0)||123456789;
  for(let i=a.length-1;i>0;i--){x=(1664525*x+1013904223)>>>0;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
// In the sheet nearly every right answer is the first option, so each single-answer question has a fixed
// place for its right answer (6 first, 7 second, 7 third) and the rest are shuffled around it.
const CORRECT_AT=[1,2,0,1,0,2,1,0,2,1,0,2,1,null,2,1,null,0,2,0,1,2];
function arrangeOptions(q,i){
  const a=shuffle(q.options.map((text,original)=>({text,original})),(i+1)*991+q.question.length);
  const to=CORRECT_AT[i];
  if(q.type==="MCQ"&&to!==null&&to!==undefined){
    const from=a.findIndex(o=>o.original===q.correct);
    [a[from],a[to]]=[a[to],a[from]];
  }
  return a;
}
function start(){
  index=0;
  answers=QUESTIONS.map(q=>q.type===MULTI?[]:null);
  order=QUESTIONS.map(arrangeOptions);
  setSound(true);
  question();
}
/* What the widgets use to talk to this page. Places are the order the options are shown in. */
const CTX={
  get multi(){return QUESTIONS[index].type===MULTI;},
  pick:i=>choose(i),
  sel:()=>{const a=answers[index];return order[index].map(o=>Array.isArray(a)?a.includes(o.original):a===o.original);},
  scale:()=>stage.getBoundingClientRect().width/1920
};
function choose(i){
  const host=$("inp"),q=QUESTIONS[index];
  if(moving||screen!=="question"||!host||host.classList.contains("locked")||!order[index][i])return;
  const o=order[index][i].original;
  if(q.type===MULTI){
    const a=answers[index],at=a.indexOf(o);
    if(at>=0)a.splice(at,1);else a.push(o);
  }else answers[index]=o;
  refresh();
}
// Shows the choices already made, tells the widget, and switches Next on when there is an answer.
function refresh(){
  const host=$("inp");
  if(screen!=="question"||!host)return;
  const sel=CTX.sel();
  host.querySelectorAll(".opt[data-i]").forEach(b=>{const on=sel[+b.dataset.i];b.classList.toggle("selected",on);b.setAttribute("aria-checked",on);});
  Inputs.update(CTX,host,UI[index],order[index]);
  nextBtn.disabled=host.classList.contains("locked")||!isAnswered(index);
  drawProg();
}
function speak(){
  if(!("speechSynthesis" in window))return;
  speechSynthesis.cancel();
  const q=QUESTIONS[index];
  const text=[q.question,...order[index].map((o,i)=>`${"ABC"[i]}. ${o.text}`)].join(" ");
  const u=new SpeechSynthesisUtterance(text);
  u.lang="en-GB";u.rate=.95;
  speechSynthesis.speak(u);
}
function isRight(q,i){
  const a=answers[i];
  if(q.type===MULTI)return Array.isArray(a)&&a.slice().sort().join()===q.correct.slice().sort().join();   // every right answer, and nothing else
  return a===q.correct;
}
function score(){
  const level={},ilm=ILM_NAMES.map(()=>({p:0,max:0}));
  Object.keys(POINTS).forEach(k=>{level[k]={p:0,max:0};});
  let points=0,correct=0,max=0;
  QUESTIONS.forEach((q,i)=>{
    const v=POINTS[q.thinking],k=ILM_OF[i];
    max+=v;level[q.thinking].max+=v;ilm[k].max+=v;
    if(!isRight(q,i))return;
    points+=v;correct++;level[q.thinking].p+=v;ilm[k].p+=v;
  });
  const pct=Math.round(points/max*1000)/10;
  return {level,ilm,points,correct,max,pct,reward:pct>=85?4:pct>=70?3:pct>=50?2:1};
}
function levelBars(s){
  return Object.entries(s.level).map(([k,v])=>
    `<div class="bar"><span>${esc(k)}</span><em>${v.p}/${v.max}</em><i><b style="width:${v.max?v.p/v.max*100:0}%"></b></i></div>`).join("");
}
function next(){
  if(moving||nextBtn.disabled||nextBtn.hidden)return;
  if(screen==="intro")start();
  else if(screen==="question"){
    const i=index,k=ILM_OF[i];
    glide(k,i+1,()=>{
      index=i+1;
      if(index>=TOTAL)confirmScreen();               // the last section goes straight to the submit page
      else if(ILM_OF[index]!==k)milestone(k);else question();
    });
  }
  else if(screen==="milestone"){question();}
  else if(screen==="confirm"){setSound(false);report();}
  else if(screen==="report"){end();["helpBtn","soundBtn","restartBtn"].forEach(id=>{$(id).disabled=true;});}
}
// Back goes to the question before; the answer is still there and can be changed until you submit.
function back(){
  if(moving)return;
  if(screen==="question"&&index>0){index--;question();}
  else if(screen==="milestone"){index--;question();}
  else if(screen==="confirm"){index=TOTAL-1;question();}
}
const dialogOpen=()=>document.querySelector(".overlay:not([hidden])");
const HAND='<svg class="hand" id="hand" viewBox="0 0 64 76" aria-hidden="true"><path d="M17 46V10a7 7 0 0 1 14 0v24c0-4 3-6 6-6s6 2 6 6c0-3 3-5 6-5s6 2 6 5c0-2 3-4 5-4s5 2 5 5v14c0 12-8 22-22 22h-4c-8 0-12-4-16-10L8 52c-2-3 0-7 4-7 3 0 5 2 5 4Z" fill="#fff" stroke="#14213d" stroke-width="4" stroke-linejoin="round"/><path d="M31 34v10M43 34v8M55 35v8" stroke="#14213d" stroke-width="3" stroke-linecap="round" fill="none"/></svg>';
/* The hint: a hand shows what to do on this question. It taps, drags or holds, and says it in one line. */
const HINT={
  drop:{from:".chip",to:"#slot",t:"Drag an answer into the box. Tapping it works too."},
  order:{from:".chip",to:".sl",t:"Drag the steps into order. Tapping them works too."},
  bin:{from:".bcard",to:"#bin",t:"Drag the odd one out into the bin."},
  stamp:{from:"#rub",to:".paper",t:"Drag the stamp onto your answer."},
  connect:{from:"#plug",to:".tgt",t:"Drag the plug to your answer."},
  slider:{from:"#knob",move:[330,0],t:"Slide the dial to your answer."},
  swipe:{from:"#tc",move:[360,0],t:"Swipe the card right to choose it, or tap Choose."},
  hold:{from:".holdc",hold:true,t:"Press and hold your answer until the ring fills."},
  carousel:{from:"#cr",t:"Tap the arrows to flip, then press the choose button."},
  dropdown:{from:"#ddf",t:"Tap the menu, then tap your answer."},
  switches:{t:"Tap a switch to turn it on."},thumbs:{t:"Tap the thumbs up on every right answer."},
  traffic:{from:".lamp",t:"Switch on the lamp beside your answer."},padlock:{t:"Tap the lock you want to open."},
  ballot:{t:"Tap a box to tick it."},balloons:{t:"Tap the balloon you choose."},bars:{t:"Tap a bar to raise it."},
  tabs:{t:"Tap the tab you want to open."},pin:{t:"Tap a note to pin it."},sheet:{t:"Tap the action you choose."},
  chat:{t:"Tap a reply to send it."},stairs:{t:"Tap the step you choose."},notify:{t:"Tap the notification you choose."}
};
let handAnims=[];
function help(open){
  const ov=$("overlay");
  handAnims.forEach(a=>a.cancel());handAnims=[];
  if(open&&moving)return;
  ov.hidden=!open;
  if(!open){ov.innerHTML="";$("helpBtn").focus();return;}
  const host=$("inp"),onQ=screen==="question"&&host,spec=onQ?(HINT[UI[index].k]||{}):{};
  const A=(onQ&&host.querySelector(spec.from||".opt"))||nextBtn;
  const B=onQ&&spec.to?host.querySelector(spec.to):null;
  const text=onQ?spec.t||"Tap your answer.":(screen==="intro"?"Press the green button to begin.":"Press the green button to carry on.");
  ov.innerHTML='<div class="hbub">'+text+'<small>Tap anywhere to close</small></div><i class="rip" id="rip"></i>'+HAND;
  const s=CTX.scale(),st=stage.getBoundingClientRect();
  const pt=el=>{const r=el.getBoundingClientRect();return [(r.left+r.width/2-st.left)/s,(r.top+r.height/2-st.top)/s];};
  const [ax,ay]=pt(A);
  let [bx,by]=B?pt(B):spec.move?[ax+spec.move[0],ay+spec.move[1]]:[ax,ay];
  const hand=$("hand"),rip=$("rip"),TX=41,TY=5;
  const at=(x,y,k)=>"translate("+(x-TX)+"px,"+(y-TY)+"px) scale("+(k||1)+")";
  rip.style.left=ax+"px";rip.style.top=ay+"px";
  if(still||!hand.animate){hand.style.transform=at(ax,ay);return;}
  const drag=B||spec.move;
  const frames=drag
    ?[{transform:at(ax+90,ay+110),opacity:0,offset:0},{transform:at(ax,ay),opacity:1,offset:.2},{transform:at(ax,ay,.88),opacity:1,offset:.28},{transform:at(bx,by,.88),opacity:1,offset:.7},{transform:at(bx,by),opacity:1,offset:.78},{transform:at(bx,by),opacity:0,offset:1}]
    :spec.hold
    ?[{transform:at(ax+90,ay+110),opacity:0,offset:0},{transform:at(ax,ay),opacity:1,offset:.2},{transform:at(ax,ay,.88),opacity:1,offset:.26},{transform:at(ax,ay,.88),opacity:1,offset:.8},{transform:at(ax,ay),opacity:1,offset:.86},{transform:at(ax,ay),opacity:0,offset:1}]
    :[{transform:at(ax+90,ay+110),opacity:0,offset:0},{transform:at(ax,ay),opacity:1,offset:.35},{transform:at(ax,ay,.86),opacity:1,offset:.5},{transform:at(ax,ay),opacity:1,offset:.65},{transform:at(ax,ay),opacity:0,offset:1}];
  const dur=drag?3200:spec.hold?3000:2000;
  handAnims.push(hand.animate(frames,{duration:dur,iterations:Infinity,easing:"ease-in-out"}));
  if(!drag)handAnims.push(rip.animate([{transform:"scale(.3)",opacity:0,offset:0},{transform:"scale(.3)",opacity:.9,offset:spec.hold?.26:.5},{transform:"scale(1.7)",opacity:0,offset:spec.hold?.8:.85},{transform:"scale(1.7)",opacity:0,offset:1}],{duration:dur,iterations:Infinity}));
}
function askRestart(open){
  if(open&&moving)return;
  $("overlayRestart").hidden=!open;
  (open?$("restartNo"):$("restartBtn")).focus();
}
function restart(){
  askRestart(false);
  clearTimeout(readTimer);
  index=0;answers=[];order=[];
  intro();
}
nextBtn.onclick=next;
backBtn.onclick=back;
$("helpBtn").onclick=()=>help(true);
$("overlay").onclick=()=>help(false);
$("soundBtn").onclick=()=>setSound(!sound);
$("restartBtn").onclick=()=>askRestart(true);
$("restartNo").onclick=()=>askRestart(false);
$("restartYes").onclick=restart;
addEventListener("keydown",e=>{
  if(dialogOpen()){
    if(e.key==="Escape"){help(false);askRestart(false);}
    if(e.key==="Tab")e.preventDefault();
    return;
  }
  const pick={1:0,2:1,3:2,4:3,a:0,b:1,c:2,d:3}[String(e.key).toLowerCase()];
  if(pick!==undefined&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!(e.target.closest&&e.target.closest("input,textarea")))choose(pick);
  else if(e.key==="Enter"&&!e.repeat&&!(e.target.closest&&e.target.closest("button"))){e.preventDefault();next();}
});
addEventListener("resize",fit);
fit();
setSound(false);
intro();
