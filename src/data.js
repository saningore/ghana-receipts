export const SITE = {
  name: "Ghana Receipts",
  author: "Samuel Amidini Aningore",
  facebookName: "Aningore Samuel Amidini",
  facebookUrl: "https://web.facebook.com/aningore.samuelamidini",
  promise:
    "Software engineer. I explain Ghana’s tech, money, and public numbers with sources.",
  updated: "31 December 2026",
  baseline: {
    followers: "5K",
    views: "2K",
    engagement: "85",
    follows: "67",
  },
};

export const NUMBERS = [
  {
    id: "inflation",
    label: "Inflation",
    value: "5.4%",
    unit: "year-on-year",
    asOf: "November 2026",
    change: "Down from 5.5% in October 2026",
    meaning:
      "A basket that cost GH¢100 a year earlier cost about GH¢105.40. Food inflation was 2.6%. Non-food inflation was 7.8%.",
    source: "Ghana Statistical Service",
    sourceUrl: "https://www.statsghana.gov.gh/highlights/inflation-rate",
    next: "December 2026 CPI is due in early January 2027.",
  },
  {
    id: "gdp-q3",
    label: "GDP growth",
    value: "6.9%",
    unit: "Q3 2026, year-on-year",
    asOf: "Released 9 December 2026",
    change: "Up from 5.3% in Q3 2025. Provisional.",
    meaning:
      "Non-oil GDP grew 6.3%. Services grew 9%. ICT grew 20.9% and was the largest single driver.",
    source: "Ghana Statistical Service",
    sourceUrl: "https://statsghana.gov.gh/highlights/gdp-performance",
    next: "Next quarterly GDP release is scheduled for 10 March 2027.",
  },
  {
    id: "gdp-2025",
    label: "GDP growth, full year",
    value: "6.0%",
    unit: "2025 annual",
    asOf: "GSS annual figure",
    change: "2024 was 5.8%",
    meaning:
      "The 4.8% figure circulating in December 2026 is a 2026 target or forecast, not the 2025 result.",
    source: "Ghana Statistical Service",
    sourceUrl: "https://statsghana.gov.gh/",
    next: "The 2026 annual figure is expected around March 2027.",
  },
  {
    id: "policy-rate",
    label: "Policy rate",
    value: "11.0%",
    unit: "Monetary Policy Rate",
    asOf: "18 November 2026",
    change: "Cut from 14.0%",
    meaning:
      "Bank of Ghana called this a realignment. Market rates had already moved below the old 14% rate. Next MPC decision is due in January 2027.",
    source: "Bank of Ghana MPC statement",
    sourceUrl:
      "https://www.bog.gov.gh/wp-content/uploads/2026/12/MPC-Decision-Statement-November-2026-101226.pdf",
    next: "January 2027 MPC.",
  },
  {
    id: "nss",
    label: "NSS allowance",
    value: "GH¢1,200",
    unit: "per month from January 2027",
    asOf: "NSA statement, 31 December 2026",
    change: "Up from GH¢715.57, a rise of GH¢484.43 or 67.7%",
    meaning:
      "The 2026 rate remains GH¢715.57. The new rate starts in January 2027. Personnel have also reported delayed payments.",
    source: "National Service Authority, reported by MyJoyOnline",
    sourceUrl:
      "https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/",
    next: "Watch the first January 2027 payment notice.",
  },
  {
    id: "unemployment",
    label: "Unemployment",
    value: "13.0%",
    unit: "GSS Labour Force Survey",
    asOf: "Q3 2025",
    change: "Up 0.4 percentage points from Q2 2025",
    meaning:
      "This is the latest unemployment figure shown on the GSS homepage on 31 December 2026. It is not a 2026 reading.",
    source: "Ghana Statistical Service",
    sourceUrl: "https://statsghana.gov.gh/",
    next: "Use only with the Q3 2025 date attached.",
  },
  {
    id: "food-insecurity",
    label: "Food insecurity",
    value: "38.1%",
    unit: "GSS",
    asOf: "Q3 2025",
    change: "Up 2.8 percentage points from Q1 2024",
    meaning:
      "A December claim that 70% of Ghanaians are food insecure does not match this GSS figure.",
    source: "Ghana Statistical Service",
    sourceUrl: "https://statsghana.gov.gh/",
    next: "Keep the survey date on every share.",
  },
  {
    id: "population",
    label: "Population",
    value: "34.38 million",
    unit: "projected",
    asOf: "2026",
    change: "GSS projection",
    meaning: "Use this when a viral post quotes a Ghana population without a year.",
    source: "Ghana Statistical Service",
    sourceUrl: "https://statsghana.gov.gh/",
    next: "Check whether a claim uses census or projection.",
  },
];

