import "./styles.css";
import {
  BONGO_RANK,
  CHECKS,
  DESK_STEPS,
  EXPRESSWAY,
  FUEL,
  LEARNINGS,
  NUMBERS,
  POSTS,
  SCORE_CRITERIA,
  SITE,
  SOURCES,
  TAP_TO_PAY,
} from "./data.js";
import { JANUARY, JANUARY_RULES, januaryItems } from "./january.js";

const ROUTES = [
  ["home", "Home"],
  ["january", "January"],
  ["radar", "Radar"],
  ["numbers", "Numbers"],
  ["fuel", "Fuel"],
  ["score", "Score sheet"],
  ["checks", "Checks"],
  ["tech", "Tap to pay"],
  ["posts", "Drafts"],
  ["studio", "Graphic"],
  ["desk", "Desk"],
  ["method", "Method"],
];

const app = document.querySelector("#app");
const storeKey = "ghana-receipts-desk-v1";
let feed = {
  ingestedAtLabel: "Waiting for the first ingest",
  sources: {},
  drafts: [],
};

async function loadFeed() {
  try {
    const response = await fetch("./data/feed.json", { cache: "no-store" });
    if (response.ok) feed = await response.json();
  } catch {
    feed = feed;
  }
}

function allPosts() {
  const saved = loadDesk();
  const manual = saved.manualDrafts || [];
  const live = (feed.drafts || []).map((draft) => ({
    ...draft,
    day: draft.day || feed.ingestedAtLabel,
  }));
  return [...manual, ...live, ...POSTS];
}

function loadDesk() {
  try {
    return JSON.parse(localStorage.getItem(storeKey)) || {};
  } catch {
    return {};
  }
}

function saveDesk(data) {
  localStorage.setItem(storeKey, JSON.stringify(data));
}

function route() {
  const hash = location.hash.replace("#/", "") || "home";
  return ROUTES.some(([id]) => id === hash) ? hash : "home";
}

function money(n) {
  return `GH¢${n.toFixed(2)}`;
}

function pill(verdict) {
  const key = verdict.toLowerCase();
  return `<span class="pill ${key}">${verdict}</span>`;
}

function sourceLine(label, url) {
  return `<p class="meta">Source: <a href="${url}" target="_blank" rel="noreferrer">${label}</a></p>`;
}

function layout(body) {
  const current = route();
  app.innerHTML = `
    <div class="shell">
      <header class="top">
        <div class="top-row">
          <a class="brand" href="#/home">
            <strong>${SITE.name}</strong>
            <span>${SITE.author}</span>
          </a>
          <div class="updated">Last ingest ${feed.ingestedAtLabel || SITE.updated}</div>
        </div>
        <nav>
          ${ROUTES.map(([id, label]) => `<a href="#/${id}" class="${id === current ? "active" : ""}">${label}</a>`).join("")}
        </nav>
      </header>
      <main>${body}</main>
    </div>
  `;
}

