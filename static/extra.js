"use strict";
/* District, updates, jobs, investor tools. Facts checked 26 Dec 2026. */
const L=(en,te)=>lang==="te"?te:en;
const TODAY="2026-12-26";
const a=(href,text)=>`<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const page=(title,lead,body)=>`<section><div class="wrap"><h1 class="reveal">${title}</h1><p class="lead reveal">${lead}</p>${body}</div></section>`;
const ALIAS={"Nellore":"Sri Potti Sriramulu Nellore","YSR Kadapa":"YSR","Anantapur":"Anantapuramu","Markapuram":"Prakasam"};
const distOf=p=>ALIAS[p.district.en]||p.district.en;
const byId=id=>db.projects.find(p=>p.id===id);
const table=(head,rows)=>`<div class="tablebox reveal"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

/* ----- what changed + delays ----- */
const changes=list=>list.flatMap(p=>(p.timeline||[]).filter(e=>e.date<=TODAY&&!/target|expected|planned|scheduled/i.test(e.text.en)).map(e=>({p,e}))).sort((x,y)=>y.e.date.localeCompare(x.e.date));
const feed=list=>list.length?`<ul class="time">${list.map(({p,e})=>`<li><time>${esc(e.date)}</time><a href="#/project/${esc(p.id)}">${tr(p.name)}</a>: ${tr(e.text)}</li>`).join("")}</ul>`:`<p class="small">${L("No dated update yet.","ఇంకా తేదీతో నవీకరణ లేదు.")}</p>`;
const PORTSRC=["GKToday, Nov 2026","https://www.gktoday.in/andhra-pradesh-extends-deadlines-for-four-port-projects/"];
const DELAYS=[
 {id:"polavaram",kind:"delayed",en:"Has missed several deadlines since work began in 2004-05. In December 2026 the Chief Minister set April 2027 for the remaining works.",te:"2004-05లో పనులు మొదలైనప్పటి నుంచి అనేక గడువులు దాటాయి. మిగిలిన పనులకు 2027 ఏప్రిల్ గడువుగా ముఖ్యమంత్రి 2026 డిసెంబరులో నిర్ణయించారు.",src:[["ThePrint","https://theprint.in/india/governance/unfinished-after-20-yrs-andhras-polavaram-dam-plagued-by-technical-issues-funds-crunch-politics/"],["The Mango News, Dec 2026","https://themangonews.com/andhra-pradesh-regional/cm-naidu-sets-april-deadline-for-polavaram-project/"]]},
 {id:"mulapeta-port",kind:"delayed",en:"Was targeted for December 2026. New target June 2027; about 78% built.",te:"2026 డిసెంబరు లక్ష్యం. కొత్త గడువు 2027 జూన్; సుమారు 78% పూర్తి.",src:[PORTSRC]},
 {id:"ramayapatnam-port",kind:"delayed",en:"Was targeted for December 2026. New target April 2027; about 80% built.",te:"2026 డిసెంబరు లక్ష్యం. కొత్త గడువు 2027 ఏప్రిల్; సుమారు 80% పూర్తి.",src:[PORTSRC]},
 {id:"machilipatnam-port",kind:"delayed",en:"Was targeted for December 2026. New target December 2027; about 59% built.",te:"2026 డిసెంబరు లక్ష్యం. కొత్త గడువు 2027 డిసెంబరు; సుమారు 59% పూర్తి.",src:[PORTSRC]},
 {id:"kakinada-gateway",kind:"delayed",en:"Deadline extended to September 2028; about 45% built.",te:"గడువు 2028 సెప్టెంబరుకు పొడిగించారు; సుమారు 45% పూర్తి.",src:[PORTSRC]},
 {id:"kadapa-steel",kind:"restarted",en:"Waited for years after earlier ceremonies. JSW's construction was launched in July 2026.",te:"గత శంకుస్థాపనల తర్వాత ఏళ్ల తరబడి నిలిచింది. 2026 జూలైలో JSW నిర్మాణం ప్రారంభమైంది.",src:[["Trade Brains","https://tradebrains.in/money/jsw-steel-begins-work-on-2-million-tonne-steel-plant-worth-16350-crore-in-andhra-pradesh-check-location-and-project-details/"]]},
 {name:["Polavaram–Banakacherla link","పోలవరం–బనకచర్ల అనుసంధానం"],kind:"dropped",en:"The state withdrew the tenders for its detailed project report in November 2025, after objections from Telangana.",te:"తెలంగాణ అభ్యంతరాల తర్వాత, సవివర నివేదిక టెండర్లను రాష్ట్రం 2025 నవంబరులో ఉపసంహరించింది.",src:[["The Hans India","https://www.thehansindia.com/amp/andhra-pradesh/ap-budges-on-banakacharla-shelves-tenders-for-dpr-1021537"]]}
];
const KIND={delayed:["Delayed","ఆలస్యం","--grounded"],restarted:["Restarted after delay","ఆలస్యం తర్వాత పునఃప్రారంభం","--building"],dropped:["Shelved","నిలిపివేశారు","--announced"]};
function delayCard(d){
  const p=d.id&&byId(d.id),k=KIND[d.kind];
  return `<div class="card reveal"><span class="badge" style="color:var(${k[2]})">${L(k[0],k[1])}</span><h3>${p?`<a href="#/project/${esc(p.id)}">${tr(p.name)}</a>`:L(...d.name)}</h3><p>${L(d.en,d.te)}</p><p class="small">${d.src.map(s=>a(s[1],s[0])).join(" · ")}</p></div>`;
}
const updates=()=>page(L("Updates and delays","నవీకరణలు, ఆలస్యాలు"),L("Good news and bad news, both with sources.","మంచి, చెడు రెండూ మూలాలతో."),
 `<h2 class="block reveal">${L("Delayed, restarted or shelved","ఆలస్యమైన, పునఃప్రారంభించిన, నిలిపివేసిన")}</h2><p class="small">${L("Only cases we found a source for. Others may exist.","మూలం దొరికినవి మాత్రమే. ఇంకా ఉండవచ్చు.")}</p><div class="cards">${DELAYS.map(delayCard).join("")}</div>
 <h2 class="block reveal">${L("Latest changes","తాజా మార్పులు")}</h2>${feed(changes(db.projects).slice(0,30))}<p><a href="#/future">${L("See what is planned next →","తర్వాతి ప్రణాళికలు చూడండి →")}</a></p>`);