export const FUEL = {
  currentWindow: "16–31 December 2026",
  nextWindow: "1–15 January 2027",
  note: "NPA floors are the lowest legal pump prices. Station prices can sit above the floor. A floor is not the price on the board.",
  source: "National Petroleum Authority",
  sourceUrl: "https://npa.gov.gh/",
  current: [
    { product: "Petrol (Super 91)", floor: 12.44, unit: "litre" },
    { product: "Diesel", floor: 15.97, unit: "litre" },
    { product: "LPG", floor: 13.07, unit: "kg" },
  ],
  next: [
    { product: "Petrol (Super 91)", floor: 12.24, unit: "litre", change: -0.2 },
    { product: "Diesel", floor: 15.14, unit: "litre", change: -0.83 },
    { product: "LPG", floor: 13.07, unit: "kg", change: 0 },
  ],
  nextSource:
    "Joy Business and 3News, 28 December 2026, reporting NPA floors for 1–15 January 2027",
  nextSourceUrl:
    "https://www.myjoyonline.com/npa-reduces-price-floor-from-january-1-petrol-to-sell-at-gh%c2%a212-24-diesel-at-gh%c2%a215-14/",
  history: [
    { window: "16–30 Nov 2026", petrol: 13.69, diesel: 16.73, lpg: 15.93 },
    { window: "1–15 Dec 2026", petrol: 12.36, diesel: 17.12, lpg: 12.89 },
    { window: "16–31 Dec 2026", petrol: 12.44, diesel: 15.97, lpg: 13.07 },
    { window: "1–15 Jan 2027", petrol: 12.24, diesel: 15.14, lpg: 13.07 },
  ],
};

export const EXPRESSWAY = {
  lengthKm: 198.7,
  estimateUsdBn: 2.98,
  costPerKmUsdM: 15.0,
  existingKm: 270,
  travelTime: "about 2.5 hours, according to JoyNews reporting of the project design",
  route: "Ablekuma, Greater Accra, to Sewua, Ashanti Region",
  signed: "31 December 2026",
  unknown: [
    "The minister’s X post did not publish the signed contract price.",
    "The contractor name was not in the 31 December announcement.",
    "The construction timeline was not in the 31 December announcement.",
    "US$2.98 billion is the engineer’s estimate given to Parliament in November, not a published signed price.",
  ],
  facts: [
    "198.7 km, six lanes, controlled access",
    "Eight interchanges, three major river bridges, four service areas, from the 2026 Budget",
    "GAF cleared 175.6 km of right-of-way by September 2026",
    "Finance Minister Ato Forson told Parliament the engineer’s estimate was US$2.98 billion",
  ],
  sources: [
    {
      label: "MyJoyOnline, 31 Dec 2026",
      url: "https://www.myjoyonline.com/government-signs-construction-contract-for-accra-kumasi-expressway/",
    },
    {
      label: "GhanaWeb, 31 Dec 2026",
      url: "https://www.ghanaweb.com/GhanaHomePage/NewsArchive/Accra-Kumasi-Expressway-contract-signed-Agbodza-2068248",
    },
  ],
};