function home() {
  const lead = NUMBERS.slice(0, 4);
  const liveDrafts = allPosts().filter((post) => post.status === "needs-check").slice(0, 3);
  const preview = liveDrafts.length ? liveDrafts : POSTS.slice(0, 3);
  return `
    <p class="kicker">Personal profile · public numbers</p>
    <h1>Ghana, with the receipt attached.</h1>
    <p class="lede">${SITE.promise} The Facebook name stays <strong>${SITE.facebookName}</strong>. This site is the public notebook behind the posts.</p>
    <div class="grid grid-4">
      ${lead.map((item) => `
        <article class="card stat">
          <div class="value">${item.value}</div>
          <div class="label">${item.label}</div>
          <p class="meta">${item.asOf}</p>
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
          <a class="btn ghost" href="${SITE.facebookUrl}" target="_blank" rel="noreferrer">Facebook profile</a>
        </div>
      </article>
      <article class="card">
        <h2>31 December baseline</h2>
        <p>Followers ${SITE.baseline.followers}. Views ${SITE.baseline.views}. Engagement ${SITE.baseline.engagement}. New follows ${SITE.baseline.follows}.</p>
        <p class="meta">Creator Dashboard, 1–30 December 2026. The 14 January review compares against these four numbers. Daily drafts continue after that review.</p>
      </article>
    </div>
    <h2 style="margin-top:1.4rem">On the desk now</h2>
    <div class="grid grid-3">
      ${preview.map((post) => `
        <article class="card">
          <span class="pill gold">${post.day}</span>
          <h3 style="margin-top:0.5rem">${escapeHtml(post.title)}</h3>
          <p class="meta">${escapeHtml(post.pillar)}</p>
          <a href="#/posts">Copy the caption</a>
        </article>
      `).join("")}
    </div>
  `;
}

function todayIso() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function january() {
  const saved = loadDesk();
  const posted = saved.januaryPosted || {};
  const items = januaryItems();
  const done = items.filter((item) => posted[item.id]).length;
  const today = todayIso();
  const focus = JANUARY.find((day) => day.date === today) || JANUARY[0];
  return `
    <p class="kicker">January 2027 timetable</p>
    <h1>Two Reels a day. You still press Publish.</h1>
    <p>Film yourself. Copy the hook, the spoken script, and the caption. If Radar has a checkable civic claim, replace the evening Reel. I cannot log into Facebook or post for you.</p>
    <p class="note" id="january-count">${done} of ${items.length} January items marked posted. Target for the month is a working daily habit. 20,000 followers is a later result, not a January promise.</p>
    <article class="card" style="margin-top:1rem">
      <h2>Rules</h2>
      <ul>${JANUARY_RULES.map((rule) => `<li>${rule}</li>`).join("")}</ul>
    </article>
    <div class="day-jump">
      ${JANUARY.map((day) => `<button type="button" class="ghost ${day.date === focus.date ? "active" : ""}" data-jan-jump="${day.date}">${day.label.replace(/^[A-Za-z]+ /, "")}</button>`).join("")}
    </div>
    <h2 style="margin-top:1.2rem">${focus.date === today ? "Today" : "Start here"} · ${focus.label}</h2>
    <p class="meta">${focus.theme}</p>
    ${JANUARY.map((day) => januaryDay(day, posted, day.date === focus.date)).join("")}
  `;
}

function januaryDay(day, posted, open) {
  return `
    <section class="card january-day ${open ? "today" : ""}" id="jan-${day.date}">
      <h2>${day.label}</h2>
      <p class="meta">${day.theme}</p>
      ${day.reels.map((item) => januaryCard(item, posted)).join("")}
      ${januaryCard({ ...day.post, slot: "Text post", series: "Saveable post", hook: day.post.title, say: "", facts: [], waitFor: "", swap: false, duration: "" }, posted)}
    </section>
  `;
}

function januaryCard(item, posted) {
  return `
    <article class="reel-card">
      <span class="pill gold">${escapeHtml(item.slot)}</span>
      <span class="pill">${escapeHtml(item.series)}</span>
      ${posted[item.id] ? `<span class="pill ok">Posted</span>` : ""}
      <h3>${escapeHtml(item.hook)}</h3>
      ${item.duration ? `<p class="meta">${item.duration}. Film your face. Put the number on screen.</p>` : ""}
      ${item.waitFor ? `<p class="note">Wait for: ${escapeHtml(item.waitFor)}</p>` : ""}
      ${item.swap ? `<p class="meta">Radar swap: if a civic claim is moving, replace this evening Reel.</p>` : ""}
      ${item.say ? `<p><strong>Say this</strong></p><div class="caption">${escapeHtml(item.say)}</div>` : ""}
      <p><strong>Caption</strong></p>
      <div class="caption">${escapeHtml(item.caption)}</div>
      <p class="meta">First comment: ${escapeHtml(item.firstComment)}</p>
      <label class="check">
        <input type="checkbox" data-jan-posted="${item.id}" ${posted[item.id] ? "checked" : ""} />
        <span>Mark posted</span>
      </label>
      <div class="actions">
        ${item.say ? `<button data-jan-copy="${item.id}" data-jan-field="say">Copy script</button>` : ""}
        <button class="ghost" data-jan-copy="${item.id}" data-jan-field="caption">Copy caption</button>
        <button class="ghost" data-jan-copy="${item.id}" data-jan-field="hook">Copy hook</button>
      </div>
    </article>
  `;
}

function radar() {
  const sources = feed.sources || {};
  const gss = sources.gss?.data || {};
  const npa = sources.npa?.data || {};
  const trends = sources.trends?.data || [];
  const news = sources.news?.data || [];
  const dubawa = sources.dubawa?.data || [];
  return `
    <p class="kicker">Daily ingest</p>
    <h1>What Ghana is talking about today.</h1>
    <p>The ingest runs every morning and can run again when a trending issue appears. A draft waits here until you check the source, date, and unit.</p>
    <p class="note">Last ingest: ${escapeHtml(feed.ingestedAtLabel || "not yet")}. ${escapeHtml(feed.note || "")}</p>
    <div class="grid grid-2" style="margin-top:1rem">
      <article class="card">
        <h2>Official snapshot</h2>
        <p><strong>Inflation</strong> ${escapeHtml(gss.inflation || "—")} · ${escapeHtml(gss.inflationPeriod || "period missing")}</p>
        <p><strong>GDP</strong> ${escapeHtml(gss.gdpQuarterly || "—")} · ${escapeHtml(gss.gdpQuarter || "quarter missing")}</p>
        <p><strong>NPA petrol floor</strong> ${npa.petrol ? `GH¢${npa.petrol}` : "—"} · diesel ${npa.diesel ? `GH¢${npa.diesel}` : "—"} · LPG ${npa.lpg ? `GH¢${npa.lpg}` : "—"}</p>
        <p class="meta">${escapeHtml(npa.window || "NPA window not parsed")}</p>
        ${sourceLine("GSS", gss.source || "https://statsghana.gov.gh/")}
        ${sourceLine("NPA", npa.source || "https://npa.gov.gh/")}
      </article>
      <article class="card">
        <h2>Source status</h2>
        ${Object.values(sources).map((item) => `
          <p class="${item.ok ? "source-ok" : "source-bad"}">${escapeHtml(item.label || "Source")}: ${item.ok ? "fetched" : escapeHtml(item.error || "failed")}</p>
        `).join("") || "<p class='meta'>No ingest file yet.</p>"}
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
          ${trends.map((item) => `
            <div class="trend-row ${item.civic ? "civic" : ""}">
              <span>${item.rank}. ${escapeHtml(item.topic)}</span>
              <span class="meta">${item.civic ? "Civic" : "Watch"}</span>
            </div>
          `).join("") || "<p class='meta'>No trends parsed.</p>"}
        </div>
        ${sourceLine("trends24 Ghana", "https://trends24.in/ghana/")}
      </article>
      <article class="card">
        <h2>Dubawa and news</h2>
          ${dubawa.slice(0, 6).map((item) => `<p><a href="${escapeAttr(item.url)}" target="_blank" rel="noreferrer">${escapeHtml(item.title)}</a></p>`).join("")}
        <h3>Headlines</h3>
        ${news.slice(0, 6).map((item) => `<p><a href="${escapeAttr(item.url)}" target="_blank" rel="noreferrer">${escapeHtml(item.title)}</a></p>`).join("")}
      </article>
    </div>
  `;
}

function numbers() {
  return `
    <p class="kicker">Ghana by the numbers</p>
    <h1>One figure, one date, one source.</h1>
    <p>A number without a period stays off the page. This follows the GSS glance board and the StatsGH habit of showing the next release.</p>
    <div class="grid grid-2">
      ${NUMBERS.map((item) => `
        <article class="card">
          <div class="stat"><div class="value">${item.value}</div><div class="label">${item.label} · ${item.unit}</div></div>
          <p><strong>${item.change}</strong></p>
          <p>${item.meaning}</p>
          <p class="meta">Next: ${item.next}</p>
          ${sourceLine(item.source, item.sourceUrl)}
        </article>
      `).join("")}
    </div>
  `;
}

function fuel() {
  const max = 18;
  return `
    <p class="kicker">Fuel tracker</p>
    <h1>The floor is not the pump price.</h1>
    <p>${FUEL.note}</p>
    <div class="grid grid-2">
      <article class="card">
        <h2>Now · ${FUEL.currentWindow}</h2>
        ${FUEL.current.map((row) => `<p><strong>${row.product}</strong> ${money(row.floor)} per ${row.unit}</p>`).join("")}
        ${sourceLine(FUEL.source, FUEL.sourceUrl)}
      </article>
      <article class="card">
        <h2>From 1 January · ${FUEL.nextWindow}</h2>
        ${FUEL.next.map((row) => `<p><strong>${row.product}</strong> ${money(row.floor)} per ${row.unit}</p>`).join("")}
        ${sourceLine(FUEL.nextSource, FUEL.nextSourceUrl)}
      </article>
    </div>
    <article class="card" style="margin-top:1rem">
      <h2>Petrol floor, recent windows</h2>
      <div class="bars">
        ${FUEL.history.map((row) => `
          <div class="bar-row">
            <span>${row.window}</span>
            <div class="track"><div class="fill" style="width:${(row.petrol / max) * 100}%"></div></div>
            <strong>${money(row.petrol)}</strong>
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
          ${FUEL.history.map((row) => `<tr><td>${row.window}</td><td>${money(row.petrol)} / litre</td><td>${money(row.diesel)} / litre</td><td>${money(row.lpg)} / kg</td></tr>`).join("")}
        </tbody>
      </table>
    </article>
  `;
}

function score() {
  return `
    <p class="kicker">Scoring sheet</p>
    <h1>Criteria first. Rank second.</h1>
    <p>Bongo Ideas published a top 10 on 31 December 2026. The post did not publish criteria. This page keeps the list and withholds a score until each cell has a source.</p>
    <div class="grid grid-2">
      ${SCORE_CRITERIA.map((item, index) => `
        <article class="card">
          <span class="pill gold">${index + 1}</span>
          <h3>${item.name}</h3>
          <p>${item.question}</p>
        </article>
      `).join("")}
    </div>
    <article class="card" style="margin-top:1rem">
      <h2>Bongo’s 31 December list</h2>
      <p class="meta">Recorded from the public post. No score is added here.</p>
      <table>
        <thead><tr><th>Rank</th><th>Minister</th><th>Office</th><th>Receipt status</th></tr></thead>
        <tbody>
          ${BONGO_RANK.map((row) => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td><td>Waiting for six criteria</td></tr>`).join("")}
        </tbody>
      </table>
    </article>
    <article class="card" style="margin-top:1rem">
      <h2>Public-sector CEO question</h2>
      <p>Manasseh Azure Awuni asked who stood out in 2026 and asked for reasons. Nominations stay nominations until a public document is attached.</p>
    </article>
  `;
}

function checks() {
  return `
    <p class="kicker">Claim checks</p>
    <h1>The verdict sits at the top.</h1>
    <p>One claim per card. Ratings follow Africa Check and GhanaFact: False, Misleading, Unproven. Opinions are not rated.</p>
    <div class="grid">
      ${CHECKS.map((item) => `
        <article class="card">
          ${pill(item.verdict)}
          <h2 style="margin-top:0.55rem">${item.claim}</h2>
          <p>${item.summary}</p>
          ${sourceLine(item.source, item.sourceUrl)}
        </article>
      `).join("")}
    </div>
  `;
}

function tech() {
  return `
    <p class="kicker">Everyday tech</p>
    <h1>Ecobank tap to pay, with the limits.</h1>
    <p>Launched ${TAP_TO_PAY.launched} by ${TAP_TO_PAY.partners}.</p>
    <div class="grid grid-2">
      <article class="card">
        <h2>What it does</h2>
        <ul>
          ${TAP_TO_PAY.facts.map((fact) => `<li>${fact}</li>`).join("")}
        </ul>
        ${sourceLine(TAP_TO_PAY.source, TAP_TO_PAY.sourceUrl)}
      </article>
      <article class="card">
        <h2>Expressway receipt</h2>
        <p><strong>${EXPRESSWAY.lengthKm} km</strong> · engineer’s estimate <strong>US$${EXPRESSWAY.estimateUsdBn} billion</strong> · about <strong>US$${EXPRESSWAY.costPerKmUsdM.toFixed(1)} million per km</strong>.</p>
        <p>${EXPRESSWAY.route}. Design travel time: ${EXPRESSWAY.travelTime}.</p>
        <ul>${EXPRESSWAY.unknown.map((item) => `<li>${item}</li>`).join("")}</ul>
        ${EXPRESSWAY.sources.map((item) => sourceLine(item.label, item.url)).join("")}
      </article>
    </div>
  `;
}

function posts() {
  const queue = allPosts();
  return `
    <p class="kicker">Ready for your profile</p>
    <h1>Daily drafts. You still press Publish.</h1>
    <p class="note">Meta does not let an app post to a personal profile, including professional mode. Copy the caption, check it, then post it yourself on ${SITE.facebookName}. Live drafts sit above the 14-day starter pack.</p>
    <div class="grid" style="margin-top:1rem">
      ${queue.map((post, index) => `
        <article class="card" id="post-${index}">
          <span class="pill gold">${escapeHtml(post.day)}</span>
          <span class="pill">${escapeHtml(post.pillar)}</span>
          ${post.status === "needs-check" ? `<span class="pill unproven">Needs check</span>` : ""}
          <h2>${escapeHtml(post.title)}</h2>
          <div class="caption" id="caption-${index}">${escapeHtml(post.caption)}</div>
          <p class="meta">First comment: ${escapeHtml(post.firstComment)}</p>
          <div class="actions">
            <button data-copy="${index}">Copy caption</button>
            <button class="ghost" data-graphic="${index}">Open graphic</button>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function studio() {
  const queue = allPosts();
  const preset = queue[Number(sessionStorage.getItem("graphic-index") || 0)] || queue[0];
  const facts = preset.facts || preset.caption.split("\n").filter(Boolean).slice(0, 3);
  return `
    <p class="kicker">Graphic studio</p>
    <h1>Title, three facts, source, name.</h1>
    <div class="studio-wrap">
      <form class="card" id="graphic-form">
        <label>Title<input id="g-title" value="${escapeAttr(preset.title)}" /></label>
        <label>Fact 1<input id="g-1" value="${escapeAttr(facts[0] || "")}" /></label>
        <label>Fact 2<input id="g-2" value="${escapeAttr(facts[1] || "")}" /></label>
        <label>Fact 3<input id="g-3" value="${escapeAttr(facts[2] || "")}" /></label>
        <label>Source<input id="g-source" value="${escapeAttr(preset.source || "Source on the post")}" /></label>
        <div class="actions" style="margin-top:0.7rem">
          <button type="button" id="draw">Draw</button>
          <button type="button" class="ghost" id="download">Download PNG</button>
        </div>
      </form>
      <canvas id="card" class="card-preview" width="1080" height="1080"></canvas>
    </div>
  `;
}

function desk() {
  const saved = loadDesk();
  return `
    <p class="kicker">Content desk</p>
    <h1>Prepare here. Publish on Facebook.</h1>
    <div class="grid">
      <article class="card">
        <h2>Trending issue, right now</h2>
        <p class="meta">Paste the claim or topic. A draft is created in this browser immediately. The morning ingest still runs on its own.</p>
        <label>Claim or topic<input id="trend-topic" placeholder="Kumasi Expressway cost" value="${escapeAttr(saved.trendForm?.topic || "")}" /></label>
        <label>Starting URL<input id="trend-url" placeholder="https://" value="${escapeAttr(saved.trendForm?.url || "")}" /></label>
        <label>Why it is on the desk<textarea id="trend-why" placeholder="It is trending in Ghana today.">${escapeHtml(saved.trendForm?.why || "")}</textarea></label>
        <button id="add-trend" type="button">Create draft now</button>
        <p id="trend-state" class="meta"></p>
      </article>
      <article class="card">
        <h2>Nine steps</h2>
        ${DESK_STEPS.map((step, index) => `
          <label class="check">
            <input type="checkbox" data-step="${index}" ${saved.steps?.[index] ? "checked" : ""} />
            <span>${step}</span>
          </label>
        `).join("")}
      </article>
      <article class="card">
        <h2>Result log</h2>
        <p class="meta">Saved in this browser only.</p>
        <div class="log-row">
          <input id="log-title" placeholder="Post title" value="${escapeAttr(saved.log?.title || "")}" />
          <input id="log-views" placeholder="Views" value="${escapeAttr(saved.log?.views || "")}" />
          <input id="log-reactions" placeholder="Reactions" value="${escapeAttr(saved.log?.reactions || "")}" />
          <input id="log-comments" placeholder="Comments" value="${escapeAttr(saved.log?.comments || "")}" />
          <input id="log-shares" placeholder="Shares" value="${escapeAttr(saved.log?.shares || "")}" />
          <input id="log-follows" placeholder="Follows" value="${escapeAttr(saved.log?.follows || "")}" />
        </div>
        <label>What worked<textarea id="log-note">${escapeHtml(saved.log?.note || "")}</textarea></label>
        <button id="save-log" type="button">Save log</button>
        <p id="save-state" class="meta"></p>
      </article>
    </div>
  `;
}

function method() {
  return `
    <p class="kicker">Method</p>
    <h1>Learned from 12 working desks.</h1>
    <div class="grid">
      ${LEARNINGS.map((item) => `
        <article class="card">
          <h3><a href="${item.url}" target="_blank" rel="noreferrer">${item.name}</a></h3>
          <p>${item.take}</p>
        </article>
      `).join("")}
    </div>
    <h2 style="margin-top:1.2rem">Source shelf</h2>
    <article class="card">
      <table>
        <thead><tr><th>Source</th><th>Use</th></tr></thead>
        <tbody>
          ${SOURCES.map((row) => `<tr><td><a href="${row[1]}" target="_blank" rel="noreferrer">${row[0]}</a></td><td>${row[2]}</td></tr>`).join("")}
        </tbody>
      </table>
    </article>
    <p class="meta">The ingest runs every day at 06:00 UTC and can run again when a trending issue appears. Drafts wait for a human check. Corrections: if a figure is wrong, the card and the Facebook comment are updated the same day. A cell stays empty when the source is missing.</p>
  `;
}

const views = { home, january, radar, numbers, fuel, score, checks, tech, posts, studio, desk, method };

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll('"', "&quot;");
}

function drawCard() {
  const canvas = document.querySelector("#card");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const title = document.querySelector("#g-title").value;
  const facts = [1, 2, 3].map((n) => document.querySelector(`#g-${n}`).value);
  const source = document.querySelector("#g-source").value;
  ctx.fillStyle = "#123524";
  ctx.fillRect(0, 0, 1080, 1080);
  ctx.fillStyle = "#d4a017";
  ctx.fillRect(72, 92, 120, 10);
  ctx.fillStyle = "#f6f1e6";
  ctx.font = "600 28px Source Sans 3, sans-serif";
  ctx.fillText("GHANA RECEIPTS", 72, 150);
  ctx.font = "600 58px Fraunces, Georgia, serif";
  wrapText(ctx, title, 72, 240, 930, 70);
  ctx.font = "600 30px Source Sans 3, sans-serif";
  facts.forEach((fact, index) => {
    const y = 500 + index * 140;
    ctx.fillStyle = "#d4a017";
    ctx.fillRect(72, y - 24, 16, 16);
    ctx.fillStyle = "#f6f1e6";
    wrapText(ctx, fact, 108, y, 860, 36, 2);
  });
  ctx.fillStyle = "#d7c7a2";
  ctx.font = "600 24px Source Sans 3, sans-serif";
  wrapText(ctx, source, 72, 920, 900, 30, 1);
  ctx.fillText(SITE.author, 72, 990);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = `${line}${word} `;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line.trim());
      line = `${word} `;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line.trim());
  const visible = lines.slice(0, maxLines);
  if (lines.length > maxLines) {
    let last = visible[maxLines - 1];
    while (last.length > 1 && ctx.measureText(`${last}…`).width > maxWidth) {
      last = last.slice(0, -1).trim();
    }
    visible[maxLines - 1] = `${last}…`;
  }
  visible.forEach((item, index) => {
    ctx.fillText(item, x, y + index * lineHeight);
  });
}

