const SITE_URL = "https://saningore.github.io/ghana-receipts/";

function reel(id, slot, series, hook, say, facts, source, sourceUrl, extra = {}) {
  const caption =
    extra.caption ||
    `${hook}

${facts.join("\n")}

Source: ${source}
${sourceUrl}

Full receipt: ${SITE_URL}

#Ghana #PublicNumbers`;
  return {
    id,
    slot,
    series,
    hook,
    say,
    caption,
    firstComment: extra.firstComment || `Source: ${sourceUrl}`,
    facts,
    source,
    sourceUrl,
    waitFor: extra.waitFor || "",
    swap: extra.swap !== false,
    duration: "25–40 seconds",
  };
}

function post(id, title, caption, source, sourceUrl) {
  return { id, title, caption, source, sourceUrl, firstComment: `Source: ${sourceUrl}` };
}

export const JANUARY_RULES = [
  "Film yourself. Facebook is pushing original Reels and cutting copied clips.",
  "Say the hook in the first 3 seconds. Put the number, date, and source on screen.",
  "If Radar has a checkable civic claim that morning, replace the evening Reel. Do not invent a verdict.",
  "If a figure is not published yet, say you are waiting. Do not guess.",
  "You post it yourself. Stay 60 minutes and reply with the source.",
];