export const TAP_TO_PAY = {
  launched: "21 December 2026",
  partners: "Ecobank Ghana, Visa, Swoo Pay",
  facts: [
    "Eligible Ecobank Visa debit, credit, or prepaid card",
    "Compatible Android phone with Swoo Pay, or compatible Garmin watch with Garmin Pay",
    "The shop needs a contactless terminal",
    "Tokenisation: the shop receives a token, not the real card number",
    "An iPhone itself cannot tap to pay with this service",
    "A lost phone or watch digital card can be suspended without killing the physical card",
    "No extra fee beyond normal card charges",
  ],
  source: "Ecobank Ghana Tap to Pay FAQ",
  sourceUrl:
    "https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization",
};

export const SCORE_CRITERIA = [
  {
    id: "delivery",
    name: "Project delivery",
    question: "Did a named project move, with a date and a public document?",
  },
  {
    id: "budget",
    name: "Budget execution",
    question: "Is there a published budget line and a reported spend or release?",
  },
  {
    id: "answers",
    name: "Public answers",
    question: "Did the office answer Parliament, a press question, or a data request?",
  },
  {
    id: "data",
    name: "Public data",
    question: "Are the key numbers published with a date, unit, and source?",
  },
  {
    id: "controversy",
    name: "Controversy with evidence",
    question: "Is there a documented probe, court case, or audit finding?",
  },
  {
    id: "unknown",
    name: "What is still unknown",
    question: "Does the scorecard say what could not be verified?",
  },
];

export const BONGO_RANK = [
  ["1", "Ato Forson", "Finance"],
  ["2", "Okudzeto Ablakwa", "Foreign Affairs"],
  ["3", "Kwame Governs Agbodza", "Roads"],
  ["4", "John Jinapor", "Energy"],
  ["5", "Dominic Ayine", "Attorney-General"],
  ["6", "Haruna Iddrisu", "Education"],
  ["7", "Eric Opoku", "Agriculture"],
  ["8", "Sam George", "Communications"],
  ["9", "Elizabeth Ofosu-Adjare", "Trade"],
  ["10", "Mohammed Mubarak Muntaka", "Interior"],
];

export const CHECKS = [
  {
    id: "gdp-48",
    claim: "Ghana’s GDP growth fell to 4.8% in 2025.",
    verdict: "False",
    summary:
      "GSS annual growth for 2025 is 6.0%. Dubawa found that 4.8% matches a 2026 target or World Bank estimate, not the 2025 result.",
    source: "GSS homepage; Dubawa Ghana, 27 December 2026",
    sourceUrl: "https://ghana.dubawa.org/false-ghanas-gdp-growth-did-not-fall-to-4-8-in-2025/",
  },
  {
    id: "food-70",
    claim: "70% of Ghanaians are food insecure.",
    verdict: "False",
    summary:
      "GSS shows food insecurity at 38.1% in Q3 2025. Dubawa checked the 70% claim on 24 December 2026 and rated it false.",
    source: "GSS; Dubawa Ghana",
    sourceUrl:
      "https://ghana.dubawa.org/joshua-zaatos-claim-70-of-ghanaians-are-food-insecure-false/",
  },
  {
    id: "nss-750",
    claim: "The current NSS allowance is GH¢750.",
    verdict: "Misleading",
    summary:
      "The official 2026 rate is GH¢715.57. President Mahama said “750 cedis” in the 29 December speech. NSA’s 31 December statement uses GH¢715.57.",
    source: "NSA statement via MyJoyOnline; JoyNews report of the Bundase speech",
    sourceUrl:
      "https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/",
  },
  {
    id: "expressway-price",
    claim: "The signed Accra–Kumasi expressway contract is US$2.98 billion.",
    verdict: "Unproven",
    summary:
      "US$2.98 billion is the engineer’s estimate given to Parliament. The 31 December signing announcement did not publish the signed contract price, contractor, or timeline.",
    source: "GhanaWeb and MyJoyOnline, 31 December 2026",
    sourceUrl:
      "https://www.ghanaweb.com/GhanaHomePage/NewsArchive/Accra-Kumasi-Expressway-contract-signed-Agbodza-2068248",
  },
  {
    id: "fuel-floor",
    claim: "Petrol now sells at GH¢12.44 a litre everywhere.",
    verdict: "Misleading",
    summary:
      "GH¢12.44 is the NPA petrol floor for 16–31 December 2026. It is the legal minimum, not a uniform pump price.",
    source: "NPA homepage, 31 December 2026",
    sourceUrl: "https://npa.gov.gh/",
  },
  {
    id: "mayweather",
    claim: "A photo shows Floyd Mayweather eating ampesi and abomu in Ghana.",
    verdict: "False",
    summary:
      "Dubawa checked the viral Facebook image on 9 December 2026 and found it AI-generated.",
    source: "Dubawa Ghana",
    sourceUrl:
      "https://ghana.dubawa.org/viral-image-of-floyd-mayweather-eating-ampesi-and-abomu-in-ghana-ai-generated/",
  },
];