function bind() {
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const index = button.dataset.copy;
      const text = allPosts()[index].caption;
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
    });
  });
  document.querySelectorAll("[data-graphic]").forEach((button) => {
    button.addEventListener("click", () => {
      sessionStorage.setItem("graphic-index", button.dataset.graphic);
      location.hash = "#/studio";
    });
  });
  const draw = document.querySelector("#draw");
  if (draw) {
    draw.addEventListener("click", drawCard);
    document.querySelector("#download").addEventListener("click", () => {
      drawCard();
      const link = document.createElement("a");
      link.download = "ghana-receipt.png";
      link.href = document.querySelector("#card").toDataURL("image/png");
      link.click();
    });
    if (document.fonts?.ready) {
      document.fonts.ready.then(drawCard);
    } else {
      drawCard();
    }
  }
  document.querySelectorAll("[data-step]").forEach((box) => {
    box.addEventListener("change", () => {
      const data = loadDesk();
      data.steps = data.steps || {};
      data.steps[box.dataset.step] = box.checked;
      saveDesk(data);
    });
  });
  const save = document.querySelector("#save-log");
  if (save) {
    save.addEventListener("click", () => {
      const data = loadDesk();
      data.log = {
        title: document.querySelector("#log-title").value,
        views: document.querySelector("#log-views").value,
        reactions: document.querySelector("#log-reactions").value,
        comments: document.querySelector("#log-comments").value,
        shares: document.querySelector("#log-shares").value,
        follows: document.querySelector("#log-follows").value,
        note: document.querySelector("#log-note").value,
      };
      saveDesk(data);
      document.querySelector("#save-state").textContent = "Saved in this browser.";
    });
  }
  document.querySelectorAll("[data-jan-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const item = januaryItems().find((entry) => entry.id === button.dataset.janCopy);
      const field = button.dataset.janField;
      const text = field === "hook" ? item.hook : item[field];
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
    });
  });
  document.querySelectorAll("[data-jan-jump]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(`#jan-${button.dataset.janJump}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  document.querySelectorAll("[data-jan-posted]").forEach((box) => {
    box.addEventListener("change", () => {
      const data = loadDesk();
      data.januaryPosted = data.januaryPosted || {};
      data.januaryPosted[box.dataset.janPosted] = box.checked;
      saveDesk(data);
      const total = januaryItems().length;
      const finished = Object.values(data.januaryPosted).filter(Boolean).length;
      const count = document.querySelector("#january-count");
      if (count) {
        count.textContent = `${finished} of ${total} January items marked posted. Target for the month is a working daily habit. 20,000 followers is a later result, not a January promise.`;
      }
    });
  });
  const addTrend = document.querySelector("#add-trend");
  if (addTrend) {
    addTrend.addEventListener("click", () => {
      const topic = document.querySelector("#trend-topic").value.trim();
      const url = document.querySelector("#trend-url").value.trim();
      const why = document.querySelector("#trend-why").value.trim() || "It is trending in Ghana today.";
      if (!topic) {
        document.querySelector("#trend-state").textContent = "Add the claim or topic first.";
        return;
      }
      const data = loadDesk();
      data.trendForm = { topic, url, why };
      data.manualDrafts = data.manualDrafts || [];
      data.manualDrafts.unshift({
        day: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
        pillar: "Trending",
        title: topic,
        caption: `${topic} is in the Ghana conversation today.\n\nWhy it is on the desk: ${why}\n\nWhat I can confirm so far:\nThis draft is waiting for a primary source, a date, and a unit.\n\nWhat is still unknown:\nThe exact claim, the speaker, and the official figure.\n\nStarting source:\n${url || "Add the original post or official notice."}\n\nIf you have the original post or the official notice, send it. I will not publish a number without a receipt.\n\n#Ghana #PublicNumbers`,
        firstComment: url ? `Source to verify: ${url}` : "Source still needed.",
        facts: [
          `${topic} is trending or newly raised`,
          "Primary source, date, and unit still needed",
          "No number goes out without a receipt",
        ],
        source: url || "Desk ingest",
        status: "needs-check",
      });
      saveDesk(data);
      document.querySelector("#trend-state").textContent = "Draft added. Open Drafts to copy it.";
    });
  }
}

function render() {
  layout(views[route()]());
  bind();
}

async function boot() {
  await loadFeed();
  render();
}

window.addEventListener("hashchange", render);
boot();
