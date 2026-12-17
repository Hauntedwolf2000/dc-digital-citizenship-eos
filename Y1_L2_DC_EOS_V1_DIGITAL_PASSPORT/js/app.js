"use strict";
/* My Digital Passport. Questions live in questions.js.
   The learner travels through five countries, one per ILM. Every answer adds a stamp to the passport page
   of the country they are in. Stamps count answers, never right or wrong. */
const POINTS={"Recall/Understand":4,"Application":6,"HOTS":10};
const TOTAL=QUESTIONS.length;                              // 18
const ILMS=ILM_NAMES.length;                               // 5 ILMs of 4, 3, 4, 4 and 3 questions
const ILM_OF=QUESTIONS.map(q=>q.ilm);
const SIZE=ILM_NAMES.map((_,k)=>ILM_OF.filter(x=>x===k).length);
const START=SIZE.map((_,k)=>SIZE.slice(0,k).reduce((a,b)=>a+b,0));
const READ_LONG=8000,READ_SHORT=5000,LONG_QUESTION=85;     // reading time before the options open
const ARRANGE="Arrange/Sequence",MULTI="Multi-select";
const isAnswered=i=>{const a=answers[i],q=QUESTIONS[i];if(a===undefined)return false;return q.type===ARRANGE?a.length===q.options.length:Array.isArray(a)?a.length>0:a!==null&&a!==undefined;};

const $=id=>document.getElementById(id);
const stage=$("stage"),nextBtn=$("nextBtn"),backBtn=$("backBtn"),prog=$("prog"),book=$("book"),pad=$("pad");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
let screen="intro",index=0,answers=[],order=[],sound=false,readTimer=null;