export const POSTS = [
  {
    day: "1 Jan 2027",
    pillar: "Tech",
    title: "Pin the tap-to-pay post and answer the shop question",
    caption: `You may soon pay at the shop by tapping your phone or Garmin watch, without bringing out the physical card.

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

#Ghana #DigitalPayments #FinTech`,
    firstComment:
      "Source: Ecobank Ghana, Visa tokenisation FAQ. I will follow up with which shops actually have contactless terminals.",
    facts: [
      "Tap with Android or Garmin, not an iPhone",
      "The shop gets a token, not your card number",
      "The shop terminal must support contactless",
    ],
    source: "Ecobank Ghana FAQ",
  },
  {
    day: "2 Jan 2027",
    pillar: "Tech",
    title: "Which shops can actually take a tap?",
    caption: `Tap to pay only works if the shop terminal can read a contactless card.

Ecobank says you can use it at supermarkets, restaurants, pharmacies and other shops with contactless-enabled terminals. Look for the contactless symbol at checkout.

What I still cannot confirm from the bank FAQ:
a public list of Tema or Accra shops that already have those terminals.

If you have tapped, or tried and failed, in a named shop, say the shop and the area. I will keep a public list with dates.

Source: Ecobank Ghana
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #DigitalPayments`,
    firstComment: "Please name the shop and the town. I will not publish a shop as ready without a date.",
    facts: [
      "Tap to pay needs a contactless terminal",
      "Look for the contactless symbol at checkout",
      "No public Tema/Accra shop list is in the bank FAQ yet",
    ],
    source: "Source: Ecobank Ghana",
  },
  {
    day: "3 Jan 2027",
    pillar: "Numbers",
    title: "NSS pay: GH¢715.57 to GH¢1,200",
    caption: `National Service pay is set to rise from GH¢715.57 to GH¢1,200 a month from January 2027.

That is an increase of GH¢484.43, about 67.7%.

The National Service Authority confirmed the new rate on 31 December 2026. President Mahama announced it on 29 December at Bundase.

Two details that matter:
The 2026 rate stays GH¢715.57. January 2027 is the start date.
The President said “750 cedis” in the speech. The Authority’s written figure is GH¢715.57. Use the written figure.

Personnel have also said some allowances are already two to three months late. A higher rate does not fix a late payment.

Source: NSA statement, reported by MyJoyOnline, 31 December 2026
https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/

#Ghana #NSS #PublicNumbers`,
    firstComment: "If your last NSS payment date is known, share the month it covered. I will not treat a rumour as a payday.",
    facts: [
      "2026 NSS rate: GH¢715.57 a month",
      "From January 2027: GH¢1,200, up GH¢484.43",
      "NSA written figure is GH¢715.57, not GH¢750",
    ],
    source: "Source: NSA statement, 31 Dec 2026",
  },
  {
    day: "4 Jan 2027",
    pillar: "Numbers",
    title: "Accra–Kumasi expressway: what was signed, and what was not",
    caption: `The Accra–Kumasi Expressway construction contract was signed on 31 December 2026. Roads Minister Kwame Agbodza announced it on X.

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

#Ghana #AccraKumasi #PublicNumbers`,
    firstComment: "If the signed contract price is published, I will update this post the same day.",
    facts: [
      "198.7 km, six lanes, Ablekuma to Sewua",
      "Engineer’s estimate: US$2.98bn, about US$15.0m per km",
      "Signed price, contractor, and timeline were not published",
    ],
    source: "Source: MyJoyOnline and GhanaWeb, 31 Dec 2026",
  },
  {
    day: "5 Jan 2027",
    pillar: "Score",
    title: "Bongo ranked ministers. Here is a scoring sheet.",
    caption: `Bongo Ideas posted a top 10 of best-performing ministers for 2026. The list travelled. The criteria did not.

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

#Ghana #PublicNumbers`,
    firstComment: "Criteria first. Rank second. If a cell is empty, the score waits.",
    facts: [
      "Bongo posted a top 10 without published criteria",
      "A ranking without a scoring sheet is an opinion",
      "Six lines: delivery, budget, answers, data, controversy, unknown",
    ],
    source: "Source: public ranking post, 31 Dec 2026",
  },
  {
    day: "6 Jan 2027",
    pillar: "Tech",
    title: "Tokenisation in 40 seconds",
    caption: `Tokenisation, in one sentence: the shop gets a substitute number, not your real card number.

When you add an Ecobank Visa card to Swoo Pay or Garmin Pay, Visa replaces the card details with a token. If that token is stolen from a shop, it is not the same as stealing the plastic card number.

You still need:
an eligible Ecobank Visa card
a compatible Android phone or Garmin watch
a contactless terminal

Source: Ecobank Ghana
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #DigitalPayments`,
    firstComment: "Reel caption. Same facts as the 31 December post, shorter.",
    facts: [
      "The shop gets a substitute number, not your real card number",
      "You still need an eligible card, device, and contactless terminal",
      "A stolen token is not the same as a stolen card number",
    ],
    source: "Source: Ecobank Ghana",
  },
  {
    day: "7 Jan 2027",
    pillar: "Question",
    title: "Would you pay with your phone in a Ghana shop?",
    caption: `Would you pay with your phone in a Ghana shop today?

Yes, if the terminal works.
No, because MoMo already does the job.
No, because I do not trust the shop device.
Not yet, because my bank or phone is not supported.

Pick one, and say the town.

#Ghana #DigitalPayments`,
    firstComment: "I will turn the most common answer into next week’s follow-up.",
    facts: [
      "Would you pay with your phone in a Ghana shop today?",
      "Yes if the terminal works; no if MoMo already does the job",
      "Say the town with your answer",
    ],
    source: "Question post · no number claimed",
  },
  {
    day: "8 Jan 2027",
    pillar: "Numbers",
    title: "Fuel floors from 1 January: what changed",
    caption: `From 1 January 2027, NPA price floors are:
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

#Ghana #FuelPrices`,
    firstComment: "If your station price did not move, that can still be legal if it stays at or above the floor.",
    facts: [
      "From 1 Jan: petrol GH¢12.24, diesel GH¢15.14, LPG GH¢13.07",
      "A floor is the lowest legal price, not the pump price",
      "Until 31 Dec: petrol GH¢12.44, diesel GH¢15.97",
    ],
    source: "Source: NPA and Joy Business, 28 Dec 2026",
  },
  {
    day: "9 Jan 2027",
    pillar: "Check",
    title: "How to tell an AI photo from a real one",
    caption: `A viral photo is not a receipt.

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

#Ghana #FactCheck`,
    firstComment: "Send a viral image with the original link if you want it checked.",
    facts: [
      "A viral photo is not a receipt",
      "Dubawa found the Mayweather chop-bar image was AI-generated",
      "If the first poster and the platform mark are unclear, do not share it as fact",
    ],
    source: "Source: Dubawa Ghana, December 2026",
  },
  {
    day: "10 Jan 2027",
    pillar: "Score",
    title: "Best public-sector CEO: method before names",
    caption: `Manasseh Azure Awuni asked who stood out as the best public-sector CEO for 2026, and asked for reasons.

Reasons need a sheet:
delivery against a published mandate
audit findings
service numbers the public can check
what the CEO actually controls
what is still unknown

I will not crown a CEO from comments alone. If you nominate one, add one public document.

#Ghana #PublicNumbers`,
    firstComment: "Name, office, and one source. Comments without a source stay as nominations, not scores.",
    facts: [
      "Manasseh asked for the best public-sector CEO of 2026",
      "Reasons need a published mandate, audit, and service numbers",
      "A nomination without a document is not a score",
    ],
    source: "Source: public Facebook question, 31 Dec 2026",
  },
  {
    day: "11 Jan 2027",
    pillar: "Tech",
    title: "Ghana Card vs phone payments",
    caption: `Ghana Card and phone tap-to-pay do different jobs.

Ghana Card is identity. It proves who you are.
Tap to pay is a card payment. It moves money from an eligible Ecobank Visa card through a token.

One does not replace the other.
You can have a Ghana Card and still be unable to tap, if you do not have the eligible card, the supported device, or a contactless terminal.

Source for tap to pay: Ecobank Ghana FAQ
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #GhanaCard #DigitalPayments`,
    firstComment: "If a post says Ghana Card now pays in shops by itself, ask for the official notice.",
    facts: [
      "Ghana Card proves identity",
      "Tap to pay moves money from an eligible Visa card",
      "One does not replace the other",
    ],
    source: "Source: Ecobank Ghana FAQ",
  },
  {
    day: "12 Jan 2027",
    pillar: "Numbers",
    title: "Five numbers from the first week of 2027",
    caption: `Five numbers worth keeping this week:

1. Inflation: 5.4% in November 2026. GSS. December figure still pending.
2. GDP: 6.9% in Q3 2026. GSS. Provisional.
3. Policy rate: 11%. Bank of Ghana, 18 November 2026.
4. NSS pay: GH¢1,200 from January 2027. NSA.
5. Petrol floor: GH¢12.24 from 1 January 2027. NPA, as reported on 28 December.

Each number has a date. A number without a date is not ready to share.

#Ghana #PublicNumbers`,
    firstComment: "Full source list is on the Ghana Receipts numbers page.",
    facts: [
      "Inflation 5.4% in Nov 2026; GDP 6.9% in Q3 2026",
      "Policy rate 11%; NSS pay GH¢1,200 from January 2027",
      "Petrol floor GH¢12.24 from 1 January 2027",
    ],
    source: "Sources: GSS, Bank of Ghana, NSA, NPA",
  },
  {
    day: "13 Jan 2027",
    pillar: "Question",
    title: "Comment harvest",
    caption: `This week I am taking the next post from the comments.

What Ghana number, payment change, or public claim should I check next?

Please include:
the claim
where you saw it
the town, if it is about a shop, road, or price

#Ghana #PublicNumbers`,
    firstComment: "The best sourced question becomes the next explainer.",
    facts: [
      "What Ghana number or claim should be checked next?",
      "Include the claim and where you saw it",
      "The best sourced question becomes the next post",
    ],
    source: "Comment harvest · 13 Jan 2027",
  },
  {
    day: "14 Jan 2027",
    pillar: "Review",
    title: "Dashboard review against the 31 December baseline",
    caption: `On 31 December 2026 this profile had:
5K followers
2K views in 1–30 December
85 engagement
67 new follows

Today I am checking the same four numbers in Creator Dashboard.

The public test is simpler: did the posts carry a source line, and did the comments add a fact I could check?

#Ghana #PublicNumbers`,
    firstComment: "I will post the new dashboard numbers after I read them. I will not estimate them.",
    facts: [
      "31 Dec baseline: 5K followers, 2K views, 85 engagement",
      "67 new follows in 1–30 December",
      "New dashboard numbers will be posted only after they are read",
    ],
    source: "Source: Creator Dashboard, 31 Dec 2026",
  },
];

