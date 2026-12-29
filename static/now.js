"use strict";
/* "Andhra now": headlines (refreshed every 12 hours), policies and rules, tourism, tracker updates. */
const NEWSURL="https://raw.githubusercontent.com/VishnuJampana/ap-progress-tracker/main/data/news.json";
let news=null,newsState="",newsCat="all",newsShown=12;
function loadNews(){
  if(news||newsState) return;
  newsState="loading";
  get(NEWSURL).catch(()=>get("../data/news.json"))
    .then(n=>{news=n;newsState="ok"}).catch(()=>{newsState="failed"})
    .then(paintNews);
}
const CATNAMES={all:["All","అన్నీ"],government:["Government","ప్రభుత్వం"],investment:["Investment and jobs","పెట్టుబడి, ఉద్యోగాలు"],projects:["Projects","ప్రాజెక్టులు"],tourism:["Tourism and culture","పర్యాటకం, సంస్కృతి"]};
const when=iso=>new Date(iso).toLocaleString(lang==="te"?"te-IN":"en-IN",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"});
function newsHTML(){
  if(newsState==="failed") return `<p>${L("Headlines could not be loaded. Please try again later.","వార్తలు లోడ్ కాలేదు. తర్వాత ప్రయత్నించండి.")}</p>`;
  if(!news) return `<p class="small">${L("Loading headlines…","వార్తలు లోడ్ అవుతున్నాయి…")}</p>`;
  const list=news.items.filter(i=>(newsCat==="all"||i.cat===newsCat)&&/^https?:\/\//.test(i.url));
  const old=Date.now()-new Date(news.updated)>30*3600e3;
  return `<p class="small">${L("Last refreshed","చివరిగా నవీకరించినది")}: ${when(news.updated)} (${L("your time","మీ సమయం")})${old?` · <strong>${L("The automatic refresh looks delayed.","ఆటోమేటిక్ నవీకరణ ఆలస్యమైంది.")}</strong>`:""}</p>
  <div class="chips filters">${Object.keys(CATNAMES).map(k=>`<button type="button" data-cat="${k}" aria-pressed="${k===newsCat}">${L(...CATNAMES[k])}</button>`).join("")}</div>
  ${list.length?`<ul class="news">${list.slice(0,newsShown).map(i=>`<li>${a(esc(i.url),esc(i.title))}<span>${esc(i.source)} · ${when(i.date)}</span></li>`).join("")}</ul>`:`<p>${L("No headlines here yet.","ఇక్కడ ఇంకా వార్తలు లేవు.")}</p>`}
  ${list.length>newsShown?`<button type="button" class="more" data-more>${L("Show more","మరిన్ని చూపు")}</button>`:""}`;
}
function paintNews(){const el=document.getElementById("news");if(el)el.innerHTML=newsHTML()}

const INV="https://www.newsonair.gov.in/andhra-pradesh-cabinet-approves-it-gcc-policy-4-0-to-position-state-as-global-knowledge-economy-hub";
const POLICIES=[
 ["Industrial Development Policy 4.0 (2024–29)","పారిశ్రామిక అభివృద్ధి విధానం 4.0","Capital subsidy and tax reimbursement terms for large industry.","పెద్ద పరిశ్రమలకు మూలధన రాయితీ, పన్ను తిరిగి చెల్లింపు నిబంధనలు.","APIIC","https://governance.apiic.in/webmap/presentations/industrial-development-policy-4-0/index.html"],
 ["MSME Policy 4.0, amended by G.O.Ms.No.22","MSME విధానం 4.0 (G.O.Ms.No.22 సవరణ)","Subsidies and power support for micro, small and medium units.","సూక్ష్మ, చిన్న, మధ్యతరహా యూనిట్లకు రాయితీలు, విద్యుత్ సహాయం.","G.O.","https://apiic.in/wp-content/themes/custom-theme/assets/Pdfs/MSME2024-29%20Amendment.pdf"],
 ["IT & GCC, Textile, Maritime and Tourism policies","IT & GCC, వస్త్ర, సముద్ర, పర్యాటక విధానాలు","Approved by the state Cabinet in December 2024.","2024 డిసెంబరులో మంత్రివర్గం ఆమోదించింది.","Akashvani",INV],
 ["Innovation and Startup Policy 4.0","ఇన్నోవేషన్, స్టార్టప్ విధానం 4.0","Guidelines for support to startups.","స్టార్టప్‌లకు సహాయ మార్గదర్శకాలు.","G.O.","https://apit.ap.gov.in/assets/files/2025ITC_36424_MS9_E.pdf"],
 ["AVGC-XR Policy 2026–31 (G.O.Ms.No.96)","AVGC-XR విధానం 2026–31","Animation, visual effects, gaming and extended reality: 50% of set-up cost back, up to ₹2 crore a unit.","యానిమేషన్, VFX, గేమింగ్, XR: ఏర్పాటు ఖర్చులో 50%, యూనిట్‌కు ₹2 కోట్ల వరకు.","Deccan Chronicle","https://www.deccanchronicle.com/southern-states/andhra-pradesh/ap-sets-rules-for-avgc-xr-policy-incentives-2013936"],
 ["MSME Right to Business Bill, 2026","MSME రైట్ టు బిజినెస్ బిల్లు, 2026","Cleared by the Cabinet in late 2026: self-certification and time-bound clearances. A bill is not yet law.","2026 చివరలో మంత్రివర్గం ఆమోదం: స్వీయ ధ్రువీకరణ, కాలపరిమిత అనుమతులు. బిల్లు ఇంకా చట్టం కాదు.","The Hans India","https://www.thehansindia.com/news/cities/amaravati/ap-cabinet-clears-rs-36000-crore-investments-plans-1146435"],
 ["Investment Protection Act (proposed)","పెట్టుబడి రక్షణ చట్టం (ప్రతిపాదన)","Announced in November 2026 to protect investments when governments change. Not yet law.","ప్రభుత్వాలు మారినా పెట్టుబడులకు రక్షణ కోసం 2026 నవంబరులో ప్రకటించారు. ఇంకా చట్టం కాదు.","The Week","https://www.theweek.in/news/biz-tech/2026/11/13/an-act-to-protect-investors-from-political-changes-all-eyes-on-andhra-pradeshs-ambitious-investment-protection-act.amp.html"]
];
const PLACELIST=[
 ["Temples and heritage","ఆలయాలు, వారసత్వం",[
  ["Tirumala","తిరుమల","Hill temple of Sri Venkateswara, above Tirupati.","తిరుపతి పైన శ్రీ వేంకటేశ్వరుని కొండ ఆలయం."],
  ["Srisailam","శ్రీశైలం","Mallikarjuna Jyotirlinga in the Nallamala hills.","నల్లమల కొండల్లో మల్లికార్జున జ్యోతిర్లింగం."],
  ["Lepakshi","లేపాక్షి","Vijayanagara-era temple, murals and a giant stone Nandi.","విజయనగర కాలపు ఆలయం, చిత్రాలు, భారీ రాతి నంది."],
  ["Amaravati","అమరావతి","Ancient Buddhist site beside the Krishna river.","కృష్ణా నది ఒడ్డున ప్రాచీన బౌద్ధ క్షేత్రం."]]],
 ["Hills, caves and gorges","కొండలు, గుహలు, లోయలు",[
  ["Araku Valley","అరకు లోయ","Coffee country in the Eastern Ghats, inland from Visakhapatnam.","విశాఖ సమీపంలో తూర్పు కనుమల్లో కాఫీ ప్రాంతం."],
  ["Borra Caves","బొర్రా గుహలు","Limestone caves on the way to Araku.","అరకు దారిలో సున్నపురాయి గుహలు."],
  ["Belum Caves","బెలూం గుహలు","Long underground cave system in Nandyal district.","నంద్యాల జిల్లాలో పొడవైన భూగర్భ గుహలు."],
  ["Gandikota","గండికోట","Fort above a deep gorge of the Penna river.","పెన్నా నది లోతైన లోయపై కోట."],
  ["Horsley Hills","హార్సిలీ హిల్స్","Cool hill station near Madanapalle.","మదనపల్లె సమీపంలో చల్లని కొండ విడిది."]]],
 ["Water and coast","నీరు, తీరం",[
  ["Visakhapatnam beaches","విశాఖ బీచ్‌లు","RK Beach and Rushikonda along the city coast.","ఆర్‌కే బీచ్, రుషికొండ."],
  ["Konaseema","కోనసీమ","Coconut groves and backwaters of the Godavari delta.","గోదావరి డెల్టాలో కొబ్బరి తోటలు, పాయలు."],
  ["Papikondalu","పాపికొండలు","Boat rides where the Godavari cuts through the hills.","కొండల మధ్య గోదావరిలో పడవ ప్రయాణం."],
  ["Pulicat Lake","పులికాట్ సరస్సు","Lagoon known for migratory birds, on the Tamil Nadu border.","తమిళనాడు సరిహద్దులో వలస పక్షుల సరస్సు."]]]
];
const maps=n=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(n+", Andhra Pradesh");
function now(){
  loadNews();
  const jump=[["sec-news",L("News","వార్తలు")],["sec-policy",L("Policies and rules","విధానాలు, నిబంధనలు")],["sec-tour",L("Tourism","పర్యాటకం")],["sec-updates",L("Project updates","ప్రాజెక్టు నవీకరణలు")]];
  return page(L("Andhra now","నేటి ఆంధ్ర"),L("What the government is doing, the rules for investors, and places to visit.","ప్రభుత్వం ఏం చేస్తోంది, పెట్టుబడిదారుల నిబంధనలు, చూడదగిన ప్రదేశాలు."),
  `<div class="chips filters jump">${jump.map(j=>`<button type="button" data-jump="${j[0]}">${j[1]}</button>`).join("")}</div>
  <h2 class="block" id="sec-news">${L("Latest news","తాజా వార్తలు")}</h2>
  <p class="small">${L("Headlines are collected automatically from news outlets every 12 hours and link to the original story. They are in English, and we have not checked them.","వార్తా సంస్థల శీర్షికలు ప్రతి 12 గంటలకు ఆటోమేటిక్‌గా సేకరించబడి అసలు కథనానికి లింక్ అవుతాయి. అవి ఆంగ్లంలో ఉంటాయి; మేము వాటిని పరిశీలించలేదు.")}</p>
  <div id="news">${newsHTML()}</div>
  <h2 class="block" id="sec-policy">${L("Policies and rules","విధానాలు, నిబంధనలు")}</h2>
  <p class="small">${L("Selected policies, checked 29 December 2026. This list is updated by hand, not automatically. Read the order itself before relying on it.","ఎంపిక చేసిన విధానాలు, 2026 డిసెంబరు 29న పరిశీలించాం. ఈ జాబితా చేతితో నవీకరిస్తాం. ఆధారపడే ముందు అసలు ఉత్తర్వు చదవండి.")} <a href="#/invest">${L("Why invest and estimate benefits →","పెట్టుబడి, ప్రయోజనాల అంచనా →")}</a></p>
  <div class="cards">${POLICIES.map(p=>`<div class="card"><h3>${L(p[0],p[1])}</h3><p>${L(p[2],p[3])}</p><p class="small">${a(p[5],p[4])}</p></div>`).join("")}</div>
  <h2 class="block" id="sec-tour">${L("Tourism","పర్యాటకం")}</h2>
  <p>${L("The state treats tourism as an industry. Its 2024–29 policy plans seven anchor hubs and 25 themed circuits.","రాష్ట్రం పర్యాటకానికి పరిశ్రమ హోదా ఇచ్చింది. 2024–29 విధానంలో ఏడు ప్రధాన కేంద్రాలు, 25 పర్యాటక వలయాలు ప్రతిపాదించారు.")} <span class="small">${a("https://travelworldonline.in/fhrai-applauds-andhra-pradeshs-tourism-policy-2024-29-as-a-visionary-milestone/",L("Source","మూలం"))} · ${a("https://tourism.ap.gov.in/hotellist?unitCode=ALL",L("Official AP Tourism hotel booking","అధికారిక AP పర్యాటక హోటల్ బుకింగ్"))}</span></p>
  ${PLACELIST.map(g=>`<h3 class="group">${L(g[0],g[1])}</h3><div class="cards">${g[2].map(p=>`<div class="card"><h3>${L(p[0],p[1])}</h3><p>${L(p[2],p[3])}</p><p class="small">${a(maps(p[0]),L("Open in Maps","మ్యాప్‌లో చూడండి"))}</p></div>`).join("")}</div>`).join("")}
  <div id="sec-updates"></div>`)+updates();
}
ROUTES.now=now;ROUTES.updates=now;
document.addEventListener("click",e=>{
  const j=e.target.closest("[data-jump]"),c=e.target.closest("[data-cat]");
  if(j) document.getElementById(j.dataset.jump).scrollIntoView({behavior:"smooth"});
  if(c){newsCat=c.dataset.cat;newsShown=12;paintNews()}
  if(e.target.closest("[data-more]")){newsShown+=20;paintNews()}
});
