"use strict";
/* Invest in AP article, English and Telugu. Edit SRC when a figure changes; checked 26 Dec 2026. */
const SRC=[
 ["AP Industrial Development Policy 4.0 (APIIC presentation)","https://governance.apiic.in/webmap/presentations/industrial-development-policy-4-0/index.html"],
 ["The Hans India: investment pipeline after the 2026 Partnership Summit","https://www.thehansindia.com/amp/andhra-pradesh/aps-investment-flow-swells-to-rs-3249l-cr-1141901"],
 ["NewsMeter: Swarna Andhra 2047 targets","https://newsmeter.in/regional/andhra-pradesh/rs-138-lakh-crore-in-output-vizag-leads-andhra-districts-in-economic-contribution-781023"],
 ["Analytics India Magazine: share of proposed investment, IT and GCC support","https://analyticsindiamag.com/ai-features/from-92-mn-to-608-mn-what-is-fuelling-andhras-investment-surge"],
 ["Speed of doing business, Kia approval","https://khanlist.com/story/speed-of-doing-business-sets-andhra-pradesh-apart-in-18ad4023"],
 ["The Hans India: escrow mechanism for incentives","https://www.thehansindia.com/news/cities/amaravati/ap-govt-links-industrial-incentives-to-sgst-1132292"],
 ["Business Today: proposed Investment Protection Act","https://www.businesstoday.in/india/story/andhra-pradesh-plans-investment-protection-act-to-prevent-policy-reversals-says-nara-lokesh-567015-2026-11-12"],
 ["AP MSME Policy 4.0 amendment, G.O.Ms.No.22","https://apiic.in/wp-content/themes/custom-theme/assets/Pdfs/MSME2024-29%20Amendment.pdf"],
 ["AP Innovation and Startup Policy 4.0 guidelines","https://apit.ap.gov.in/assets/files/2025ITC_36424_MS9_E.pdf"],
 ["Deccan Chronicle: early bird deadline extension","https://www.deccanchronicle.com/southern-states/andhra-pradesh/ap-extends-early-bird-deadline-for-92-projects-worth-30172-crore-2015873"],
 ["APEDB policy repository","https://www.apedb.ap.gov.in/policyrepository.html"],
 ["IBEF: Andhra Pradesh profile (economy, power)","https://www.ibef.org/states/andhra-pradesh.aspx"],
 ["The Hans India: sector parks planned by APIIC","https://www.thehansindia.com/news/cities/amaravati/ap-building-indias-next-manufacturing-powerhouse-1142651"],
 ["eGov: industrial corridors and land bank","https://egov.eletsonline.com/2026/07/andhra-pradesh-where-public-finance-meets-private-oppurtunity/"],
 ["Government of Andhra Pradesh: Project Status Report, November 2026 (APIIC)","https://apiic.in/wp-content/uploads/2026/11/Andhra-Pradesh-Investment-Progress-Report-2026.pdf"]
];
const ref=(...n)=>`<sup>${n.map(i=>`<button type="button" class="ref" data-src="${i}" aria-label="Source ${i}">${i}</button>`).join("")}</sup>`;
const tile=(big,small,i)=>`<div class="stat reveal" style="--i:${i}"><b>${big}</b><span>${small}</span></div>`;
const tip=(h,p,i)=>`<div class="card reveal" style="--i:${i}"><h3>${h}</h3><p>${p}</p></div>`;
const sec=(title,body,alt)=>`<section class="${alt?"alt":""}"><div class="wrap"><h2 class="reveal">${title}</h2>${body}</div></section>`;