export const LEARNINGS = [
  {
    name: "Dubawa Ghana",
    url: "https://ghana.dubawa.org/",
    take: "Lead with the verdict. Separate Facebook checks from explainers. Publish the method.",
  },
  {
    name: "Africa Check",
    url: "https://www.africacheck.org/how-we-fact-check/how-we-rate-claims",
    take: "Rate facts, not opinions. Use the best public evidence at the time. Correct in public.",
  },
  {
    name: "GhanaFact",
    url: "https://ghanafact.com/how-we-work/",
    take: "Choose claims by reach, relevance, and harm. Keep a fixed rating list.",
  },
  {
    name: "PesaCheck",
    url: "https://pesacheck.org/our-methodology/",
    take: "One fact per check. Prefer the original document over a news rewrite.",
  },
  {
    name: "PolitiFact",
    url: "https://politifact.com/article/2018/feb/12/principles-truth-o-meter-politifacts-methodology-i/",
    take: "Put the source list on the check. Burden of proof sits with the speaker.",
  },
  {
    name: "Full Fact",
    url: "https://fullfact.org/",
    take: "Track promises against delivery. Keep a short “what we found” line.",
  },
  {
    name: "Our World in Data",
    url: "https://ourworldindata.org/",
    take: "One chart, one source, open reuse. Explain the number in plain language.",
  },
  {
    name: "Pumply",
    url: "https://pumply.co/npa-fuel-prices/",
    take: "Keep each fuel window separate. Never fill a missing floor with a guess. Separate floor from pump price.",
  },
  {
    name: "StatsGH",
    url: "https://www.statsgh.com/trackers/cpi",
    take: "Show the latest official number, the previous number, and the next release date.",
  },
  {
    name: "Ghana Statistical Service",
    url: "https://statsghana.gov.gh/",
    take: "Primary source for inflation, GDP, unemployment, and food insecurity. Always keep the period.",
  },
  {
    name: "National Petroleum Authority",
    url: "https://npa.gov.gh/",
    take: "Primary source for fuel floors and the effective dates.",
  },
  {
    name: "Global InfoAnalytics",
    url: "https://www.globalinfoanalytics.com/who-we-are.php",
    take: "A poll without sample size, dates, and margin of error is not a receipt.",
  },
];