export const JANUARY = [
  {
    date: "2027-01-01",
    label: "Thu 1 Jan",
    theme: "New fuel window and NSS pay",
    reels: [
      reel(
        "2027-01-01-am",
        "Morning",
        "Fuel Friday",
        "Petrol floor from today: GH¢12.24 a litre.",
        "Petrol floor from today is GH¢12.24 a litre. That is the NPA floor for 1 to 15 January 2027, down 20 pesewas from GH¢12.44. A floor is the lowest legal price. Your station can still charge more. Check the board before you pay.",
        ["Petrol floor GH¢12.24 / litre", "Window: 1–15 January 2027", "A floor is not the pump price"],
        "Joy Business and 3News, 28 December 2026, reporting NPA floors",
        "https://www.myjoyonline.com/npa-reduces-price-floor-from-january-1-petrol-to-sell-at-gh%c2%a212-24-diesel-at-gh%c2%a215-14/",
      ),
      reel(
        "2027-01-01-pm",
        "Evening",
        "Number of the Day",
        "NSS pay from January is GH¢1,200. Not GH¢750.",
        "National Service pay from January 2027 is GH¢1,200 a month. The 2026 rate was GH¢715.57. The President said 750 cedis in the speech. The Authority’s written figure is GH¢715.57. Use the written figure. A higher rate does not fix a late payment.",
        ["New NSS rate: GH¢1,200 from January 2027", "2026 rate: GH¢715.57", "GH¢750 was speech wording, not the written rate"],
        "National Service Authority, reported by MyJoyOnline, 31 December 2026",
        "https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/",
      ),
    ],
    post: post(
      "2027-01-01-post",
      "Five numbers to keep in January",
      `Five numbers worth keeping this January:
1. Inflation: 5.4% in November 2026. GSS.
2. GDP: 6.9% in Q3 2026. GSS. Provisional.
3. Policy rate: 11%. Bank of Ghana, 18 November 2026.
4. NSS pay: GH¢1,200 from January 2027. NSA.
5. Petrol floor: GH¢12.24 from 1 January 2027.

Each number has a date. A number without a date is not ready to share.

${SITE_URL}

#Ghana #PublicNumbers`,
      "GSS, Bank of Ghana, NSA, NPA",
      "https://saningore.github.io/ghana-receipts/#/numbers",
    ),
  },
  {
    date: "2027-01-02",
    label: "Fri 2 Jan",
    theme: "Fuel Friday",
    reels: [
      reel(
        "2027-01-02-am",
        "Morning",
        "Fuel Friday",
        "Diesel floor from 1 January: GH¢15.14.",
        "Diesel floor from 1 January is GH¢15.14 a litre. That is down 83 pesewas from GH¢15.97. LPG stays GH¢13.07 a kilo. If a station passes on the full diesel cut, 50 litres is GH¢41.50 cheaper. That only happens if the pump price falls by the same amount as the floor.",
        ["Diesel floor GH¢15.14 / litre", "LPG floor GH¢13.07 / kg, unchanged", "Window: 1–15 January 2027"],
        "Joy Business and 3News, 28 December 2026, reporting NPA floors",
        "https://www.myjoyonline.com/npa-reduces-price-floor-from-january-1-petrol-to-sell-at-gh%c2%a212-24-diesel-at-gh%c2%a215-14/",
      ),
      reel(
        "2027-01-02-pm",
        "Evening",
        "Fuel Friday",
        "What did your station charge today?",
        "The petrol floor is GH¢12.24. That does not mean every station is selling at GH¢12.24. Tell me the town, the station, and the price on the board. I will not publish a station price without a date.",
        ["Floor: GH¢12.24 petrol", "Send town, station, and board price", "No date, no public list"],
        "NPA floors for 1–15 January 2027, as reported 28 December 2026",
        "https://npa.gov.gh/",
      ),
    ],
    post: post(
      "2027-01-02-post",
      "Which shops can actually take a tap?",
      `Tap to pay only works if the shop terminal can read a contactless card. Ecobank says you can use it at shops with contactless terminals. Look for the contactless symbol.

If you have tapped, or tried and failed, name the shop and the town. I will keep a public list with dates.

Source: Ecobank Ghana
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #DigitalPayments`,
      "Ecobank Ghana",
      "https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization",
    ),
  },
  {
    date: "2027-01-03",
    label: "Sat 3 Jan",
    theme: "Number of the Day",
    reels: [
      reel(
        "2027-01-03-am",
        "Morning",
        "Number of the Day",
        "Ghana inflation is 5.4%. That is November, not today.",
        "Ghana inflation is 5.4 percent year-on-year in November 2026. October was 5.5 percent. A basket that cost 100 cedis a year earlier cost about 105 cedis 40 pesewas. Food inflation was 2.6 percent. December’s figure is still due. I will not guess it.",
        ["Inflation 5.4% year-on-year", "Period: November 2026", "December CPI still pending"],
        "Ghana Statistical Service",
        "https://www.statsghana.gov.gh/highlights/inflation-rate",
      ),
      reel(
        "2027-01-03-pm",
        "Evening",
        "Number of the Day",
        "GDP grew 6.9% in Q3. The 4.8% line is a different number.",
        "Ghana’s economy grew 6.9 percent in the third quarter of 2026, compared with the same quarter a year earlier. That figure is provisional. GSS annual growth for 2025 is 6.0 percent. The 4.8 percent figure that circulated in December is not the 2025 result.",
        ["Q3 2026 GDP growth: 6.9%", "2025 annual GDP growth: 6.0%", "4.8% is not the 2025 result"],
        "Ghana Statistical Service; Dubawa Ghana",
        "https://ghana.dubawa.org/false-ghanas-gdp-growth-did-not-fall-to-4-8-in-2025/",
      ),
    ],
    post: post(
      "2027-01-03-post",
      "Save this: inflation needs a month",
      `Inflation: 5.4% year-on-year.
Period: November 2026.
Previous: 5.5% in October 2026.
Food inflation: 2.6%. Non-food: 7.8%.

December 2026 CPI is due in early January. I will post it only after GSS publishes it.

Source: Ghana Statistical Service
https://www.statsghana.gov.gh/highlights/inflation-rate

#Ghana #PublicNumbers`,
      "Ghana Statistical Service",
      "https://www.statsghana.gov.gh/highlights/inflation-rate",
    ),
  },
  {
    date: "2027-01-04",
    label: "Sun 4 Jan",
    theme: "Expressway receipt",
    reels: [
      reel(
        "2027-01-04-am",
        "Morning",
        "Check This Claim",
        "The expressway is 198.7 km. US$2.98 billion is still an estimate.",
        "The Accra to Kumasi expressway contract was signed on 31 December 2026. The public length is 198.7 kilometres. The engineer’s estimate given to Parliament was 2.98 billion dollars. That is about 15 million dollars a kilometre. The signing announcement did not publish the signed contract price.",
        ["198.7 km", "Engineer’s estimate: US$2.98 billion", "Signed price: not published on 31 December"],
        "MyJoyOnline and GhanaWeb, 31 December 2026",
        "https://www.myjoyonline.com/government-signs-construction-contract-for-accra-kumasi-expressway/",
      ),
      reel(
        "2027-01-04-pm",
        "Evening",
        "Check This Claim",
        "Three expressway facts are still missing.",
        "After the 31 December announcement, three things were still unpublished: the signed contract price, the contractor, and the construction timeline. If a post says the contract is 2.98 billion dollars, ask for the signed figure. An estimate is not a receipt.",
        ["Signed price: unknown", "Contractor: unknown", "Timeline: unknown"],
        "GhanaWeb, 31 December 2026",
        "https://www.ghanaweb.com/GhanaHomePage/NewsArchive/Accra-Kumasi-Expressway-contract-signed-Agbodza-2068248",
      ),
    ],
    post: post(
      "2027-01-04-post",
      "Expressway: what was signed, and what was not",
      `Public so far:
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

#Ghana #AccraKumasi #PublicNumbers`,
      "MyJoyOnline; GhanaWeb",
      "https://www.myjoyonline.com/government-signs-construction-contract-for-accra-kumasi-expressway/",
    ),
  },
  {
    date: "2027-01-05",
    label: "Mon 5 Jan",
    theme: "Policy rate",
    reels: [
      reel(
        "2027-01-05-am",
        "Morning",
        "Number of the Day",
        "The policy rate is 11%. That was 18 November.",
        "Bank of Ghana’s policy rate is 11 percent. It was cut from 14 percent on 18 November 2026. The Bank called it a realignment. The next MPC decision is due in January 2027. I will post the new rate only after the Bank publishes it.",
        ["Policy rate: 11%", "Decision date: 18 November 2026", "January MPC: wait for the statement"],
        "Bank of Ghana MPC statement, November 2026",
        "https://www.bog.gov.gh/wp-content/uploads/2026/12/MPC-Decision-Statement-November-2026-101226.pdf",
      ),
      reel(
        "2027-01-05-pm",
        "Evening",
        "Check This Claim",
        "A ranking without criteria is an opinion.",
        "A top 10 of ministers can travel far. If the post does not publish criteria, it is an opinion. Before I rank anyone I want six lines: delivery, budget, public answers, public data, documented controversy, and what is still unknown. If a cell is empty, the score waits.",
        ["Criteria first", "Rank second", "No source, no score"],
        "Ghana Receipts scoring sheet",
        "https://saningore.github.io/ghana-receipts/#/score",
      ),
    ],
    post: post(
      "2027-01-05-post",
      "The six lines I need before I rank a minister",
      `1. Project delivery, with a date
2. Budget execution, with a published line
3. Public answers to Parliament or the press
4. Public data, with unit and source
5. Controversy, only with a documented finding
6. What is still unknown

I will not copy a top 10 until each name has those six lines.

#Ghana #PublicNumbers`,
      "Ghana Receipts method",
      "https://saningore.github.io/ghana-receipts/#/score",
    ),
  },
  {
    date: "2027-01-06",
    label: "Tue 6 Jan",
    theme: "Tap to pay",
    reels: [
      reel(
        "2027-01-06-am",
        "Morning",
        "Everyday tech",
        "This tap-to-pay service does not work on an iPhone itself.",
        "Ecobank, Visa and Swoo Pay launched tap to pay on 21 December 2026. You need an eligible Ecobank Visa card. You add it to Swoo Pay on a compatible Android phone, or to Garmin Pay on a compatible Garmin watch. An iPhone itself cannot tap with this service. The shop also needs a contactless terminal.",
        ["Android + Swoo Pay, or Garmin Pay", "iPhone itself cannot tap with this service", "Shop needs a contactless terminal"],
        "Ecobank Ghana Tap to Pay FAQ",
        "https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization",
      ),
      reel(
        "2027-01-06-pm",
        "Evening",
        "Everyday tech",
        "The shop gets a token, not your card number.",
        "Tokenisation, in one sentence: the shop gets a substitute number, not your real card number. If that token is stolen from a shop, it is not the same as stealing the plastic card number. You still need the eligible card, the supported device, and a contactless terminal.",
        ["Token, not the real card number", "Eligible Ecobank Visa card", "Compatible device and terminal"],
        "Ecobank Ghana",
        "https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization",
      ),
    ],
    post: post(
      "2027-01-06-post",
      "Ghana Card vs phone payments",
      `Ghana Card is identity. It proves who you are.
Tap to pay is a card payment. It moves money from an eligible Ecobank Visa card through a token.

One does not replace the other. If a post says Ghana Card now pays in shops by itself, ask for the official notice.

Source: Ecobank Ghana FAQ
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #GhanaCard #DigitalPayments`,
      "Ecobank Ghana",
      "https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization",
    ),
  },
  {
    date: "2027-01-07",
    label: "Wed 7 Jan",
    theme: "CPI watch",
    reels: [
      reel(
        "2027-01-07-am",
        "Morning",
        "Number of the Day",
        "December inflation: I will post it only after GSS publishes it.",
        "December 2026 inflation is due in early January. The last published figure is 5.4 percent for November. If GSS has published December by the time you see this, I will put that figure on screen with the month. If it is not out, this Reel stops here. I will not guess.",
        ["Last published: 5.4% in November 2026", "December CPI: post only after GSS", "No guess"],
        "Ghana Statistical Service",
        "https://www.statsghana.gov.gh/highlights/inflation-rate",
        { waitFor: "December 2026 CPI from GSS. If it is not published, film the waiting version only." },
      ),
      reel(
        "2027-01-07-pm",
        "Evening",
        "Number of the Day",
        "Food inflation in November was 2.6%.",
        "In November 2026, overall inflation was 5.4 percent. Food inflation was 2.6 percent. Non-food inflation was 7.8 percent. If someone says prices are falling, ask which basket and which month.",
        ["Food inflation 2.6%", "Non-food inflation 7.8%", "Period: November 2026"],
        "Ghana Statistical Service",
        "https://www.statsghana.gov.gh/highlights/inflation-rate",
      ),
    ],
    post: post(
      "2027-01-07-post",
      "Unemployment is 13%. Keep the date.",
      `The latest unemployment figure on the GSS homepage on 31 December 2026 was 13.0%, from the Labour Force Survey, Q3 2025.

That is not a 2026 reading. Use it only with the Q3 2025 date attached.

Source: Ghana Statistical Service
https://statsghana.gov.gh/

#Ghana #PublicNumbers`,
      "Ghana Statistical Service",
      "https://statsghana.gov.gh/",
    ),
  },
  {
    date: "2027-01-08",
    label: "Thu 8 Jan",
    theme: "Public holiday and a false claim",
    reels: [
      reel(
        "2027-01-08-am",
        "Morning",
        "Number of the Day",
        "Today is a public holiday. Here is one number to keep.",
        "The Ministry of the Interior declared Friday 1 January and Thursday 8 January 2027 as public holidays. While offices are closed, keep one figure straight: inflation was 5.4 percent in November 2026. I will not fill a holiday with a guessed number.",
        ["8 January 2027: public holiday", "Inflation 5.4% in November 2026", "No guessed holiday figure"],
        "Ministry of the Interior holiday declaration, reported in Ghana news on 29 December 2026; GSS",
        "https://statsghana.gov.gh/highlights/inflation-rate",
      ),
      reel(
        "2027-01-08-pm",
        "Evening",
        "Check This Claim",
        "70% food insecure? GSS says 38.1%.",
        "A December claim said 70 percent of Ghanaians are food insecure. GSS shows 38.1 percent in the third quarter of 2025. Dubawa checked the 70 percent claim and rated it false. Keep the survey date on every share.",
        ["Claim: 70%", "GSS: 38.1% in Q3 2025", "Verdict: False"],
        "GSS; Dubawa Ghana, 24 December 2026",
        "https://ghana.dubawa.org/joshua-zaatos-claim-70-of-ghanaians-are-food-insecure-false/",
      ),
    ],
    post: post(
      "2027-01-08-post",
      "Holiday post: one claim, one verdict",
      `Claim: 70% of Ghanaians are food insecure.
Verdict: False.
GSS: 38.1% in Q3 2025.

Source: Dubawa Ghana
https://ghana.dubawa.org/joshua-zaatos-claim-70-of-ghanaians-are-food-insecure-false/

#Ghana #FactCheck`,
      "Dubawa Ghana",
      "https://ghana.dubawa.org/joshua-zaatos-claim-70-of-ghanaians-are-food-insecure-false/",
    ),
  },
  {
    date: "2027-01-09",
    label: "Fri 9 Jan",
    theme: "Fuel Friday",
    reels: [
      reel(
        "2027-01-09-am",
        "Morning",
        "Fuel Friday",
        "LPG floor did not move: GH¢13.07.",
        "For 1 to 15 January, the LPG floor is GH¢13.07 a kilo. That is the same as 16 to 31 December. Petrol fell to GH¢12.24. Diesel fell to GH¢15.14. If your cylinder price did not change, that can still be legal if it stays at or above the floor.",
        ["LPG GH¢13.07 / kg", "Petrol GH¢12.24 / litre", "Diesel GH¢15.14 / litre"],
        "NPA floors for 1–15 January 2027, as reported 28 December 2026",
        "https://www.myjoyonline.com/npa-reduces-price-floor-from-january-1-petrol-to-sell-at-gh%c2%a212-24-diesel-at-gh%c2%a215-14/",
      ),
      reel(
        "2027-01-09-pm",
        "Evening",
        "Check This Claim",
        "A viral photo is not a receipt.",
        "Dubawa checked a viral photo of Floyd Mayweather eating ampesi and abomu in Ghana and found it AI-generated. Before you share a photo as fact, ask who posted it first, whether the person confirmed it, and whether the hands or text break when you zoom.",
        ["Viral photo checked by Dubawa", "Verdict: False / AI-generated", "Ask for the original post"],
        "Dubawa Ghana, 9 December 2026",
        "https://ghana.dubawa.org/viral-image-of-floyd-mayweather-eating-ampesi-and-abomu-in-ghana-ai-generated/",
      ),
    ],
    post: post(
      "2027-01-09-post",
      "Fuel Friday table",
      `1–15 January 2027 floors:
Petrol GH¢12.24 / litre
Diesel GH¢15.14 / litre
LPG GH¢13.07 / kg

16–31 December 2026 floors were:
Petrol GH¢12.44
Diesel GH¢15.97
LPG GH¢13.07

A floor is not the price on the board.

#Ghana #FuelPrices`,
      "NPA, as reported 28 December 2026",
      "https://npa.gov.gh/",
    ),
  },
  {
    date: "2027-01-10",
    label: "Sat 10 Jan",
    theme: "Checks",
    reels: [
      reel(
        "2027-01-10-am",
        "Morning",
        "Check This Claim",
        "GDP did not fall to 4.8% in 2025.",
        "GSS annual growth for 2025 is 6.0 percent. Dubawa found that the 4.8 percent figure matches a 2026 target or estimate, not the 2025 result. If a post says Ghana grew 4.8 percent in 2025, that post is false.",
        ["2025 GDP growth: 6.0%", "4.8% claim: False", "Ask which year the number belongs to"],
        "GSS; Dubawa Ghana, 27 December 2026",
        "https://ghana.dubawa.org/false-ghanas-gdp-growth-did-not-fall-to-4-8-in-2025/",
      ),
      reel(
        "2027-01-10-pm",
        "Evening",
        "Number of the Day",
        "Ghana’s population figure needs a year.",
        "GSS projects Ghana’s population at 34.38 million. If a viral post quotes a population with no year, ask whether it is a census count or a projection. A number without a year is not ready to share.",
        ["34.38 million", "GSS projection", "Ask: census or projection?"],
        "Ghana Statistical Service",
        "https://statsghana.gov.gh/",
      ),
    ],
    post: post(
      "2027-01-10-post",
      "Best public-sector CEO: method before names",
      `Reasons need a sheet:
delivery against a published mandate
audit findings
service numbers the public can check
what the CEO actually controls
what is still unknown

Name, office, and one source. Comments without a source stay as nominations, not scores.

#Ghana #PublicNumbers`,
      "Ghana Receipts method",
      "https://saningore.github.io/ghana-receipts/#/score",
    ),
  },
  {
    date: "2027-01-11",
    label: "Sun 11 Jan",
    theme: "Week recap",
    reels: [
      reel(
        "2027-01-11-am",
        "Morning",
        "Number of the Day",
        "Four January numbers, with dates.",
        "Petrol floor GH¢12.24 from 1 January. NSS pay GH¢1,200 from January. Inflation 5.4 percent in November. Policy rate 11 percent on 18 November. If December inflation is now out, I will add it. If not, it stays off this list.",
        ["Petrol floor GH¢12.24", "NSS GH¢1,200", "Inflation 5.4% November 2026", "Policy rate 11%"],
        "NPA reports, NSA, GSS, Bank of Ghana",
        "https://saningore.github.io/ghana-receipts/#/numbers",
      ),
      reel(
        "2027-01-11-pm",
        "Evening",
        "Comment harvest",
        "What Ghana number should I check next?",
        "This week I am taking the next post from the comments. Send the claim, where you saw it, and the town if it is about a shop, road, or price. The best sourced question becomes the next explainer.",
        ["Send the claim", "Send where you saw it", "Send the town if it is local"],
        "Ghana Receipts desk",
        "https://saningore.github.io/ghana-receipts/#/desk",
      ),
    ],
    post: post(
      "2027-01-11-post",
      "Sunday comment harvest",
      `What Ghana number, payment change, or public claim should I check next?

Please include:
the claim
where you saw it
the town, if it is about a shop, road, or price

#Ghana #PublicNumbers`,
      "Ghana Receipts desk",
      "https://saningore.github.io/ghana-receipts/#/desk",
    ),
  },
  {
    date: "2027-01-12",
    label: "Mon 12 Jan",
    theme: "How to read a receipt",
    reels: [
      reel(
        "2027-01-12-am",
        "Morning",
        "Number of the Day",
        "A public number needs four things.",
        "Before you share a Ghana number, ask four questions. What is the figure? What is the unit? What is the date or period? Who published it? If one of those is missing, do not share it as fact.",
        ["Figure", "Unit", "Date or period", "Publisher"],
        "Ghana Receipts method",
        "https://saningore.github.io/ghana-receipts/#/method",
      ),
      reel(
        "2027-01-12-pm",
        "Evening",
        "Check This Claim",
        "Dubawa said Abu Trica was not released.",
        "Dubawa Ghana published a check titled: False, Abu Trica not released from US prison as claimed. I am not adding extra details on camera. Read the check, then decide. A headline is not the full receipt, but a published verdict is a starting source.",
        ["Dubawa verdict in the title: False", "Read the full check", "Do not add unpublished details"],
        "Dubawa Ghana",
        "https://ghana.dubawa.org/false-abu-trica-not-released-from-us-prison-as-claimed/",
      ),
    ],
    post: post(
      "2027-01-12-post",
      "Four questions before you share a number",
      `1. What is the figure?
2. What is the unit?
3. What is the date or period?
4. Who published it?

If one is missing, do not share it as fact.

#Ghana #PublicNumbers`,
      "Ghana Receipts method",
      "https://saningore.github.io/ghana-receipts/#/method",
    ),
  },
  {
    date: "2027-01-13",
    label: "Tue 13 Jan",
    theme: "Checks",
    reels: [
      reel(
        "2027-01-13-am",
        "Morning",
        "Check This Claim",
        "Lead with the verdict.",
        "When I check a claim, the verdict sits at the top: False, Misleading, or Unproven. Then the source. Then what is still unknown. I do not rate opinions. If I cannot find a primary source, the post waits.",
        ["Verdict first", "Source second", "Unknown stays unknown"],
        "Africa Check ratings; Ghana Receipts method",
        "https://africacheck.org/how-we-fact-check/how-we-rate-claims",
      ),
      reel(
        "2027-01-13-pm",
        "Evening",
        "Check This Claim",
        "Petrol at GH¢12.44 everywhere was already misleading.",
        "In late December, GH¢12.44 was the NPA petrol floor, not a uniform pump price. From 1 January the floor is GH¢12.24. If a post still says petrol is GH¢12.44 everywhere, it is out of date and it was never the board price.",
        ["Old floor: GH¢12.44", "Current floor: GH¢12.24", "Floor is not the pump price"],
        "NPA",
        "https://npa.gov.gh/",
      ),
    ],
    post: post(
      "2027-01-13-post",
      "How I rate a claim",
      `False: the public record contradicts the claim.
Misleading: part of the claim is true, but the post leaves out the date, unit, or limit.
Unproven: the key document is not public yet.

Opinions are not rated.

#Ghana #FactCheck`,
      "Ghana Receipts method",
      "https://saningore.github.io/ghana-receipts/#/checks",
    ),
  },
  {
    date: "2027-01-14",
    label: "Wed 14 Jan",
    theme: "Dashboard review",
    reels: [
      reel(
        "2027-01-14-am",
        "Morning",
        "Number of the Day",
        "On 31 December this profile had 5K followers.",
        "On 31 December 2026 this profile had 5K followers, 2K views, 85 engagement, and 67 new follows. Today I am reading Creator Dashboard again. I will say the new numbers only after I have read them. I will not estimate them.",
        ["31 Dec: 5K followers", "2K views, 85 engagement, 67 follows", "New numbers only after they are read"],
        "Creator Dashboard, 31 December 2026",
        "https://saningore.github.io/ghana-receipts/",
        { waitFor: "Read Creator Dashboard before filming the new figures.", swap: false },
      ),
      reel(
        "2027-01-14-pm",
        "Evening",
        "Number of the Day",
        "The public test is simpler than the follower count.",
        "Did the posts carry a source line? Did the comments add a fact I could check? Follower count matters. A sourced correction matters more. If a figure on this page was wrong, I will correct it the same day.",
        ["Source line on every number", "Correct the same day", "Do not invent dashboard figures"],
        "Ghana Receipts method",
        "https://saningore.github.io/ghana-receipts/#/method",
      ),
    ],
    post: post(
      "2027-01-14-post",
      "Dashboard review against the 31 December baseline",
      `On 31 December 2026 this profile had:
5K followers
2K views in 1–30 December
85 engagement
67 new follows

I will post the new dashboard numbers after I read them. I will not estimate them.

#Ghana #PublicNumbers`,
      "Creator Dashboard, 31 December 2026",
      "https://saningore.github.io/ghana-receipts/",
    ),
  },
  {
    date: "2027-01-15",
    label: "Thu 15 Jan",
    theme: "Fuel window closes",
    reels: [
      reel(
        "2027-01-15-am",
        "Morning",
        "Fuel Friday",
        "This fuel window ends today.",
        "The 1 to 15 January floors were petrol GH¢12.24, diesel GH¢15.14, and LPG GH¢13.07. The next window starts tomorrow. I will post the new floors only after NPA publishes them. Until then, these are the last confirmed floors.",
        ["Window ends 15 January", "Petrol GH¢12.24", "Next floors: wait for NPA"],
        "NPA, as reported 28 December 2026",
        "https://npa.gov.gh/",
        { waitFor: "Do not invent 16–31 January floors." },
      ),
      reel(
        "2027-01-15-pm",
        "Evening",
        "Fuel Friday",
        "If the new floors are out, here is how I will read them.",
        "When NPA publishes the next window, I will put three things on screen: the product, the floor, and the dates. I will not call a floor the pump price. If the new window is not out tonight, this Reel waits.",
        ["Product", "Floor", "Effective dates"],
        "National Petroleum Authority",
        "https://npa.gov.gh/",
        { waitFor: "16–31 January 2027 NPA floors." },
      ),
    ],
    post: post(
      "2027-01-15-post",
      "Last day of the 1–15 January fuel window",
      `Confirmed floors for 1–15 January 2027:
Petrol GH¢12.24 / litre
Diesel GH¢15.14 / litre
LPG GH¢13.07 / kg

The next window will be posted only after NPA publishes it.

#Ghana #FuelPrices`,
      "NPA",
      "https://npa.gov.gh/",
    ),
  },
  {
    date: "2027-01-16",
    label: "Fri 16 Jan",
    theme: "Fuel Friday",
    reels: [
      reel(
        "2027-01-16-am",
        "Morning",
        "Fuel Friday",
        "New fuel window: I will use only the published NPA floors.",
        "Today a new NPA window should start. If the floors are published, I will read petrol, diesel, and LPG with the dates. If they are not published, I will say so. I will not recycle last window’s numbers as if they were new.",
        ["Check NPA first", "Read product, floor, dates", "No recycled guess"],
        "National Petroleum Authority",
        "https://npa.gov.gh/",
        { waitFor: "Published NPA floors for 16–31 January 2027." },
      ),
      reel(
        "2027-01-16-pm",
        "Evening",
        "Fuel Friday",
        "Send today’s pump price, with the town.",
        "Whatever the new floor is, the board price can sit above it. Send the town, the station, and the price. I will not publish a station as cheap or expensive without a date.",
        ["Town", "Station", "Board price and date"],
        "National Petroleum Authority",
        "https://npa.gov.gh/",
      ),
    ],
    post: post(
      "2027-01-16-post",
      "Fuel Friday: floor versus board",
      `A floor is the lowest legal price.
A board price is what that station is charging today.

Send both if you can, with the town and the date.

#Ghana #FuelPrices`,
      "NPA",
      "https://npa.gov.gh/",
    ),
  },
  {
    date: "2027-01-17",
    label: "Sat 17 Jan",
    theme: "Radar day",
    reels: [
      reel(
        "2027-01-17-am",
        "Morning",
        "Number of the Day",
        "One official number, then I look at Radar.",
        "Start with one official figure that already has a source. Then open Radar. If a civic claim is moving today, the evening Reel becomes that check. If the claim has no source yet, I will say what is unknown.",
        ["Official number first", "Radar second", "No source, no verdict"],
        "Ghana Receipts Radar",
        "https://saningore.github.io/ghana-receipts/#/radar",
      ),
      reel(
        "2027-01-17-pm",
        "Evening",
        "Check This Claim",
        "Today’s trending claim, only if the source is in.",
        "If a Ghana claim is trending today, I will put the exact claim on screen, then the source, then the verdict. If I cannot find the original post or the official notice, I will not rate it.",
        ["Exact claim", "Primary source", "Verdict or wait"],
        "Ghana Receipts Radar",
        "https://saningore.github.io/ghana-receipts/#/radar",
        { waitFor: "A checkable civic claim from today’s Radar." },
      ),
    ],
    post: post(
      "2027-01-17-post",
      "Saturday rule",
      `One official number.
One trending claim, only if the source is in.
No guessed verdict.

#Ghana #PublicNumbers`,
      "Ghana Receipts Radar",
      "https://saningore.github.io/ghana-receipts/#/radar",
    ),
  },
  {
    date: "2027-01-18",
    label: "Sun 18 Jan",
    theme: "Comment harvest",
    reels: [
      reel(
        "2027-01-18-am",
        "Morning",
        "Everyday tech",
        "Tap to pay still has three limits.",
        "Eligible Ecobank Visa card. Compatible Android phone or Garmin watch. Contactless terminal in the shop. If one of those is missing, the tap fails. Tell me the shop and the town if you tried it.",
        ["Eligible card", "Supported device", "Contactless terminal"],
        "Ecobank Ghana",
        "https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization",
      ),
      reel(
        "2027-01-18-pm",
        "Evening",
        "Comment harvest",
        "The best comment this week becomes the next Reel.",
        "Send one claim you want checked. Include where you saw it. If it is about a price, include the town. I will not turn a rumour into a verdict.",
        ["One claim", "Where you saw it", "Town if it is a price"],
        "Ghana Receipts desk",
        "https://saningore.github.io/ghana-receipts/#/desk",
      ),
    ],
    post: post(
      "2027-01-18-post",
      "Sunday question",
      `Would you use tap to pay for everyday things in Ghana? Why or why not?
Name the town. If you tried a shop, name the shop.

#Ghana #DigitalPayments`,
      "Ecobank Ghana",
      "https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization",
    ),
  },
  {
    date: "2027-01-19",
    label: "Mon 19 Jan",
    theme: "NSS watch",
    reels: [
      reel(
        "2027-01-19-am",
        "Morning",
        "Number of the Day",
        "NSS pay is GH¢1,200. Has January been paid?",
        "The new National Service rate is GH¢1,200 a month from January 2027. Personnel have also reported delayed payments. A higher rate does not prove the money has arrived. If you have a payment date, send the month it covered.",
        ["Rate: GH¢1,200 from January 2027", "A rate is not a payday", "Send the month a payment covered"],
        "NSA statement via MyJoyOnline, 31 December 2026",
        "https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/",
      ),
      reel(
        "2027-01-19-pm",
        "Evening",
        "Check This Claim",
        "If a post still says NSS is GH¢750, it is mixing two figures.",
        "GH¢750 was spoken. GH¢715.57 was the written 2026 rate. GH¢1,200 is the January 2027 rate. A post that uses one of those without a date is not ready to share.",
        ["GH¢715.57 in 2026", "GH¢1,200 from January 2027", "Keep the date on the figure"],
        "NSA; JoyNews report of the Bundase speech",
        "https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/",
      ),
    ],
    post: post(
      "2027-01-19-post",
      "NSS: rate versus payment",
      `January 2027 rate: GH¢1,200 a month.
2026 rate: GH¢715.57.

If your last payment date is known, share the month it covered. I will not treat a rumour as a payday.

#Ghana #NSS #PublicNumbers`,
      "NSA via MyJoyOnline",
      "https://www.myjoyonline.com/nsa-thanks-mahama-for-increasing-national-service-allowance-to-gh%C2%A21200/",
    ),
  },
  {
    date: "2027-01-20",
    label: "Tue 20 Jan",
    theme: "Expressway follow-up",
    reels: [
      reel(
        "2027-01-20-am",
        "Morning",
        "Check This Claim",
        "Has the signed expressway price been published yet?",
        "On 31 December the public had the length, 198.7 kilometres, and the engineer’s estimate, 2.98 billion dollars. If the signed price, contractor, or timeline is now public, I will put the document on screen. If it is still unpublished, the claim stays unproven.",
        ["Look for the signed price", "Look for the contractor", "Look for the timeline"],
        "GhanaWeb and MyJoyOnline, 31 December 2026",
        "https://www.ghanaweb.com/GhanaHomePage/NewsArchive/Accra-Kumasi-Expressway-contract-signed-Agbodza-2068248",
        { waitFor: "Any newly published contract document. If none, keep the 31 December unknowns." },
      ),
      reel(
        "2027-01-20-pm",
        "Evening",
        "Number of the Day",
        "198.7 km is the length. Cost per km needs the signed price.",
        "Using the engineer’s estimate, 2.98 billion dollars over 198.7 kilometres is about 15 million dollars a kilometre. That calculation uses the estimate. If the signed price is different, the cost per kilometre changes. I will not pretend the estimate is the contract.",
        ["198.7 km", "Estimate: about US$15.0 million per km", "Signed price still needed for the real cost"],
        "Ghana Receipts expressway receipt",
        "https://saningore.github.io/ghana-receipts/#/tech",
      ),
    ],
    post: post(
      "2027-01-20-post",
      "Expressway follow-up",
      `If the signed contract price is published, I will update the post the same day.
Until then, US$2.98 billion stays an engineer’s estimate.

#Ghana #AccraKumasi #PublicNumbers`,
      "Ghana Receipts",
      "https://saningore.github.io/ghana-receipts/#/tech",
    ),
  },
  {
    date: "2027-01-21",
    label: "Wed 21 Jan",
    theme: "GDP and ICT",
    reels: [
      reel(
        "2027-01-21-am",
        "Morning",
        "Number of the Day",
        "ICT grew 20.9% in Q3. That is one driver, not the whole economy.",
        "GSS said Q3 2026 GDP grew 6.9 percent. Non-oil GDP grew 6.3 percent. Services grew 9 percent. ICT grew 20.9 percent and was the largest single driver. One fast sector is not the same as every sector.",
        ["GDP 6.9% in Q3 2026", "ICT 20.9%", "Services 9%"],
        "Ghana Statistical Service",
        "https://statsghana.gov.gh/highlights/gdp-performance",
      ),
      reel(
        "2027-01-21-pm",
        "Evening",
        "Number of the Day",
        "Q3 GDP is provisional.",
        "The 6.9 percent figure was released on 9 December 2026 and marked provisional. The next quarterly GDP release is scheduled for 10 March 2027. Provisional means the figure can still be revised.",
        ["Released 9 December 2026", "Provisional", "Next quarterly release: 10 March 2027"],
        "Ghana Statistical Service",
        "https://statsghana.gov.gh/highlights/gdp-performance",
      ),
    ],
    post: post(
      "2027-01-21-post",
      "Q3 GDP, with the labels",
      `6.9% year-on-year, Q3 2026, provisional.
Non-oil: 6.3%.
Services: 9%.
ICT: 20.9%.

Source: GSS, released 9 December 2026
https://statsghana.gov.gh/highlights/gdp-performance

#Ghana #PublicNumbers`,
      "Ghana Statistical Service",
      "https://statsghana.gov.gh/highlights/gdp-performance",
    ),
  },
  {
    date: "2027-01-22",
    label: "Thu 22 Jan",
    theme: "Policy rate watch",
    reels: [
      reel(
        "2027-01-22-am",
        "Morning",
        "Number of the Day",
        "January MPC: I will not forecast the rate.",
        "The last published policy rate is 11 percent, from 18 November 2026. The next decision is due in January. I will not tell you what the Bank will do. When the statement is out, I will read the new rate, the old rate, and the date.",
        ["Current published rate: 11%", "No forecast", "Wait for the MPC statement"],
        "Bank of Ghana",
        "https://www.bog.gov.gh/",
        { waitFor: "January 2027 MPC statement, if published." },
      ),
      reel(
        "2027-01-22-pm",
        "Evening",
        "Check This Claim",
        "A poll without sample size is not a receipt.",
        "If a post quotes a poll, ask four things: who ran it, when, how many people, and the margin of error. If those are missing, I will not treat the poll as a public number.",
        ["Who", "When", "Sample size", "Margin of error"],
        "Global InfoAnalytics method note; Ghana Receipts method",
        "https://saningore.github.io/ghana-receipts/#/method",
      ),
    ],
    post: post(
      "2027-01-22-post",
      "How to read a poll",
      `A poll needs:
who ran it
the dates
the sample size
the margin of error

If those are missing, it is not a receipt.

#Ghana #PublicNumbers`,
      "Ghana Receipts method",
      "https://saningore.github.io/ghana-receipts/#/method",
    ),
  },
  {
    date: "2027-01-23",
    label: "Fri 23 Jan",
    theme: "Fuel Friday",
    reels: [
      reel(
        "2027-01-23-am",
        "Morning",
        "Fuel Friday",
        "This week’s floors, only from the current NPA window.",
        "I will read the current NPA window from the NPA site or the published notice. Product, floor, dates. If I cannot open the current window, I will not reuse an old graphic.",
        ["Open the current window", "Product, floor, dates", "No old graphic"],
        "National Petroleum Authority",
        "https://npa.gov.gh/",
        { waitFor: "Current NPA window on the day of filming." },
      ),
      reel(
        "2027-01-23-pm",
        "Evening",
        "Fuel Friday",
        "Missing fuel windows stay blank.",
        "I keep each fuel window separate. If a historical window is missing, I leave it blank. I do not fill a missing floor with a guess. That is how a fuel tracker stays honest.",
        ["Each window separate", "Missing stays blank", "No estimated floor"],
        "Ghana Receipts fuel tracker",
        "https://saningore.github.io/ghana-receipts/#/fuel",
      ),
    ],
    post: post(
      "2027-01-23-post",
      "Fuel Friday rule",
      `Keep each NPA window separate.
Never fill a missing floor with a guess.
Separate the floor from the pump price.

#Ghana #FuelPrices`,
      "NPA",
      "https://npa.gov.gh/",
    ),
  },
  {
    date: "2027-01-24",
    label: "Sat 24 Jan",
    theme: "Radar day",
    reels: [
      reel(
        "2027-01-24-am",
        "Morning",
        "Check This Claim",
        "If it is trending, I still need the original claim.",
        "A trending topic is not a claim. Kumasi Expressway can trend without a new number. I will pick the exact sentence people are sharing, then look for the document. No sentence, no check.",
        ["Trend is not a claim", "Find the exact sentence", "Then find the document"],
        "Ghana Receipts Radar",
        "https://saningore.github.io/ghana-receipts/#/radar",
      ),
      reel(
        "2027-01-24-pm",
        "Evening",
        "Check This Claim",
        "Today’s Radar check, or a waiting card.",
        "If today’s civic claim has a source, this is the check. If it does not, I will say the claim is on the desk and the receipt is missing. I will not fill the gap with a guess.",
        ["Source in: check", "Source missing: wait", "No guess"],
        "Ghana Receipts Radar",
        "https://saningore.github.io/ghana-receipts/#/radar",
        { waitFor: "Today’s civic claim and its primary source." },
      ),
    ],
    post: post(
      "2027-01-24-post",
      "Trend versus claim",
      `A trend tells you what people are saying.
A claim is the sentence that can be checked.
A receipt is the document behind that sentence.

#Ghana #FactCheck`,
      "Ghana Receipts Radar",
      "https://saningore.github.io/ghana-receipts/#/radar",
    ),
  },
  {
    date: "2027-01-25",
    label: "Sun 25 Jan",
    theme: "Week recap",
    reels: [
      reel(
        "2027-01-25-am",
        "Morning",
        "Number of the Day",
        "What changed this month, and what did not.",
        "NSS pay moved to GH¢1,200. The 1 January petrol floor moved to GH¢12.24. Inflation stays at the last published month until GSS updates it. The policy rate stays at the last MPC until the Bank updates it. I only move a number when the publisher moves it.",
        ["NSS and fuel floors moved", "Inflation and policy rate wait for the publisher", "No silent updates"],
        "NSA, NPA, GSS, Bank of Ghana",
        "https://saningore.github.io/ghana-receipts/#/numbers",
      ),
      reel(
        "2027-01-25-pm",
        "Evening",
        "Comment harvest",
        "Send the correction if I got a figure wrong.",
        "If a figure on this profile is wrong, send the source. I will correct the post and the site the same day. A receipts page that cannot correct itself is just another rumour page.",
        ["Send the source", "Correction the same day", "Site and Facebook together"],
        "Ghana Receipts method",
        "https://saningore.github.io/ghana-receipts/#/method",
      ),
    ],
    post: post(
      "2027-01-25-post",
      "Correction rule",
      `If a figure is wrong, the card and the Facebook comment are updated the same day.
A cell stays empty when the source is missing.

#Ghana #PublicNumbers`,
      "Ghana Receipts method",
      "https://saningore.github.io/ghana-receipts/#/method",
    ),
  },
  {
    date: "2027-01-26",
    label: "Mon 26 Jan",
    theme: "Everyday tech",
    reels: [
      reel(
        "2027-01-26-am",
        "Morning",
        "Everyday tech",
        "If the phone is lost, the digital card can be suspended.",
        "Ecobank says that if the phone or watch is lost, the digital card can be suspended without affecting the physical card. That is useful. It is not the same as saying every shop can take the tap. The terminal still has to support contactless.",
        ["Lost device: digital card can be suspended", "Physical card can stay active", "Shop still needs contactless"],
        "Ecobank Ghana",
        "https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization",
      ),
      reel(
        "2027-01-26-pm",
        "Evening",
        "Everyday tech",
        "No extra fee beyond normal card charges.",
        "Ecobank’s FAQ says tap to pay has no extra fee beyond normal card charges. If a shop adds a mystery fee for tapping, ask for the written charge. I will not publish a fee without a source.",
        ["No extra fee beyond normal card charges", "Ask for a written shop fee", "No source, no fee claim"],
        "Ecobank Ghana FAQ",
        "https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization",
      ),
    ],
    post: post(
      "2027-01-26-post",
      "Tap to pay limits, again",
      `Eligible Ecobank Visa card
Compatible Android or Garmin
Contactless terminal
Token, not the real card number

Source: Ecobank Ghana
https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization

#Ghana #DigitalPayments`,
      "Ecobank Ghana",
      "https://www.ecobank.com/gh/personal-banking/products-services/cards/card-tokenization",
    ),
  },
  {
    date: "2027-01-27",
    label: "Tue 27 Jan",
    theme: "Checks",
    reels: [
      reel(
        "2027-01-27-am",
        "Morning",
        "Check This Claim",
        "Inflation was not 3.6% in 2025.",
        "Dubawa checked Gideon Boako’s claim that inflation was 3.6 percent in 2025 and rated it false. I will not rebuild the whole check on camera. Read Dubawa, then share the verdict with the link.",
        ["Claim checked by Dubawa", "Verdict: False", "Share the check, not a cropped line"],
        "Dubawa Ghana",
        "https://ghana.dubawa.org/gideon-boakos-claim-inflation-was-3-6-in-2025-false/",
      ),
      reel(
        "2027-01-27-pm",
        "Evening",
        "Check This Claim",
        "Cocoa output: read the Dubawa check before you share the low.",
        "Dubawa published a check saying Ghana’s 2023/2024 cocoa output was not the country’s all-time low as claimed. If you see the all-time-low line, open the check. Do not share the claim without the verdict.",
        ["Dubawa published the check", "Read it before sharing", "A claim is not a receipt"],
        "Dubawa Ghana",
        "https://ghana.dubawa.org/ghanas-2023-2024-cocoa-output-not-the-countrys-all-time-low-as-claimed/",
      ),
    ],
    post: post(
      "2027-01-27-post",
      "Two Dubawa checks worth keeping",
      `Inflation was 3.6% in 2025: False. Dubawa.
2023/2024 cocoa output as all-time low: not as claimed. Dubawa.

https://ghana.dubawa.org/gideon-boakos-claim-inflation-was-3-6-in-2025-false/
https://ghana.dubawa.org/ghanas-2023-2024-cocoa-output-not-the-countrys-all-time-low-as-claimed/

#Ghana #FactCheck`,
      "Dubawa Ghana",
      "https://ghana.dubawa.org/",
    ),
  },
  {
    date: "2027-01-28",
    label: "Wed 28 Jan",
    theme: "MPC watch",
    reels: [
      reel(
        "2027-01-28-am",
        "Morning",
        "Number of the Day",
        "If the MPC statement is out, I will read three lines.",
        "If Bank of Ghana has published the January decision, I will read the new policy rate, the previous rate, and the decision date. If it is not out, the last confirmed rate remains 11 percent from 18 November 2026.",
        ["New rate", "Previous rate", "Decision date"],
        "Bank of Ghana",
        "https://www.bog.gov.gh/",
        { waitFor: "January 2027 MPC statement, if published." },
      ),
      reel(
        "2027-01-28-pm",
        "Evening",
        "Number of the Day",
        "A rate cut is not the same as cheaper loans tomorrow.",
        "When the policy rate moves, market rates do not always move the same day. In November the Bank said market rates had already moved below the old 14 percent rate. I will not promise cheaper loans from a headline.",
        ["Policy rate is not a shop loan rate", "Market rates can move first", "No promise from a headline"],
        "Bank of Ghana MPC statement, November 2026",
        "https://www.bog.gov.gh/wp-content/uploads/2026/12/MPC-Decision-Statement-November-2026-101226.pdf",
      ),
    ],
    post: post(
      "2027-01-28-post",
      "Policy rate versus loan rate",
      `The policy rate is Bank of Ghana’s rate.
A shop loan or a treasury bill can sit somewhere else.
I will not treat one as the other.

#Ghana #PublicNumbers`,
      "Bank of Ghana",
      "https://www.bog.gov.gh/",
    ),
  },
  {
    date: "2027-01-29",
    label: "Thu 29 Jan",
    theme: "Radar day",
    reels: [
      reel(
        "2027-01-29-am",
        "Morning",
        "Number of the Day",
        "One number from the official shelf.",
        "Pick one figure from GSS, NPA, BoG, or NSA. Put the date on screen. Then stop. A short sourced Reel is more useful than a long unsourced one.",
        ["One figure", "One date", "One publisher"],
        "Ghana Receipts numbers",
        "https://saningore.github.io/ghana-receipts/#/numbers",
      ),
      reel(
        "2027-01-29-pm",
        "Evening",
        "Check This Claim",
        "If Radar is loud today, this Reel becomes that check.",
        "Open Radar. If a civic claim is moving, replace this script with the exact claim, the source, and the verdict. If nothing is checkable, say so and do not force a post.",
        ["Open Radar", "Replace if checkable", "Do not force a weak post"],
        "Ghana Receipts Radar",
        "https://saningore.github.io/ghana-receipts/#/radar",
        { waitFor: "Today’s Radar." },
      ),
    ],
    post: post(
      "2027-01-29-post",
      "Short sourced post",
      `One figure.
One date.
One source.

That is enough for today.

#Ghana #PublicNumbers`,
      "Ghana Receipts",
      "https://saningore.github.io/ghana-receipts/#/numbers",
    ),
  },
  {
    date: "2027-01-30",
    label: "Fri 30 Jan",
    theme: "Fuel Friday",
    reels: [
      reel(
        "2027-01-30-am",
        "Morning",
        "Fuel Friday",
        "Fuel Friday: current window only.",
        "I will open the current NPA window and read the three floors with the dates. Then I will ask what your station charged. Floor first. Board second.",
        ["Current window", "Three floors", "Ask for the board price"],
        "National Petroleum Authority",
        "https://npa.gov.gh/",
        { waitFor: "Current NPA window on 30 January 2027." },
      ),
      reel(
        "2027-01-30-pm",
        "Evening",
        "Fuel Friday",
        "Tomorrow I will read the month, not a guessed follower target.",
        "January is almost over. Tomorrow I will read Creator Dashboard. I will not announce a follower number I have not read. Growth without a source is the same problem as a fake inflation figure.",
        ["Read the dashboard first", "No guessed follower count", "Same rule as every other number"],
        "Creator Dashboard",
        "https://saningore.github.io/ghana-receipts/#/desk",
        { swap: false },
      ),
    ],
    post: post(
      "2027-01-30-post",
      "Fuel Friday close",
      `Floor first.
Board price second.
Date on both.

#Ghana #FuelPrices`,
      "NPA",
      "https://npa.gov.gh/",
    ),
  },
  {
    date: "2027-01-31",
    label: "Sat 31 Jan",
    theme: "Month review",
    reels: [
      reel(
        "2027-01-31-am",
        "Morning",
        "Number of the Day",
        "January review: I will read the dashboard, then speak.",
        "On 31 December this profile had 5K followers. Today I am reading the January numbers. I will say followers, views, engagement, and follows only after I have them. A target is not a result.",
        ["31 Dec baseline: 5K followers", "Read January dashboard first", "A target is not a result"],
        "Creator Dashboard",
        "https://saningore.github.io/ghana-receipts/#/desk",
        { waitFor: "Read Creator Dashboard before filming the January figures.", swap: false },
      ),
      reel(
        "2027-01-31-pm",
        "Evening",
        "Number of the Day",
        "The month’s test: did the posts carry a receipt?",
        "Did each public number have a source, a date, and a unit? Did I correct mistakes the same day? Did I refuse to guess unpublished figures? That is the January test. February starts with the same rule.",
        ["Source, date, unit", "Correct the same day", "No guessed figures"],
        "Ghana Receipts method",
        "https://saningore.github.io/ghana-receipts/#/method",
      ),
    ],
    post: post(
      "2027-01-31-post",
      "January review",
      `I will post the January dashboard numbers after I read them.
The public test is simpler: did the posts carry a source line, and did the comments add a fact I could check?

#Ghana #PublicNumbers`,
      "Creator Dashboard",
      "https://saningore.github.io/ghana-receipts/#/desk",
    ),
  },
];

export function januaryItems() {
  return JANUARY.flatMap((day) => [
    ...day.reels.map((item) => ({ ...item, date: day.date, label: day.label, kind: "reel" })),
    { ...day.post, date: day.date, label: day.label, kind: "post", slot: "Text post", series: "Saveable post" },
  ]);
}
