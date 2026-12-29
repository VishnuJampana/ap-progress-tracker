"use strict";
const T = {
 en:{mine:"My district",upd:"Updates",now:"News & Tourism",report:"Report a mistake",projects:"Projects",investnav:"Invest in AP",future:"Future plans",allsec:"All sectors",alld:"All districts",search:"Search projects",open:"See full details",close:"Close",found:"projects",tapd:"Tap a district to zoom in. Tap a dot to see the project.",reset:"Whole state",futureh:"What is planned next",futuresub:"Announced or approved. Construction has not been confirmed for these.",about:"About",switch:"తెలుగు",hero:"Andhra Pradesh, project by project.",sub:"What was proposed, what has started, and what is running. Every figure has a source.",
  lakh:"lakh crore rupees",asof:"Government figures as of November 2026. We found no official total for projects already operating.",source:"Source",
  map:"On the map",all:"All",tracked:"Tracked projects",sample:"A selection of major projects, not every project in the state.",
  announced:"Announced",approved:"Approved",grounded:"Grounded",building:"Building",operating:"Operating",
  district:"District",company:"Company",sector:"Sector",invest:"Investment",jobs:"Jobs",none:"Not collected yet",timeline:"Timeline",sources:"Sources",checked:"Last updated",note:"Worth knowing",back:"← All projects",empty:"No projects at this stage yet.",error:"Could not load the data. Is server.py running?",missing:"Page not found.",
  disclaimer:"Independent project. Not affiliated with the Telugu Desam Party, the Government of Andhra Pradesh or any company listed.",mapnote:"District boundaries: Local Government Directory data via India Geodata, CC0 (26 districts; newer districts are not shown). Page views are counted anonymously with GoatCounter, without cookies.",
  abouth:"How this tracker works",about1:"Announced: a company or government has stated a plan. Approved: a board or government body has cleared it. Grounded: groundbreaking or foundation stone. Building: a source reports construction. Operating: it is in use.",contacth:"Contact",contact:"Questions, corrections or feedback? Email",about2:"We do not estimate completion percentages. Dates for future milestones are targets and can change."},
 te:{mine:"నా జిల్లా",now:"వార్తలు, పర్యాటకం",upd:"నవీకరణలు",report:"తప్పు తెలియజేయండి",projects:"ప్రాజెక్టులు",investnav:"పెట్టుబడి",future:"భవిష్యత్ ప్రణాళికలు",allsec:"అన్ని రంగాలు",alld:"అన్ని జిల్లాలు",search:"ప్రాజెక్టులు వెతకండి",open:"పూర్తి వివరాలు",close:"మూసివేయి",found:"ప్రాజెక్టులు",tapd:"జిల్లాను తాకితే దగ్గరగా కనిపిస్తుంది. చుక్కను తాకితే ప్రాజెక్టు వివరాలు.",reset:"రాష్ట్రం మొత్తం",futureh:"తర్వాత ఏం రాబోతోంది",futuresub:"ప్రకటించినవి లేదా ఆమోదించినవి. వీటి నిర్మాణం ధృవీకరించలేదు.",about:"గురించి",switch:"English",hero:"ఆంధ్రప్రదేశ్ — ప్రాజెక్టుల వారీగా.",sub:"ఏది ప్రతిపాదించారు, ఏది ప్రారంభమైంది, ఏది పనిచేస్తోంది. ప్రతి అంకెకు మూలం ఉంది.",
  lakh:"లక్షల కోట్ల రూపాయలు",asof:"2026 నవంబర్ నాటి ప్రభుత్వ గణాంకాలు. ఇప్పటికే పనిచేస్తున్న ప్రాజెక్టుల అధికారిక మొత్తం మాకు దొరకలేదు.",source:"మూలం",
  map:"పటంలో",all:"అన్నీ",tracked:"పరిశీలిస్తున్న ప్రాజెక్టులు",sample:"ప్రధాన ప్రాజెక్టుల ఎంపిక; రాష్ట్రంలోని ప్రతి ప్రాజెక్టు కాదు.",
  announced:"ప్రకటించారు",approved:"ఆమోదం",grounded:"శంకుస్థాపన",building:"నిర్మాణంలో",operating:"పనిచేస్తోంది",
  district:"జిల్లా",company:"సంస్థ",sector:"రంగం",invest:"పెట్టుబడి",jobs:"ఉద్యోగాలు",none:"ఇంకా సేకరించలేదు",timeline:"కాలక్రమం",sources:"మూలాలు",checked:"చివరి నవీకరణ",note:"గమనించాల్సినవి",back:"← అన్ని ప్రాజెక్టులు",empty:"ఈ దశలో ఇంకా ప్రాజెక్టులు లేవు.",error:"సమాచారం లోడ్ కాలేదు. server.py నడుస్తోందా?",missing:"పేజీ కనబడలేదు.",
  disclaimer:"ఇది స్వతంత్ర ప్రాజెక్టు. తెలుగుదేశం పార్టీ, ఆంధ్రప్రదేశ్ ప్రభుత్వం లేదా ఇక్కడ పేర్కొన్న సంస్థలతో సంబంధం లేదు.",mapnote:"జిల్లా సరిహద్దులు: లోకల్ గవర్నమెంట్ డైరెక్టరీ డేటా, India Geodata ద్వారా, CC0 (26 జిల్లాలు; కొత్త జిల్లాలు చూపలేదు). పేజీ వీక్షణలను GoatCounter ద్వారా, కుకీలు లేకుండా, అజ్ఞాతంగా లెక్కిస్తాము.",
  contacth:"సంప్రదించండి",contact:"ప్రశ్నలు, సవరణలు లేదా అభిప్రాయాల కోసం ఈమెయిల్ చేయండి:",abouth:"ఈ ట్రాకర్ ఎలా పనిచేస్తుంది",about1:"ప్రకటించారు: ప్రణాళిక వెల్లడించారు. ఆమోదం: బోర్డు లేదా ప్రభుత్వ సంస్థ అనుమతించింది. శంకుస్థాపన: భూమిపూజ జరిగింది. నిర్మాణంలో: పనులు జరుగుతున్నట్లు మూలం ఉంది. పనిచేస్తోంది: వినియోగంలో ఉంది.",about2:"పూర్తి శాతాలను మేము అంచనా వేయము. భవిష్యత్ తేదీలు లక్ష్యాలు మాత్రమే; మారవచ్చు."}
};
const STAGES=["announced","approved","grounded","building","operating"];
const app=document.getElementById("app");
let lang="en", filter="all", db=null;
try{lang=localStorage.getItem("lang")==="te"?"te":"en"}catch(e){}