export const SOURCES = [
  ["Ghana Statistical Service", "https://statsghana.gov.gh/", "Inflation, GDP, jobs, food insecurity"],
  ["Bank of Ghana", "https://www.bog.gov.gh/", "Policy rate and MPC statements"],
  ["National Petroleum Authority", "https://npa.gov.gh/", "Fuel price floors"],
  ["Ecobank Ghana", "https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization", "Tap to pay rules"],
  ["Dubawa Ghana", "https://ghana.dubawa.org/", "Claim checks already published"],
  ["GhanaFact", "https://ghanafact.com/", "Ghana claim checks"],
  ["Africa Check", "https://africacheck.org/", "Rating method"],
  ["Parliament / Budget statements", "https://www.parliament.gh/", "Project estimates and allocations"],
  ["trends24 Ghana", "https://trends24.in/ghana/", "What is trending on X in Ghana today"],
  ["Google News Ghana", "https://news.google.com/rss/search?q=Ghana&hl=en-GH&gl=GH&ceid=GH:en", "Daily Ghana headlines"],
];

export const DESK_STEPS = [
  "Run the daily ingest, then check the radar for a trending issue",
  "Pick one checkable topic",
  "Collect URL, date, unit, and exact claim",
  "Draft, then rewrite every sentence",
  "Verify source, date, number, speaker, unknown",
  "Make one graphic: title, 3 facts, source, name",
  "You publish on Facebook as Public",
  "Stay 60 minutes and reply with the source",
  "Log views, reactions, comments, shares, follows",
];