/* How each question is answered. Every card has its own way of answering; k is the widget (see inputs.js). */
const UI=[
  {"k":"switches","title":"Safety switches: switch on your answer"},
  {"k":"bin","title":"Drag the odd one out into the bin"},
  {"k":"padlock","title":"Tap the lock you want to open"},
  {"k":"order","title":"Drag the steps into order, or tap them"},
  {"k":"slider","title":"Slide the dial to your answer"},
  {"k":"sheet","title":"Raj's post: choose the reason"},
  {"k":"drop","shape":"plain","title":"Drag the best step into the journal","slot":"Drop the step here"},
  {"k":"pin","title":"Pin one note to the village board"},
  {"k":"dropdown","title":"Report menu","ph":"Choose what you would do","pick":"Your action"},
  {"k":"chat","title":"Tap a message to send it to your friend"},
  {"k":"carousel","title":"Flip through the plans","use":"Choose this plan","noun":"Plan"},
  {"k":"stamp","title":"Stamp the rule","mark":"RULE"},
  {"k":"ballot","title":"Tick one box"},
  {"k":"notify","app":"Messages","title":""},
  {"k":"swipe","title":"Swipe right to choose, left for another","noun":"Scene"},
  {"k":"bars","title":"Tap a bar to raise it"},
  {"k":"traffic","title":"Switch on the lamp beside your answer"},
  {"k":"thumbs","title":"Give a thumbs up to every right step"}
];
const INK="#14343b";
const S=`stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const COUNTRY=[
  {name:"Safe Surf Harbour",topic:"Touring the digital world",col:"#0e8f8b",short:"Harbour"},
  {name:"Footprint Beach",topic:"Your online journey and its traces",col:"#e8793a",short:"Beach"},
  {name:"Kindness Village",topic:"Online meanness and cyberbullying",col:"#d94c86",short:"Village"},
  {name:"Phishing Pond",topic:"CyberSmart: staying safe online",col:"#3a7fd6",short:"Pond"},
  {name:"Balance Hill",topic:"Screen time secrets",col:"#4a9d46",short:"Hill"}
];
const REWARDS=["Visitor Pass","Tourist Passport","Explorer Passport","Gold Citizen Passport"];

/* ---------- Scenes: one picture for each country, 740 x 330 ---------- */
const footprints=()=>Array.from({length:8},(_,i)=>{
  const x=80+i*50,y=292-i*11;
  return `<g transform="rotate(-14 ${x} ${y})" fill="#c48a3c"><ellipse cx="${x}" cy="${y}" rx="11" ry="19"/><ellipse cx="${x+24}" cy="${y-10}" rx="11" ry="19"/></g>`;
}).join("");
const SCENE=[
  // Safe Surf Harbour: a lighthouse, a boat with a shield sail and a padlock buoy
  `<rect width="740" height="330" fill="#bfe9fb"/><circle cx="650" cy="62" r="36" fill="#ffd23f" ${S}/>
   <path d="M0 196q46-22 92 0t92 0 92 0 92 0 92 0 92 0 92 0 92 0V330H0Z" fill="#3aa6d8" ${S}/>
   <path d="M30 252q30-14 60 0M290 284q30-14 60 0M540 262q30-14 60 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
   <path d="M104 206l26-134h60l26 134Z" fill="#fff" ${S}/><path d="M118 150h84l-8-36h-68Z" fill="#ef4b3c" ${S}/>
   <rect x="126" y="44" width="68" height="28" fill="#ffd23f" ${S}/><path d="M116 44h88l-44-30Z" fill="#ef4b3c" ${S}/>
   <path d="M216 50q26-18 52 0M228 66q14-10 28 0" fill="none" ${S}/>
   <path d="M350 210h170l-30 52H382Z" fill="#ff6a4d" ${S}/><path d="M436 210V100" ${S}/>
   <path d="M444 108l68 94h-68Z" fill="#fff" ${S}/><path d="M464 150h26v20q0 14-13 20-13-6-13-20Z" fill="#0e8f8b" ${S}/>
   <circle cx="636" cy="240" r="36" fill="#ef4b3c" ${S}/><rect x="618" y="238" width="36" height="26" rx="5" fill="#ffd23f" ${S}/>
   <path d="M625 238v-9q0-13 11-13t11 13v9" fill="none" ${S}/>`,
  // Footprint Beach: footprints that stay, a cloud that saves them, a sandcastle
  `<rect width="740" height="330" fill="#cdeefb"/><circle cx="90" cy="62" r="34" fill="#ffd23f" ${S}/>
   <rect y="112" width="740" height="64" fill="#3aa6d8"/><path d="M0 176q46-14 92 0t92 0 92 0 92 0 92 0 92 0 92 0 92 0" fill="none" stroke="#fff" stroke-width="6"/>
   <path d="M0 178q185-30 370 0t370 0V330H0Z" fill="#f6d58e" ${S}/>${footprints()}
   <path d="M474 96q-10-30 22-34 10-26 44-18 24-14 46 6 30 2 28 30Z" fill="#fff" ${S}/><path d="M520 78l14 14 28-34" fill="none" stroke="#0e8f8b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
   <rect x="560" y="246" width="120" height="54" fill="#e9b867" ${S}/><rect x="560" y="214" width="34" height="34" fill="#e9b867" ${S}/><rect x="646" y="214" width="34" height="34" fill="#e9b867" ${S}/>
   <path d="M620 246v-62" ${S}/><path d="M620 186l34 12-34 12Z" fill="#ef4b3c" ${S}/>`,
  // Kindness Village: three houses, a kind message, a block shield and a joke that hurts
  `<rect width="740" height="330" fill="#ffe3ee"/><rect y="256" width="740" height="74" fill="#7ccf7a" ${S}/>
   <rect x="40" y="150" width="170" height="108" fill="#ffd23f" ${S}/><path d="M26 152l99-66 99 66Z" fill="#ef4b3c" ${S}/><rect x="96" y="192" width="48" height="66" fill="#fff" ${S}/>
   <rect x="285" y="170" width="170" height="88" fill="#8fd8f5" ${S}/><path d="M271 172l99-62 99 62Z" fill="#8a5fd6" ${S}/><rect x="346" y="204" width="48" height="54" fill="#fff" ${S}/>
   <rect x="530" y="150" width="170" height="108" fill="#ff9d6a" ${S}/><path d="M516 152l99-66 99 66Z" fill="#0e8f8b" ${S}/><rect x="590" y="192" width="48" height="66" fill="#fff" ${S}/>
   <rect x="60" y="18" width="130" height="70" rx="18" fill="#fff" ${S}/><path d="M96 86l-6 22 28-22Z" fill="#fff" ${S}/><path d="M125 70q-34-22-22-40 10-12 22 2 12-14 22-2 12 18-22 40Z" fill="#ef4b3c" ${S}/>
   <rect x="300" y="24" width="130" height="70" rx="18" fill="#fff" ${S}/><path d="M340 92l-6 22 28-22Z" fill="#fff" ${S}/><path d="M365 38h30v22q0 14-15 22-15-8-15-22Z" fill="#0e8f8b" ${S}/><path d="M372 58l8 8 14-16" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
   <rect x="552" y="18" width="130" height="70" rx="18" fill="#fff" ${S}/><path d="M630 86l6 22-28-22Z" fill="#fff" ${S}/><path d="M584 54q8 6 16 0M628 54q8 6 16 0M598 72q16-8 32 0" fill="none" ${S}/>`,
  // Phishing Pond: a fish that is not fooled by the envelope on the hook
  `<rect width="740" height="330" fill="#d9f3d0"/><path d="M0 70q200 50 400 20t340 20V0H0Z" fill="#bfe6b6"/>
   <ellipse cx="370" cy="250" rx="352" ry="76" fill="#4fb4e0" ${S}/><path d="M120 250q30-12 60 0M520 270q30-12 60 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
   <ellipse cx="160" cy="226" rx="44" ry="14" fill="#4fbf6b" ${S}/><ellipse cx="620" cy="238" rx="44" ry="14" fill="#4fbf6b" ${S}/>
   <path d="M30 70L340 14" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><path d="M340 14V160" fill="none" stroke="${INK}" stroke-width="3"/>
   <path d="M340 160v22q0 16-16 12" fill="none" ${S}/><rect x="304" y="192" width="72" height="50" rx="6" fill="#fff" ${S}/><path d="M304 196l36 26 36-26" fill="none" ${S}/>
   <path d="M444 262q34-40 90-8 30-18 44-6-6 22-34 28 18 14 34 14-32 18-54 0-42 24-80-28Z" fill="#ff9d3a" ${S}/><circle cx="480" cy="248" r="13" fill="#fff" ${S}/><circle cx="476" cy="249" r="5" fill="${INK}"/>
   <path d="M466 228l26 8" fill="none" ${S}/>`,
  // Balance Hill: a seesaw with a tablet on one end and a ball and a tree on the other
  `<rect width="740" height="330" fill="#e6f5c9"/><circle cx="660" cy="64" r="40" fill="#fff" ${S}/><path d="M660 64V38M660 64l18 10" fill="none" ${S}/>
   <path d="M0 330V258q185-96 370-50t370 30V330Z" fill="#7ccf7a" ${S}/>
   <path d="M340 262l30-52 30 52Z" fill="#8a5a2b" ${S}/>
   <rect x="120" y="190" width="500" height="20" rx="10" fill="#ffd23f" ${S}/>
   <rect x="142" y="112" width="104" height="76" rx="12" fill="${INK}"/><rect x="152" y="122" width="84" height="56" rx="6" fill="#8fd8f5"/><path d="M168 150h52M168 164h32" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
   <circle cx="520" cy="164" r="26" fill="#fff" ${S}/><path d="M520 150l12 9-5 14h-14l-5-14Z" fill="${INK}"/>
   <path d="M576 188v-44" ${S}/><circle cx="576" cy="124" r="28" fill="#4fbf6b" ${S}/>`
];
const ICON=[
  `<path d="M60 26l24 10v20q0 20-24 31-24-11-24-31V36Z" fill="none"/><path d="M49 56l9 9 16-19" fill="none"/>`,
  `<ellipse cx="54" cy="64" rx="13" ry="20" fill="currentColor"/><circle cx="40" cy="36" r="5" fill="currentColor"/><circle cx="52" cy="30" r="5" fill="currentColor"/><circle cx="65" cy="31" r="5" fill="currentColor"/><circle cx="76" cy="38" r="5" fill="currentColor"/>`,
  `<path d="M60 88Q28 66 36 46q10-14 24 2 14-16 24-2 8 20-24 42Z" fill="none"/>`,
  `<path d="M28 60q22-26 50 0-28 26-50 0ZM78 60l18-14v28Z" fill="none"/><circle cx="48" cy="55" r="4" fill="currentColor"/>`,
  `<path d="M26 74h68M60 74l-12 18h24ZM34 60V46h14v14M74 56a8 8 0 1 0 16 0 8 8 0 1 0-16 0" fill="none"/>`
];
// A passport stamp: the ring and picture in the country's colour, tilted a little differently each time.
function stamp(k,q,fresh){
  const tilt=[-9,6,-4,10,-7,4][q%6];
  return `<svg class="stamp${fresh?" fresh":""}" viewBox="0 0 120 120" style="color:${COUNTRY[k].col};transform:rotate(${tilt}deg)" aria-hidden="true">
    <circle cx="60" cy="60" r="54" fill="#fff" fill-opacity=".6" stroke="currentColor" stroke-width="6"/><circle cx="60" cy="60" r="45" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 5"/>
    <g stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -6)">${ICON[k]}</g>
    <text x="60" y="98" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor" letter-spacing="1.5">STOP ${k+1}</text></svg>`;
}