/* ----- districts ----- */
const PORTS=[["Visakhapatnam Port",17.69,83.29],["Gangavaram Port",17.62,83.23],["Kakinada Port",16.98,82.28],["Krishnapatnam Port",14.25,80.12]];
const AIRPORTS=[["Bhogapuram (Visakhapatnam)",18.03,83.5],["Vijayawada",16.53,80.8],["Tirupati",13.63,79.54],["Rajahmundry",17.11,81.82],["Kadapa",14.51,78.77],["Kurnool",15.72,78.17]];
function centre(name){
  const m=db.map,d=m.districts.find(x=>x.name===name);
  const n=d.d.match(/-?\d+(\.\d+)?/g).map(Number),xs=n.filter((_,i)=>!(i%2)),ys=n.filter((_,i)=>i%2);
  const mid=v=>(Math.min(...v)+Math.max(...v))/2;
  return[m.lat1-mid(ys)/m.scale,m.lon0+mid(xs)/(m.k*m.scale)];
}
const km=(x,y)=>{const r=Math.PI/180,h=Math.sin((y[0]-x[0])*r/2)**2+Math.cos(x[0]*r)*Math.cos(y[0]*r)*Math.sin((y[1]-x[1])*r/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const nearest=(c,list)=>list.map(x=>[x[0],km(c,[x[1],x[2]])]).sort((p,q)=>p[1]-q[1])[0];
let myDistrict="";
try{myDistrict=localStorage.getItem("district")||""}catch(e){}
function districts(){
  const names=db.map.districts.map(d=>d.name).sort();
  const d=names.includes(myDistrict)?myDistrict:"";
  const pick=`<div class="tools spaced"><select id="dpick" aria-label="${t("district")}"><option value="">${L("Choose your district","మీ జిల్లాను ఎంచుకోండి")}</option>${names.map(n=>`<option ${n===d?"selected":""}>${esc(n)}</option>`).join("")}</select></div>`;
  let body="";
  if(d){
    const list=db.projects.filter(p=>distOf(p)===d),c=centre(d),port=nearest(c,PORTS),air=nearest(c,AIRPORTS);
    const sectors=[...new Set(list.map(p=>tr(p.sector)))].join(", ");
    const late=DELAYS.filter(x=>x.id&&list.some(p=>p.id===x.id));
    const jobs=list.filter(p=>p.jobs);
    body=`<p class="chips">${STAGES.map(s=>`<span>${badge(s)} ${list.filter(p=>p.stage===s).length}</span>`).join("")}</p>
    ${list.length?`<div class="cards spaced">${list.map(card).join("")}</div>`:`<p>${L("We are not tracking a major project in this district yet. That does not mean there is none.","ఈ జిల్లాలో ఇంకా ప్రధాన ప్రాజెక్టును పరిశీలించడం లేదు. అంటే ఏదీ లేదని కాదు.")}</p>`}
    <h2 class="block">${L("What changed","ఏం మారింది")}</h2>${feed(changes(list).slice(0,8))}
    ${late.length?`<h2 class="block">${L("Delays","ఆలస్యాలు")}</h2><div class="cards">${late.map(delayCard).join("")}</div>`:""}
    <h2 class="block">${L("Jobs announced here","ఇక్కడ ప్రకటించిన ఉద్యోగాలు")}</h2>${jobs.length?table([L("Project","ప్రాజెక్టు"),t("jobs")],jobs.map(p=>[tr(p.name),tr(p.jobs)])):`<p class="small">${L("No job figure collected.","ఉద్యోగాల సంఖ్య సేకరించలేదు.")}</p>`}
    <h2 class="block">${L("Setting up a business here","ఇక్కడ వ్యాపారం ప్రారంభించడం")}</h2>
    ${table([L("Item","అంశం"),L("What we know","తెలిసినది")],[
      [L("Nearest major port","సమీప ప్రధాన ఓడరేవు"),`${port[0]}, ~${Math.round(port[1]/10)*10} km`],
      [L("Nearest airport","సమీప విమానాశ్రయం"),`${air[0]}, ~${Math.round(air[1]/10)*10} km`],
      [L("Sectors among tracked projects","ఇక్కడి ప్రాజెక్టుల రంగాలు"),sectors||"—"],
      [L("Industrial land","పారిశ్రామిక భూమి"),a("https://apiic.in","APIIC")],
      [L("Power and water supply","విద్యుత్, నీటి సరఫరా"),L("Not collected. Ask APIIC for the specific park.","సేకరించలేదు. పార్కు వివరాలకు APIICని అడగండి.")]])}
    <p class="small">${L("Distances are rough straight lines from the middle of the district, not road distances.","దూరాలు జిల్లా మధ్య నుంచి సుమారు సరళరేఖ దూరాలు; రోడ్డు దూరాలు కావు.")}</p>`;
  }
  return page(L("My district","నా జిల్లా"),L("What is happening near you, and what has changed.","మీ దగ్గర ఏం జరుగుతోంది, ఏం మారింది."),pick+body);
}

/* ----- jobs ----- */
function jobs(){
  const list=db.projects.filter(p=>p.jobs);
  return page(L("Jobs","ఉద్యోగాలు"),L("Announced jobs are promises. We found no confirmed hiring numbers for these projects.","ప్రకటించిన ఉద్యోగాలు హామీలు మాత్రమే. వీటిలో నియామకాలు ధృవీకరించిన సంఖ్యలు మాకు దొరకలేదు."),
  `<div class="spaced">${table([L("Project","ప్రాజెక్టు"),t("district"),t("jobs"),L("Stage","దశ")],list.map(p=>[`<a href="#/project/${esc(p.id)}">${tr(p.name)}</a>`,tr(p.district),tr(p.jobs),badge(p.stage)]))}</div>
  <h2 class="block reveal">${L("Where to apply and train","దరఖాస్తు, శిక్షణ ఎక్కడ")}</h2>
  <p>${a("https://naipunyam.ap.gov.in","Naipunyam (naipunyam.ap.gov.in)")}: ${L("the state skill corporation's portal for free training and job fairs.","ఉచిత శిక్షణ, జాబ్ మేళాల కోసం రాష్ట్ర నైపుణ్య సంస్థ పోర్టల్.")}</p>
  <div class="note">${L("Use only official sites. Do not pay anyone who promises you a job at one of these projects.","అధికారిక సైట్లనే వాడండి. ఈ ప్రాజెక్టుల్లో ఉద్యోగం ఇప్పిస్తామని చెప్పే వారికి డబ్బు ఇవ్వకండి.")}</div>`);
}

/* ----- investor tools ----- */
const investNav=()=>`<nav class="sub-nav wrap">${[["invest",L("Why Andhra","ఆంధ్ర ఎందుకు")],["estimator",L("Estimate benefits","ప్రయోజనాల అంచనా")],["compare",L("Compare states","రాష్ట్రాల పోలిక")],["onepage",L("One-page summary","ఒక పేజీ సారాంశం")]].map(([k,v])=>`<a href="#/${k}" ${location.hash==="#/"+k?'aria-current="page"':""}>${v}</a>`).join("")}</nav>`;
function benefits(inv,type,special,pli){
  const out=[],money=c=>c>=1?`₹${+c.toFixed(2)} ${L("crore","కోట్లు")}`:`₹${+(c*100).toFixed(1)} ${L("lakh","లక్షలు")}`;
  if(!(inv>0)) return `<p>${L("Enter an investment amount.","పెట్టుబడి మొత్తం నమోదు చేయండి.")}</p>`;
  if(inv<=125){
    const i=inv<=2.5?0:inv<=25?1:2,size=[L("Micro","సూక్ష్మ"),L("Small","చిన్న"),L("Medium","మధ్యతరహా")][i];
    const pct=special?[45,45,35][i]:25,cap=special?[.45,4.5,7][i]:[.25,1.5,7][i];
    out.push(`<div class="card"><h3>${L("MSME policy","MSME విధానం")} (${size})</h3><ul>
    <li>${L("Capital subsidy up to","మూలధన రాయితీ గరిష్టంగా")} <strong>${money(Math.min(inv*pct/100,cap))}</strong> (${pct}%, ${L("cap","పరిమితి")} ${money(cap)})</li>
    <li>${L("100% net SGST back for 5 years, yearly cap 5% of turnover","5 ఏళ్లు 100% నికర SGST తిరిగి, ఏటా టర్నోవర్‌లో 5% పరిమితి")}</li>
    <li>${L("Power","విద్యుత్")}: ₹${special&&i<2?1.5:1} ${L("per unit for 5 years, cap","యూనిట్‌కు, 5 ఏళ్లు, ఏటా పరిమితి")} ₹${[1,5,15][i]} ${L("lakh a year","లక్షలు")}</li></ul>
    <p class="small">${L("Source: G.O.Ms.No.22 of 17 Feb 2025.","మూలం: G.O.Ms.No.22, 17-02-2025.")} ${a("https://apiic.in/wp-content/themes/custom-theme/assets/Pdfs/MSME2024-29%20Amendment.pdf","PDF")}. ${L("New units only. MSME size also depends on turnover.","కొత్త యూనిట్లకు మాత్రమే. MSME పరిమాణం టర్నోవర్‌పై కూడా ఆధారపడుతుంది.")}</p></div>`);
  }
  if(inv>=51&&type==="m"){
    const pct=(inv>1000?15:12)+(special?5:0);
    out.push(`<div class="card"><h3>${L("Industrial policy (large)","పారిశ్రామిక విధానం (భారీ)")}</h3><ul>
    <li>${L("Capital subsidy up to","మూలధన రాయితీ గరిష్టంగా")} <strong>${money(inv*pct/100)}</strong> (${pct}%)</li>
    <li>${L("100% net SGST for 5 years","5 ఏళ్లు 100% నికర SGST")}</li><li>${L("Power support ₹1 per unit for 2 years","2 ఏళ్లు యూనిట్‌కు ₹1 విద్యుత్ సహాయం")}</li><li>${L("Stamp duty on land reimbursed","భూమిపై స్టాంప్ డ్యూటీ తిరిగి")}</li>
    ${pli?`<li>${L("PLI top-up: 10% of the central sanction, at most","PLI అదనం: కేంద్ర మంజూరులో 10%, గరిష్టంగా")} ${money(inv*.05)}</li>`:""}</ul>
    <p class="small">${L("Early bird (30–40%) is not included: confirm you qualify.","ఎర్లీ బర్డ్ (30–40%) చేర్చలేదు: అర్హత నిర్ధారించుకోండి.")} ${a("https://governance.apiic.in/webmap/presentations/industrial-development-policy-4-0/index.html","IDP 4.0")}</p></div>`);
  }
  if(!out.length) out.push(`<p>${L("Large service businesses come under sector policies (for example IT and tourism). Ask APEDB.","భారీ సేవా సంస్థలు రంగాల వారీ విధానాల కిందకు వస్తాయి (IT, పర్యాటకం). APEDBని అడగండి.")}</p>`);
  return out.join("");
}
const estimator=()=>investNav()+page(L("What might you get?","మీకు ఏం లభించవచ్చు?"),L("A first estimate, not an approval.","ఇది తొలి అంచనా మాత్రమే; ఆమోదం కాదు."),
 `<form class="tools spaced" id="est" onsubmit="return false"><label>${L("Fixed investment (₹ crore)","స్థిర పెట్టుబడి (₹ కోట్లు)")}<input id="inv" type="number" min="0" step="any" value="10"></label>
 <label>${L("Business","వ్యాపారం")}<select id="type"><option value="m">${L("Manufacturing","తయారీ")}</option><option value="s">${L("Services","సేవలు")}</option></select></label>
 <label>${L("Owner","యజమాని")}<select id="own"><option value="">${L("General","సాధారణ")}</option><option value="1">${L("Andhra woman / BC / SC / ST / minority / differently abled","ఆంధ్ర మహిళ / BC / SC / ST / మైనారిటీ / దివ్యాంగులు")}</option></select></label>
 <label class="check"><input id="pli" type="checkbox">${L("In a central PLI scheme","కేంద్ర PLI పథకంలో ఉంది")}</label></form>
 <div class="cards" id="estout" aria-live="polite">${benefits(10,"m",false,false)}</div>
 <div class="note">${L("Eligibility also depends on sector, location, timelines and documents. For large industry, the extra 5% applies only to wholly owned Andhra enterprises, and minority owners may not be covered. Confirm in writing before you invest.","రంగం, స్థలం, గడువులు, పత్రాలపై అర్హత ఆధారపడుతుంది. భారీ పరిశ్రమల్లో అదనపు 5% పూర్తిగా ఆంధ్రుల యాజమాన్యంలోని సంస్థలకే; మైనారిటీలకు వర్తించకపోవచ్చు. పెట్టుబడికి ముందు రాతపూర్వకంగా నిర్ధారించుకోండి.")}</div>`);

const compare=()=>investNav()+page(L("How Andhra compares","ఇతర రాష్ట్రాలతో పోలిక"),L("Headline terms for large industry. Each state defines them differently, so compare your own project.","భారీ పరిశ్రమల ప్రధాన నిబంధనలు. నిర్వచనాలు రాష్ట్రానికో రకం; మీ ప్రాజెక్టుతో పోల్చి చూడండి."),
 `<div class="spaced">${table([L("State","రాష్ట్రం"),L("Policy","విధానం"),L("Capital subsidy","మూలధన రాయితీ"),"SGST",L("Source","మూలం")],[
 [L("Andhra Pradesh","ఆంధ్రప్రదేశ్"),"IDP 4.0, 2024-29",L("12–15%; early bird 30–40% with conditions","12–15%; షరతులతో ఎర్లీ బర్డ్ 30–40%"),L("100% net, 5 years","100% నికర, 5 ఏళ్లు"),a("https://governance.apiic.in/webmap/presentations/industrial-development-policy-4-0/index.html","APIIC")],
 [L("Telangana","తెలంగాణ"),"2027-31",L("15–25%, by location","స్థలాన్ని బట్టి 15–25%"),L("Net, 7 years","నికర, 7 ఏళ్లు"),a("https://statesinmotion.substack.com/p/states-in-motion-whats-happening-4fe","States in Motion")],
 [L("Karnataka","కర్ణాటక"),"2025-30",L("10–25%, by zone; or a turnover incentive","జోన్ బట్టి 10–25%; లేదా టర్నోవర్ ప్రోత్సాహం"),L("Not checked","పరిశీలించలేదు"),a("https://www.grantthornton.in/globalassets/1.-member-firms/india/assets/pdfs/alerts/government_of_karnataka_announces_the_karnataka_industrial_policy_2025_30.pdf","Grant Thornton")],
 [L("Tamil Nadu","తమిళనాడు"),L("2021 (stated validity ended Mar 2025)","2021 (గడువు 2025 మార్చిలో ముగిసింది)"),L("Fixed up to 25%, or flexible up to 35–40%","ఫిక్స్‌డ్ 25% వరకు, లేదా ఫ్లెక్సిబుల్ 35–40% వరకు"),L("100%, 15 years (one option)","100%, 15 ఏళ్లు (ఒక ఎంపిక)"),a("https://tnswp.com/DIGIGOV/TN-pages/industrial-policy.jsp?pagedisp=static","TN portal")]])}</div>
 <div class="note">${L("On headline percentages, Andhra's standard subsidy is not the highest. Its case rests on the early bird offer (if you qualify), speed, coast and land. Ask each state for a written offer.","శాతాల పరంగా ఆంధ్ర సాధారణ రాయితీ అత్యధికం కాదు. ఎర్లీ బర్డ్ (అర్హత ఉంటే), వేగం, తీరం, భూమి దీని బలాలు. ప్రతి రాష్ట్రం నుంచి రాతపూర్వక ఆఫర్ అడగండి.")}</div>`);

const onepage=()=>investNav()+page(L("Andhra Pradesh: one-page summary","ఆంధ్రప్రదేశ్: ఒక పేజీ సారాంశం"),L("Updated 26 December 2026. Independent, not a government document.","26 డిసెంబరు 2026 నవీకరణ. స్వతంత్ర పత్రం; ప్రభుత్వ పత్రం కాదు."),
 `<p class="spaced noprint"><button type="button" id="print">${L("Print or save as PDF","ప్రింట్ / PDFగా సేవ్")}</button></p>
 ${table([L("Topic","అంశం"),L("Key point","ముఖ్యాంశం")],[
 [L("Vision","లక్ష్యం"),L("$2.4 trillion economy by 2047","2047 నాటికి 2.4 ట్రిలియన్ డాలర్ల ఆర్థిక వ్యవస్థ")],
 [L("Large industry","భారీ పరిశ్రమ"),L("12–15% capital subsidy, 100% net SGST for 5 years, ₹1/unit power support for 2 years","12–15% మూలధన రాయితీ, 5 ఏళ్లు 100% SGST, 2 ఏళ్లు యూనిట్‌కు ₹1")],
 [L("Small business","చిన్న వ్యాపారం"),L("25% capital subsidy (up to 45% special category), 100% net SGST for 5 years, ₹1–1.5/unit power","25% రాయితీ (ప్రత్యేక వర్గాలకు 45% వరకు), 5 ఏళ్లు 100% SGST, యూనిట్‌కు ₹1–1.5")],
 [L("Approvals","అనుమతులు"),L("Target: five days, 13 licences","లక్ష్యం: ఐదు రోజులు, 13 లైసెన్సులు")],
 [L("Check first","ముందు చూడండి"),L("Early bird eligibility; Investment Protection Act is only proposed","ఎర్లీ బర్డ్ అర్హత; పెట్టుబడి రక్షణ చట్టం ప్రతిపాదన మాత్రమే")]])}
 <h2 class="block">${L("Official contacts","అధికారిక సంప్రదింపులు")}</h2><ul class="sources">
 <li>${L("All investors","పెట్టుబడిదారులందరికీ")}: ${a("https://apedb.ap.gov.in","apedb.ap.gov.in")}</li><li>${L("Approvals","అనుమతులు")}: ${a("https://www.apindustries.gov.in","apindustries.gov.in")}</li>
 <li>${L("Industrial land","పారిశ్రామిక భూమి")}: ${a("https://apiic.in","apiic.in")}</li><li>${L("IT and electronics","IT, ఎలక్ట్రానిక్స్")}: ${a("https://apit.ap.gov.in","apit.ap.gov.in")}</li></ul>`);

const ROUTES={districts,updates,jobs,estimator,compare,onepage,invest:()=>investNav()+invest()};

document.addEventListener("change",e=>{if(e.target.id==="dpick"){myDistrict=e.target.value;try{localStorage.setItem("district",myDistrict)}catch(x){}render(false)}});
document.addEventListener("input",e=>{if(!e.target.closest("#est"))return;const v=id=>document.getElementById(id);
  v("estout").innerHTML=benefits(+v("inv").value,v("type").value,!!v("own").value,v("pli").checked)});
document.addEventListener("click",e=>{
  if(e.target.closest("#print")) print();
  if(e.target.closest("#report")){
    const q=new URLSearchParams({title:"Correction: "+(location.hash||"home"),body:`Page: ${location.href}\n\nWhat is wrong:\n\nCorrect information:\n\nSource link:\n`});
    open("https://github.com/VishnuJampana/ap-progress-tracker/issues/new?"+q,"_blank","noopener");
  }
});