const t=k=>T[lang][k];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tr=o=>esc(o&&typeof o==="object"?o[lang]||o.en:o);
const url=u=>/^https?:\/\//i.test(u)?esc(u):"#";
const link=s=>`<a href="${url(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>${s.date?` <span class="small">(${esc(s.date)})</span>`:""}`;
const badge=s=>`<span class="badge" style="color:var(--${esc(s)})"><span class="dot" style="background:var(--${esc(s)})"></span>${esc(t(s)||s)}</span>`;

const F={sector:"all",district:"all",q:""};
let selected=null, membership=null;
const reduce=matchMedia("(prefers-reduced-motion: reduce)");

function matches(p){
  const q=F.q.trim().toLowerCase();
  return (filter==="all"||p.stage===filter)&&(F.sector==="all"||p.sector.en===F.sector)
    &&(F.district==="all"||membership?.[p.id]===F.district)
    &&(!q||[p.name.en,p.name.te,p.company,p.district.en,p.district.te].join(" ").toLowerCase().includes(q));
}
const card=(p,i)=>`<a class="card reveal" style="--i:${i%9}" href="#/project/${esc(p.id)}">${badge(p.stage)}<h3>${tr(p.name)}</h3><p class="small">${tr(p.district)} · ${tr(p.sector)}</p><p>${p.investment?tr(p.investment):""}</p></a>`;
function results(){
  const list=db.projects.filter(matches);
  return `<p class="small count">${list.length} ${t("found")}</p><div class="cards">${list.map(card).join("")||`<p>${t("empty")}</p>`}</div>`;
}
function cards(){
  const chips=["all",...STAGES].map(s=>`<button type="button" data-f="${s}" aria-pressed="${s===filter}">${t(s)}</button>`).join("");
  const sectors=[...new Map(db.projects.map(p=>[p.sector.en,p.sector])).values()];
  return `<section class="alt" id="list"><div class="wrap"><h2 class="reveal">${t("tracked")}</h2><p class="small sub">${t("sample")}</p>
  <div class="tools"><input id="q" type="search" placeholder="${t("search")}" aria-label="${t("search")}" value="${esc(F.q)}">
  <select id="sector" aria-label="${t("sector")}"><option value="all">${t("allsec")}</option>${sectors.map(x=>`<option value="${esc(x.en)}" ${F.sector===x.en?"selected":""}>${tr(x)}</option>`).join("")}</select></div>
  <div class="filters">${chips}</div><div id="results">${results()}</div></div></section>`;
}
function future(){
  const list=db.projects.filter(p=>p.stage==="announced"||p.stage==="approved");
  return `<section><div class="wrap"><h1 class="reveal">${t("futureh")}</h1><p class="lead reveal">${t("futuresub")}</p><div class="cards spaced">${list.map(card).join("")}</div></div></section>`;
}
function home(){
  const s=db.summary,m=db.map;
  return `<section class="center hero"><div class="wrap"><h1 class="reveal">${t("hero")}</h1><p class="lead reveal" style="--i:1">${t("sub")}</p>
  <div class="stats">${s.figures.map((f,i)=>`<div class="stat reveal" style="--i:${i+2}"><span>${tr(f.label)}</span><b data-count="${esc(f.value)}">${esc(f.value)}</b><span>${t("lakh")}<br>${esc(f.projects)} ${tr(f.unit)}</span></div>`).join("")}</div>
  <p class="small src">${t("asof")}<br>${t("source")}: ${link(s.source)}</p></div></section>
  <section><div class="wrap"><h2 class="reveal">${t("map")}</h2><p class="small sub">${t("tapd")}</p>
  <ul class="legend">${STAGES.map(k=>`<li>${badge(k)}</li>`).join("")}</ul>
  <div class="tools"><select id="district" aria-label="${t("district")}"><option value="all">${t("alld")}</option>${m.districts.map(d=>`<option ${F.district===d.name?"selected":""}>${esc(d.name)}</option>`).join("")}</select>
  <button type="button" id="reset">${t("reset")}</button></div>
  <div class="mapgrid"><div class="mapbox reveal"><svg class="map" viewBox="-15 -15 ${m.width+30} ${m.height+30}" role="group" aria-label="${t("map")}">
  <g>${m.districts.map(d=>`<path data-d="${esc(d.name)}" d="${esc(d.d)}"><title>${esc(d.name)}</title></path>`).join("")}</g>
  <g>${db.projects.map((p,i)=>`<g class="pin" data-id="${esc(p.id)}" role="button" tabindex="0" aria-label="${tr(p.name)}" style="--i:${i}"><circle class="ring" r="9" stroke="var(--${esc(p.stage)})"/><circle class="core" r="9" fill="var(--${esc(p.stage)})"/><title>${tr(p.name)}</title></g>`).join("")}</g></svg>
  </div>
  <ul class="list" id="maplist"></ul></div></div></section>${cards()}`;
}