/* ---------- The passport page ---------- */
/* The progress bar between Back and Next: a group for each country, a block for each question.
   A finished country shows its stamp. */
function drawProg(){
  const got=QUESTIONS.reduce((n,_,i)=>n+(isAnswered(i)?1:0),0);
  prog.innerHTML=COUNTRY.map((c,k)=>{
    const full=Array.from({length:SIZE[k]},(_,j)=>isAnswered(START[k]+j)).every(Boolean);
    return `<div class="pg${full?" full":""}" style="--c:${c.col};--n:${SIZE[k]}" title="${esc(c.name)}"><span class="pi">${full?stamp(k,k,false):k+1}</span><span class="sg">${Array.from({length:SIZE[k]},(_,j)=>{const i=START[k]+j;return `<i class="${isAnswered(i)?"on":""}${screen==="question"&&index===i?" now":""}"></i>`;}).join("")}</span></div>`;
  }).join("")+`<span class="pct">${Math.round(got/TOTAL*100)}%</span>`;
  prog.setAttribute("aria-valuenow",got);
}
function drawBook(k,done,fresh){
  const slots=Array.from({length:SIZE[k]},(_,j)=>{
    const q=START[k]+j;
    if(q<done)return `<div class="slot got">${stamp(k,q,fresh&&q===done-1)}</div>`;
    return `<div class="slot${screen==="question"&&q===index?" now":""}"><b>${q+1}</b></div>`;
  }).join("");
  book.innerHTML=`<div class="cover" style="--c:${COUNTRY[k].col}"><div class="page">
    <div class="ph"><div><span class="no">STOP ${k+1} OF ${ILMS}</span><h2>${esc(COUNTRY[k].name)}</h2></div><p>${esc(COUNTRY[k].topic)}</p></div>
    <div class="scene"><svg viewBox="0 0 740 330" aria-hidden="true">${SCENE[k]}</svg></div>
    <div class="slots n${SIZE[k]}">${slots}</div></div></div>`;
  book.setAttribute("aria-label",`Passport page for ${COUNTRY[k].name}: ${Math.max(0,Math.min(SIZE[k],done-START[k]))} of ${SIZE[k]} stamps.`);
}
function drawCover(){
  book.innerHTML=`<div class="cover closed"><div class="front">
    <svg class="emblem" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="86" fill="none" stroke="#ffd23f" stroke-width="8"/>
      <circle cx="100" cy="100" r="60" fill="none" stroke="#ffd23f" stroke-width="4" stroke-dasharray="4 8"/>
      <path d="M20 100h160M100 14c-40 40-40 132 0 172M100 14c40 40 40 132 0 172M34 62h132M34 138h132" fill="none" stroke="#ffd23f" stroke-width="5"/></svg>
    <h2>PASSPORT</h2><p>Digital Citizen</p>
    <ul>${COUNTRY.map((c,i)=>`<li style="--c:${c.col}"><i></i>${i+1}. ${esc(c.name)}</li>`).join("")}</ul>
    <div class="mrz">P&lt;ULIPSU&lt;&lt;DIGITAL&lt;CITIZEN&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br>L2DC&lt;5STOPS&lt;18QUESTIONS&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div></div></div>`;
  book.setAttribute("aria-label","A closed Digital Citizen passport.");
}
function drawResults(s){
  book.innerHTML=`<div class="cover results"><div class="page"><div class="ph"><div><span class="no">YOUR PASSPORT</span><h2>Stops completed</h2></div><p>Points earned in each country</p></div>
    <div class="rows">${COUNTRY.map((c,i)=>`<div class="row" style="--c:${c.col}">${stamp(i,i,false)}<div><h3>${i+1}. ${esc(c.name)}</h3><p>${esc(c.topic)}</p>
      <div class="meter"><b style="width:${s.ilm[i].max?s.ilm[i].p/s.ilm[i].max*100:0}%"></b></div></div><strong>${s.ilm[i].p}<small>/${s.ilm[i].max}</small></strong></div>`).join("")}</div></div></div>`;
  book.setAttribute("aria-label","Points earned in each country.");
}