function invest(){
 return `<div class="blog">
<section class="center hero"><div class="wrap"><p class="small reveal">${L("Invest in Andhra Pradesh · Updated 26 December 2026","ఆంధ్రప్రదేశ్‌లో పెట్టుబడి · 26 డిసెంబరు 2026 నవీకరణ")}</p>
<h1 class="reveal">${L("The window is open. Build in Andhra now.","అవకాశం ఇప్పుడే. ఆంధ్రలో నిర్మించండి.")}</h1>
<p class="lead reveal" style="--i:1">${L("Capital subsidy, tax reimbursement, cheaper power and a government competing on speed. These terms belong to a policy period that runs from 2024 to 2029, so the early movers get the most room to use them.","మూలధన రాయితీ, పన్ను తిరిగి చెల్లింపు, చౌక విద్యుత్, వేగంపై పోటీపడే ప్రభుత్వం. ఈ నిబంధనలు 2024–2029 విధాన కాలానికి చెందినవి; ముందు వచ్చినవారికే ఎక్కువ ప్రయోజనం.")}</p>
<div class="stats">${tile(L("₹22.6L cr","₹22.6 లక్షల కోట్లు"),`${L("proposed across 714 projects since June 2024, as of the November 2026 status report, before that month's summit","2024 జూన్ నుంచి 714 ప్రాజెక్టుల్లో ప్రతిపాదనలు; 2026 నవంబరు స్థితి నివేదిక, ఆ నెల సదస్సుకు ముందు")}${ref(SRC.length)}`,2)}${tile("25.3%",`${L("of India's proposed investment, April to December 2025","దేశ ప్రతిపాదిత పెట్టుబడుల్లో వాటా, 2025 ఏప్రిల్–డిసెంబరు")}${ref(4)}`,3)}${tile("$2.4T",`${L("the economy Andhra is aiming for by 2047","2047 నాటికి లక్ష్యంగా పెట్టుకున్న ఆర్థిక వ్యవస్థ")}${ref(3)}`,4)}</div></div></section>

${sec(L("The ambition: a $2.4 trillion economy","లక్ష్యం: 2.4 ట్రిలియన్ డాలర్ల ఆర్థిక వ్యవస్థ"),`<p class="lead reveal">${L("Swarna Andhra 2047 targets about ₹308 lakh crore, or $2.4 trillion, by 2047-48.","స్వర్ణాంధ్ర 2047 లక్ష్యం: 2047-48 నాటికి సుమారు ₹308 లక్షల కోట్లు (2.4 ట్రిలియన్ డాలర్లు).")}${ref(3)} ${L("The state economy is roughly $214 billion today,","ప్రస్తుతం రాష్ట్ర ఆర్థిక వ్యవస్థ సుమారు 214 బిలియన్ డాలర్లు,")}${ref(12)} ${L("so the plan needs more than ten times that. It cannot happen without private business.","అంటే పది రెట్లకు పైగా పెరగాలి. ప్రైవేటు వ్యాపారం లేకుండా అది సాధ్యం కాదు.")}</p>`,true)}

${sec(L("Speed of doing business","వేగంగా వ్యాపారం"),`<div class="cards">
${tip(L("Five days, 13 licences","ఐదు రోజులు, 13 లైసెన్సులు"),`${L("The stated target for approvals, with automatic clearances and self-certification.","ఆటోమేటిక్ క్లియరెన్సులు, స్వీయ ధృవీకరణతో అనుమతులకు ప్రకటించిన లక్ష్యం.")}${ref(2)}`,0)}
${tip(L("Kia: 21 days","కియా: 21 రోజులు"),`${L("Its expansion was approved within 21 days of signing at the 2026 Partnership Summit.","2026 భాగస్వామ్య సదస్సులో ఒప్పందం తర్వాత 21 రోజుల్లో విస్తరణకు ఆమోదం.")}${ref(5)}`,1)}
${tip(L("Incentives through escrow","ఎస్క్రో ద్వారా ప్రోత్సాహకాలు"),`${L("Eligible large and mega units can opt into an escrow account funded from their net state GST, to make incentive payments dependable.","అర్హత గల భారీ యూనిట్లు తమ నికర రాష్ట్ర GSTతో నిండే ఎస్క్రో ఖాతాను ఎంచుకోవచ్చు; చెల్లింపులకు భరోసా.")}${ref(6)}`,2)}
${tip(L("Protection law proposed","రక్షణ చట్టం ప్రతిపాదన"),`${L("An Investment Protection Act is planned so a change of government cannot reverse commitments. It was announced in November 2026 and is not yet law.","ప్రభుత్వం మారినా హామీలు రద్దు కాకుండా పెట్టుబడి రక్షణ చట్టం ప్రతిపాదించారు. 2026 నవంబరులో ప్రకటించారు; ఇంకా చట్టం కాలేదు.")}${ref(7)}`,3)}</div>`)}

${sec(L("What large industry can get","భారీ పరిశ్రమలకు ప్రయోజనాలు"),`<p class="small sub reveal">${L("Industrial Development Policy 4.0, for investments of ₹51 crore and above. All figures are maximums or conditional on eligibility.","పారిశ్రామిక అభివృద్ధి విధానం 4.0, ₹51 కోట్లు ఆపై పెట్టుబడులకు. అంకెలన్నీ గరిష్టాలు లేదా అర్హతకు లోబడినవి.")}${ref(1)}</p><div class="cards">
${tip(L("12% to 15% capital subsidy","12%–15% మూలధన రాయితీ"),L("12% for ₹51 to 1,000 crore, 15% above ₹1,000 crore, paid in instalments.","₹51–1,000 కోట్లకు 12%, ₹1,000 కోట్లకు పైన 15%, వాయిదాల్లో."),0)}
${tip(L("100% net SGST back","100% నికర SGST తిరిగి"),L("For 5 years from the start of commercial production.","వాణిజ్య ఉత్పత్తి మొదలైనప్పటి నుంచి 5 ఏళ్లు."),1)}
${tip(L("Power at ₹1 per unit support","యూనిట్‌కు ₹1 విద్యుత్ సహాయం"),L("Power cost support of ₹1 per unit for 2 years.","2 ఏళ్ల పాటు యూనిట్‌కు ₹1."),2)}
${tip(L("Stamp duty returned","స్టాంప్ డ్యూటీ తిరిగి"),L("100% on industrial land purchase and lease, once per parcel. Land conversion charges too.","పారిశ్రామిక భూమి కొనుగోలు, లీజుపై 100%. భూమార్పిడి రుసుము కూడా."),3)}
${tip(L("Jobs and green bonuses","ఉద్యోగ, పర్యావరణ ప్రోత్సాహకాలు"),L("Employment creation subsidy, a decarbonisation subsidy of up to 6%, and 1% of export turnover for 3 years in select sectors.","ఉపాధి కల్పన రాయితీ, 6% వరకు డీకార్బనైజేషన్ రాయితీ, ఎంపిక రంగాల్లో 3 ఏళ్లు ఎగుమతి టర్నోవర్‌లో 1%."),4)}
${tip(L("Extra 5% for inclusion","అదనపు 5%"),L("For wholly owned Andhra enterprises of women, BC, SC, ST and specially-abled owners.","పూర్తిగా ఆంధ్ర మహిళ, BC, SC, ST, దివ్యాంగుల యాజమాన్యంలోని సంస్థలకు."),5)}
${tip(L("Central scheme top-up","కేంద్ర పథకాలకు అదనం"),L("10% of what the Government of India sanctions under PLI and similar schemes, capped at 5% of investment.","PLI వంటి పథకాల కింద కేంద్ర మంజూరులో 10%, పెట్టుబడిలో 5% పరిమితి."),6)}</div>
<div class="note reveal"><strong>${L("Early bird: 30% to 40% capital subsidy.","ఎర్లీ బర్డ్: 30%–40% మూలధన రాయితీ.")}</strong> ${L("30% for the first 200 eligible projects, 40% for notified PLI-linked manufacturing.","తొలి 200 అర్హ ప్రాజెక్టులకు 30%, నోటిఫై చేసిన PLI అనుబంధ తయారీకి 40%.")}${ref(1)} ${L("It depends on getting Consent for Establishment inside a fixed window. In December 2026 an extension to 25 April 2027 and 25 October 2027 was reported for 92 specific projects. Confirm that your project qualifies before you count on it.","నిర్ణీత గడువులో స్థాపన అనుమతి (CFE) పొందాలి. 92 నిర్దిష్ట ప్రాజెక్టులకు 2027 ఏప్రిల్ 25, అక్టోబరు 25 వరకు పొడిగింపు వార్తలొచ్చాయి (2026 డిసెంబరు). మీ ప్రాజెక్టు అర్హతను ముందే నిర్ధారించుకోండి.")}${ref(10)}</div>
<p class="small src">${L("Total incentives cannot exceed 100% of fixed capital investment. The subsidy falls by 0.5% for each month production is late.","మొత్తం ప్రోత్సాహకాలు స్థిర పెట్టుబడిలో 100% మించవు. ఉత్పత్తి ఆలస్యమైన ప్రతి నెలకు రాయితీ 0.5% తగ్గుతుంది.")}${ref(1)}</p>`,true)}

${sec(L("Small business and first-time founders","చిన్న వ్యాపారాలు, కొత్త వ్యవస్థాపకులు"),`<p class="lead reveal">${L("The state's goal: one entrepreneur in every family by 2030.","2030 నాటికి ప్రతి కుటుంబానికి ఒక పారిశ్రామికవేత్త అనేది రాష్ట్ర లక్ష్యం.")}</p><div class="cards spaced">
${tip(L("MSME capital subsidy","MSME మూలధన రాయితీ"),`${L("25% of fixed capital: up to ₹25 lakh (micro), ₹1.5 crore (small), ₹7 crore (medium). Special categories get up to 45%.","స్థిర పెట్టుబడిలో 25%: సూక్ష్మ ₹25 లక్షలు, చిన్న ₹1.5 కోట్లు, మధ్యతరహా ₹7 కోట్ల వరకు. ప్రత్యేక వర్గాలకు 45% వరకు.")}${ref(8)}`,0)}
${tip(L("MSME SGST and power","MSME SGST, విద్యుత్"),`${L("100% net SGST for 5 years (yearly cap 5% of turnover) and ₹1 to ₹1.50 per unit of power for 5 years.","5 ఏళ్లు 100% నికర SGST (ఏటా టర్నోవర్‌లో 5% పరిమితి), 5 ఏళ్లు యూనిట్‌కు ₹1–1.50.")}${ref(8)}`,1)}
${tip(L("Startup grant up to ₹20 lakh","స్టార్టప్‌కు ₹20 లక్షల వరకు"),`${L("For startups with a founder who is a woman, BC, SC, ST, minority or differently abled, released in phases.","మహిళ, BC, SC, ST, మైనారిటీ లేదా దివ్యాంగ వ్యవస్థాపకులున్న స్టార్టప్‌లకు, దశలవారీగా.")}${ref(9)}`,2)}
${tip(L("IT and global centres","IT, గ్లోబల్ సెంటర్లు"),`${L("Rent support of ₹2,000 per seat and employment subsidies up to ₹3 lakh per employee.","సీటుకు ₹2,000 అద్దె సహాయం, ఉద్యోగికి ₹3 లక్షల వరకు ఉపాధి రాయితీ.")}${ref(4)}`,3)}</div>`)}

${sec(L("Pick your sector","మీ రంగాన్ని ఎంచుకోండి"),`<p class="lead reveal">${L("Separate policies cover many industries, each with its own terms.","అనేక రంగాలకు ప్రత్యేక విధానాలు, ప్రత్యేక నిబంధనలు ఉన్నాయి.")}${ref(11)}</p><p class="chips reveal">${[["Semiconductors","సెమీకండక్టర్లు"],["Electronics","ఎలక్ట్రానిక్స్"],["Data centres","డేటా సెంటర్లు"],["IT and global centres","IT, గ్లోబల్ సెంటర్లు"],["Clean energy","స్వచ్ఛ ఇంధనం"],["Electric mobility","విద్యుత్ వాహనాలు"],["Food processing","ఆహార శుద్ధి"],["Textiles","వస్త్రాలు"],["Tourism","పర్యాటకం"],["Ports and maritime","ఓడరేవులు, సముద్ర రంగం"],["Drones","డ్రోన్లు"],["Space","అంతరిక్షం"],["Private industrial parks","ప్రైవేటు పారిశ్రామిక పార్కులు"]].map(x=>`<span>${L(...x)}</span>`).join("")}</p>`,true)}

${sec(L("Ground that is ready","సిద్ధంగా ఉన్న వసతులు"),`<div class="cards">
${tip(L("About 1,000 km of coast","సుమారు 1,000 కి.మీ. తీరం"),L("A long eastern seaboard for exporters, with new ports being built.","ఎగుమతిదారులకు పొడవైన తూర్పు తీరం; కొత్త ఓడరేవుల నిర్మాణం."),0)}
${tip(L("30,400 MW of power","30,400 MW విద్యుత్"),`${L("Installed generation capacity as of March 2026.","2026 మార్చి నాటి స్థాపిత సామర్థ్యం.")}${ref(12)}`,1)}
${tip(L("Three industrial corridors","మూడు పారిశ్రామిక కారిడార్లు"),`${L("A reported land bank of 91,031 acres along the Visakhapatnam–Chennai, Chennai–Bengaluru and Hyderabad–Bengaluru corridors.","విశాఖ–చెన్నై, చెన్నై–బెంగళూరు, హైదరాబాద్–బెంగళూరు కారిడార్లలో 91,031 ఎకరాల భూనిధి.")}${ref(14)}`,2)}
${tip(L("Sector parks","రంగాల వారీ పార్కులు"),`${L("APIIC has identified more than 25,000 acres for parks with land, power, water and roads planned in.","భూమి, విద్యుత్, నీరు, రోడ్లతో పార్కుల కోసం APIIC 25,000 ఎకరాలకు పైగా గుర్తించింది.")}${ref(13)}`,3)}</div>`)}

${sec(L("Who is already coming","ఎవరు వస్తున్నారు"),`<p class="lead reveal">${L("Follow each one on the tracker and see how far it has actually got.","ప్రతి ప్రాజెక్టు ఎంతవరకు వచ్చిందో ట్రాకర్‌లో చూడండి.")}</p><div class="cards spaced">${["google-ai-hub","amns-steel","kia-expansion","lg-sri-city","daikin","bpcl-refinery"].map(id=>db.projects.find(p=>p.id===id)).filter(Boolean).map(card).join("")}</div>`,true)}

${sec(L("Start this week","ఈ వారమే మొదలుపెట్టండి"),`<ol class="time">
<li><time>${L("Step 1","దశ 1")}</time>${a(SRC[10][1],L("Read the policy for your sector","మీ రంగ విధానాన్ని చదవండి"))}</li>
<li><time>${L("Step 2","దశ 2")}</time>${a("https://apedb.ap.gov.in",L("Talk to the AP Economic Development Board","AP ఆర్థికాభివృద్ధి మండలితో మాట్లాడండి"))}</li>
<li><time>${L("Step 3","దశ 3")}</time>${a("https://www.apindustries.gov.in",L("File for approvals on the Single Desk Portal","సింగిల్ డెస్క్ పోర్టల్‌లో అనుమతులకు దరఖాస్తు చేయండి"))}</li>
<li><time>${L("Step 4","దశ 4")}</time>${L("Get your early bird eligibility confirmed in writing before you commit money.","డబ్బు పెట్టే ముందు ఎర్లీ బర్డ్ అర్హతను రాతపూర్వకంగా నిర్ధారించుకోండి.")}</li></ol>
<p class="lead reveal">${L("Land, attention and early bird places go to those who move first. If Andhra is on your list, start the conversation now.","భూమి, శ్రద్ధ, ఎర్లీ బర్డ్ స్థానాలు ముందు కదిలేవారికే. ఆంధ్ర మీ జాబితాలో ఉంటే, ఇప్పుడే చర్చ మొదలుపెట్టండి.")}</p>`)}

${sec(L("Check before you invest","పెట్టుబడికి ముందు గమనించండి"),`<ul class="sources"><li>${L("Incentives are conditional. Rates depend on size, sector, owner category and timelines.","ప్రోత్సాహకాలు షరతులతో కూడినవి; పరిమాణం, రంగం, యజమాని వర్గం, గడువులపై ఆధారపడతాయి.")}</li><li>${L("The Investment Protection Act is a proposal. Delayed incentive payments have been a concern, and the escrow route covers only eligible larger units.","పెట్టుబడి రక్షణ చట్టం ఇంకా ప్రతిపాదనే. ప్రోత్సాహక చెల్లింపుల ఆలస్యం ఆందోళన కలిగించింది; ఎస్క్రో అర్హత గల పెద్ద యూనిట్లకే.")}${ref(6,7)}</li><li>${L("Investment proposals are not the same as factories built.","పెట్టుబడి ప్రతిపాదనలు నిర్మించిన ఫ్యాక్టరీలు కావు.")} <a href="#/updates">${L("See delays","ఆలస్యాలు చూడండి")}</a></li><li>${L("This is an independent article, not a government offer or investment advice.","ఇది స్వతంత్ర వ్యాసం; ప్రభుత్వ ఆఫర్ లేదా పెట్టుబడి సలహా కాదు.")}</li></ul>`,true)}

${sec(L("Sources","మూలాలు"),`<ol class="sources">${SRC.map((s,i)=>`<li id="src${i+1}">${a(s[1],s[0])}</li>`).join("")}</ol>`)}
</div>`;
}
document.addEventListener("click",e=>{const r=e.target.closest(".ref");if(r)document.getElementById("src"+r.dataset.src)?.scrollIntoView({block:"center"})});