/* ---------- map ---------- */
const project=p=>{const m=db.map;return[(p.lon-m.lon0)*m.k*m.scale,(m.lat1-p.lat)*m.scale]};
let box=null, anim=0;
function setupMap(){
  const svg=app.querySelector(".map"); if(!svg) return;
  const paths=[...svg.querySelectorAll("path")];
  // map boundaries use some older district names; Markapuram is not drawn separately yet
  const alias={"Nellore":"Sri Potti Sriramulu Nellore","YSR Kadapa":"YSR","Anantapur":"Anantapuramu","Markapuram":"Prakasam"};
  membership??=Object.fromEntries(db.projects.map(p=>[p.id,alias[p.district.en]||p.district.en]));
  zoom(F.district,false); showSheet();
}
function layout(svg,w){
  const paths=[...svg.querySelectorAll("path")];
  const unit=w/(svg.clientWidth||600);            // map units per screen pixel
  const r=5.5*unit, gap=2.15*r, placed=[];
  const inside=(x,y)=>{const pt=svg.createSVGPoint();pt.x=x;pt.y=y;return paths.some(e=>e.isPointInFill(pt))};
  for(const p of db.projects){
    let[x0,y0]=project(p);
    const home=paths.find(e=>e.dataset.d===membership[p.id]);
    const within=(x,y)=>{const pt=svg.createSVGPoint();pt.x=x;pt.y=y;return home?home.isPointInFill(pt):inside(x,y)};
    if(home&&!within(x0,y0)){const c=home.getBBox(),cx=c.x+c.width/2,cy=c.y+c.height/2;
      for(let k=1;k<=20&&!within(x0,y0);k++){x0+=(cx-x0)*.12;y0+=(cy-y0)*.12}}
    let x=x0,y=y0,found=false;
    // spiral out inside the district; in crowded districts allow dots to sit closer
    for(const tight of [1,.8,.6,.4]){
      for(let n=0;n<250&&!found;n++){
        const a=n*2.4,d=gap*.4*Math.sqrt(n),cx=x0+Math.cos(a)*d,cy=y0+Math.sin(a)*d;
        if(within(cx,cy)&&!placed.some(q=>Math.hypot(q[0]-cx,q[1]-cy)<gap*tight)){x=cx;y=cy;found=true}
      }
      if(found) break;
    }
    placed.push([x,y]);
    const g=svg.querySelector(`.pin[data-id="${p.id}"]`);
    g.style.transform=`translate(${x}px,${y}px)`;
    g.querySelectorAll("circle").forEach(c=>{c.setAttribute("r",r);c.style.strokeWidth=1.6*unit+"px"});
  }
}
function zoom(name,animate){
  const svg=app.querySelector(".map"),m=db.map; if(!svg) return;
  let to=[-15,-15,m.width+30,m.height+30];
  const path=name!=="all"&&svg.querySelector(`path[data-d="${CSS.escape(name)}"]`);
  if(path){const b=path.getBBox(),side=Math.max(b.width,b.height*to[2]/to[3])*1.25,h=side*to[3]/to[2];
    to=[b.x+b.width/2-side/2,b.y+b.height/2-h/2,side,h]}
  svg.querySelectorAll("path").forEach(e=>e.classList.toggle("on",e.dataset.d===name));
  const from=animate&&box&&!reduce.matches?box:to, start=performance.now();
  cancelAnimationFrame(anim);
  const step=now=>{const k=Math.min(1,(now-start)/800),e=1-Math.pow(1-k,4);
    box=from.map((v,i)=>v+(to[i]-v)*(from===to?1:e));svg.setAttribute("viewBox",box.join(" "));
    if(from!==to&&k<1) anim=requestAnimationFrame(step)};
  step(start); layout(svg,to[2]); refreshPins();
}
function refreshPins(){
  app.querySelectorAll(".pin").forEach(g=>{const p=db.projects.find(x=>x.id===g.dataset.id);
    const show=matches(p);g.classList.toggle("off",!show);g.setAttribute("tabindex",show?0:-1);g.classList.toggle("sel",g.dataset.id===selected)});
  const ul=app.querySelector("#maplist");
  if(ul) ul.innerHTML=db.projects.filter(matches).map(p=>`<li><button type="button" data-id="${esc(p.id)}" aria-pressed="${p.id===selected}"><span>${tr(p.name)}</span>${badge(p.stage)}</button></li>`).join("")||`<li class="small">${t("empty")}</li>`;
}
function showSheet(){
  const el=document.querySelector("#sheet");
  const p=app.querySelector(".map")&&db.projects.find(x=>x.id===selected);
  if(!p){el.classList.remove("open");el.inert=true;return}
  const at=STAGES.indexOf(p.stage), row=(k,v)=>v?`<div><dt>${t(k)}</dt><dd>${v}</dd></div>`:"";
  el.inert=false;
  el.innerHTML=`<div class="sheetin"><button type="button" class="x" aria-label="${t("close")}">×</button>${badge(p.stage)}<h3>${tr(p.name)}</h3><p>${tr(p.summary)}</p>
  <div class="bar">${STAGES.map((_,i)=>`<i class="${i<=at?"done":""}" style="--i:${i}"></i>`).join("")}</div>
  <dl>${row("company",esc(p.company))}${row("district",tr(p.district))}${row("invest",p.investment&&tr(p.investment))}${row("jobs",p.jobs&&tr(p.jobs))}</dl>
  <a class="go" href="#/project/${esc(p.id)}">${t("open")} →</a></div>`;
  el.classList.add("open");
}
function select(id){selected=id;showSheet();refreshPins()}

