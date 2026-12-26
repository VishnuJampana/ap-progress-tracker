"""Adds the second batch of projects to data/projects.json (skips ids that already exist)."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
def L(en, te): return {"en": en, "te": te}

# source key -> (title, url, date)
S = {
 "punjab": ("Punjab Kesari (IANS): Polavaram and Veligonda review","https://english.punjabkesari.com/india/chandrababu-naidu-asks-officials-to-complete-polavaram-project-by-april-2027/","2026-12-08"),
 "greenko": ("Greenko annual report 2025-26","https://www.greenkogroup.com/assets/Investor%20pdf's/IR%202025-26.pdf","2026"),
 "scor": ("The Hawk (IANS): South Coast Railway notified","https://www.thehawk.in/news/india/centre-notifies-south-coast-railway-zone-with-vizag-as-headquarters","2026-05-05"),
 "kia0": ("ThePrint (PTI): investment pipeline","https://theprint.in/economy/andhra-pradesh-converts-526-investment-proposals-worth-rs-17-2-lakh-cr-ahead-of-cii-summit/3095448/","2026-11"),
 "handri": ("Deccan Chronicle: irrigation review","https://www.deccanchronicle.com/southern-states/andhra-pradesh/cm-naidu-stresses-quality-priority-for-completion-of-irrigation-projects-1942032","2026-03"),
 "gadkari": ("The Hans India: Gadkari on road corridors","https://www.thehansindia.com/amp/news/cities/visakhapatnam/rs-3l-cr-road-infra-projects-will-transform-ap-gadkari-1141907","2026-11"),
 "nh65": ("The Hans India: NH-65 six-laning approved","https://www.thehansindia.com/news/cities/amaravati/hyd-vja-highway-to-become-rs-10287-cr-economic-lifeline-1155475","2026-12"),
 "rail": ("Wikipedia: Errupalem-Amaravathi-Nambur line","https://en.wikipedia.org/wiki/Errupalem%E2%80%93Amaravathi%E2%80%93Nambur_railway_line",""),
 "ports": ("Construction World: port progress","https://www.constructionworld.in/transport-infrastructure/ports-and-shipping/three-greenfield-ports-four-fishing-harbours-to-boost-maritime-growth/93009","2026-06"),
 "daga": ("Telangana Today: Cabinet clears Dagadarthi airport","https://telanganatoday.com/andhra-pradesh-cabinet-clears-dagadarthi-greenfield-airport-project",""),
 "kuppam": ("Construction World: site clearance","https://www.constructionworld.in/transport-infrastructure/aviation-and-airport-infra/andhra-pradesh-gets-site-clearance-for-kuppam-srikakulam-airports/100217","2026"),
 "aviation": ("Indian Infrastructure: Aviation Policy 2026-31","https://indianinfrastructure.com/2026/07/03/andhra-pradesh-government-launches-aviation-policy-2026-2031/","2026-07-03"),
 "nicdc": ("Elets eGov: industrial node progress","https://egov.eletsonline.com/2026/11/nicdc-showcases-andhra-pradesh-greenfield-smart-city-projects-at-cii/","2026-11-16"),
 "rdc": ("BW Businessworld: Reliance data centres","https://www.businessworld.in/article/reliance-to-invest-17-bn-in-india-s-largest-data-centre-cluster-in-visakhapatnam-report-604462","2026-04-28"),
 "rdc2": ("Goodreturns: Cabinet approvals","https://www.goodreturns.in/news/andhra-pradesh-cabinet-clears-rs-1-42-lakh-crore-investments-ai-data-centre-011-1508481.html","2026-05"),
 "dc": ("MarketScreener (Reuters): Digital Connexion","https://in.marketscreener.com/news/reliance-industries-jv-partners-to-invest-11-billion-in-india-ai-data-capacity-ce7d5ed2d181f620","2025-11"),
 "airtrunk": ("Deccan Chronicle: summit commitments","https://www.deccanchronicle.com/amp/southern-states/andhra-pradesh/cm-holds-investor-talks-as-ap-secures-141-lakh-crore-commitments-2004252","2026-11"),
 "colt": ("DC Market Insights: India data centres","https://www.dcmarketinsights.com/data/data-centers/india","2026-12"),
 "tcs": ("Business Standard: TCS and Cognizant land deals","https://www.business-standard.com/industry/news/cognizant-andhra-gets-21-acre-it-campus-lease-for-99-paise-125062000681_1.html","2025-06"),
 "it": ("Explore My City: Visakhapatnam IT companies","https://exploremycity.in/top-20-it-companies-powering-visakhapatnams-2026-tech-boom/","2026-09"),
 "infy": ("ETV Bharat: Infosys campus","https://www.etvbharat.com/en/bharat/infosys-to-set-up-permanent-campus-in-visakhapatnam-20-acres-allotted-at-endada-enn25121602033","2025-12-16"),
 "sipb": ("Deccan Chronicle: SIPB clears 19 projects","https://www.deccanchronicle.com/southern-states/andhra-pradesh/ap-sipb-clears-19-projects-worth-120826-crore-2015304","2026-12-18"),
 "cii": ("The Week: summit day-one agreements","https://www.theweek.in/news/biz-tech/2026/11/13/reliance-greenko-kia-lead-andhra-pradeshs-5-84-lakh-crore-investment-haul-at-cii-summit-in-vizag.html","2026-11-13"),
 "kia2": ("NewsMeter: Kia expansion","https://newsmeter.in/regional/andhra-pradesh/cii-summit-cm-naidu-announces-investors-protection-act-to-safeguard-investments-in-andhra-779183","2026-11"),
 "re": ("APAC News Network: Cabinet approvals","https://apacnewsnetwork.com/2026/05/andhra-pradesh-cabinet-clears-rs-1-4-lakh-cr-investments-across-ai-clean-energy-manufacturing/","2026-05-15"),
 "daikin": ("Deccan Herald: SIPB approvals","https://www.deccanherald.com/india/andhra-pradesh/andhra-sipb-approves-total-of-rs-33000-crore-worth-of-investments-for-19-projects-3542724","2025-05"),
 "rayala": ("Business Standard: Rayalaseema pipeline","https://www.business-standard.com/india-news/andhra-s-rayalaseema-attracts-over-4-5-trn-investments-across-275-projects-126070500360_1.html","2026-07-05"),
 "renew": ("ReNew press release","https://www.renew.com/press-release/renew-to-set-up-6-5-gw-solar-ingot-wafer-facility-in-andhra-pradesh-with-investment-of-inr-4-200-crore","2026-04-23"),
 "renewh": ("Business Standard: ReNew investments","https://www.business-standard.com/companies/news/renew-energy-investment-andhra-pradesh-green-projects-82000-cr-125111301165_1.html","2025-11"),
 "cbg": ("The South First: where big investments stand","https://thesouthfirst.com/andhrapradesh/andhra-pradeshs-investments-is-it-all-hat-and-no-cattle/","2025-10"),
 "defence": ("Defence Star: Puttaparthi ground-breaking","https://www.defencestar.in/defence-news/india-mod-ada-amca-factory-andhra-pradesh/11545/","2026-05-15"),
 "defence2": ("The Federal: defence hub","https://thefederal.com/category/states/south/andhra-pradesh/how-andhra-emerging-major-defence-hub-244199","2026-05"),
 "quantum": ("AIR News: Quantum Valley foundation stone","https://www.newsonair.gov.in/amaravati-to-become-indias-first-quantum-valley-says-minister-jitendra-singh-2/","2026-02-07"),
 "amg": ("AIR News: 2025 summit agreements","https://www.newsonair.gov.in/andhra-pradesh-attracts-over-rs-11-lakh-crore-investments-at-cii-partnership-summit-2025-visakhapatnam","2025-11-15"),
}
SEC = {"transport":L("Transport","రవాణా"),"water":L("Irrigation","సాగునీరు"),"industry":L("Manufacturing","తయారీ"),
 "it":L("IT and data","ఐటీ, డేటా"),"energy":L("Green energy","హరిత ఇంధనం"),"defence":L("Defence and space","రక్షణ, అంతరిక్షం")}
D = {"Visakhapatnam":"విశాఖపట్నం","Anakapalli":"అనకాపల్లి","Vizianagaram":"విజయనగరం","Srikakulam":"శ్రీకాకుళం","Kakinada":"కాకినాడ",
 "East Godavari":"తూర్పు గోదావరి","Eluru":"ఏలూరు","Krishna":"కృష్ణా","NTR":"ఎన్టీఆర్","Guntur":"గుంటూరు","Palnadu":"పల్నాడు","Prakasam":"ప్రకాశం",
 "Nellore":"నెల్లూరు","Tirupati":"తిరుపతి","Chittoor":"చిత్తూరు","YSR Kadapa":"వైఎస్ఆర్ కడప","Kurnool":"కర్నూలు","Nandyal":"నంద్యాల",
 "Anantapur":"అనంతపురం","Sri Sathya Sai":"శ్రీ సత్యసాయి","Markapuram":"మార్కాపురం"}

# id, en, te, company, sector, district, lat, lon, stage, invest, jobs, summary en, summary te, sources, note key
NOTE = {
 "mou": L("This is a stated plan or agreement, not construction. Many agreements change or do not go ahead.","ఇది ప్రణాళిక లేదా ఒప్పందం మాత్రమే; నిర్మాణం కాదు. చాలా ఒప్పందాలు మారవచ్చు లేదా అమలు కాకపోవచ్చు."),
 "ok": L("Approval does not mean construction has started.","ఆమోదం అంటే నిర్మాణం మొదలైనట్లు కాదు."),
 "old": L("The progress figure is from mid-2026 and may be out of date.","పురోగతి సంఖ్య 2026 మధ్య నాటిది; పాతది కావచ్చు."),
}
R = [
("veligonda","Veligonda Project (Phase 1)","వెలిగొండ ప్రాజెక్టు (మొదటి దశ)","Government of Andhra Pradesh","water","Markapuram",15.70,79.10,"operating",None,None,"Water released into Nallamala Sagar under the first phase.","మొదటి దశలో నల్లమల సాగర్‌లోకి నీరు విడుదల.",["punjab"],None),
("pinnapuram","Pinnapuram Pumped Storage","పిన్నాపురం పంప్డ్ స్టోరేజ్","Greenko","energy","Nandyal",15.62,78.25,"operating",None,None,"1,680 MW energy storage using two reservoirs, commissioned in 2025-26.","1,680 మెగావాట్ల పంప్డ్ స్టోరేజ్; 2025-26లో ప్రారంభం.",["greenko"],None),
("south-coast-railway","South Coast Railway Zone","దక్షిణ కోస్తా రైల్వే జోన్","Indian Railways","transport","Visakhapatnam",17.72,83.29,"operating",None,None,"New railway zone with headquarters in Visakhapatnam, in effect from 1 June 2026.","విశాఖపట్నం కేంద్రంగా కొత్త రైల్వే జోన్; 2026 జూన్ 1 నుంచి అమలు.",["scor"],None),
("kia-penukonda","Kia Car Plant","కియా కార్ల కర్మాగారం","Kia India","industry","Sri Sathya Sai",14.10,77.60,"operating","Over ₹22,000 crore with suppliers","24,237 direct (government figure)","Car factory at Penukonda with 35 supplier units.","పెనుకొండలో 35 అనుబంధ యూనిట్లతో కార్ల కర్మాగారం.",["kia0"],None),
("handri-neeva","Handri-Neeva Canal Widening","హంద్రీ-నీవా కాలువ విస్తరణ","Government of Andhra Pradesh","water","Anantapur",15.00,77.45,"building",None,None,"Long canal carrying Krishna water to Rayalaseema; 92% of Phase 1 widening reported done in early 2026.","రాయలసీమకు కృష్ణా నీరు తెచ్చే కాలువ; 2026 ఆరంభంలో మొదటి దశ విస్తరణ 92% పూర్తి.",["handri"],None),
("raipur-vizag","Raipur-Visakhapatnam Corridor","రాయ్‌పూర్-విశాఖ కారిడార్","NHAI","transport","Vizianagaram",18.30,83.25,"building","₹16,000 crore (whole corridor)",None,"460 km highway corridor, reported 96% complete in November 2026.","460 కి.మీ. రహదారి కారిడార్; 2026 నవంబర్ నాటికి 96% పూర్తి.",["gadkari"],None),
("bkv-corridor","Bengaluru-Kadapa-Vijayawada Corridor","బెంగళూరు-కడప-విజయవాడ కారిడార్","NHAI","transport","Prakasam",15.60,79.60,"building","₹14,000 crore",None,"Access-controlled highway, reported 70% complete in November 2026; target 2027.","యాక్సెస్ కంట్రోల్డ్ హైవే; 2026 నవంబర్ నాటికి 70% పూర్తి; లక్ష్యం 2027.",["gadkari"],None),
("nh65","Hyderabad-Vijayawada Highway Six-Laning","హైదరాబాద్-విజయవాడ హైవే ఆరు లేన్లు","Government of India","transport","NTR",16.75,80.30,"approved","₹10,287 crore (226 km, two states)",None,"Six-lane upgrade of National Highway 65, approved in December 2026.","జాతీయ రహదారి 65ను ఆరు లేన్లకు విస్తరించేందుకు 2026 డిసెంబర్‌లో ఆమోదం.",["nh65"],"ok"),
("amaravati-rail","Errupalem-Amaravati-Nambur Railway","ఎర్రుపాలెం-అమరావతి-నంబూరు రైల్వే","Indian Railways","transport","Guntur",16.42,80.45,"approved",None,None,"56 km new line linking Amaravati to the rail network.","అమరావతిని రైల్వేతో కలిపే 56 కి.మీ. కొత్త మార్గం.",["rail"],"ok"),
("ramayapatnam-port","Ramayapatnam Port","రామాయపట్నం పోర్టు","AP Maritime Board","transport","Nellore",15.02,80.03,"building",None,None,"New seaport, 78% physical progress reported in mid-2026.","కొత్త ఓడరేవు; 2026 మధ్య నాటికి 78% పురోగతి.",["ports"],"old"),
("mulapeta-port","Mulapeta Port","మూలపేట పోర్టు","AP Maritime Board","transport","Srikakulam",18.53,84.33,"building",None,None,"New seaport, 75% physical progress reported in mid-2026.","కొత్త ఓడరేవు; 2026 మధ్య నాటికి 75% పురోగతి.",["ports"],"old"),
("machilipatnam-port","Machilipatnam Port","మచిలీపట్నం పోర్టు","AP Maritime Board","transport","Krishna",16.20,81.14,"building",None,None,"New seaport, 57% physical progress reported in mid-2026.","కొత్త ఓడరేవు; 2026 మధ్య నాటికి 57% పురోగతి.",["ports"],"old"),
("kakinada-gateway","Kakinada Gateway Port","కాకినాడ గేట్‌వే పోర్టు","AP Maritime Board","transport","Kakinada",17.10,82.35,"building",None,None,"New seaport, 41% progress in mid-2026; target March 2028.","కొత్త ఓడరేవు; 41% పురోగతి; లక్ష్యం 2028 మార్చి.",["ports"],"old"),
("dagadarthi-airport","Dagadarthi Airport","దగదర్తి విమానాశ్రయం","APADCL","transport","Nellore",14.65,79.90,"approved",None,None,"New airport near Nellore, approved by the state Cabinet.","నెల్లూరు సమీపంలో కొత్త విమానాశ్రయం; రాష్ట్ర కేబినెట్ ఆమోదం.",["daga"],"ok"),
("kuppam-airport","Kuppam Airport","కుప్పం విమానాశ్రయం","APADCL","transport","Chittoor",12.75,78.37,"approved",None,None,"Proposed airport with site clearance from the Centre.","కేంద్రం నుంచి స్థల అనుమతి పొందిన ప్రతిపాదిత విమానాశ్రయం.",["kuppam"],"ok"),
("palasa-airport","Srikakulam (Palasa) Airport","శ్రీకాకుళం (పలాస) విమానాశ్రయం","APADCL","transport","Srikakulam",18.75,84.40,"approved",None,None,"Proposed airport with site clearance from the Centre.","కేంద్రం నుంచి స్థల అనుమతి పొందిన ప్రతిపాదిత విమానాశ్రయం.",["kuppam"],"ok"),
("amaravati-airport","Amaravati International Airport","అమరావతి అంతర్జాతీయ విమానాశ్రయం","APADCL","transport","Guntur",16.58,80.35,"announced",None,None,"Planned greenfield airport for the capital region.","రాజధాని ప్రాంతానికి ప్రతిపాదిత కొత్త విమానాశ్రయం.",["aviation"],"mou"),
("krishnapatnam-node","Krishnapatnam Industrial Node","కృష్ణపట్నం పారిశ్రామిక కేంద్రం","NICDC / APIIC","industry","Nellore",14.30,80.00,"building",None,None,"Planned industrial city; over 50% of works done as of November 2026.","పారిశ్రామిక నగరం; 2026 నవంబర్ నాటికి 50% పైగా పనులు.",["nicdc"],None),
("orvakal-node","Orvakal Industrial Node","ఓర్వకల్లు పారిశ్రామిక కేంద్రం","NICDC / APIIC","industry","Kurnool",15.68,78.20,"building",None,None,"Planned industrial city; about 30% done as of November 2026.","పారిశ్రామిక నగరం; 2026 నవంబర్ నాటికి సుమారు 30% పూర్తి.",["nicdc"],None),
("kopparthy-node","Kopparthy Industrial Node","కొప్పర్తి పారిశ్రామిక కేంద్రం","NICDC / APIIC","industry","YSR Kadapa",14.50,78.73,"building",None,None,"Planned industrial city; about 12% done as of November 2026.","పారిశ్రామిక నగరం; 2026 నవంబర్ నాటికి సుమారు 12% పూర్తి.",["nicdc"],None),
("reliance-datacentre","Reliance AI Data Centres","రిలయన్స్ AI డేటా సెంటర్లు","Reliance Industries","it","Vizianagaram",18.00,83.42,"approved","About $17 billion",None,"1.5 GW data centre cluster; first 500 MW targeted for October 2028.","1.5 గిగావాట్ల డేటా సెంటర్లు; తొలి 500 మెగావాట్ల లక్ష్యం 2028 అక్టోబర్.",["rdc","rdc2"],"ok"),
("digital-connexion","Digital Connexion AI Campus","డిజిటల్ కనెక్షన్ AI క్యాంపస్","Reliance, Brookfield, Digital Realty","it","Visakhapatnam",17.80,83.25,"announced","$11 billion over five years",None,"1 GW data centre campus on 400 acres.","400 ఎకరాల్లో 1 గిగావాట్ డేటా సెంటర్ క్యాంపస్.",["dc"],"mou"),
("airtrunk","AirTrunk Data Centre Campuses","ఎయిర్‌ట్రంక్ డేటా సెంటర్లు","AirTrunk India, JCK Infra","it","Anakapalli",17.62,83.05,"announced",None,None,"Agreement for data centre campuses of 1,400 MW.","1,400 మెగావాట్ల డేటా సెంటర్లకు ఒప్పందం.",["airtrunk","colt"],"mou"),
("colt-rmz","Colt DCS-RMZ Data Centre","కోల్ట్-RMZ డేటా సెంటర్","Colt DCS, RMZ","it","Visakhapatnam",17.90,83.37,"announced",None,None,"Planned hyperscale data centre campus of 1,250 MW.","1,250 మెగావాట్ల భారీ డేటా సెంటర్ ప్రణాళిక.",["colt"],"mou"),
("tcs-vizag","TCS Campus","టీసీఎస్ క్యాంపస్","Tata Consultancy Services","it","Visakhapatnam",17.79,83.36,"grounded","₹1,370 crore","12,000 (planned)","IT development centre on 21 acres.","21 ఎకరాల్లో ఐటీ అభివృద్ధి కేంద్రం.",["tcs","it"],None),
("infosys-vizag","Infosys Campus","ఇన్ఫోసిస్ క్యాంపస్","Infosys","it","Visakhapatnam",17.77,83.38,"announced",None,None,"Permanent campus planned on 20 acres at Endada.","ఎండాడలో 20 ఎకరాల్లో శాశ్వత క్యాంపస్ ప్రణాళిక.",["infy"],"mou"),
("sattva-vizag","Sattva Vantage IT Campus","సత్వ ఐటీ క్యాంపస్","Sattva Group","it","Visakhapatnam",17.83,83.33,"grounded","₹1,500 crore","25,000+ (company estimate)","Mixed-use IT campus; groundbreaking held in December 2025.","ఐటీ క్యాంపస్; 2025 డిసెంబర్‌లో భూమిపూజ.",["it"],None),
("aerogrid","AeroGrid Data Network","ఏరోగ్రిడ్ డేటా నెట్‌వర్క్","AeroGrid / Data Dynamics","it","Anakapalli",17.68,82.95,"approved","₹1,03,018 crore","3,120","Data infrastructure project, cleared on 18 December 2026.","డేటా మౌలిక సదుపాయాల ప్రాజెక్టు; 2026 డిసెంబర్ 18న ఆమోదం.",["sipb"],"ok"),
("reliance-eg","Reliance East Godavari Investment","రిలయన్స్ తూర్పు గోదావరి పెట్టుబడి","Reliance Industries","industry","East Godavari",17.00,81.80,"announced","₹2.73 lakh crore","5,000","Largest single commitment at the November 2026 investment summit.","2026 నవంబర్ పెట్టుబడుల సదస్సులో అతిపెద్ద ప్రతిపాదన.",["cii"],"mou"),
("kia-expansion","Kia Second Plant","కియా రెండో ప్లాంట్","Kia India","industry","Sri Sathya Sai",14.20,77.70,"announced","About $2 billion","Nearly 12,000","Extra plant to raise yearly capacity from 4.3 to 6.3 lakh vehicles.","ఏటా వాహన సామర్థ్యాన్ని 4.3 నుంచి 6.3 లక్షలకు పెంచే ప్లాంట్.",["kia2"],"mou"),
("hero-tirupati","Hero MotoCorp Investment","హీరో మోటోకార్ప్ పెట్టుబడి","Hero MotoCorp","industry","Tirupati",13.65,79.55,"announced","₹1,457 crore",None,"Two-wheeler maker's commitment in Tirupati district.","తిరుపతి జిల్లాలో ద్విచక్ర వాహన సంస్థ పెట్టుబడి ప్రతిపాదన.",["cii"],"mou"),
("royal-enfield","Royal Enfield Plant","రాయల్ ఎన్‌ఫీల్డ్ కర్మాగారం","Eicher Motors","industry","Tirupati",13.50,79.85,"approved","₹2,508 crore","3,000","New motorcycle factory at Satyavedu.","సత్యవేడులో కొత్త మోటార్‌సైకిల్ కర్మాగారం.",["re"],"ok"),
("daikin","Daikin Air Conditioner Unit","డైకిన్ ఏసీ యూనిట్","Daikin","industry","Tirupati",13.60,79.97,"approved","₹2,475 crore","5,150","Air conditioner manufacturing at Sri City.","శ్రీ సిటీలో ఎయిర్ కండిషనర్ల తయారీ.",["daikin"],"ok"),
("reliance-consumer","Reliance Consumer Products Unit","రిలయన్స్ కన్స్యూమర్ యూనిట్","Reliance Consumer Products","industry","Kurnool",15.60,78.15,"approved","₹1,425 crore","100","Consumer goods unit at Orvakal.","ఓర్వకల్లులో వినియోగ వస్తువుల యూనిట్.",["sipb"],"ok"),
("indichip","Indichip Semiconductor Facility","ఇండిచిప్ సెమీకండక్టర్ యూనిట్","Indichip Semiconductors","industry","Kurnool",15.75,78.05,"announced","₹22,976 crore",None,"Proposed semiconductor facility.","ప్రతిపాదిత సెమీకండక్టర్ కర్మాగారం.",["rayala"],"mou"),
("renew-wafer","ReNew Solar Wafer Plant","రీన్యూ సోలార్ వేఫర్ ప్లాంట్","ReNew","energy","Anakapalli",17.55,82.90,"grounded","₹4,200 crore","Over 2,100 direct and indirect","6.5 GW solar ingot and wafer factory; foundation stone April 2026.","6.5 గిగావాట్ల సోలార్ వేఫర్ కర్మాగారం; 2026 ఏప్రిల్‌లో శంకుస్థాపన.",["renew"],None),
("renew-hybrid","ReNew Hybrid Power Project","రీన్యూ హైబ్రిడ్ విద్యుత్ ప్రాజెక్టు","ReNew","energy","Anantapur",14.75,77.55,"announced","₹22,000 crore",None,"Solar, wind and battery project of about 2.8 GW.","సుమారు 2.8 గిగావాట్ల సౌర, పవన, బ్యాటరీ ప్రాజెక్టు.",["renewh"],"mou"),
("reliance-cbg","Reliance Biogas Plants","రిలయన్స్ బయోగ్యాస్ ప్లాంట్లు","Reliance Bio Energy","energy","Prakasam",15.40,79.50,"building","₹65,000 crore (500 plants)",None,"Compressed biogas programme; first pilot launched at Kanigiri in April 2025.","కంప్రెస్డ్ బయోగ్యాస్ కార్యక్రమం; 2025 ఏప్రిల్‌లో కనిగిరిలో తొలి ప్లాంట్.",["cbg"],None),
("zentari","Zentari Renewables Project","జెంటారీ పునరుత్పాదక ప్రాజెక్టు","Zentari / Castor One","energy","Kurnool",15.45,77.85,"approved","₹4,992 crore","950","Renewable power project cleared in December 2026.","2026 డిసెంబర్‌లో ఆమోదం పొందిన విద్యుత్ ప్రాజెక్టు.",["sipb"],"ok"),
("greenzen","Greenzen Renewable Units","గ్రీన్‌జెన్ పునరుత్పాదక యూనిట్లు","Greenzen Renewable Energy","energy","Anantapur",14.55,77.20,"approved","₹7,540 crore (three units)","900","Three renewable energy units, including one at Brahmasamudram.","బ్రహ్మసముద్రం సహా మూడు పునరుత్పాదక ఇంధన యూనిట్లు.",["sipb"],"ok"),
("amca","Fighter Jet Flight Test Centre","యుద్ధ విమాన పరీక్షా కేంద్రం","Aeronautical Development Agency","defence","Sri Sathya Sai",14.15,77.79,"grounded",None,None,"Flight testing centre for India's AMCA stealth fighter programme at Puttaparthi.","పుట్టపర్తిలో AMCA స్టెల్త్ యుద్ధ విమాన పరీక్షా కేంద్రం.",["defence"],None),
("madakasira","Madakasira Defence Energetics","మడకశిర రక్షణ ఎనర్జెటిక్స్","Agneyastra Energetics and others","defence","Sri Sathya Sai",13.95,77.30,"grounded",None,None,"Defence energetics and ammunition plants; ground broken in May 2026.","రక్షణ ఎనర్జెటిక్స్, మందుగుండు కర్మాగారాలు; 2026 మేలో భూమిపూజ.",["defence2","defence"],None),
("drone-city","Orvakal Drone City","ఓర్వకల్లు డ్రోన్ సిటీ","Consortium of eight drone companies","defence","Kurnool",15.70,78.30,"announced",None,None,"Planned cluster for drone manufacturing.","డ్రోన్ తయారీ కోసం ప్రతిపాదిత క్లస్టర్.",["defence","defence2"],"mou"),
("quantum-valley","Amaravati Quantum Valley","అమరావతి క్వాంటం వ్యాలీ","Government of Andhra Pradesh and partners","it","Guntur",16.50,80.48,"grounded",None,None,"Quantum technology park; foundation stone laid in February 2026.","క్వాంటం టెక్నాలజీ పార్క్; 2026 ఫిబ్రవరిలో శంకుస్థాపన.",["quantum"],None),
("agnikula","Agnikula Rocket Facility","అగ్నికుల్ రాకెట్ యూనిట్","Agnikula Cosmos","defence","Tirupati",13.80,80.05,"announced","₹510 crore","350","Rocket manufacturing and orbital data centre facility.","రాకెట్ తయారీ, ఆర్బిటల్ డేటా సెంటర్ యూనిట్.",["airtrunk"],"mou"),
("jindal-mining","Jindal Mining Investment","జిందాల్ మైనింగ్ పెట్టుబడి","Jindal Group","industry","Prakasam",15.55,79.90,"announced","₹15,000 crore","2,500","Planned mining operations in Prakasam district.","ప్రకాశం జిల్లాలో ప్రతిపాదిత మైనింగ్.",["airtrunk"],"mou"),
("am-green-aluminium","AM Green Aluminium Complex","AM గ్రీన్ అల్యూమినియం కాంప్లెక్స్","AM Green","industry","Kakinada",17.12,82.30,"announced","₹4,000 crore",None,"Green aluminium complex proposed at Uppada.","ఉప్పాడ వద్ద ప్రతిపాదిత గ్రీన్ అల్యూమినియం కాంప్లెక్స్.",["amg"],"mou"),
("polavaram-nallamala","Polavaram-Nallamala Sagar Link","పోలవరం-నల్లమల సాగర్ అనుసంధానం","Government of Andhra Pradesh","water","Palnadu",16.20,79.70,"announced",None,None,"Proposed link to move Godavari water towards drier areas.","గోదావరి నీటిని కరవు ప్రాంతాలకు తరలించే ప్రతిపాదన.",["handri"],"mou"),
]
db = json.loads((root/"data/projects.json").read_text(encoding="utf-8"))
have = {p["id"] for p in db["projects"]}
# Telugu for money and job text
def te_money(s):
    for a,b in [("Over ","పైగా "),("About ","సుమారు "),("Nearly ","దాదాపు "),(" lakh crore"," లక్షల కోట్లు"),(" crore"," కోట్లు"),(" billion"," బిలియన్"),
                ("with suppliers","సరఫరాదారులతో కలిపి"),("whole corridor","మొత్తం కారిడార్"),("two states","రెండు రాష్ట్రాలు"),("km","కి.మీ."),("over five years","ఐదేళ్లలో"),
                ("three units","మూడు యూనిట్లు"),("500 plants","500 ప్లాంట్లు"),("direct and indirect","ప్రత్యక్ష, పరోక్ష"),("direct","ప్రత్యక్ష"),("government figure","ప్రభుత్వ లెక్క"),
                ("planned","ప్రణాళిక"),("company estimate","కంపెనీ అంచనా")]: s=s.replace(a,b)
    return s
for (i,en,te,co,sec,dist,lat,lon,stage,inv,jobs,sen,ste,src,note) in R:
    if i in have: continue
    db["projects"].append({"id":i,"name":L(en,te),"company":co,"sector":SEC[sec],"district":L(dist,D[dist]),"lat":lat,"lon":lon,"stage":stage,
      "investment":L(inv,te_money(inv)) if inv else None,"jobs":L(jobs,te_money(jobs)) if jobs else None,"summary":L(sen,ste),
      "timeline":[],"note":NOTE[note] if note else None,"sources":[dict(zip(("title","url","date"),S[k])) for k in src],"lastChecked":"2026-12-26"})
# consistent sector names for the first batch
first = {"Aviation":"transport","Irrigation":"water","Manufacturing":"industry","Steel":"industry","Oil and chemicals":"industry",
         "Data centres":"it","IT":"it","Green energy":"energy"}
for p in db["projects"]:
    if p["sector"]["en"] in first: p["sector"]=SEC[first[p["sector"]["en"]]]
    elif p["id"]=="amaravati": p["sector"]=L("Capital city","రాజధాని నగరం")
(root/"data/projects.json").write_text(json.dumps(db,ensure_ascii=False,indent=2),encoding="utf-8")
print(len(db["projects"]))