/* ---------- Result badge: a passport with one star for each level ---------- */
const PRIZE=[0,1,2,3].map(i=>{
  const cover=["#9aa6a8","#3a7fd6","#0e8f8b","#e9a400"][i];
  const stars=Array.from({length:i+1},(_,n)=>`<path transform="translate(${100+(n-i/2)*34-12} 140)" d="M12 0l3.5 8 8.5.8-6.4 5.6 2 8.4-7.6-4.6-7.6 4.6 2-8.4L0 8.8l8.5-.8Z" fill="#ffd23f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`).join("");
  return `<svg viewBox="0 0 200 200" aria-hidden="true"><rect x="40" y="16" width="120" height="168" rx="14" fill="${cover}" stroke="${INK}" stroke-width="7"/>
    <circle cx="100" cy="76" r="30" fill="none" stroke="#ffd23f" stroke-width="6"/><path d="M70 76h60M100 46c-14 16-14 44 0 60M100 46c14 16 14 44 0 60" fill="none" stroke="#ffd23f" stroke-width="4"/>${stars}</svg>`;
});

/* ---------- Screens ---------- */
const stampRow=()=>`<div class="stamprow">${COUNTRY.map((_,i)=>stamp(i,i,false)).join("")}</div>`;
function say(html){pad.className="pad";pad.innerHTML=`<div class="card say">${html}</div>`;}
function intro(){
  show("intro","","Start assessment");
  drawCover();
  say(`<p class="sub">End of Skill assessment, about 20 minutes</p>
    <h1>My Digital Passport</h1>
    <p>Welcome, digital citizen! Your passport has five stops: a harbour, a beach, a village, a pond and a hill.</p>
    <p>Every question has its own way to answer: drag, slide, flip, switch, pin or tap. Every answer earns a stamp.</p>
    <ol class="steps"><li><b>1</b>Read the question. You can tap Listen to hear it.</li><li><b>2</b>Answer the way the card asks, then press Next. Back lets you change your mind.</li><li><b>3</b>Get your stamp and head for the next stop.</li></ol>
    <button class="listen" id="introListen" type="button"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 15h8l9-8v26l-9-8H6Z" fill="currentColor"/><path d="M29 14q6 6 0 12M33 9q10 11 0 22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>Listen</button>`);
  $("introListen").onclick=()=>playVO("intro",window.NARRATION?NARRATION.intro:"");
}
function question(){
  const q=QUESTIONS[index],k=ILM_OF[index],u=UI[index];
  show("question","","Next");
  drawBook(k,index,false);
  const again=isAnswered(index);                       // coming back to a question already answered: no waiting
  const how=q.type===ARRANGE?"Put the steps in the order you would do them.":q.type===MULTI?"Choose all the right answers.":"";
  pad.className="pad";
  pad.innerHTML=`<div class="card ask" style="--c:${COUNTRY[k].col}">
    <div class="meta"><span class="gate">${esc(COUNTRY[k].short)} gate</span>${"speechSynthesis" in window?`<button class="listen" id="listen" type="button" aria-label="Read the question aloud"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 15h8l9-8v26l-9-8H6Z" fill="currentColor"/><path d="M29 14q6 6 0 12M33 9q10 11 0 22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>Listen</button>`:""}</div>
    <div class="qtext" id="qtext" tabindex="-1">${esc(q.question)}</div>
    <div class="status${again?" ready":""}" id="status"><i></i><span>${again?"Your turn: change your answer if you like":"The gate officer is checking your papers"}</span><div class="wait"><b id="wait"></b></div></div>
    ${how?`<p class="how">${how}</p>`:""}
    <div class="inp k-${u.k}${again?"":" locked"}" id="inp" role="group" aria-labelledby="qtext"${again?"":" inert"}>${Inputs.html(CTX,u,order[index])}</div></div>`;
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
    readTimer=setTimeout(()=>{host.classList.remove("locked");host.inert=false;$("status").classList.add("ready");$("status").querySelector("span").textContent=q.type===ARRANGE?"Your turn: put the steps in order":q.type===MULTI?"Your turn: pick every right answer":"Your turn: pick your answer";refresh();},time);
  }
  const l=$("listen");if(l)l.onclick=speak;
  autoVO("q"+(index+1));
}
function milestone(k){
  const done=START[k]+SIZE[k],last=k===ILMS-1;
  show("milestone",`Stop ${k+1} of ${ILMS} complete`,"Continue");
  drawBook(k,done,false);
  const nxt=COUNTRY[k+1];
  say(`<div class="bigstamp">${stamp(k,k,true)}</div>
    <p class="sub">Stop ${k+1} of ${ILMS}</p>
    <h1>${esc(COUNTRY[k].name)} stamped!</h1>
    <p>You have answered ${done} of ${TOTAL} questions.</p>
    <p>Next stop: <b>${esc(nxt.name)}</b>. ${esc(nxt.topic)}.</p>`);
  autoVO("m"+(k+1));
}
function confirmScreen(){
  show("confirm","Final submission","Confirm submit");
  drawBook(ILMS-1,TOTAL,false);
  say(`${stampRow()}<p class="sub">Assessment complete</p>
    <h1>Ready to submit?</h1>
    <p>You have answered all ${TOTAL} questions. Once submitted, your answers are locked and cannot be changed.</p>
    <p>Your result summary will be displayed after submission.</p>`);
  autoVO("submit");
}
function report(){
  const s=score();
  show("report","Result report","End");
  drawResults(s);
  pad.className="pad result";
  pad.innerHTML=`<h1>You scored ${s.pct.toFixed(1)}%</h1>
    <div class="card prize"><div class="award">${PRIZE[s.reward-1]}<div><strong>${REWARDS[s.reward-1]}</strong><span>Passport level ${s.reward} of 4</span></div></div>
      <div class="points"><strong>${s.points}/${s.max}</strong><span>Passport points</span></div></div>
    <div class="card levels"><h2>Results by thinking level</h2>${levelBars(s)}</div>`;
  autoVO("r"+s.reward);
}
function end(){
  show("end","","");
  drawCover();
  say(`${stampRow()}<h1>Thank you!</h1><p>Your passport is stamped. You have completed your Digital Citizenship assessment. Keep being kind, careful and smart online!</p>`);
  autoVO("end");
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
  if(!on){stopVO();a.pause();return;}
  a.volume=.16;
  const p=a.play();
  if(p)p.catch(()=>{if(sound)setSound(false);});
}
function show(name,label,button){
  clearTimeout(readTimer);
  stopVO();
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
// Options are shuffled the same way every time. A sequence is never shown already in its right order.
// In the sheet nearly every right answer is the first option, so each single-answer question has a fixed
// place for its right answer (5 first, 6 second, 5 third in all) and the rest are shuffled around it.
const CORRECT_AT=[1,2,0,null,1,0,2,1,0,2,1,2,0,1,2,0,1,null];
function arrangeOptions(q,i){
  const base=q.options.map((text,original)=>({text,original}));
  let seed=(i+1)*997+q.question.length,a=shuffle(base,seed);
  while(q.type===ARRANGE&&a.map(o=>o.original).join()===q.correct.join())a=shuffle(base,++seed);
  const to=CORRECT_AT[i];
  if(q.type==="MCQ"&&to!==null&&to!==undefined){
    const from=a.findIndex(o=>o.original===q.correct);
    [a[from],a[to]]=[a[to],a[from]];
  }
  return a;
}
function start(){
  index=0;
  answers=QUESTIONS.map(q=>q.type===MULTI||q.type===ARRANGE?[]:null);
  order=QUESTIONS.map(arrangeOptions);
  setSound(true);
  question();
}
/* What the widgets use to talk to this page. Places are the order the options are shown in. */
const CTX={
  get multi(){return QUESTIONS[index].type!=="MCQ";},
  pick:i=>choose(i),
  sel:()=>{const a=answers[index];return order[index].map(o=>Array.isArray(a)?a.includes(o.original):a===o.original);},
  seq:()=>(answers[index]||[]).map(orig=>order[index].findIndex(o=>o.original===orig)),
  scale:()=>stage.getBoundingClientRect().width/1920
};
function choose(i){
  const host=$("inp"),q=QUESTIONS[index];
  if(moving||screen!=="question"||!host||host.classList.contains("locked")||!order[index][i])return;
  const o=order[index][i].original;
  if(q.type===MULTI||q.type===ARRANGE){
    const a=answers[index],at=a.indexOf(o);
    if(at>=0)a.splice(at,1);else a.push(o);
  }else answers[index]=o;
  refresh();
}
// Shows the choices already made, tells the widget, and switches Next on when the answer is complete.
function refresh(){
  const host=$("inp");
  if(screen!=="question"||!host)return;
  const sel=CTX.sel();
  host.querySelectorAll(".opt[data-i]").forEach(b=>{const on=sel[+b.dataset.i];b.classList.toggle("selected",on);b.setAttribute("aria-checked",on);});
  Inputs.update(CTX,host,UI[index],order[index]);
  nextBtn.disabled=host.classList.contains("locked")||!isAnswered(index);
  drawProg();
}
/* ---------- Voice-over ----------
   A recorded clip vo/<clip id>.mp3 (made in VO Studio from narration.js) plays on its screen when the file exists.
   With no file the screen is silent. The Listen button on a question and on the start page falls back to the browser voice. */
let clip=null;const noClip={};
function browserSpeak(text){
  if(!("speechSynthesis" in window))return;
  const u=new SpeechSynthesisUtterance(text);
  u.lang="en-GB";u.rate=.92;
  speechSynthesis.speak(u);
}
function stopVO(){
  if(clip){clip.onended=clip.onerror=null;clip.pause();clip=null;}
  if("speechSynthesis" in window)speechSynthesis.cancel();
  $("bgm").volume=.16;
}
function playVO(id,fallback){
  stopVO();
  if(noClip[id]){if(fallback)browserSpeak(fallback);return;}
  const a=clip=new Audio("vo/"+id+".mp3");
  const back=()=>{if(clip===a){clip=null;$("bgm").volume=.16;}};
  a.onended=back;
  a.onerror=()=>{noClip[id]=true;back();if(fallback)browserSpeak(fallback);};
  $("bgm").volume=.05;                                   // the music steps back while the voice talks
  const p=a.play();
  if(p&&p.catch)p.catch(back);
}
const autoVO=id=>{if(sound&&window.NARRATION&&NARRATION[id])playVO(id);};
const speak=()=>playVO("q"+(index+1),[QUESTIONS[index].question,...order[index].map((o,i)=>`${i+1}. ${o.text}`)].join(" "));
function isRight(q,i){
  const a=answers[i];
  if(q.type===ARRANGE)return Array.isArray(a)&&a.join()===q.correct.join();            // the whole order must match
  if(q.type===MULTI)return Array.isArray(a)&&a.slice().sort().join()===q.correct.slice().sort().join();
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
      if(index>=TOTAL)confirmScreen();               // the last stop goes straight to the submit page
      else if(ILM_OF[index]!==k)milestone(k);else question();
    });
  }
  else if(screen==="milestone"){question();}
  else if(screen==="confirm"){$("bgm").pause();report();}     // the music stops, the voice stays on for the result
  else if(screen==="report"){end();["helpBtn","soundBtn","restartBtn"].forEach(id=>{$(id).disabled=true;});}
}
// Back goes to the question before; the answer is still there and can be changed until you submit.
function back(){
  if(moving)return;
  if(screen==="question"&&index>0){index--;question();}
  else if(screen==="milestone"){index--;question();}
  else if(screen==="confirm"){index=TOTAL-1;question();}
}
/* After each answer the passport page slides in, updates, and slides out; then the next question slides in. */
let moving=false;
const EASE="cubic-bezier(.25,.9,.3,1)";
const glideEl=document.createElement("div");glideEl.className="glide";glideEl.hidden=true;stage.appendChild(glideEl);
const slideIn=el=>{if(!still&&el.animate)el.animate([{transform:"translateX(70%)",opacity:0},{transform:"none",opacity:1}],{duration:460,easing:EASE});};
function glide(k,done,go){
  if(still||!pad.animate){go();return;}
  moving=true;nextBtn.disabled=true;backBtn.disabled=true;
  stopVO();
  const out=pad.animate([{transform:"none",opacity:1},{transform:"translateX(-70%)",opacity:0}],{duration:380,easing:"ease-in",fill:"forwards"});
  setTimeout(()=>{
    drawBook(k,done,true);
    const r=book.getBoundingClientRect(),sc=CTX.scale(),blk=book;
    const c=blk.cloneNode(true);c.removeAttribute("id");c.style.cssText="width:"+r.width/sc+"px;height:"+r.height/sc+"px;margin:0";
    blk.style.visibility="hidden";
    glideEl.innerHTML="";glideEl.appendChild(c);glideEl.hidden=false;
    const shade=glideEl.animate([{background:"rgba(10,8,20,0)"},{background:"rgba(10,8,20,.55)"}],{duration:420,fill:"forwards"});
    c.animate([{transform:"translateX(120%)"},{transform:"none"}],{duration:520,easing:EASE});
    c.querySelectorAll(".stamp.fresh").forEach(e=>{e.style.animationDelay=".6s";});
    setTimeout(()=>{
      c.animate([{transform:"none"},{transform:"translateX(-120%)"}],{duration:450,easing:"ease-in",fill:"forwards"});
      glideEl.animate([{background:"rgba(10,8,20,.55)"},{background:"rgba(10,8,20,0)"}],{duration:450,fill:"forwards"});
    },2020);
    setTimeout(()=>{
      glideEl.hidden=true;glideEl.innerHTML="";shade.cancel();blk.style.visibility="";out.cancel();
      moving=false;backBtn.disabled=false;
      go();slideIn(pad);
    },2470);
  },380);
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
  const pick={1:0,2:1,3:2,4:3}[e.key];
  if(pick!==undefined&&!e.ctrlKey&&!e.metaKey&&!e.altKey)choose(pick);
  else if(e.key==="Enter"&&!e.repeat&&!(e.target.closest&&e.target.closest("button"))){e.preventDefault();next();}
});
addEventListener("resize",fit);
fit();
setSound(false);
intro();