/* ---------- motion ---------- */
let watcher=null;
function motion(){
  watcher?.disconnect();
  if(reduce.matches||!("IntersectionObserver" in window)){app.querySelectorAll(".reveal").forEach(e=>e.classList.add("in"));return}
  watcher=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");watcher.unobserve(e.target);
    const b=e.target.querySelector("[data-count]"); if(b) countUp(b)}),{threshold:.12});
  app.querySelectorAll(".reveal").forEach(e=>watcher.observe(e));
}
function countUp(el){
  const end=+el.dataset.count,start=performance.now();
  const step=now=>{const k=Math.max(0,Math.min(1,(now-start)/1400));el.textContent=(end*(1-Math.pow(1-k,3))).toFixed(1);if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}
function detail(id){
  const p=db.projects.find(x=>x.id===id);
  if(!p) return `<section><div class="wrap"><h2>${t("missing")}</h2></div></section>`;
  const at=STAGES.indexOf(p.stage);
  const fact=(k,v)=>`<div><dt>${t(k)}</dt><dd>${v||t("none")}</dd></div>`;
  return `<section><div class="wrap"><p><a href="#/projects">${t("back")}</a></p><p style="margin-top:20px">${badge(p.stage)}</p><h1>${tr(p.name)}</h1><p class="lead">${tr(p.summary)}</p>
  <ol class="steps">${STAGES.map((s,i)=>`<li class="${i<=at?"done":""}" ${i===at?'aria-current="step"':""}>${t(s)}</li>`).join("")}</ol>
  <dl class="facts">${fact("company",esc(p.company))}${fact("district",tr(p.district))}${fact("sector",tr(p.sector))}${fact("invest",p.investment&&tr(p.investment))}${fact("jobs",p.jobs&&tr(p.jobs))}${fact("checked",esc(p.lastChecked))}</dl>
  ${p.note?`<div class="note"><strong>${t("note")}:</strong> ${tr(p.note)}</div>`:""}
  <div class="block"><h2>${t("timeline")}</h2><ul class="time">${p.timeline.map(e=>`<li><time>${esc(e.date)}</time>${tr(e.text)}</li>`).join("")}</ul></div>
  <div class="block"><h2>${t("sources")}</h2><ol class="sources">${p.sources.map(s=>`<li>${link(s)}</li>`).join("")}</ol></div></div></section>`;
}
function render(scroll){
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-t]").forEach(el=>el.textContent=t(el.dataset.t));
  document.getElementById("lang").textContent=t("switch");
  if(!db) return;
  const [,page,id]=location.hash.split("/");
  let html;
  if(page==="project") html=detail(id);
  else if(page==="projects") html=cards();
  else if(page==="future") html=future();
  else if(ROUTES[page]) html=ROUTES[page]();
  else if(page==="about") html=`<section><div class="wrap"><h2>${t("abouth")}</h2><p>${t("about1")}</p><p class="lead">${t("about2")}</p><h3>${t("contacth")}</h3><p>${t("contact")} <a href="mailto:business.jampana@gmail.com">business.jampana@gmail.com</a></p></div></section>`;
  else html=home();
  app.innerHTML=`<div class="${scroll?"view":""}">${html}</div>`;
  if(scroll) window.scrollTo({top:0,behavior:"instant"});
  if(scroll) selected=null;
  setupMap(); showSheet(); motion();
  if(!scroll) app.querySelectorAll(".reveal").forEach(e=>e.classList.add("in"));
}
document.getElementById("lang").addEventListener("click",()=>{lang=lang==="en"?"te":"en";try{localStorage.setItem("lang",lang)}catch(e){}render(false)});
const redraw=()=>{const r=app.querySelector("#results");if(r){r.innerHTML=results();motion()}refreshPins()};
app.addEventListener("click",e=>{
  const f=e.target.closest("[data-f]");
  if(f){filter=f.dataset.f;app.querySelectorAll("[data-f]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.f===filter));redraw();return}
  const pin=e.target.closest(".pin, #maplist [data-id]");
  if(pin){select(pin.dataset.id);
    // on a small screen, crowded dots are hard to hit: zoom into the district as well
    const svg=app.querySelector(".map"),d=membership[pin.dataset.id];
    if(F.district==="all"&&svg.clientWidth<600&&db.map.districts.some(x=>x.name===d)&&db.projects.filter(x=>membership[x.id]===d).length>3){
      F.district=d;app.querySelector("#district").value=d;zoom(d,true);redraw()}
    if(pin.closest("#maplist")) app.querySelector(".mapbox").scrollIntoView({behavior:reduce.matches?"auto":"smooth",block:"nearest"});
    return}
  const d=e.target.closest(".map path"), reset=e.target.closest("#reset");
  if(d||reset){F.district=reset||F.district===d.dataset.d?"all":d.dataset.d;selected=null;const sel=app.querySelector("#district");sel.value=F.district;showSheet();zoom(F.district,true);redraw()}
});
app.addEventListener("keydown",e=>{const pin=e.target.closest?.(".pin");
  if(pin&&(e.key==="Enter"||e.key===" ")){e.preventDefault();select(pin.dataset.id)}});
app.addEventListener("input",e=>{
  if(e.target.id==="q"){F.q=e.target.value;redraw()}
  if(e.target.id==="sector"){F.sector=e.target.value;redraw()}
  if(e.target.id==="district"){F.district=e.target.value;selected=null;showSheet();zoom(F.district,true);redraw()}
});
document.querySelector("#sheet").addEventListener("click",e=>{if(e.target.closest(".x"))select(null)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&selected) select(null)});
let resize=0;addEventListener("resize",()=>{clearTimeout(resize);resize=setTimeout(()=>db&&zoom(F.district,false),150)});
addEventListener("hashchange",()=>render(true));
render(false);
const get=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});
// local server has /api; a static host reads the data file directly
const data=()=>Promise.all([get("/api/summary"),get("/api/projects")]).catch(()=>get("../data/projects.json").then(d=>[d.summary,d.projects]));
Promise.all([data(),get("map.json")])
 .then(([[summary,projects],map])=>{db={summary,projects,map};render(true)})
 .catch(()=>{app.innerHTML=`<section><div class="wrap"><p>${t("error")}</p></div></section>`});
