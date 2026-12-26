"use strict";
/* Invest in AP article. English only. Edit SRC when a figure changes; checked 26 Dec 2026. */
const SRC=[
 ["AP Industrial Development Policy 4.0 (APIIC presentation)","https://governance.apiic.in/webmap/presentations/industrial-development-policy-4-0/index.html"],
 ["The Hans India: investment pipeline after the 2026 Partnership Summit","https://www.thehansindia.com/amp/andhra-pradesh/aps-investment-flow-swells-to-rs-3249l-cr-1141901"],
 ["NewsMeter: Swarna Andhra 2047 targets","https://newsmeter.in/regional/andhra-pradesh/rs-138-lakh-crore-in-output-vizag-leads-andhra-districts-in-economic-contribution-781023"],
 ["Analytics India Magazine: share of proposed investment, IT and GCC support","https://analyticsindiamag.com/ai-features/from-92-mn-to-608-mn-what-is-fuelling-andhras-investment-surge"],
 ["Speed of doing business, Kia approval","https://khanlist.com/story/speed-of-doing-business-sets-andhra-pradesh-apart-in-18ad4023"],
 ["The Hans India: escrow mechanism for incentives","https://www.thehansindia.com/news/cities/amaravati/ap-govt-links-industrial-incentives-to-sgst-1132292"],
 ["Business Today: proposed Investment Protection Act","https://www.businesstoday.in/india/story/andhra-pradesh-plans-investment-protection-act-to-prevent-policy-reversals-says-nara-lokesh-567015-2026-11-12"],
 ["AP MSME Policy 4.0 amendment (government order)","https://www.apexports.ap.gov.in/assets/gallery/MSME2024-29%20Amendment.pdf"],
 ["AP Innovation and Startup Policy 4.0 guidelines","https://apit.ap.gov.in/assets/files/2025ITC_36424_MS9_E.pdf"],
 ["Deccan Chronicle: early bird deadline extension","https://www.deccanchronicle.com/southern-states/andhra-pradesh/ap-extends-early-bird-deadline-for-92-projects-worth-30172-crore-2015873"],
 ["APEDB policy repository","https://www.apedb.ap.gov.in/policyrepository.html"],
 ["IBEF: Andhra Pradesh profile (economy, power)","https://www.ibef.org/states/andhra-pradesh.aspx"],
 ["The Hans India: sector parks planned by APIIC","https://www.thehansindia.com/news/cities/amaravati/ap-building-indias-next-manufacturing-powerhouse-1142651"],
 ["eGov: industrial corridors and land bank","https://egov.eletsonline.com/2026/07/andhra-pradesh-where-public-finance-meets-private-oppurtunity/"]
];
const ref=(...n)=>`<sup>${n.map(i=>`<button type="button" class="ref" data-src="${i}" aria-label="Source ${i}">${i}</button>`).join("")}</sup>`;
const tile=(big,small,i)=>`<div class="stat reveal" style="--i:${i}"><b>${big}</b><span>${small}</span></div>`;
const tip=(h,p,i)=>`<div class="card reveal" style="--i:${i}"><h3>${h}</h3><p>${p}</p></div>`;
const sec=(title,body,alt)=>`<section class="${alt?"alt":""}"><div class="wrap"><h2 class="reveal">${title}</h2>${body}</div></section>`;

