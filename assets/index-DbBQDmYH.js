(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))t(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&t(s)}).observe(document,{childList:!0,subtree:!0});function i(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function t(n){if(n.ep)return;n.ep=!0;const r=i(n);fetch(n.href,r)}})();const u={name:"Ghana Receipts",author:"Samuel Amidini Aningore",facebookName:"Aningore Samuel Amidini",facebookUrl:"https://web.facebook.com/aningore.samuelamidini",promise:"Software engineer. I explain Ghana’s tech, money, and public numbers with sources.",updated:"31 December 2026",baseline:{followers:"5K",views:"2K",engagement:"85",follows:"67"}},F=[{id:"inflation",label:"Inflation",value:"5.4%",unit:"year-on-year",asOf:"November 2026",change:"Down from 5.5% in October 2026",meaning:"A basket that cost GH¢100 a year earlier cost about GH¢105.40. Food inflation was 2.6%. Non-food inflation was 7.8%.",source:"Ghana Statistical Service",sourceUrl:"https://www.statsghana.gov.gh/highlights/inflation-rate",next:"December 2026 CPI is due in early January 2027."},{id:"gdp-q3",label:"GDP growth",value:"6.9%",unit:"Q3 2026, year-on-year",asOf:"Released 9 December 2026",change:"Up from 5.3% in Q3 2025. Provisional.",meaning:"Non-oil GDP grew 6.3%. Services grew 9%. ICT grew 20.9% and was the largest single driver.",source:"Ghana Statistical Service",sourceUrl:"https://statsghana.gov.gh/highlights/gdp-performance",next:"Next quarterly GDP release is scheduled for 10 March 2027."},{id:"gdp-2025",label:"GDP growth, full year",value:"6.0%",unit:"2025 annual",asOf:"GSS annual figure",change:"2024 was 5.8%",meaning:"The 4.8% figure circulating in December 2026 is a 2026 target or forecast, not the 2025 result.",source:"Ghana Statistical Service",sourceUrl:"https://statsghana.gov.gh/",next:"The 2026 annual figure is expected around March 2027."},{id:"policy-rate",label:"Policy rate",value:"11.0%",unit:"Monetary Policy Rate",asOf:"18 November 2026",change:"Cut from 14.0%",meaning:"Bank of Ghana called this a realignment. Market rates had already moved below the old 14% rate. Next MPC decision is due in January 2027.",source:"Bank of Ghana MPC statement",sourceUrl:"https://www.bog.gov.gh/wp-content/uploads/2026/12/MPC-Decision-Statement-November-2026-101226.pdf",next:"January 2027 MPC."},{id:"nss",label:"NSS allowance",value:"GH¢1,200",unit:"per month from January 2027",asOf:"NSA statement, 31 December 2026",change:"Up from GH¢715.57, a rise of GH¢484.43 or 67.7%",meaning:"The 2026 rate remains GH¢715.57. The new rate starts in January 2027. Personnel have also reported delayed payments.",source:"National Service Authority, reported by MyJoyOnline",sourceUrl:"https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/",next:"Watch the first January 2027 payment notice."},{id:"unemployment",label:"Unemployment",value:"13.0%",unit:"GSS Labour Force Survey",asOf:"Q3 2025",change:"Up 0.4 percentage points from Q2 2025",meaning:"This is the latest unemployment figure shown on the GSS homepage on 31 December 2026. It is not a 2026 reading.",source:"Ghana Statistical Service",sourceUrl:"https://statsghana.gov.gh/",next:"Use only with the Q3 2025 date attached."},{id:"food-insecurity",label:"Food insecurity",value:"38.1%",unit:"GSS",asOf:"Q3 2025",change:"Up 2.8 percentage points from Q1 2024",meaning:"A December claim that 70% of Ghanaians are food insecure does not match this GSS figure.",source:"Ghana Statistical Service",sourceUrl:"https://statsghana.gov.gh/",next:"Keep the survey date on every share."},{id:"population",label:"Population",value:"34.38 million",unit:"projected",asOf:"2026",change:"GSS projection",meaning:"Use this when a viral post quotes a Ghana population without a year.",source:"Ghana Statistical Service",sourceUrl:"https://statsghana.gov.gh/",next:"Check whether a claim uses census or projection."}],p={currentWindow:"16–31 December 2026",nextWindow:"1–15 January 2027",note:"NPA floors are the lowest legal pump prices. Station prices can sit above the floor. A floor is not the price on the board.",source:"National Petroleum Authority",sourceUrl:"https://npa.gov.gh/",current:[{product:"Petrol (Super 91)",floor:12.44,unit:"litre"},{product:"Diesel",floor:15.97,unit:"litre"},{product:"LPG",floor:13.07,unit:"kg"}],next:[{product:"Petrol (Super 91)",floor:12.24,unit:"litre",change:-.2},{product:"Diesel",floor:15.14,unit:"litre",change:-.83},{product:"LPG",floor:13.07,unit:"kg",change:0}],nextSource:"Joy Business and 3News, 28 December 2026, reporting NPA floors for 1–15 January 2027",nextSourceUrl:"https://www.myjoyonline.com/npa-reduces-price-floor-from-january-1-petrol-to-sell-at-gh%c2%a212-24-diesel-at-gh%c2%a215-14/",history:[{window:"16–30 Nov 2026",petrol:13.69,diesel:16.73,lpg:15.93},{window:"1–15 Dec 2026",petrol:12.36,diesel:17.12,lpg:12.89},{window:"16–31 Dec 2026",petrol:12.44,diesel:15.97,lpg:13.07},{window:"1–15 Jan 2027",petrol:12.24,diesel:15.14,lpg:13.07}]},y={lengthKm:198.7,estimateUsdBn:2.98,costPerKmUsdM:15,travelTime:"about 2.5 hours, according to JoyNews reporting of the project design",route:"Ablekuma, Greater Accra, to Sewua, Ashanti Region",unknown:["The minister’s X post did not publish the signed contract price.","The contractor name was not in the 31 December announcement.","The construction timeline was not in the 31 December announcement.","US$2.98 billion is the engineer’s estimate given to Parliament in November, not a published signed price."],sources:[{label:"MyJoyOnline, 31 Dec 2026",url:"https://www.myjoyonline.com/government-signs-construction-contract-for-accra-kumasi-expressway/"},{label:"GhanaWeb, 31 Dec 2026",url:"https://www.ghanaweb.com/GhanaHomePage/NewsArchive/Accra-Kumasi-Expressway-contract-signed-Agbodza-2068248"}]},G={launched:"21 December 2026",partners:"Ecobank Ghana, Visa, Swoo Pay",facts:["Eligible Ecobank Visa debit, credit, or prepaid card","Compatible Android phone with Swoo Pay, or compatible Garmin watch with Garmin Pay","The shop needs a contactless terminal","Tokenisation: the shop receives a token, not the real card number","An iPhone itself cannot tap to pay with this service","A lost phone or watch digital card can be suspended without killing the physical card","No extra fee beyond normal card charges"],source:"Ecobank Ghana Tap to Pay FAQ",sourceUrl:"https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization"},j=[{id:"delivery",name:"Project delivery",question:"Did a named project move, with a date and a public document?"},{id:"budget",name:"Budget execution",question:"Is there a published budget line and a reported spend or release?"},{id:"answers",name:"Public answers",question:"Did the office answer Parliament, a press question, or a data request?"},{id:"data",name:"Public data",question:"Are the key numbers published with a date, unit, and source?"},{id:"controversy",name:"Controversy with evidence",question:"Is there a documented probe, court case, or audit finding?"},{id:"unknown",name:"What is still unknown",question:"Does the scorecard say what could not be verified?"}],O=[["1","Ato Forson","Finance"],["2","Okudzeto Ablakwa","Foreign Affairs"],["3","Kwame Governs Agbodza","Roads"],["4","John Jinapor","Energy"],["5","Dominic Ayine","Attorney-General"],["6","Haruna Iddrisu","Education"],["7","Eric Opoku","Agriculture"],["8","Sam George","Communications"],["9","Elizabeth Ofosu-Adjare","Trade"],["10","Mohammed Mubarak Muntaka","Interior"]],W=[{id:"gdp-48",claim:"Ghana’s GDP growth fell to 4.8% in 2025.",verdict:"False",summary:"GSS annual growth for 2025 is 6.0%. Dubawa found that 4.8% matches a 2026 target or World Bank estimate, not the 2025 result.",source:"GSS homepage; Dubawa Ghana, 27 December 2026",sourceUrl:"https://ghana.dubawa.org/false-ghanas-gdp-growth-did-not-fall-to-4-8-in-2025/"},{id:"food-70",claim:"70% of Ghanaians are food insecure.",verdict:"False",summary:"GSS shows food insecurity at 38.1% in Q3 2025. Dubawa checked the 70% claim on 24 December 2026 and rated it false.",source:"GSS; Dubawa Ghana",sourceUrl:"https://ghana.dubawa.org/joshua-zaatos-claim-70-of-ghanaians-are-food-insecure-false/"},{id:"nss-750",claim:"The current NSS allowance is GH¢750.",verdict:"Misleading",summary:"The official 2026 rate is GH¢715.57. President Mahama said “750 cedis” in the 29 December speech. NSA’s 31 December statement uses GH¢715.57.",source:"NSA statement via MyJoyOnline; JoyNews report of the Bundase speech",sourceUrl:"https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/"},{id:"expressway-price",claim:"The signed Accra–Kumasi expressway contract is US$2.98 billion.",verdict:"Unproven",summary:"US$2.98 billion is the engineer’s estimate given to Parliament. The 31 December signing announcement did not publish the signed contract price, contractor, or timeline.",source:"GhanaWeb and MyJoyOnline, 31 December 2026",sourceUrl:"https://www.ghanaweb.com/GhanaHomePage/NewsArchive/Accra-Kumasi-Expressway-contract-signed-Agbodza-2068248"},{id:"fuel-floor",claim:"Petrol now sells at GH¢12.44 a litre everywhere.",verdict:"Misleading",summary:"GH¢12.44 is the NPA petrol floor for 16–31 December 2026. It is the legal minimum, not a uniform pump price.",source:"NPA homepage, 31 December 2026",sourceUrl:"https://npa.gov.gh/"},{id:"mayweather",claim:"A photo shows Floyd Mayweather eating ampesi and abomu in Ghana.",verdict:"False",summary:"Dubawa checked the viral Facebook image on 9 December 2026 and found it AI-generated.",source:"Dubawa Ghana",sourceUrl:"https://ghana.dubawa.org/viral-image-of-floyd-mayweather-eating-ampesi-and-abomu-in-ghana-ai-generated/"}],E=[{day:"1 Jan 2027",pillar:"Tech",title:"Pin the tap-to-pay post and answer the shop question",caption:`You may soon pay at the shop by tapping your phone or Garmin watch, without bringing out the physical card.

Ecobank Ghana, Visa and Swoo Pay launched this for eligible Ecobank Visa cardholders. You add the card to Swoo Pay on a compatible Android phone, then tap at a contactless terminal. On a compatible Garmin watch, you can add the card through Garmin Pay.

The useful part is called tokenisation. The real card details are replaced with a digital token. During a tokenised payment, the shop receives the token, not your actual card number.

Two practical limits:
You need a compatible device.
The shop terminal must support contactless payment.

An iPhone itself cannot tap to pay with this service. A compatible Garmin watch can, through Garmin Pay.

If the phone or watch is lost, Ecobank says the digital card can be suspended without affecting the physical card.

A fair question from the comments: are Ghana shops ready with contactless terminals?

Would you use your phone to pay for everyday things in Ghana? Why or why not?

Source: Ecobank Ghana Tap to Pay FAQ
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #DigitalPayments #FinTech`,firstComment:"Source: Ecobank Ghana, Visa tokenisation FAQ. I will follow up with which shops actually have contactless terminals.",facts:["Tap with Android or Garmin, not an iPhone","The shop gets a token, not your card number","The shop terminal must support contactless"],source:"Ecobank Ghana FAQ"},{day:"2 Jan 2027",pillar:"Tech",title:"Which shops can actually take a tap?",caption:`Tap to pay only works if the shop terminal can read a contactless card.

Ecobank says you can use it at supermarkets, restaurants, pharmacies and other shops with contactless-enabled terminals. Look for the contactless symbol at checkout.

What I still cannot confirm from the bank FAQ:
a public list of Tema or Accra shops that already have those terminals.

If you have tapped, or tried and failed, in a named shop, say the shop and the area. I will keep a public list with dates.

Source: Ecobank Ghana
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #DigitalPayments`,firstComment:"Please name the shop and the town. I will not publish a shop as ready without a date.",facts:["Tap to pay needs a contactless terminal","Look for the contactless symbol at checkout","No public Tema/Accra shop list is in the bank FAQ yet"],source:"Source: Ecobank Ghana"},{day:"3 Jan 2027",pillar:"Numbers",title:"NSS pay: GH¢715.57 to GH¢1,200",caption:`National Service pay is set to rise from GH¢715.57 to GH¢1,200 a month from January 2027.

That is an increase of GH¢484.43, about 67.7%.

The National Service Authority confirmed the new rate on 31 December 2026. President Mahama announced it on 29 December at Bundase.

Two details that matter:
The 2026 rate stays GH¢715.57. January 2027 is the start date.
The President said “750 cedis” in the speech. The Authority’s written figure is GH¢715.57. Use the written figure.

Personnel have also said some allowances are already two to three months late. A higher rate does not fix a late payment.

Source: NSA statement, reported by MyJoyOnline, 31 December 2026
https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/

#Ghana #NSS #PublicNumbers`,firstComment:"If your last NSS payment date is known, share the month it covered. I will not treat a rumour as a payday.",facts:["2026 NSS rate: GH¢715.57 a month","From January 2027: GH¢1,200, up GH¢484.43","NSA written figure is GH¢715.57, not GH¢750"],source:"Source: NSA statement, 31 Dec 2026"},{day:"4 Jan 2027",pillar:"Numbers",title:"Accra–Kumasi expressway: what was signed, and what was not",caption:`The Accra–Kumasi Expressway construction contract was signed on 31 December 2026. Roads Minister Kwame Agbodza announced it on X.

What is on the public record:
198.7 km, six lanes, controlled access
Ablekuma in Greater Accra to Sewua in Ashanti
Eight interchanges, three major river bridges, four service areas
The existing Accra–Kumasi road is about 270 km
The engineer’s estimate given to Parliament was US$2.98 billion

That estimate is about US$15.0 million per km: 2.98 billion ÷ 198.7.

What the 31 December announcement did not publish:
the signed contract price
the contractor
the construction timeline

So “US$2.98 billion contract” is still an estimate until the signed figure is published.

Sources:
https://www.myjoyonline.com/government-signs-construction-contract-for-accra-kumasi-expressway/
https://www.ghanaweb.com/GhanaHomePage/NewsArchive/Accra-Kumasi-Expressway-contract-signed-Agbodza-2068248

#Ghana #AccraKumasi #PublicNumbers`,firstComment:"If the signed contract price is published, I will update this post the same day.",facts:["198.7 km, six lanes, Ablekuma to Sewua","Engineer’s estimate: US$2.98bn, about US$15.0m per km","Signed price, contractor, and timeline were not published"],source:"Source: MyJoyOnline and GhanaWeb, 31 Dec 2026"},{day:"5 Jan 2027",pillar:"Score",title:"Bongo ranked ministers. Here is a scoring sheet.",caption:`Bongo Ideas posted a top 10 of best-performing ministers for 2026. The list travelled. The criteria did not.

A ranking without a scoring sheet is an opinion. That can still be useful. It is not a receipt.

Here is the sheet I will use before I rank anyone:
1. Project delivery, with a date
2. Budget execution, with a published line
3. Public answers to Parliament or the press
4. Public data, with unit and source
5. Controversy, only with a documented finding
6. What is still unknown

I will not copy a top 10 until each name has those six lines.

If you want a minister scored, name the office and the claim. I will start with the public record.

#Ghana #PublicNumbers`,firstComment:"Criteria first. Rank second. If a cell is empty, the score waits.",facts:["Bongo posted a top 10 without published criteria","A ranking without a scoring sheet is an opinion","Six lines: delivery, budget, answers, data, controversy, unknown"],source:"Source: public ranking post, 31 Dec 2026"},{day:"6 Jan 2027",pillar:"Tech",title:"Tokenisation in 40 seconds",caption:`Tokenisation, in one sentence: the shop gets a substitute number, not your real card number.

When you add an Ecobank Visa card to Swoo Pay or Garmin Pay, Visa replaces the card details with a token. If that token is stolen from a shop, it is not the same as stealing the plastic card number.

You still need:
an eligible Ecobank Visa card
a compatible Android phone or Garmin watch
a contactless terminal

Source: Ecobank Ghana
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #DigitalPayments`,firstComment:"Reel caption. Same facts as the 31 December post, shorter.",facts:["The shop gets a substitute number, not your real card number","You still need an eligible card, device, and contactless terminal","A stolen token is not the same as a stolen card number"],source:"Source: Ecobank Ghana"},{day:"7 Jan 2027",pillar:"Question",title:"Would you pay with your phone in a Ghana shop?",caption:`Would you pay with your phone in a Ghana shop today?

Yes, if the terminal works.
No, because MoMo already does the job.
No, because I do not trust the shop device.
Not yet, because my bank or phone is not supported.

Pick one, and say the town.

#Ghana #DigitalPayments`,firstComment:"I will turn the most common answer into next week’s follow-up.",facts:["Would you pay with your phone in a Ghana shop today?","Yes if the terminal works; no if MoMo already does the job","Say the town with your answer"],source:"Question post · no number claimed"},{day:"8 Jan 2027",pillar:"Numbers",title:"Fuel floors from 1 January: what changed",caption:`From 1 January 2027, NPA price floors are:
Petrol GH¢12.24 a litre, down 20 pesewas
Diesel GH¢15.14 a litre, down 83 pesewas
LPG GH¢13.07 a kg, unchanged

Until 31 December 2026 the floors were:
Petrol GH¢12.44
Diesel GH¢15.97
LPG GH¢13.07

A floor is the lowest legal price. The station can still charge more.

If a station passes on the full cut, 50 litres of petrol is GH¢10 cheaper and 50 litres of diesel is GH¢41.50 cheaper. That only happens if the pump price falls by the same amount as the floor.

Sources:
NPA, current window: https://npa.gov.gh/
January floors reported by Joy Business, 28 December 2026:
https://www.myjoyonline.com/npa-reduces-price-floor-from-january-1-petrol-to-sell-at-gh%c2%a212-24-diesel-at-gh%c2%a215-14/

#Ghana #FuelPrices`,firstComment:"If your station price did not move, that can still be legal if it stays at or above the floor.",facts:["From 1 Jan: petrol GH¢12.24, diesel GH¢15.14, LPG GH¢13.07","A floor is the lowest legal price, not the pump price","Until 31 Dec: petrol GH¢12.44, diesel GH¢15.97"],source:"Source: NPA and Joy Business, 28 Dec 2026"},{day:"9 Jan 2027",pillar:"Check",title:"How to tell an AI photo from a real one",caption:`A viral photo is not a receipt.

Dubawa checked two December images:
Floyd Mayweather eating ampesi and abomu in Ghana, AI-generated
A Social Studies textbook cover using an accident victim, AI-generated

A simple check, in order:
1. Who posted it first?
2. Does a newsroom or the person in the photo confirm it?
3. Does the platform mark it as AI?
4. Do the hands, text, or background break when you zoom?
5. If none of that is clear, do not share it as fact.

Sources:
https://ghana.dubawa.org/viral-image-of-floyd-mayweather-eating-ampesi-and-abomu-in-ghana-ai-generated/
https://ghana.dubawa.org/

#Ghana #FactCheck`,firstComment:"Send a viral image with the original link if you want it checked.",facts:["A viral photo is not a receipt","Dubawa found the Mayweather chop-bar image was AI-generated","If the first poster and the platform mark are unclear, do not share it as fact"],source:"Source: Dubawa Ghana, December 2026"},{day:"10 Jan 2027",pillar:"Score",title:"Best public-sector CEO: method before names",caption:`Manasseh Azure Awuni asked who stood out as the best public-sector CEO for 2026, and asked for reasons.

Reasons need a sheet:
delivery against a published mandate
audit findings
service numbers the public can check
what the CEO actually controls
what is still unknown

I will not crown a CEO from comments alone. If you nominate one, add one public document.

#Ghana #PublicNumbers`,firstComment:"Name, office, and one source. Comments without a source stay as nominations, not scores.",facts:["Manasseh asked for the best public-sector CEO of 2026","Reasons need a published mandate, audit, and service numbers","A nomination without a document is not a score"],source:"Source: public Facebook question, 31 Dec 2026"},{day:"11 Jan 2027",pillar:"Tech",title:"Ghana Card vs phone payments",caption:`Ghana Card and phone tap-to-pay do different jobs.

Ghana Card is identity. It proves who you are.
Tap to pay is a card payment. It moves money from an eligible Ecobank Visa card through a token.

One does not replace the other.
You can have a Ghana Card and still be unable to tap, if you do not have the eligible card, the supported device, or a contactless terminal.

Source for tap to pay: Ecobank Ghana FAQ
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #GhanaCard #DigitalPayments`,firstComment:"If a post says Ghana Card now pays in shops by itself, ask for the official notice.",facts:["Ghana Card proves identity","Tap to pay moves money from an eligible Visa card","One does not replace the other"],source:"Source: Ecobank Ghana FAQ"},{day:"12 Jan 2027",pillar:"Numbers",title:"Five numbers from the first week of 2027",caption:`Five numbers worth keeping this week:

1. Inflation: 5.4% in November 2026. GSS. December figure still pending.
2. GDP: 6.9% in Q3 2026. GSS. Provisional.
3. Policy rate: 11%. Bank of Ghana, 18 November 2026.
4. NSS pay: GH¢1,200 from January 2027. NSA.
5. Petrol floor: GH¢12.24 from 1 January 2027. NPA, as reported on 28 December.

Each number has a date. A number without a date is not ready to share.

#Ghana #PublicNumbers`,firstComment:"Full source list is on the Ghana Receipts numbers page.",facts:["Inflation 5.4% in Nov 2026; GDP 6.9% in Q3 2026","Policy rate 11%; NSS pay GH¢1,200 from January 2027","Petrol floor GH¢12.24 from 1 January 2027"],source:"Sources: GSS, Bank of Ghana, NSA, NPA"},{day:"13 Jan 2027",pillar:"Question",title:"Comment harvest",caption:`This week I am taking the next post from the comments.

What Ghana number, payment change, or public claim should I check next?

Please include:
the claim
where you saw it
the town, if it is about a shop, road, or price

#Ghana #PublicNumbers`,firstComment:"The best sourced question becomes the next explainer.",facts:["What Ghana number or claim should be checked next?","Include the claim and where you saw it","The best sourced question becomes the next post"],source:"Comment harvest · 13 Jan 2027"},{day:"14 Jan 2027",pillar:"Review",title:"Dashboard review against the 31 December baseline",caption:`On 31 December 2026 this profile had:
5K followers
2K views in 1–30 December
85 engagement
67 new follows

Today I am checking the same four numbers in Creator Dashboard.

The public test is simpler: did the posts carry a source line, and did the comments add a fact I could check?

#Ghana #PublicNumbers`,firstComment:"I will post the new dashboard numbers after I read them. I will not estimate them.",facts:["31 Dec baseline: 5K followers, 2K views, 85 engagement","67 new follows in 1–30 December","New dashboard numbers will be posted only after they are read"],source:"Source: Creator Dashboard, 31 Dec 2026"}],U=[{name:"Dubawa Ghana",url:"https://ghana.dubawa.org/",take:"Lead with the verdict. Separate Facebook checks from explainers. Publish the method."},{name:"Africa Check",url:"https://www.africacheck.org/how-we-fact-check/how-we-rate-claims",take:"Rate facts, not opinions. Use the best public evidence at the time. Correct in public."},{name:"GhanaFact",url:"https://ghanafact.com/how-we-work/",take:"Choose claims by reach, relevance, and harm. Keep a fixed rating list."},{name:"PesaCheck",url:"https://pesacheck.org/our-methodology/",take:"One fact per check. Prefer the original document over a news rewrite."},{name:"PolitiFact",url:"https://politifact.com/article/2018/feb/12/principles-truth-o-meter-politifacts-methodology-i/",take:"Put the source list on the check. Burden of proof sits with the speaker."},{name:"Full Fact",url:"https://fullfact.org/",take:"Track promises against delivery. Keep a short “what we found” line."},{name:"Our World in Data",url:"https://ourworldindata.org/",take:"One chart, one source, open reuse. Explain the number in plain language."},{name:"Pumply",url:"https://pumply.co/npa-fuel-prices/",take:"Keep each fuel window separate. Never fill a missing floor with a guess. Separate floor from pump price."},{name:"StatsGH",url:"https://www.statsgh.com/trackers/cpi",take:"Show the latest official number, the previous number, and the next release date."},{name:"Ghana Statistical Service",url:"https://statsghana.gov.gh/",take:"Primary source for inflation, GDP, unemployment, and food insecurity. Always keep the period."},{name:"National Petroleum Authority",url:"https://npa.gov.gh/",take:"Primary source for fuel floors and the effective dates."},{name:"Global InfoAnalytics",url:"https://www.globalinfoanalytics.com/who-we-are.php",take:"A poll without sample size, dates, and margin of error is not a receipt."}],q=[["Ghana Statistical Service","https://statsghana.gov.gh/","Inflation, GDP, jobs, food insecurity"],["Bank of Ghana","https://www.bog.gov.gh/","Policy rate and MPC statements"],["National Petroleum Authority","https://npa.gov.gh/","Fuel price floors"],["Ecobank Ghana","https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization","Tap to pay rules"],["Dubawa Ghana","https://ghana.dubawa.org/","Claim checks already published"],["GhanaFact","https://ghanafact.com/","Ghana claim checks"],["Africa Check","https://africacheck.org/","Rating method"],["Parliament / Budget statements","https://www.parliament.gh/","Project estimates and allocations"],["trends24 Ghana","https://trends24.in/ghana/","What is trending on X in Ghana today"],["Google News Ghana","https://news.google.com/rss/search?q=Ghana&hl=en-GH&gl=GH&ceid=GH:en","Daily Ghana headlines"]],L=["Run the daily ingest, then check the radar for a trending issue","Pick one checkable topic","Collect URL, date, unit, and exact claim","Draft, then rewrite every sentence","Verify source, date, number, speaker, unknown","Make one graphic: title, 3 facts, source, name","You publish on Facebook as Public","Stay 60 minutes and reply with the source","Log views, reactions, comments, shares, follows"],J="https://saningore.github.io/ghana-receipts/";function o(e,a,i,t,n,r,s,d,g={}){const f=g.caption||`${t}

${r.join(`
`)}

Source: ${s}
${d}

Full receipt: ${J}

#Ghana #PublicNumbers`;return{id:e,slot:a,series:i,hook:t,say:n,caption:f,firstComment:g.firstComment||`Source: ${d}`,facts:r,source:s,sourceUrl:d,waitFor:g.waitFor||"",swap:g.swap!==!1,duration:"25–40 seconds"}}function l(e,a,i,t,n){return{id:e,title:a,caption:i,source:t,sourceUrl:n,firstComment:`Source: ${n}`}}const B=["Film yourself. Facebook is pushing original Reels and cutting copied clips.","Say the hook in the first 3 seconds. Put the number, date, and source on screen.","If Radar has a checkable civic claim that morning, replace the evening Reel. Do not invent a verdict.","If a figure is not published yet, say you are waiting. Do not guess.","You post it yourself. Stay 60 minutes and reply with the source."],S=[{date:"2027-01-01",label:"Thu 1 Jan",theme:"New fuel window and NSS pay",reels:[o("2027-01-01-am","Morning","Fuel Friday","Petrol floor from today: GH¢12.24 a litre.","Petrol floor from today is GH¢12.24 a litre. That is the NPA floor for 1 to 15 January 2027, down 20 pesewas from GH¢12.44. A floor is the lowest legal price. Your station can still charge more. Check the board before you pay.",["Petrol floor GH¢12.24 / litre","Window: 1–15 January 2027","A floor is not the pump price"],"Joy Business and 3News, 28 December 2026, reporting NPA floors","https://www.myjoyonline.com/npa-reduces-price-floor-from-january-1-petrol-to-sell-at-gh%c2%a212-24-diesel-at-gh%c2%a215-14/"),o("2027-01-01-pm","Evening","Number of the Day","NSS pay from January is GH¢1,200. Not GH¢750.","National Service pay from January 2027 is GH¢1,200 a month. The 2026 rate was GH¢715.57. The President said 750 cedis in the speech. The Authority’s written figure is GH¢715.57. Use the written figure. A higher rate does not fix a late payment.",["New NSS rate: GH¢1,200 from January 2027","2026 rate: GH¢715.57","GH¢750 was speech wording, not the written rate"],"National Service Authority, reported by MyJoyOnline, 31 December 2026","https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/")],post:l("2027-01-01-post","Five numbers to keep in January",`Five numbers worth keeping this January:
1. Inflation: 5.4% in November 2026. GSS.
2. GDP: 6.9% in Q3 2026. GSS. Provisional.
3. Policy rate: 11%. Bank of Ghana, 18 November 2026.
4. NSS pay: GH¢1,200 from January 2027. NSA.
5. Petrol floor: GH¢12.24 from 1 January 2027.

Each number has a date. A number without a date is not ready to share.

${J}

#Ghana #PublicNumbers`,"GSS, Bank of Ghana, NSA, NPA","https://saningore.github.io/ghana-receipts/#/numbers")},{date:"2027-01-02",label:"Fri 2 Jan",theme:"Fuel Friday",reels:[o("2027-01-02-am","Morning","Fuel Friday","Diesel floor from 1 January: GH¢15.14.","Diesel floor from 1 January is GH¢15.14 a litre. That is down 83 pesewas from GH¢15.97. LPG stays GH¢13.07 a kilo. If a station passes on the full diesel cut, 50 litres is GH¢41.50 cheaper. That only happens if the pump price falls by the same amount as the floor.",["Diesel floor GH¢15.14 / litre","LPG floor GH¢13.07 / kg, unchanged","Window: 1–15 January 2027"],"Joy Business and 3News, 28 December 2026, reporting NPA floors","https://www.myjoyonline.com/npa-reduces-price-floor-from-january-1-petrol-to-sell-at-gh%c2%a212-24-diesel-at-gh%c2%a215-14/"),o("2027-01-02-pm","Evening","Fuel Friday","What did your station charge today?","The petrol floor is GH¢12.24. That does not mean every station is selling at GH¢12.24. Tell me the town, the station, and the price on the board. I will not publish a station price without a date.",["Floor: GH¢12.24 petrol","Send town, station, and board price","No date, no public list"],"NPA floors for 1–15 January 2027, as reported 28 December 2026","https://npa.gov.gh/")],post:l("2027-01-02-post","Which shops can actually take a tap?",`Tap to pay only works if the shop terminal can read a contactless card. Ecobank says you can use it at shops with contactless terminals. Look for the contactless symbol.

If you have tapped, or tried and failed, name the shop and the town. I will keep a public list with dates.

Source: Ecobank Ghana
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #DigitalPayments`,"Ecobank Ghana","https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization")},{date:"2027-01-03",label:"Sat 3 Jan",theme:"Number of the Day",reels:[o("2027-01-03-am","Morning","Number of the Day","Ghana inflation is 5.4%. That is November, not today.","Ghana inflation is 5.4 percent year-on-year in November 2026. October was 5.5 percent. A basket that cost 100 cedis a year earlier cost about 105 cedis 40 pesewas. Food inflation was 2.6 percent. December’s figure is still due. I will not guess it.",["Inflation 5.4% year-on-year","Period: November 2026","December CPI still pending"],"Ghana Statistical Service","https://www.statsghana.gov.gh/highlights/inflation-rate"),o("2027-01-03-pm","Evening","Number of the Day","GDP grew 6.9% in Q3. The 4.8% line is a different number.","Ghana’s economy grew 6.9 percent in the third quarter of 2026, compared with the same quarter a year earlier. That figure is provisional. GSS annual growth for 2025 is 6.0 percent. The 4.8 percent figure that circulated in December is not the 2025 result.",["Q3 2026 GDP growth: 6.9%","2025 annual GDP growth: 6.0%","4.8% is not the 2025 result"],"Ghana Statistical Service; Dubawa Ghana","https://ghana.dubawa.org/false-ghanas-gdp-growth-did-not-fall-to-4-8-in-2025/")],post:l("2027-01-03-post","Save this: inflation needs a month",`Inflation: 5.4% year-on-year.
Period: November 2026.
Previous: 5.5% in October 2026.
Food inflation: 2.6%. Non-food: 7.8%.

December 2026 CPI is due in early January. I will post it only after GSS publishes it.

Source: Ghana Statistical Service
https://www.statsghana.gov.gh/highlights/inflation-rate

#Ghana #PublicNumbers`,"Ghana Statistical Service","https://www.statsghana.gov.gh/highlights/inflation-rate")},{date:"2027-01-04",label:"Sun 4 Jan",theme:"Expressway receipt",reels:[o("2027-01-04-am","Morning","Check This Claim","The expressway is 198.7 km. US$2.98 billion is still an estimate.","The Accra to Kumasi expressway contract was signed on 31 December 2026. The public length is 198.7 kilometres. The engineer’s estimate given to Parliament was 2.98 billion dollars. That is about 15 million dollars a kilometre. The signing announcement did not publish the signed contract price.",["198.7 km","Engineer’s estimate: US$2.98 billion","Signed price: not published on 31 December"],"MyJoyOnline and GhanaWeb, 31 December 2026","https://www.myjoyonline.com/government-signs-construction-contract-for-accra-kumasi-expressway/"),o("2027-01-04-pm","Evening","Check This Claim","Three expressway facts are still missing.","After the 31 December announcement, three things were still unpublished: the signed contract price, the contractor, and the construction timeline. If a post says the contract is 2.98 billion dollars, ask for the signed figure. An estimate is not a receipt.",["Signed price: unknown","Contractor: unknown","Timeline: unknown"],"GhanaWeb, 31 December 2026","https://www.ghanaweb.com/GhanaHomePage/NewsArchive/Accra-Kumasi-Expressway-contract-signed-Agbodza-2068248")],post:l("2027-01-04-post","Expressway: what was signed, and what was not",`Public so far:
198.7 km, Ablekuma to Sewua
Engineer’s estimate: US$2.98 billion
About US$15.0 million per km

Not published on 31 December:
signed contract price
contractor
construction timeline

Sources:
https://www.myjoyonline.com/government-signs-construction-contract-for-accra-kumasi-expressway/
https://www.ghanaweb.com/GhanaHomePage/NewsArchive/Accra-Kumasi-Expressway-contract-signed-Agbodza-2068248

#Ghana #AccraKumasi #PublicNumbers`,"MyJoyOnline; GhanaWeb","https://www.myjoyonline.com/government-signs-construction-contract-for-accra-kumasi-expressway/")},{date:"2027-01-05",label:"Mon 5 Jan",theme:"Policy rate",reels:[o("2027-01-05-am","Morning","Number of the Day","The policy rate is 11%. That was 18 November.","Bank of Ghana’s policy rate is 11 percent. It was cut from 14 percent on 18 November 2026. The Bank called it a realignment. The next MPC decision is due in January 2027. I will post the new rate only after the Bank publishes it.",["Policy rate: 11%","Decision date: 18 November 2026","January MPC: wait for the statement"],"Bank of Ghana MPC statement, November 2026","https://www.bog.gov.gh/wp-content/uploads/2026/12/MPC-Decision-Statement-November-2026-101226.pdf"),o("2027-01-05-pm","Evening","Check This Claim","A ranking without criteria is an opinion.","A top 10 of ministers can travel far. If the post does not publish criteria, it is an opinion. Before I rank anyone I want six lines: delivery, budget, public answers, public data, documented controversy, and what is still unknown. If a cell is empty, the score waits.",["Criteria first","Rank second","No source, no score"],"Ghana Receipts scoring sheet","https://saningore.github.io/ghana-receipts/#/score")],post:l("2027-01-05-post","The six lines I need before I rank a minister",`1. Project delivery, with a date
2. Budget execution, with a published line
3. Public answers to Parliament or the press
4. Public data, with unit and source
5. Controversy, only with a documented finding
6. What is still unknown

I will not copy a top 10 until each name has those six lines.

#Ghana #PublicNumbers`,"Ghana Receipts method","https://saningore.github.io/ghana-receipts/#/score")},{date:"2027-01-06",label:"Tue 6 Jan",theme:"Tap to pay",reels:[o("2027-01-06-am","Morning","Everyday tech","This tap-to-pay service does not work on an iPhone itself.","Ecobank, Visa and Swoo Pay launched tap to pay on 21 December 2026. You need an eligible Ecobank Visa card. You add it to Swoo Pay on a compatible Android phone, or to Garmin Pay on a compatible Garmin watch. An iPhone itself cannot tap with this service. The shop also needs a contactless terminal.",["Android + Swoo Pay, or Garmin Pay","iPhone itself cannot tap with this service","Shop needs a contactless terminal"],"Ecobank Ghana Tap to Pay FAQ","https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization"),o("2027-01-06-pm","Evening","Everyday tech","The shop gets a token, not your card number.","Tokenisation, in one sentence: the shop gets a substitute number, not your real card number. If that token is stolen from a shop, it is not the same as stealing the plastic card number. You still need the eligible card, the supported device, and a contactless terminal.",["Token, not the real card number","Eligible Ecobank Visa card","Compatible device and terminal"],"Ecobank Ghana","https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization")],post:l("2027-01-06-post","Ghana Card vs phone payments",`Ghana Card is identity. It proves who you are.
Tap to pay is a card payment. It moves money from an eligible Ecobank Visa card through a token.

One does not replace the other. If a post says Ghana Card now pays in shops by itself, ask for the official notice.

Source: Ecobank Ghana FAQ
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #GhanaCard #DigitalPayments`,"Ecobank Ghana","https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization")},{date:"2027-01-07",label:"Wed 7 Jan",theme:"CPI watch",reels:[o("2027-01-07-am","Morning","Number of the Day","December inflation: I will post it only after GSS publishes it.","December 2026 inflation is due in early January. The last published figure is 5.4 percent for November. If GSS has published December by the time you see this, I will put that figure on screen with the month. If it is not out, this Reel stops here. I will not guess.",["Last published: 5.4% in November 2026","December CPI: post only after GSS","No guess"],"Ghana Statistical Service","https://www.statsghana.gov.gh/highlights/inflation-rate",{waitFor:"December 2026 CPI from GSS. If it is not published, film the waiting version only."}),o("2027-01-07-pm","Evening","Number of the Day","Food inflation in November was 2.6%.","In November 2026, overall inflation was 5.4 percent. Food inflation was 2.6 percent. Non-food inflation was 7.8 percent. If someone says prices are falling, ask which basket and which month.",["Food inflation 2.6%","Non-food inflation 7.8%","Period: November 2026"],"Ghana Statistical Service","https://www.statsghana.gov.gh/highlights/inflation-rate")],post:l("2027-01-07-post","Unemployment is 13%. Keep the date.",`The latest unemployment figure on the GSS homepage on 31 December 2026 was 13.0%, from the Labour Force Survey, Q3 2025.

That is not a 2026 reading. Use it only with the Q3 2025 date attached.

Source: Ghana Statistical Service
https://statsghana.gov.gh/

#Ghana #PublicNumbers`,"Ghana Statistical Service","https://statsghana.gov.gh/")},{date:"2027-01-08",label:"Thu 8 Jan",theme:"Public holiday and a false claim",reels:[o("2027-01-08-am","Morning","Number of the Day","Today is a public holiday. Here is one number to keep.","The Ministry of the Interior declared Friday 1 January and Thursday 8 January 2027 as public holidays. While offices are closed, keep one figure straight: inflation was 5.4 percent in November 2026. I will not fill a holiday with a guessed number.",["8 January 2027: public holiday","Inflation 5.4% in November 2026","No guessed holiday figure"],"Ministry of the Interior holiday declaration, reported in Ghana news on 29 December 2026; GSS","https://statsghana.gov.gh/highlights/inflation-rate"),o("2027-01-08-pm","Evening","Check This Claim","70% food insecure? GSS says 38.1%.","A December claim said 70 percent of Ghanaians are food insecure. GSS shows 38.1 percent in the third quarter of 2025. Dubawa checked the 70 percent claim and rated it false. Keep the survey date on every share.",["Claim: 70%","GSS: 38.1% in Q3 2025","Verdict: False"],"GSS; Dubawa Ghana, 24 December 2026","https://ghana.dubawa.org/joshua-zaatos-claim-70-of-ghanaians-are-food-insecure-false/")],post:l("2027-01-08-post","Holiday post: one claim, one verdict",`Claim: 70% of Ghanaians are food insecure.
Verdict: False.
GSS: 38.1% in Q3 2025.

Source: Dubawa Ghana
https://ghana.dubawa.org/joshua-zaatos-claim-70-of-ghanaians-are-food-insecure-false/

#Ghana #FactCheck`,"Dubawa Ghana","https://ghana.dubawa.org/joshua-zaatos-claim-70-of-ghanaians-are-food-insecure-false/")},{date:"2027-01-09",label:"Fri 9 Jan",theme:"Fuel Friday",reels:[o("2027-01-09-am","Morning","Fuel Friday","LPG floor did not move: GH¢13.07.","For 1 to 15 January, the LPG floor is GH¢13.07 a kilo. That is the same as 16 to 31 December. Petrol fell to GH¢12.24. Diesel fell to GH¢15.14. If your cylinder price did not change, that can still be legal if it stays at or above the floor.",["LPG GH¢13.07 / kg","Petrol GH¢12.24 / litre","Diesel GH¢15.14 / litre"],"NPA floors for 1–15 January 2027, as reported 28 December 2026","https://www.myjoyonline.com/npa-reduces-price-floor-from-january-1-petrol-to-sell-at-gh%c2%a212-24-diesel-at-gh%c2%a215-14/"),o("2027-01-09-pm","Evening","Check This Claim","A viral photo is not a receipt.","Dubawa checked a viral photo of Floyd Mayweather eating ampesi and abomu in Ghana and found it AI-generated. Before you share a photo as fact, ask who posted it first, whether the person confirmed it, and whether the hands or text break when you zoom.",["Viral photo checked by Dubawa","Verdict: False / AI-generated","Ask for the original post"],"Dubawa Ghana, 9 December 2026","https://ghana.dubawa.org/viral-image-of-floyd-mayweather-eating-ampesi-and-abomu-in-ghana-ai-generated/")],post:l("2027-01-09-post","Fuel Friday table",`1–15 January 2027 floors:
Petrol GH¢12.24 / litre
Diesel GH¢15.14 / litre
LPG GH¢13.07 / kg

16–31 December 2026 floors were:
Petrol GH¢12.44
Diesel GH¢15.97
LPG GH¢13.07

A floor is not the price on the board.

#Ghana #FuelPrices`,"NPA, as reported 28 December 2026","https://npa.gov.gh/")},{date:"2027-01-10",label:"Sat 10 Jan",theme:"Checks",reels:[o("2027-01-10-am","Morning","Check This Claim","GDP did not fall to 4.8% in 2025.","GSS annual growth for 2025 is 6.0 percent. Dubawa found that the 4.8 percent figure matches a 2026 target or estimate, not the 2025 result. If a post says Ghana grew 4.8 percent in 2025, that post is false.",["2025 GDP growth: 6.0%","4.8% claim: False","Ask which year the number belongs to"],"GSS; Dubawa Ghana, 27 December 2026","https://ghana.dubawa.org/false-ghanas-gdp-growth-did-not-fall-to-4-8-in-2025/"),o("2027-01-10-pm","Evening","Number of the Day","Ghana’s population figure needs a year.","GSS projects Ghana’s population at 34.38 million. If a viral post quotes a population with no year, ask whether it is a census count or a projection. A number without a year is not ready to share.",["34.38 million","GSS projection","Ask: census or projection?"],"Ghana Statistical Service","https://statsghana.gov.gh/")],post:l("2027-01-10-post","Best public-sector CEO: method before names",`Reasons need a sheet:
delivery against a published mandate
audit findings
service numbers the public can check
what the CEO actually controls
what is still unknown

Name, office, and one source. Comments without a source stay as nominations, not scores.

#Ghana #PublicNumbers`,"Ghana Receipts method","https://saningore.github.io/ghana-receipts/#/score")},{date:"2027-01-11",label:"Sun 11 Jan",theme:"Week recap",reels:[o("2027-01-11-am","Morning","Number of the Day","Four January numbers, with dates.","Petrol floor GH¢12.24 from 1 January. NSS pay GH¢1,200 from January. Inflation 5.4 percent in November. Policy rate 11 percent on 18 November. If December inflation is now out, I will add it. If not, it stays off this list.",["Petrol floor GH¢12.24","NSS GH¢1,200","Inflation 5.4% November 2026","Policy rate 11%"],"NPA reports, NSA, GSS, Bank of Ghana","https://saningore.github.io/ghana-receipts/#/numbers"),o("2027-01-11-pm","Evening","Comment harvest","What Ghana number should I check next?","This week I am taking the next post from the comments. Send the claim, where you saw it, and the town if it is about a shop, road, or price. The best sourced question becomes the next explainer.",["Send the claim","Send where you saw it","Send the town if it is local"],"Ghana Receipts desk","https://saningore.github.io/ghana-receipts/#/desk")],post:l("2027-01-11-post","Sunday comment harvest",`What Ghana number, payment change, or public claim should I check next?

Please include:
the claim
where you saw it
the town, if it is about a shop, road, or price

#Ghana #PublicNumbers`,"Ghana Receipts desk","https://saningore.github.io/ghana-receipts/#/desk")},{date:"2027-01-12",label:"Mon 12 Jan",theme:"How to read a receipt",reels:[o("2027-01-12-am","Morning","Number of the Day","A public number needs four things.","Before you share a Ghana number, ask four questions. What is the figure? What is the unit? What is the date or period? Who published it? If one of those is missing, do not share it as fact.",["Figure","Unit","Date or period","Publisher"],"Ghana Receipts method","https://saningore.github.io/ghana-receipts/#/method"),o("2027-01-12-pm","Evening","Check This Claim","Dubawa said Abu Trica was not released.","Dubawa Ghana published a check titled: False, Abu Trica not released from US prison as claimed. I am not adding extra details on camera. Read the check, then decide. A headline is not the full receipt, but a published verdict is a starting source.",["Dubawa verdict in the title: False","Read the full check","Do not add unpublished details"],"Dubawa Ghana","https://ghana.dubawa.org/false-abu-trica-not-released-from-us-prison-as-claimed/")],post:l("2027-01-12-post","Four questions before you share a number",`1. What is the figure?
2. What is the unit?
3. What is the date or period?
4. Who published it?

If one is missing, do not share it as fact.

#Ghana #PublicNumbers`,"Ghana Receipts method","https://saningore.github.io/ghana-receipts/#/method")},{date:"2027-01-13",label:"Tue 13 Jan",theme:"Checks",reels:[o("2027-01-13-am","Morning","Check This Claim","Lead with the verdict.","When I check a claim, the verdict sits at the top: False, Misleading, or Unproven. Then the source. Then what is still unknown. I do not rate opinions. If I cannot find a primary source, the post waits.",["Verdict first","Source second","Unknown stays unknown"],"Africa Check ratings; Ghana Receipts method","https://africacheck.org/how-we-fact-check/how-we-rate-claims"),o("2027-01-13-pm","Evening","Check This Claim","Petrol at GH¢12.44 everywhere was already misleading.","In late December, GH¢12.44 was the NPA petrol floor, not a uniform pump price. From 1 January the floor is GH¢12.24. If a post still says petrol is GH¢12.44 everywhere, it is out of date and it was never the board price.",["Old floor: GH¢12.44","Current floor: GH¢12.24","Floor is not the pump price"],"NPA","https://npa.gov.gh/")],post:l("2027-01-13-post","How I rate a claim",`False: the public record contradicts the claim.
Misleading: part of the claim is true, but the post leaves out the date, unit, or limit.
Unproven: the key document is not public yet.

Opinions are not rated.

#Ghana #FactCheck`,"Ghana Receipts method","https://saningore.github.io/ghana-receipts/#/checks")},{date:"2027-01-14",label:"Wed 14 Jan",theme:"Dashboard review",reels:[o("2027-01-14-am","Morning","Number of the Day","On 31 December this profile had 5K followers.","On 31 December 2026 this profile had 5K followers, 2K views, 85 engagement, and 67 new follows. Today I am reading Creator Dashboard again. I will say the new numbers only after I have read them. I will not estimate them.",["31 Dec: 5K followers","2K views, 85 engagement, 67 follows","New numbers only after they are read"],"Creator Dashboard, 31 December 2026","https://saningore.github.io/ghana-receipts/",{waitFor:"Read Creator Dashboard before filming the new figures.",swap:!1}),o("2027-01-14-pm","Evening","Number of the Day","The public test is simpler than the follower count.","Did the posts carry a source line? Did the comments add a fact I could check? Follower count matters. A sourced correction matters more. If a figure on this page was wrong, I will correct it the same day.",["Source line on every number","Correct the same day","Do not invent dashboard figures"],"Ghana Receipts method","https://saningore.github.io/ghana-receipts/#/method")],post:l("2027-01-14-post","Dashboard review against the 31 December baseline",`On 31 December 2026 this profile had:
5K followers
2K views in 1–30 December
85 engagement
67 new follows

I will post the new dashboard numbers after I read them. I will not estimate them.

#Ghana #PublicNumbers`,"Creator Dashboard, 31 December 2026","https://saningore.github.io/ghana-receipts/")},{date:"2027-01-15",label:"Thu 15 Jan",theme:"Fuel window closes",reels:[o("2027-01-15-am","Morning","Fuel Friday","This fuel window ends today.","The 1 to 15 January floors were petrol GH¢12.24, diesel GH¢15.14, and LPG GH¢13.07. The next window starts tomorrow. I will post the new floors only after NPA publishes them. Until then, these are the last confirmed floors.",["Window ends 15 January","Petrol GH¢12.24","Next floors: wait for NPA"],"NPA, as reported 28 December 2026","https://npa.gov.gh/",{waitFor:"Do not invent 16–31 January floors."}),o("2027-01-15-pm","Evening","Fuel Friday","If the new floors are out, here is how I will read them.","When NPA publishes the next window, I will put three things on screen: the product, the floor, and the dates. I will not call a floor the pump price. If the new window is not out tonight, this Reel waits.",["Product","Floor","Effective dates"],"National Petroleum Authority","https://npa.gov.gh/",{waitFor:"16–31 January 2027 NPA floors."})],post:l("2027-01-15-post","Last day of the 1–15 January fuel window",`Confirmed floors for 1–15 January 2027:
Petrol GH¢12.24 / litre
Diesel GH¢15.14 / litre
LPG GH¢13.07 / kg

The next window will be posted only after NPA publishes it.

#Ghana #FuelPrices`,"NPA","https://npa.gov.gh/")},{date:"2027-01-16",label:"Fri 16 Jan",theme:"Fuel Friday",reels:[o("2027-01-16-am","Morning","Fuel Friday","New fuel window: I will use only the published NPA floors.","Today a new NPA window should start. If the floors are published, I will read petrol, diesel, and LPG with the dates. If they are not published, I will say so. I will not recycle last window’s numbers as if they were new.",["Check NPA first","Read product, floor, dates","No recycled guess"],"National Petroleum Authority","https://npa.gov.gh/",{waitFor:"Published NPA floors for 16–31 January 2027."}),o("2027-01-16-pm","Evening","Fuel Friday","Send today’s pump price, with the town.","Whatever the new floor is, the board price can sit above it. Send the town, the station, and the price. I will not publish a station as cheap or expensive without a date.",["Town","Station","Board price and date"],"National Petroleum Authority","https://npa.gov.gh/")],post:l("2027-01-16-post","Fuel Friday: floor versus board",`A floor is the lowest legal price.
A board price is what that station is charging today.

Send both if you can, with the town and the date.

#Ghana #FuelPrices`,"NPA","https://npa.gov.gh/")},{date:"2027-01-17",label:"Sat 17 Jan",theme:"Radar day",reels:[o("2027-01-17-am","Morning","Number of the Day","One official number, then I look at Radar.","Start with one official figure that already has a source. Then open Radar. If a civic claim is moving today, the evening Reel becomes that check. If the claim has no source yet, I will say what is unknown.",["Official number first","Radar second","No source, no verdict"],"Ghana Receipts Radar","https://saningore.github.io/ghana-receipts/#/radar"),o("2027-01-17-pm","Evening","Check This Claim","Today’s trending claim, only if the source is in.","If a Ghana claim is trending today, I will put the exact claim on screen, then the source, then the verdict. If I cannot find the original post or the official notice, I will not rate it.",["Exact claim","Primary source","Verdict or wait"],"Ghana Receipts Radar","https://saningore.github.io/ghana-receipts/#/radar",{waitFor:"A checkable civic claim from today’s Radar."})],post:l("2027-01-17-post","Saturday rule",`One official number.
One trending claim, only if the source is in.
No guessed verdict.

#Ghana #PublicNumbers`,"Ghana Receipts Radar","https://saningore.github.io/ghana-receipts/#/radar")},{date:"2027-01-18",label:"Sun 18 Jan",theme:"Comment harvest",reels:[o("2027-01-18-am","Morning","Everyday tech","Tap to pay still has three limits.","Eligible Ecobank Visa card. Compatible Android phone or Garmin watch. Contactless terminal in the shop. If one of those is missing, the tap fails. Tell me the shop and the town if you tried it.",["Eligible card","Supported device","Contactless terminal"],"Ecobank Ghana","https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization"),o("2027-01-18-pm","Evening","Comment harvest","The best comment this week becomes the next Reel.","Send one claim you want checked. Include where you saw it. If it is about a price, include the town. I will not turn a rumour into a verdict.",["One claim","Where you saw it","Town if it is a price"],"Ghana Receipts desk","https://saningore.github.io/ghana-receipts/#/desk")],post:l("2027-01-18-post","Sunday question",`Would you use tap to pay for everyday things in Ghana? Why or why not?
Name the town. If you tried a shop, name the shop.

#Ghana #DigitalPayments`,"Ecobank Ghana","https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization")},{date:"2027-01-19",label:"Mon 19 Jan",theme:"NSS watch",reels:[o("2027-01-19-am","Morning","Number of the Day","NSS pay is GH¢1,200. Has January been paid?","The new National Service rate is GH¢1,200 a month from January 2027. Personnel have also reported delayed payments. A higher rate does not prove the money has arrived. If you have a payment date, send the month it covered.",["Rate: GH¢1,200 from January 2027","A rate is not a payday","Send the month a payment covered"],"NSA statement via MyJoyOnline, 31 December 2026","https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/"),o("2027-01-19-pm","Evening","Check This Claim","If a post still says NSS is GH¢750, it is mixing two figures.","GH¢750 was spoken. GH¢715.57 was the written 2026 rate. GH¢1,200 is the January 2027 rate. A post that uses one of those without a date is not ready to share.",["GH¢715.57 in 2026","GH¢1,200 from January 2027","Keep the date on the figure"],"NSA; JoyNews report of the Bundase speech","https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/")],post:l("2027-01-19-post","NSS: rate versus payment",`January 2027 rate: GH¢1,200 a month.
2026 rate: GH¢715.57.

If your last payment date is known, share the month it covered. I will not treat a rumour as a payday.

#Ghana #NSS #PublicNumbers`,"NSA via MyJoyOnline","https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/")},{date:"2027-01-20",label:"Tue 20 Jan",theme:"Expressway follow-up",reels:[o("2027-01-20-am","Morning","Check This Claim","Has the signed expressway price been published yet?","On 31 December the public had the length, 198.7 kilometres, and the engineer’s estimate, 2.98 billion dollars. If the signed price, contractor, or timeline is now public, I will put the document on screen. If it is still unpublished, the claim stays unproven.",["Look for the signed price","Look for the contractor","Look for the timeline"],"GhanaWeb and MyJoyOnline, 31 December 2026","https://www.ghanaweb.com/GhanaHomePage/NewsArchive/Accra-Kumasi-Expressway-contract-signed-Agbodza-2068248",{waitFor:"Any newly published contract document. If none, keep the 31 December unknowns."}),o("2027-01-20-pm","Evening","Number of the Day","198.7 km is the length. Cost per km needs the signed price.","Using the engineer’s estimate, 2.98 billion dollars over 198.7 kilometres is about 15 million dollars a kilometre. That calculation uses the estimate. If the signed price is different, the cost per kilometre changes. I will not pretend the estimate is the contract.",["198.7 km","Estimate: about US$15.0 million per km","Signed price still needed for the real cost"],"Ghana Receipts expressway receipt","https://saningore.github.io/ghana-receipts/#/tech")],post:l("2027-01-20-post","Expressway follow-up",`If the signed contract price is published, I will update the post the same day.
Until then, US$2.98 billion stays an engineer’s estimate.

#Ghana #AccraKumasi #PublicNumbers`,"Ghana Receipts","https://saningore.github.io/ghana-receipts/#/tech")},{date:"2027-01-21",label:"Wed 21 Jan",theme:"GDP and ICT",reels:[o("2027-01-21-am","Morning","Number of the Day","ICT grew 20.9% in Q3. That is one driver, not the whole economy.","GSS said Q3 2026 GDP grew 6.9 percent. Non-oil GDP grew 6.3 percent. Services grew 9 percent. ICT grew 20.9 percent and was the largest single driver. One fast sector is not the same as every sector.",["GDP 6.9% in Q3 2026","ICT 20.9%","Services 9%"],"Ghana Statistical Service","https://statsghana.gov.gh/highlights/gdp-performance"),o("2027-01-21-pm","Evening","Number of the Day","Q3 GDP is provisional.","The 6.9 percent figure was released on 9 December 2026 and marked provisional. The next quarterly GDP release is scheduled for 10 March 2027. Provisional means the figure can still be revised.",["Released 9 December 2026","Provisional","Next quarterly release: 10 March 2027"],"Ghana Statistical Service","https://statsghana.gov.gh/highlights/gdp-performance")],post:l("2027-01-21-post","Q3 GDP, with the labels",`6.9% year-on-year, Q3 2026, provisional.
Non-oil: 6.3%.
Services: 9%.
ICT: 20.9%.

Source: GSS, released 9 December 2026
https://statsghana.gov.gh/highlights/gdp-performance

#Ghana #PublicNumbers`,"Ghana Statistical Service","https://statsghana.gov.gh/highlights/gdp-performance")},{date:"2027-01-22",label:"Thu 22 Jan",theme:"Policy rate watch",reels:[o("2027-01-22-am","Morning","Number of the Day","January MPC: I will not forecast the rate.","The last published policy rate is 11 percent, from 18 November 2026. The next decision is due in January. I will not tell you what the Bank will do. When the statement is out, I will read the new rate, the old rate, and the date.",["Current published rate: 11%","No forecast","Wait for the MPC statement"],"Bank of Ghana","https://www.bog.gov.gh/",{waitFor:"January 2027 MPC statement, if published."}),o("2027-01-22-pm","Evening","Check This Claim","A poll without sample size is not a receipt.","If a post quotes a poll, ask four things: who ran it, when, how many people, and the margin of error. If those are missing, I will not treat the poll as a public number.",["Who","When","Sample size","Margin of error"],"Global InfoAnalytics method note; Ghana Receipts method","https://saningore.github.io/ghana-receipts/#/method")],post:l("2027-01-22-post","How to read a poll",`A poll needs:
who ran it
the dates
the sample size
the margin of error

If those are missing, it is not a receipt.

#Ghana #PublicNumbers`,"Ghana Receipts method","https://saningore.github.io/ghana-receipts/#/method")},{date:"2027-01-23",label:"Fri 23 Jan",theme:"Fuel Friday",reels:[o("2027-01-23-am","Morning","Fuel Friday","This week’s floors, only from the current NPA window.","I will read the current NPA window from the NPA site or the published notice. Product, floor, dates. If I cannot open the current window, I will not reuse an old graphic.",["Open the current window","Product, floor, dates","No old graphic"],"National Petroleum Authority","https://npa.gov.gh/",{waitFor:"Current NPA window on the day of filming."}),o("2027-01-23-pm","Evening","Fuel Friday","Missing fuel windows stay blank.","I keep each fuel window separate. If a historical window is missing, I leave it blank. I do not fill a missing floor with a guess. That is how a fuel tracker stays honest.",["Each window separate","Missing stays blank","No estimated floor"],"Ghana Receipts fuel tracker","https://saningore.github.io/ghana-receipts/#/fuel")],post:l("2027-01-23-post","Fuel Friday rule",`Keep each NPA window separate.
Never fill a missing floor with a guess.
Separate the floor from the pump price.

#Ghana #FuelPrices`,"NPA","https://npa.gov.gh/")},{date:"2027-01-24",label:"Sat 24 Jan",theme:"Radar day",reels:[o("2027-01-24-am","Morning","Check This Claim","If it is trending, I still need the original claim.","A trending topic is not a claim. Kumasi Expressway can trend without a new number. I will pick the exact sentence people are sharing, then look for the document. No sentence, no check.",["Trend is not a claim","Find the exact sentence","Then find the document"],"Ghana Receipts Radar","https://saningore.github.io/ghana-receipts/#/radar"),o("2027-01-24-pm","Evening","Check This Claim","Today’s Radar check, or a waiting card.","If today’s civic claim has a source, this is the check. If it does not, I will say the claim is on the desk and the receipt is missing. I will not fill the gap with a guess.",["Source in: check","Source missing: wait","No guess"],"Ghana Receipts Radar","https://saningore.github.io/ghana-receipts/#/radar",{waitFor:"Today’s civic claim and its primary source."})],post:l("2027-01-24-post","Trend versus claim",`A trend tells you what people are saying.
A claim is the sentence that can be checked.
A receipt is the document behind that sentence.

#Ghana #FactCheck`,"Ghana Receipts Radar","https://saningore.github.io/ghana-receipts/#/radar")},{date:"2027-01-25",label:"Sun 25 Jan",theme:"Week recap",reels:[o("2027-01-25-am","Morning","Number of the Day","What changed this month, and what did not.","NSS pay moved to GH¢1,200. The 1 January petrol floor moved to GH¢12.24. Inflation stays at the last published month until GSS updates it. The policy rate stays at the last MPC until the Bank updates it. I only move a number when the publisher moves it.",["NSS and fuel floors moved","Inflation and policy rate wait for the publisher","No silent updates"],"NSA, NPA, GSS, Bank of Ghana","https://saningore.github.io/ghana-receipts/#/numbers"),o("2027-01-25-pm","Evening","Comment harvest","Send the correction if I got a figure wrong.","If a figure on this profile is wrong, send the source. I will correct the post and the site the same day. A receipts page that cannot correct itself is just another rumour page.",["Send the source","Correction the same day","Site and Facebook together"],"Ghana Receipts method","https://saningore.github.io/ghana-receipts/#/method")],post:l("2027-01-25-post","Correction rule",`If a figure is wrong, the card and the Facebook comment are updated the same day.
A cell stays empty when the source is missing.

#Ghana #PublicNumbers`,"Ghana Receipts method","https://saningore.github.io/ghana-receipts/#/method")},{date:"2027-01-26",label:"Mon 26 Jan",theme:"Everyday tech",reels:[o("2027-01-26-am","Morning","Everyday tech","If the phone is lost, the digital card can be suspended.","Ecobank says that if the phone or watch is lost, the digital card can be suspended without affecting the physical card. That is useful. It is not the same as saying every shop can take the tap. The terminal still has to support contactless.",["Lost device: digital card can be suspended","Physical card can stay active","Shop still needs contactless"],"Ecobank Ghana","https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization"),o("2027-01-26-pm","Evening","Everyday tech","No extra fee beyond normal card charges.","Ecobank’s FAQ says tap to pay has no extra fee beyond normal card charges. If a shop adds a mystery fee for tapping, ask for the written charge. I will not publish a fee without a source.",["No extra fee beyond normal card charges","Ask for a written shop fee","No source, no fee claim"],"Ecobank Ghana FAQ","https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization")],post:l("2027-01-26-post","Tap to pay limits, again",`Eligible Ecobank Visa card
Compatible Android or Garmin
Contactless terminal
Token, not the real card number

Source: Ecobank Ghana
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #DigitalPayments`,"Ecobank Ghana","https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization")},{date:"2027-01-27",label:"Tue 27 Jan",theme:"Checks",reels:[o("2027-01-27-am","Morning","Check This Claim","Inflation was not 3.6% in 2025.","Dubawa checked Gideon Boako’s claim that inflation was 3.6 percent in 2025 and rated it false. I will not rebuild the whole check on camera. Read Dubawa, then share the verdict with the link.",["Claim checked by Dubawa","Verdict: False","Share the check, not a cropped line"],"Dubawa Ghana","https://ghana.dubawa.org/gideon-boakos-claim-inflation-was-3-6-in-2025-false/"),o("2027-01-27-pm","Evening","Check This Claim","Cocoa output: read the Dubawa check before you share the low.","Dubawa published a check saying Ghana’s 2023/2024 cocoa output was not the country’s all-time low as claimed. If you see the all-time-low line, open the check. Do not share the claim without the verdict.",["Dubawa published the check","Read it before sharing","A claim is not a receipt"],"Dubawa Ghana","https://ghana.dubawa.org/ghanas-2023-2024-cocoa-output-not-the-countrys-all-time-low-as-claimed/")],post:l("2027-01-27-post","Two Dubawa checks worth keeping",`Inflation was 3.6% in 2025: False. Dubawa.
2023/2024 cocoa output as all-time low: not as claimed. Dubawa.

https://ghana.dubawa.org/gideon-boakos-claim-inflation-was-3-6-in-2025-false/
https://ghana.dubawa.org/ghanas-2023-2024-cocoa-output-not-the-countrys-all-time-low-as-claimed/

#Ghana #FactCheck`,"Dubawa Ghana","https://ghana.dubawa.org/")},{date:"2027-01-28",label:"Wed 28 Jan",theme:"MPC watch",reels:[o("2027-01-28-am","Morning","Number of the Day","If the MPC statement is out, I will read three lines.","If Bank of Ghana has published the January decision, I will read the new policy rate, the previous rate, and the decision date. If it is not out, the last confirmed rate remains 11 percent from 18 November 2026.",["New rate","Previous rate","Decision date"],"Bank of Ghana","https://www.bog.gov.gh/",{waitFor:"January 2027 MPC statement, if published."}),o("2027-01-28-pm","Evening","Number of the Day","A rate cut is not the same as cheaper loans tomorrow.","When the policy rate moves, market rates do not always move the same day. In November the Bank said market rates had already moved below the old 14 percent rate. I will not promise cheaper loans from a headline.",["Policy rate is not a shop loan rate","Market rates can move first","No promise from a headline"],"Bank of Ghana MPC statement, November 2026","https://www.bog.gov.gh/wp-content/uploads/2026/12/MPC-Decision-Statement-November-2026-101226.pdf")],post:l("2027-01-28-post","Policy rate versus loan rate",`The policy rate is Bank of Ghana’s rate.
A shop loan or a treasury bill can sit somewhere else.
I will not treat one as the other.

#Ghana #PublicNumbers`,"Bank of Ghana","https://www.bog.gov.gh/")},{date:"2027-01-29",label:"Thu 29 Jan",theme:"Radar day",reels:[o("2027-01-29-am","Morning","Number of the Day","One number from the official shelf.","Pick one figure from GSS, NPA, BoG, or NSA. Put the date on screen. Then stop. A short sourced Reel is more useful than a long unsourced one.",["One figure","One date","One publisher"],"Ghana Receipts numbers","https://saningore.github.io/ghana-receipts/#/numbers"),o("2027-01-29-pm","Evening","Check This Claim","If Radar is loud today, this Reel becomes that check.","Open Radar. If a civic claim is moving, replace this script with the exact claim, the source, and the verdict. If nothing is checkable, say so and do not force a post.",["Open Radar","Replace if checkable","Do not force a weak post"],"Ghana Receipts Radar","https://saningore.github.io/ghana-receipts/#/radar",{waitFor:"Today’s Radar."})],post:l("2027-01-29-post","Short sourced post",`One figure.
One date.
One source.

That is enough for today.

#Ghana #PublicNumbers`,"Ghana Receipts","https://saningore.github.io/ghana-receipts/#/numbers")},{date:"2027-01-30",label:"Fri 30 Jan",theme:"Fuel Friday",reels:[o("2027-01-30-am","Morning","Fuel Friday","Fuel Friday: current window only.","I will open the current NPA window and read the three floors with the dates. Then I will ask what your station charged. Floor first. Board second.",["Current window","Three floors","Ask for the board price"],"National Petroleum Authority","https://npa.gov.gh/",{waitFor:"Current NPA window on 30 January 2027."}),o("2027-01-30-pm","Evening","Fuel Friday","Tomorrow I will read the month, not a guessed follower target.","January is almost over. Tomorrow I will read Creator Dashboard. I will not announce a follower number I have not read. Growth without a source is the same problem as a fake inflation figure.",["Read the dashboard first","No guessed follower count","Same rule as every other number"],"Creator Dashboard","https://saningore.github.io/ghana-receipts/#/desk",{swap:!1})],post:l("2027-01-30-post","Fuel Friday close",`Floor first.
Board price second.
Date on both.

#Ghana #FuelPrices`,"NPA","https://npa.gov.gh/")},{date:"2027-01-31",label:"Sat 31 Jan",theme:"Month review",reels:[o("2027-01-31-am","Morning","Number of the Day","January review: I will read the dashboard, then speak.","On 31 December this profile had 5K followers. Today I am reading the January numbers. I will say followers, views, engagement, and follows only after I have them. A target is not a result.",["31 Dec baseline: 5K followers","Read January dashboard first","A target is not a result"],"Creator Dashboard","https://saningore.github.io/ghana-receipts/#/desk",{waitFor:"Read Creator Dashboard before filming the January figures.",swap:!1}),o("2027-01-31-pm","Evening","Number of the Day","The month’s test: did the posts carry a receipt?","Did each public number have a source, a date, and a unit? Did I correct mistakes the same day? Did I refuse to guess unpublished figures? That is the January test. February starts with the same rule.",["Source, date, unit","Correct the same day","No guessed figures"],"Ghana Receipts method","https://saningore.github.io/ghana-receipts/#/method")],post:l("2027-01-31-post","January review",`I will post the January dashboard numbers after I read them.
The public test is simpler: did the posts carry a source line, and did the comments add a fact I could check?

#Ghana #PublicNumbers`,"Creator Dashboard","https://saningore.github.io/ghana-receipts/#/desk")}];function $(){return S.flatMap(e=>[...e.reels.map(a=>({...a,date:e.date,label:e.label,kind:"reel"})),{...e.post,date:e.date,label:e.label,kind:"post",slot:"Text post",series:"Saveable post"}])}const H=[["home","Home"],["january","January"],["radar","Radar"],["numbers","Numbers"],["fuel","Fuel"],["score","Score sheet"],["checks","Checks"],["tech","Tap to pay"],["posts","Drafts"],["studio","Graphic"],["desk","Desk"],["method","Method"]],K=document.querySelector("#app"),x="ghana-receipts-desk-v1";let w={ingestedAtLabel:"Waiting for the first ingest",sources:{},drafts:[]};async function z(){try{const e=await fetch("./data/feed.json",{cache:"no-store"});e.ok&&(w=await e.json())}catch{w=w}}function A(){const a=v().manualDrafts||[],i=(w.drafts||[]).map(t=>({...t,day:t.day||w.ingestedAtLabel}));return[...a,...i,...E]}function v(){try{return JSON.parse(localStorage.getItem(x))||{}}catch{return{}}}function D(e){localStorage.setItem(x,JSON.stringify(e))}function R(){const e=location.hash.replace("#/","")||"home";return H.some(([a])=>a===e)?e:"home"}function k(e){return`GH¢${e.toFixed(2)}`}function Q(e){return`<span class="pill ${e.toLowerCase()}">${e}</span>`}function b(e,a){return`<p class="meta">Source: <a href="${a}" target="_blank" rel="noreferrer">${e}</a></p>`}function V(e){const a=R();K.innerHTML=`
    <div class="shell">
      <header class="top">
        <div class="top-row">
          <a class="brand" href="#/home">
            <strong>${u.name}</strong>
            <span>${u.author}</span>
          </a>
          <div class="updated">Last ingest ${w.ingestedAtLabel||u.updated}</div>
        </div>
        <nav>
          ${H.map(([i,t])=>`<a href="#/${i}" class="${i===a?"active":""}">${t}</a>`).join("")}
        </nav>
      </header>
      <main>${e}</main>
    </div>
  `}function Y(){const e=F.slice(0,4),a=A().filter(t=>t.status==="needs-check").slice(0,3),i=a.length?a:E.slice(0,3);return`
    <p class="kicker">Personal profile · public numbers</p>
    <h1>Ghana, with the receipt attached.</h1>
    <p class="lede">${u.promise} The Facebook name stays <strong>${u.facebookName}</strong>. This site is the public notebook behind the posts.</p>
    <div class="grid grid-4">
      ${e.map(t=>`
        <article class="card stat">
          <div class="value">${t.value}</div>
          <div class="label">${t.label}</div>
          <p class="meta">${t.asOf}</p>
        </article>
      `).join("")}
    </div>
    <div class="grid grid-2" style="margin-top:1rem">
      <article class="card">
        <h2>What goes public</h2>
        <p>Everyday Ghana tech, official numbers, scored public performance, and claim checks. The desk ingests public sources every day, and again when a trending issue appears. Every post carries a source line. Family posts stay on Friends.</p>
        <div class="actions">
          <a class="btn" href="#/january">Open the January timetable</a>
          <a class="btn ghost" href="#/radar">Today’s radar</a>
          <a class="btn ghost" href="${u.facebookUrl}" target="_blank" rel="noreferrer">Facebook profile</a>
        </div>
      </article>
      <article class="card">
        <h2>31 December baseline</h2>
        <p>Followers ${u.baseline.followers}. Views ${u.baseline.views}. Engagement ${u.baseline.engagement}. New follows ${u.baseline.follows}.</p>
        <p class="meta">Creator Dashboard, 1–30 December 2026. The 14 January review compares against these four numbers. Daily drafts continue after that review.</p>
      </article>
    </div>
    <h2 style="margin-top:1.4rem">On the desk now</h2>
    <div class="grid grid-3">
      ${i.map(t=>`
        <article class="card">
          <span class="pill gold">${t.day}</span>
          <h3 style="margin-top:0.5rem">${c(t.title)}</h3>
          <p class="meta">${c(t.pillar)}</p>
          <a href="#/posts">Copy the caption</a>
        </article>
      `).join("")}
    </div>
  `}function _(){const e=new Date,a=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${a}-${i}`}function X(){const a=v().januaryPosted||{},i=$(),t=i.filter(s=>a[s.id]).length,n=_(),r=S.find(s=>s.date===n)||S[0];return`
    <p class="kicker">January 2027 timetable</p>
    <h1>Two Reels a day. You still press Publish.</h1>
    <p>Film yourself. Copy the hook, the spoken script, and the caption. If Radar has a checkable civic claim, replace the evening Reel. I cannot log into Facebook or post for you.</p>
    <p class="note" id="january-count">${t} of ${i.length} January items marked posted. Target for the month is a working daily habit. 20,000 followers is a later result, not a January promise.</p>
    <article class="card" style="margin-top:1rem">
      <h2>Rules</h2>
      <ul>${B.map(s=>`<li>${s}</li>`).join("")}</ul>
    </article>
    <div class="day-jump">
      ${S.map(s=>`<button type="button" class="ghost ${s.date===r.date?"active":""}" data-jan-jump="${s.date}">${s.label.replace(/^[A-Za-z]+ /,"")}</button>`).join("")}
    </div>
    <h2 style="margin-top:1.2rem">${r.date===n?"Today":"Start here"} · ${r.label}</h2>
    <p class="meta">${r.theme}</p>
    ${S.map(s=>Z(s,a,s.date===r.date)).join("")}
  `}function Z(e,a,i){return`
    <section class="card january-day ${i?"today":""}" id="jan-${e.date}">
      <h2>${e.label}</h2>
      <p class="meta">${e.theme}</p>
      ${e.reels.map(t=>C(t,a)).join("")}
      ${C({...e.post,slot:"Text post",series:"Saveable post",hook:e.post.title,say:"",waitFor:"",swap:!1,duration:""},a)}
    </section>
  `}function C(e,a){return`
    <article class="reel-card">
      <span class="pill gold">${c(e.slot)}</span>
      <span class="pill">${c(e.series)}</span>
      ${a[e.id]?'<span class="pill ok">Posted</span>':""}
      <h3>${c(e.hook)}</h3>
      ${e.duration?`<p class="meta">${e.duration}. Film your face. Put the number on screen.</p>`:""}
      ${e.waitFor?`<p class="note">Wait for: ${c(e.waitFor)}</p>`:""}
      ${e.swap?'<p class="meta">Radar swap: if a civic claim is moving, replace this evening Reel.</p>':""}
      ${e.say?`<p><strong>Say this</strong></p><div class="caption">${c(e.say)}</div>`:""}
      <p><strong>Caption</strong></p>
      <div class="caption">${c(e.caption)}</div>
      <p class="meta">First comment: ${c(e.firstComment)}</p>
      <label class="check">
        <input type="checkbox" data-jan-posted="${e.id}" ${a[e.id]?"checked":""} />
        <span>Mark posted</span>
      </label>
      <div class="actions">
        ${e.say?`<button data-jan-copy="${e.id}" data-jan-field="say">Copy script</button>`:""}
        <button class="ghost" data-jan-copy="${e.id}" data-jan-field="caption">Copy caption</button>
        <button class="ghost" data-jan-copy="${e.id}" data-jan-field="hook">Copy hook</button>
      </div>
    </article>
  `}function ee(){const e=w.sources||{},a=e.gss?.data||{},i=e.npa?.data||{},t=e.trends?.data||[],n=e.news?.data||[],r=e.dubawa?.data||[];return`
    <p class="kicker">Daily ingest</p>
    <h1>What Ghana is talking about today.</h1>
    <p>The ingest runs every morning and can run again when a trending issue appears. A draft waits here until you check the source, date, and unit.</p>
    <p class="note">Last ingest: ${c(w.ingestedAtLabel||"not yet")}. ${c(w.note||"")}</p>
    <div class="grid grid-2" style="margin-top:1rem">
      <article class="card">
        <h2>Official snapshot</h2>
        <p><strong>Inflation</strong> ${c(a.inflation||"—")} · ${c(a.inflationPeriod||"period missing")}</p>
        <p><strong>GDP</strong> ${c(a.gdpQuarterly||"—")} · ${c(a.gdpQuarter||"quarter missing")}</p>
        <p><strong>NPA petrol floor</strong> ${i.petrol?`GH¢${i.petrol}`:"—"} · diesel ${i.diesel?`GH¢${i.diesel}`:"—"} · LPG ${i.lpg?`GH¢${i.lpg}`:"—"}</p>
        <p class="meta">${c(i.window||"NPA window not parsed")}</p>
        ${b("GSS",a.source||"https://statsghana.gov.gh/")}
        ${b("NPA",i.source||"https://npa.gov.gh/")}
      </article>
      <article class="card">
        <h2>Source status</h2>
        ${Object.values(e).map(s=>`
          <p class="${s.ok?"source-ok":"source-bad"}">${c(s.label||"Source")}: ${s.ok?"fetched":c(s.error||"failed")}</p>
        `).join("")||"<p class='meta'>No ingest file yet.</p>"}
        <div class="actions">
          <a class="btn" href="#/desk">Add a trending issue</a>
          <a class="btn ghost" href="#/posts">Open drafts</a>
        </div>
      </article>
    </div>
    <div class="grid grid-2" style="margin-top:1rem">
      <article class="card">
        <h2>Ghana X trends</h2>
        <div class="trend-list">
          ${t.map(s=>`
            <div class="trend-row ${s.civic?"civic":""}">
              <span>${s.rank}. ${c(s.topic)}</span>
              <span class="meta">${s.civic?"Civic":"Watch"}</span>
            </div>
          `).join("")||"<p class='meta'>No trends parsed.</p>"}
        </div>
        ${b("trends24 Ghana","https://trends24.in/ghana/")}
      </article>
      <article class="card">
        <h2>Dubawa and news</h2>
          ${r.slice(0,6).map(s=>`<p><a href="${h(s.url)}" target="_blank" rel="noreferrer">${c(s.title)}</a></p>`).join("")}
        <h3>Headlines</h3>
        ${n.slice(0,6).map(s=>`<p><a href="${h(s.url)}" target="_blank" rel="noreferrer">${c(s.title)}</a></p>`).join("")}
      </article>
    </div>
  `}function ae(){return`
    <p class="kicker">Ghana by the numbers</p>
    <h1>One figure, one date, one source.</h1>
    <p>A number without a period stays off the page. This follows the GSS glance board and the StatsGH habit of showing the next release.</p>
    <div class="grid grid-2">
      ${F.map(e=>`
        <article class="card">
          <div class="stat"><div class="value">${e.value}</div><div class="label">${e.label} · ${e.unit}</div></div>
          <p><strong>${e.change}</strong></p>
          <p>${e.meaning}</p>
          <p class="meta">Next: ${e.next}</p>
          ${b(e.source,e.sourceUrl)}
        </article>
      `).join("")}
    </div>
  `}function te(){return`
    <p class="kicker">Fuel tracker</p>
    <h1>The floor is not the pump price.</h1>
    <p>${p.note}</p>
    <div class="grid grid-2">
      <article class="card">
        <h2>Now · ${p.currentWindow}</h2>
        ${p.current.map(a=>`<p><strong>${a.product}</strong> ${k(a.floor)} per ${a.unit}</p>`).join("")}
        ${b(p.source,p.sourceUrl)}
      </article>
      <article class="card">
        <h2>From 1 January · ${p.nextWindow}</h2>
        ${p.next.map(a=>`<p><strong>${a.product}</strong> ${k(a.floor)} per ${a.unit}</p>`).join("")}
        ${b(p.nextSource,p.nextSourceUrl)}
      </article>
    </div>
    <article class="card" style="margin-top:1rem">
      <h2>Petrol floor, recent windows</h2>
      <div class="bars">
        ${p.history.map(a=>`
          <div class="bar-row">
            <span>${a.window}</span>
            <div class="track"><div class="fill" style="width:${a.petrol/18*100}%"></div></div>
            <strong>${k(a.petrol)}</strong>
          </div>
        `).join("")}
      </div>
      <p class="meta" style="margin-top:0.8rem">GH¢ per litre. Source windows: NPA and the 28 December reports. Missing historical windows are left blank rather than estimated.</p>
    </article>
    <article class="card" style="margin-top:1rem">
      <h2>Window table</h2>
      <table>
        <thead><tr><th>Window</th><th>Petrol</th><th>Diesel</th><th>LPG</th></tr></thead>
        <tbody>
          ${p.history.map(a=>`<tr><td>${a.window}</td><td>${k(a.petrol)} / litre</td><td>${k(a.diesel)} / litre</td><td>${k(a.lpg)} / kg</td></tr>`).join("")}
        </tbody>
      </table>
    </article>
  `}function oe(){return`
    <p class="kicker">Scoring sheet</p>
    <h1>Criteria first. Rank second.</h1>
    <p>Bongo Ideas published a top 10 on 31 December 2026. The post did not publish criteria. This page keeps the list and withholds a score until each cell has a source.</p>
    <div class="grid grid-2">
      ${j.map((e,a)=>`
        <article class="card">
          <span class="pill gold">${a+1}</span>
          <h3>${e.name}</h3>
          <p>${e.question}</p>
        </article>
      `).join("")}
    </div>
    <article class="card" style="margin-top:1rem">
      <h2>Bongo’s 31 December list</h2>
      <p class="meta">Recorded from the public post. No score is added here.</p>
      <table>
        <thead><tr><th>Rank</th><th>Minister</th><th>Office</th><th>Receipt status</th></tr></thead>
        <tbody>
          ${O.map(e=>`<tr><td>${e[0]}</td><td>${e[1]}</td><td>${e[2]}</td><td>Waiting for six criteria</td></tr>`).join("")}
        </tbody>
      </table>
    </article>
    <article class="card" style="margin-top:1rem">
      <h2>Public-sector CEO question</h2>
      <p>Manasseh Azure Awuni asked who stood out in 2026 and asked for reasons. Nominations stay nominations until a public document is attached.</p>
    </article>
  `}function ne(){return`
    <p class="kicker">Claim checks</p>
    <h1>The verdict sits at the top.</h1>
    <p>One claim per card. Ratings follow Africa Check and GhanaFact: False, Misleading, Unproven. Opinions are not rated.</p>
    <div class="grid">
      ${W.map(e=>`
        <article class="card">
          ${Q(e.verdict)}
          <h2 style="margin-top:0.55rem">${e.claim}</h2>
          <p>${e.summary}</p>
          ${b(e.source,e.sourceUrl)}
        </article>
      `).join("")}
    </div>
  `}function se(){return`
    <p class="kicker">Everyday tech</p>
    <h1>Ecobank tap to pay, with the limits.</h1>
    <p>Launched ${G.launched} by ${G.partners}.</p>
    <div class="grid grid-2">
      <article class="card">
        <h2>What it does</h2>
        <ul>
          ${G.facts.map(e=>`<li>${e}</li>`).join("")}
        </ul>
        ${b(G.source,G.sourceUrl)}
      </article>
      <article class="card">
        <h2>Expressway receipt</h2>
        <p><strong>${y.lengthKm} km</strong> · engineer’s estimate <strong>US$${y.estimateUsdBn} billion</strong> · about <strong>US$${y.costPerKmUsdM.toFixed(1)} million per km</strong>.</p>
        <p>${y.route}. Design travel time: ${y.travelTime}.</p>
        <ul>${y.unknown.map(e=>`<li>${e}</li>`).join("")}</ul>
        ${y.sources.map(e=>b(e.label,e.url)).join("")}
      </article>
    </div>
  `}function ie(){const e=A();return`
    <p class="kicker">Ready for your profile</p>
    <h1>Daily drafts. You still press Publish.</h1>
    <p class="note">Meta does not let an app post to a personal profile, including professional mode. Copy the caption, check it, then post it yourself on ${u.facebookName}. Live drafts sit above the 14-day starter pack.</p>
    <div class="grid" style="margin-top:1rem">
      ${e.map((a,i)=>`
        <article class="card" id="post-${i}">
          <span class="pill gold">${c(a.day)}</span>
          <span class="pill">${c(a.pillar)}</span>
          ${a.status==="needs-check"?'<span class="pill unproven">Needs check</span>':""}
          <h2>${c(a.title)}</h2>
          <div class="caption" id="caption-${i}">${c(a.caption)}</div>
          <p class="meta">First comment: ${c(a.firstComment)}</p>
          <div class="actions">
            <button data-copy="${i}">Copy caption</button>
            <button class="ghost" data-graphic="${i}">Open graphic</button>
          </div>
        </article>
      `).join("")}
    </div>
  `}function re(){const e=A(),a=e[Number(sessionStorage.getItem("graphic-index")||0)]||e[0],i=a.facts||a.caption.split(`
`).filter(Boolean).slice(0,3);return`
    <p class="kicker">Graphic studio</p>
    <h1>Title, three facts, source, name.</h1>
    <div class="studio-wrap">
      <form class="card" id="graphic-form">
        <label>Title<input id="g-title" value="${h(a.title)}" /></label>
        <label>Fact 1<input id="g-1" value="${h(i[0]||"")}" /></label>
        <label>Fact 2<input id="g-2" value="${h(i[1]||"")}" /></label>
        <label>Fact 3<input id="g-3" value="${h(i[2]||"")}" /></label>
        <label>Source<input id="g-source" value="${h(a.source||"Source on the post")}" /></label>
        <div class="actions" style="margin-top:0.7rem">
          <button type="button" id="draw">Draw</button>
          <button type="button" class="ghost" id="download">Download PNG</button>
        </div>
      </form>
      <canvas id="card" class="card-preview" width="1080" height="1080"></canvas>
    </div>
  `}function le(){const e=v();return`
    <p class="kicker">Content desk</p>
    <h1>Prepare here. Publish on Facebook.</h1>
    <div class="grid">
      <article class="card">
        <h2>Trending issue, right now</h2>
        <p class="meta">Paste the claim or topic. A draft is created in this browser immediately. The morning ingest still runs on its own.</p>
        <label>Claim or topic<input id="trend-topic" placeholder="Kumasi Expressway cost" value="${h(e.trendForm?.topic||"")}" /></label>
        <label>Starting URL<input id="trend-url" placeholder="https://" value="${h(e.trendForm?.url||"")}" /></label>
        <label>Why it is on the desk<textarea id="trend-why" placeholder="It is trending in Ghana today.">${c(e.trendForm?.why||"")}</textarea></label>
        <button id="add-trend" type="button">Create draft now</button>
        <p id="trend-state" class="meta"></p>
      </article>
      <article class="card">
        <h2>Nine steps</h2>
        ${L.map((a,i)=>`
          <label class="check">
            <input type="checkbox" data-step="${i}" ${e.steps?.[i]?"checked":""} />
            <span>${a}</span>
          </label>
        `).join("")}
      </article>
      <article class="card">
        <h2>Result log</h2>
        <p class="meta">Saved in this browser only.</p>
        <div class="log-row">
          <input id="log-title" placeholder="Post title" value="${h(e.log?.title||"")}" />
          <input id="log-views" placeholder="Views" value="${h(e.log?.views||"")}" />
          <input id="log-reactions" placeholder="Reactions" value="${h(e.log?.reactions||"")}" />
          <input id="log-comments" placeholder="Comments" value="${h(e.log?.comments||"")}" />
          <input id="log-shares" placeholder="Shares" value="${h(e.log?.shares||"")}" />
          <input id="log-follows" placeholder="Follows" value="${h(e.log?.follows||"")}" />
        </div>
        <label>What worked<textarea id="log-note">${c(e.log?.note||"")}</textarea></label>
        <button id="save-log" type="button">Save log</button>
        <p id="save-state" class="meta"></p>
      </article>
    </div>
  `}function ce(){return`
    <p class="kicker">Method</p>
    <h1>Learned from 12 working desks.</h1>
    <div class="grid">
      ${U.map(e=>`
        <article class="card">
          <h3><a href="${e.url}" target="_blank" rel="noreferrer">${e.name}</a></h3>
          <p>${e.take}</p>
        </article>
      `).join("")}
    </div>
    <h2 style="margin-top:1.2rem">Source shelf</h2>
    <article class="card">
      <table>
        <thead><tr><th>Source</th><th>Use</th></tr></thead>
        <tbody>
          ${q.map(e=>`<tr><td><a href="${e[1]}" target="_blank" rel="noreferrer">${e[0]}</a></td><td>${e[2]}</td></tr>`).join("")}
        </tbody>
      </table>
    </article>
    <p class="meta">The ingest runs every day at 06:00 UTC and can run again when a trending issue appears. Drafts wait for a human check. Corrections: if a figure is wrong, the card and the Facebook comment are updated the same day. A cell stays empty when the source is missing.</p>
  `}const he={home:Y,january:X,radar:ee,numbers:ae,fuel:te,score:oe,checks:ne,tech:se,posts:ie,studio:re,desk:le,method:ce};function c(e){return String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")}function h(e){return c(e).replaceAll('"',"&quot;")}function N(){const e=document.querySelector("#card");if(!e)return;const a=e.getContext("2d"),i=document.querySelector("#g-title").value,t=[1,2,3].map(r=>document.querySelector(`#g-${r}`).value),n=document.querySelector("#g-source").value;a.fillStyle="#123524",a.fillRect(0,0,1080,1080),a.fillStyle="#d4a017",a.fillRect(72,92,120,10),a.fillStyle="#f6f1e6",a.font="600 28px Source Sans 3, sans-serif",a.fillText("GHANA RECEIPTS",72,150),a.font="600 58px Fraunces, Georgia, serif",T(a,i,72,240,930,70),a.font="600 30px Source Sans 3, sans-serif",t.forEach((r,s)=>{const d=500+s*140;a.fillStyle="#d4a017",a.fillRect(72,d-24,16,16),a.fillStyle="#f6f1e6",T(a,r,108,d,860,36,2)}),a.fillStyle="#d7c7a2",a.font="600 24px Source Sans 3, sans-serif",T(a,n,72,920,900,30,1),a.fillText(u.author,72,990)}function T(e,a,i,t,n,r,s=3){const d=a.split(" "),g=[];let f="";for(const m of d){const P=`${f}${m} `;e.measureText(P).width>n&&f?(g.push(f.trim()),f=`${m} `):f=P}f&&g.push(f.trim());const I=g.slice(0,s);if(g.length>s){let m=I[s-1];for(;m.length>1&&e.measureText(`${m}…`).width>n;)m=m.slice(0,-1).trim();I[s-1]=`${m}…`}I.forEach((m,P)=>{e.fillText(m,i,t+P*r)})}function de(){document.querySelectorAll("[data-copy]").forEach(t=>{t.addEventListener("click",async()=>{const n=t.dataset.copy,r=A()[n].caption;await navigator.clipboard.writeText(r),t.textContent="Copied"})}),document.querySelectorAll("[data-graphic]").forEach(t=>{t.addEventListener("click",()=>{sessionStorage.setItem("graphic-index",t.dataset.graphic),location.hash="#/studio"})});const e=document.querySelector("#draw");e&&(e.addEventListener("click",N),document.querySelector("#download").addEventListener("click",()=>{N();const t=document.createElement("a");t.download="ghana-receipt.png",t.href=document.querySelector("#card").toDataURL("image/png"),t.click()}),document.fonts?.ready?document.fonts.ready.then(N):N()),document.querySelectorAll("[data-step]").forEach(t=>{t.addEventListener("change",()=>{const n=v();n.steps=n.steps||{},n.steps[t.dataset.step]=t.checked,D(n)})});const a=document.querySelector("#save-log");a&&a.addEventListener("click",()=>{const t=v();t.log={title:document.querySelector("#log-title").value,views:document.querySelector("#log-views").value,reactions:document.querySelector("#log-reactions").value,comments:document.querySelector("#log-comments").value,shares:document.querySelector("#log-shares").value,follows:document.querySelector("#log-follows").value,note:document.querySelector("#log-note").value},D(t),document.querySelector("#save-state").textContent="Saved in this browser."}),document.querySelectorAll("[data-jan-copy]").forEach(t=>{t.addEventListener("click",async()=>{const n=$().find(d=>d.id===t.dataset.janCopy),r=t.dataset.janField,s=r==="hook"?n.hook:n[r];await navigator.clipboard.writeText(s),t.textContent="Copied"})}),document.querySelectorAll("[data-jan-jump]").forEach(t=>{t.addEventListener("click",()=>{document.querySelector(`#jan-${t.dataset.janJump}`)?.scrollIntoView({behavior:"smooth",block:"start"})})}),document.querySelectorAll("[data-jan-posted]").forEach(t=>{t.addEventListener("change",()=>{const n=v();n.januaryPosted=n.januaryPosted||{},n.januaryPosted[t.dataset.janPosted]=t.checked,D(n);const r=$().length,s=Object.values(n.januaryPosted).filter(Boolean).length,d=document.querySelector("#january-count");d&&(d.textContent=`${s} of ${r} January items marked posted. Target for the month is a working daily habit. 20,000 followers is a later result, not a January promise.`)})});const i=document.querySelector("#add-trend");i&&i.addEventListener("click",()=>{const t=document.querySelector("#trend-topic").value.trim(),n=document.querySelector("#trend-url").value.trim(),r=document.querySelector("#trend-why").value.trim()||"It is trending in Ghana today.";if(!t){document.querySelector("#trend-state").textContent="Add the claim or topic first.";return}const s=v();s.trendForm={topic:t,url:n,why:r},s.manualDrafts=s.manualDrafts||[],s.manualDrafts.unshift({day:new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),pillar:"Trending",title:t,caption:`${t} is in the Ghana conversation today.

Why it is on the desk: ${r}

What I can confirm so far:
This draft is waiting for a primary source, a date, and a unit.

What is still unknown:
The exact claim, the speaker, and the official figure.

Starting source:
${n||"Add the original post or official notice."}

If you have the original post or the official notice, send it. I will not publish a number without a receipt.

#Ghana #PublicNumbers`,firstComment:n?`Source to verify: ${n}`:"Source still needed.",facts:[`${t} is trending or newly raised`,"Primary source, date, and unit still needed","No number goes out without a receipt"],source:n||"Desk ingest",status:"needs-check"}),D(s),document.querySelector("#trend-state").textContent="Draft added. Open Drafts to copy it."})}function M(){V(he[R()]()),de()}async function ue(){await z(),M()}window.addEventListener("hashchange",M);ue();
