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
const CATNAMES={all:["All","అన్నీ"],government:["Government","ప్రభుత్వం"],business:["Business and investment","వ్యాపారం, పెట్టుబడి"],industry:["Industry and manufacturing","పరిశ్రమలు, తయారీ"],tech:["IT, AI and Quantum","ఐటీ, ఏఐ, క్వాంటం"],space:["Space and defence","అంతరిక్షం, రక్షణ"],agri:["Agriculture and aqua","వ్యవసాయం, ఆక్వా"],infra:["Infrastructure and energy","మౌలిక వసతులు, విద్యుత్"],health:["Health and education","ఆరోగ్యం, విద్య"],tourism:["Tourism and culture","పర్యాటకం, సంస్కృతి"],sports:["Sports","క్రీడలు"]};
/* File photos from Wikimedia Commons: [file, author, licence]. They illustrate a subject, not a particular story. */
const PHOTOS={
 government:["Highcourt of AP.jpg","iMahesh","CC BY-SA 4.0"],
 business:["Cargo Ship and breakwaters.jpg","Mr.Raj1425","CC BY-SA 4.0"],
 industry:["Visakhapatnam Steel Plant.jpg","Batthini Vinay Kumar Goud","CC0"],
 tech:["City view of Visakhapatnam from hillock at Purnamarket.jpg","Adityamadhav83","CC BY-SA 3.0"],
 space:["PSLV-C52, EOS-04 (aka RISAT-1A) - Liftoff from First Launch Pad of Satish Dhawan Space Centre, Sriharikota 001.jpg","Indian Space Research Organisation","GODL-India"],
 agri:["Green Paddy Field in Andhra Pradesh.jpg","Saishna96","CC BY-SA 4.0"],
 infra:["Indrakeeladri and Prakasam Barrage from Tadepalli (02).jpg","iMahesh","CC BY-SA 4.0"],
 health:["King George Hospital, Visakhapatnam.jpg","డా. గన్నవరపు నరసింహమూర్తి","CC0"],
 tourism:["Araku Agricultural fields.jpg","Kalyanmurthy_Hyd","CC BY-SA 4.0"],
 sports:["Vizag2ndInnings-2016Nov21.jpg","Trace","CC BY-SA 4.0"],
 "Tirumala":["Tirumala Venkateswara temple entrance 09062015.JPG","Nikhilb239","CC BY-SA 4.0"],
 "Srisailam":["Entrance of Srisailam temple.jpg","రవిచంద్ర","CC BY-SA 4.0"],
 "Lepakshi":["Basavannah statue at Lepakshi.JPG","Poornakedar","CC BY-SA 3.0"],
 "Amaravati":["Complete view of Mahachaitya.jpg","IM3847","CC BY-SA 4.0"],
 "Araku Valley":["Araku Agricultural fields.jpg","Kalyanmurthy_Hyd","CC BY-SA 4.0"],
 "Borra Caves":["Borra Cave.jpg","Wikimedia Commons contributor","Public domain"],
 "Belum Caves":["The Main Caves, Belum, Andhra Pradesh.jpg","Naga Praveena Sharma P","CC BY-SA 3.0"],
 "Gandikota":["Grand Canon of India (Gandikota).jpg","Eyeofshahvali","CC BY-SA 4.0"],
 "Horsley Hills":["Horsley hills HDR.jpg","Shyamal","CC BY-SA 3.0"],
 "Visakhapatnam beaches":["Rushikonda beach view 001.jpg","Amit Chattopadhyay","CC BY 2.0"],
 "Konaseema":["Prabhalu Festival.jpg","Suresh Kumar Vakalapudi","CC BY-SA 4.0"],
 "Papikondalu":["Papikondalu 9.jpg","Ivaturi. Puja Ankitha","CC BY-SA 4.0"],
 "Pulicat Lake":["Pulicat Lake.jpg","Manvendra Bhangui","CC BY 2.0"]
};
const LICENCES={"CC BY-SA 4.0":"by-sa/4.0","CC BY-SA 3.0":"by-sa/3.0","CC BY 2.0":"by/2.0"};
function photo(key,alt,cls){
  const p=PHOTOS[key]; if(!p) return "";
  const f=encodeURIComponent(p[0]),lic=LICENCES[p[2]]?a("https://creativecommons.org/licenses/"+LICENCES[p[2]]+"/",p[2]):p[2];
  return `<figure class="${cls}"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/${f}?width=${cls==="banner"?1280:500}" alt="${esc(alt)}" loading="lazy" onerror="this.closest('figure').remove()"><figcaption>${L("File photo","ఫైల్ ఫోటో")}: ${a("https://commons.wikimedia.org/wiki/File:"+f,esc(p[1]))} · ${lic}</figcaption></figure>`;
}
const when=iso=>new Date(iso).toLocaleString(lang==="te"?"te-IN":"en-IN",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"});
function newsHTML(){
  if(newsState==="failed") return `<p>${L("Headlines could not be loaded. Please try again later.","వార్తలు లోడ్ కాలేదు. తర్వాత ప్రయత్నించండి.")}</p>`;
  if(!news) return `<p class="small">${L("Loading headlines…","వార్తలు లోడ్ అవుతున్నాయి…")}</p>`;
  const list=news.items.filter(i=>(newsCat==="all"||i.cat===newsCat)&&/^https?:\/\//.test(i.url));
  const old=Date.now()-new Date(news.updated)>30*3600e3;
  return `<p class="small">${L("Last refreshed","చివరిగా నవీకరించినది")}: ${when(news.updated)} (${L("your time","మీ సమయం")})${old?` · <strong>${L("The automatic refresh looks delayed.","ఆటోమేటిక్ నవీకరణ ఆలస్యమైంది.")}</strong>`:""}</p>
  ${list.length?`<ul class="news">${list.slice(0,newsShown).map(i=>`<li>${a(esc(i.url),esc(i.title))}<span>${esc(i.source)} · ${when(i.date)}</span></li>`).join("")}</ul>`:`<p>${L("No headlines in this section yet. It fills up as new stories appear.","ఈ విభాగంలో ఇంకా వార్తలు లేవు. కొత్త కథనాలు రాగానే ఇక్కడ కనిపిస్తాయి.")}</p>`}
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
function policies(){
  return `<h2 class="block">${L("Policies and rules","విధానాలు, నిబంధనలు")}</h2>
  <p class="small">${L("Selected policies, checked 29 December 2026. This list is updated by hand, not automatically. Read the order itself before relying on it.","ఎంపిక చేసిన విధానాలు, 2026 డిసెంబరు 29న పరిశీలించాం. ఈ జాబితా చేతితో నవీకరిస్తాం. ఆధారపడే ముందు అసలు ఉత్తర్వు చదవండి.")} <a href="#/invest">${L("Why invest and estimate benefits →","పెట్టుబడి, ప్రయోజనాల అంచనా →")}</a></p>
  <div class="cards">${POLICIES.map(p=>`<div class="card"><h3>${L(p[0],p[1])}</h3><p>${L(p[2],p[3])}</p><p class="small">${a(p[5],p[4])}</p></div>`).join("")}</div>`;
}
function places(){
  return `<h2 class="block">${L("Places to visit","చూడదగిన ప్రదేశాలు")}</h2>
  <p>${L("The state treats tourism as an industry. Its 2024–29 policy plans seven anchor hubs and 25 themed circuits.","రాష్ట్రం పర్యాటకానికి పరిశ్రమ హోదా ఇచ్చింది. 2024–29 విధానంలో ఏడు ప్రధాన కేంద్రాలు, 25 పర్యాటక వలయాలు ప్రతిపాదించారు.")} <span class="small">${a("https://travelworldonline.in/fhrai-applauds-andhra-pradeshs-tourism-policy-2024-29-as-a-visionary-milestone/",L("Source","మూలం"))} · ${a("https://tourism.ap.gov.in/hotellist?unitCode=ALL",L("Official AP Tourism hotel booking","అధికారిక AP పర్యాటక హోటల్ బుకింగ్"))}</span></p>
  ${PLACELIST.map(g=>`<h3 class="group">${L(g[0],g[1])}</h3><div class="cards">${g[2].map(p=>`<div class="card">${photo(p[0],L(p[0],p[1]),"thumb")}<h3>${L(p[0],p[1])}</h3><p>${L(p[2],p[3])}</p><p class="small">${a(maps(p[0]),L("Open in Maps","మ్యాప్‌లో చూడండి"))}</p></div>`).join("")}</div>`).join("")}`;
}
function sectionHTML(){
  const extra=newsCat==="business"?policies():newsCat==="tourism"?places():"";
  return `${photo(newsCat,L(...CATNAMES[newsCat]),"banner")}
  <h2 class="block">${newsCat==="all"?L("Latest news","తాజా వార్తలు"):L(...CATNAMES[newsCat])}</h2>
  <div id="news">${newsHTML()}</div>${extra}`;
}
const tabFromHash=()=>{const k=location.hash.split("/")[2];return Object.hasOwn(CATNAMES,k)?k:"all"};
function now(){
  loadNews();
  const k=tabFromHash(); if(k!==newsCat){newsCat=k;newsShown=12}
  return page(L("News","వార్తలు"),L("Andhra Pradesh, section by section.","ఆంధ్రప్రదేశ్ వార్తలు, విభాగాల వారీగా."),
  `<div class="chips filters tabs">${Object.keys(CATNAMES).map(k=>`<button type="button" data-cat="${k}" aria-pressed="${k===newsCat}">${L(...CATNAMES[k])}</button>`).join("")}</div>
  <p class="small">${L("Headlines are collected automatically from news outlets every 12 hours, sorted by keywords and linked to the original story. They are in English, and we have not checked them.","వార్తా సంస్థల శీర్షికలు ప్రతి 12 గంటలకు ఆటోమేటిక్‌గా సేకరించి, పదాల ఆధారంగా విభజించి, అసలు కథనానికి లింక్ చేస్తాం. అవి ఆంగ్లంలో ఉంటాయి; మేము వాటిని పరిశీలించలేదు.")}</p>
  <div id="section">${sectionHTML()}</div>`)+`<div id="after">${newsCat==="all"?updates():""}</div>`;
}
ROUTES.now=now;ROUTES.updates=now;
document.addEventListener("click",e=>{
  const c=e.target.closest("[data-cat]");
  if(c){
    newsCat=c.dataset.cat;newsShown=12;
    history.replaceState(null,"",newsCat==="all"?"#/now":"#/now/"+newsCat);
    document.querySelectorAll("[data-cat]").forEach(b=>b.setAttribute("aria-pressed",b===c));
    const el=document.getElementById("section");el.innerHTML=sectionHTML();
    const after=document.getElementById("after");after.innerHTML=newsCat==="all"?updates():"";
    after.querySelectorAll(".reveal").forEach(x=>x.classList.add("in"));
  }
  if(e.target.closest("[data-more]")){newsShown+=20;paintNews()}
});