function invest(){
 return `${lang==="te"?`<p class="note wrap">ఈ వ్యాసం ప్రస్తుతం ఇంగ్లీష్‌లో మాత్రమే ఉంది.</p>`:""}<div class="blog" lang="en">
<section class="center hero"><div class="wrap"><p class="small reveal">Invest in Andhra Pradesh · Updated 26 December 2026</p>
<h1 class="reveal">The window is open. Build in Andhra now.</h1>
<p class="lead reveal" style="--i:1">Capital subsidy, tax reimbursement, cheaper power and a government competing on speed. These terms belong to a policy period that runs from 2024 to 2029, so the early movers get the most room to use them.</p>
<div class="stats">${tile("₹32.49L cr",`investment proposed since June 2024, across 714 projects${ref(2)}`,2)}${tile("25.3%",`of India's proposed investment, April to December 2025${ref(4)}`,3)}${tile("$2.4T",`the economy Andhra is aiming for by 2047${ref(3)}`,4)}</div></div></section>

${sec("The ambition: a $2.4 trillion economy",`<p class="lead reveal">Swarna Andhra 2047 targets about ₹308 lakh crore, or $2.4 trillion, by 2047-48.${ref(3)} The state economy is roughly $214 billion today,${ref(12)} so the plan needs more than ten times that. It cannot happen without private business, which is why the door is wide open.</p>`,true)}

${sec("Speed of doing business",`<div class="cards">
${tip("Five days, 13 licences",`The stated target for approvals, with automatic clearances and self-certification.${ref(2)}`,0)}
${tip("Kia: 21 days",`Its expansion was approved within 21 days of signing at the 2026 Partnership Summit.${ref(5)}`,1)}
${tip("Incentives through escrow",`Eligible large and mega units can opt into an escrow account funded from their net state GST, to make incentive payments dependable.${ref(6)}`,2)}
${tip("Protection law proposed",`The government plans an Investment Protection Act so a change of government cannot reverse commitments. It was announced in November 2026 and is not yet law.${ref(7)}`,3)}</div>`)}

${sec("What large industry can get",`<p class="small sub reveal">Industrial Development Policy 4.0, for investments of ₹51 crore and above. All figures are maximums or conditional on eligibility.${ref(1)}</p><div class="cards">
${tip("12% to 15% capital subsidy","12% for ₹51 to 1,000 crore, 15% above ₹1,000 crore, paid in instalments.",0)}
${tip("100% net SGST back","For 5 years from the start of commercial production.",1)}
${tip("Power at ₹1 per unit support","Power cost support of ₹1 per unit for 2 years.",2)}
${tip("Stamp duty returned","100% on industrial land purchase and lease, once per parcel. Land conversion charges too.",3)}
${tip("Jobs and green bonuses","Employment creation subsidy, a decarbonisation subsidy of up to 6%, and 1% of export turnover for 3 years in select sectors.",4)}
${tip("Extra 5% for inclusion","For wholly owned Andhra enterprises of women, BC, SC, ST and specially-abled owners.",5)}
${tip("Central scheme top-up","10% of what the Government of India sanctions under PLI and similar schemes, capped at 5% of investment.",6)}</div>
<div class="note reveal"><strong>Early bird: 30% to 40% capital subsidy.</strong> 30% for the first 200 eligible projects, 40% for notified PLI-linked manufacturing.${ref(1)} It depends on getting Consent for Establishment inside a fixed window. In December 2026 an extension to 25 April 2027 (30% category) and 25 October 2027 (40% category) was reported for 92 specific projects.${ref(10)} Ask the Industries Department whether your project still qualifies before you count on it.</div>
<p class="small src">Total incentives cannot exceed 100% of fixed capital investment. The subsidy falls by 0.5% for each month production is late.${ref(1)}</p>`,true)}

${sec("Small business and first-time founders",`<p class="lead reveal">The state's goal: one entrepreneur in every family by 2030.</p><div class="cards spaced">
${tip("MSME capital subsidy",`25% of fixed capital for general category units: up to ₹25 lakh (micro), ₹1.5 crore (small), ₹7 crore (medium). Some categories get higher rates.${ref(8)}`,0)}
${tip("MSME SGST back",`100% net SGST for 5 years, with a yearly cap of 5% of turnover.${ref(8)}`,1)}
${tip("Startup grant up to ₹20 lakh",`For startups with a founder who is a woman, BC, SC, ST, minority or differently abled, released in phases.${ref(9)}`,2)}
${tip("IT and global centres",`Rent support of ₹2,000 per seat and employment subsidies up to ₹3 lakh per employee under the IT and GCC policy.${ref(4)}`,3)}</div>`)}

${sec("Pick your sector",`<p class="lead reveal">Separate policies cover many industries, each with its own terms.${ref(11)}</p><p class="chips reveal">${["Semiconductors","Electronics","Data centres","IT and global centres","Clean energy","Electric mobility","Food processing","Textiles","Tourism","Ports and maritime","Drones","Space","Private industrial parks"].map(x=>`<span>${x}</span>`).join("")}</p>`,true)}

${sec("Ground that is ready",`<div class="cards">
${tip("About 1,000 km of coast","A long eastern seaboard for exporters, with new ports being built.",0)}
${tip("30,400 MW of power",`Installed generation capacity as of March 2026.${ref(12)}`,1)}
${tip("Three industrial corridors",`A reported land bank of 91,031 acres along the Visakhapatnam–Chennai, Chennai–Bengaluru and Hyderabad–Bengaluru corridors.${ref(14)}`,2)}
${tip("Sector parks",`APIIC has identified more than 25,000 acres for parks with land, power, water and roads planned in.${ref(13)}`,3)}</div>`)}

${sec("Who is already coming",`<p class="lead reveal">Follow each one on the tracker and see how far it has actually got.</p><div class="cards spaced">${["google-ai-hub","amns-steel","kia-expansion","lg-sri-city","daikin","bpcl-refinery"].map(id=>db.projects.find(p=>p.id===id)).filter(Boolean).map(card).join("")}</div>`,true)}

${sec("Start this week",`<ol class="time">
<li><time>Step 1</time>Read the policy for your sector in the <a href="${SRC[10][1]}" target="_blank" rel="noopener">APEDB policy repository</a>.</li>
<li><time>Step 2</time>Talk to the <a href="https://apedb.ap.gov.in" target="_blank" rel="noopener">AP Economic Development Board</a>, the single point of contact for investors.</li>
<li><time>Step 3</time>File for approvals on the <a href="https://www.apindustries.gov.in" target="_blank" rel="noopener">Single Desk Portal</a>, and apply for APIIC land if you need it.</li>
<li><time>Step 4</time>Get your early bird eligibility confirmed in writing before you commit money.</li></ol>
<p class="lead reveal">Land, attention and early bird places go to those who move first. If Andhra is on your list, start the conversation now.</p>`)}

${sec("Check before you invest",`<ul class="sources"><li>Incentives are conditional. Rates depend on size, sector, owner category and timelines.</li><li>The Investment Protection Act is a proposal. Delayed incentive payments have been a concern, and the escrow route covers only eligible larger units.${ref(6,7)}</li><li>Investment proposals are not the same as factories built.</li><li>This is an independent article, not a government offer or investment advice. Confirm every term with the department and your advisor.</li></ul>`,true)}

${sec("Sources",`<ol class="sources">${SRC.map((s,i)=>`<li id="src${i+1}"><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join("")}</ol>`)}
</div>`;
}
document.addEventListener("click",e=>{const r=e.target.closest(".ref");if(r)document.getElementById("src"+r.dataset.src)?.scrollIntoView({block:"center"})});
