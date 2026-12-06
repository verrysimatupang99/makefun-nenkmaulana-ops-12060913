import { artworkFor, panelArtworkFor } from './artwork.ts';
import { editionMeta, leadStory, stories, wireNotes, type Story } from './edition.ts';

function esc(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function factList(story: Story, limit = 3): string {
  return story.facts.slice(0, limit).map((fact) => `<span>${esc(fact)}</span>`).join('');
}

function card(story: Story): string {
  return `<article class="card" style="--tone:${story.tone}">
    <div class="card-meta"><b>${esc(story.kicker)}</b><span>${esc(story.place)}</span></div>
    <div class="thumb">${artworkFor(story.id)}</div>
    <h3>${esc(story.headline)}</h3>
    <p>${esc(story.body)}</p>
    <div class="why"><b>WHY IT MATTERS</b> ${esc(story.significance)}</div>
    <div class="facts">${factList(story)}</div>
    <footer><b>${esc(story.source)}</b><span>${esc(story.date)}</span></footer>
  </article>`;
}

function mediumCard(story: Story): string {
  return `<article class="medium-card" style="--tone:${story.tone}">
    <div class="medium-art">${panelArtworkFor(story.id)}</div>
    <div class="medium-copy">
      <div class="card-meta"><b>${esc(story.kicker)}</b><span>${esc(story.place)}</span></div>
      <h3>${esc(story.headline)}</h3>
      <p>${esc(story.body)}</p>
      <div class="why"><b>WHY IT MATTERS</b> ${esc(story.significance)}</div>
      <footer><b>${esc(story.source)}</b><span>${esc(story.date)}</span></footer>
    </div>
  </article>`;
}

function lead(): string {
  return `<section class="lead" style="--tone:${leadStory.tone}">
    <div class="lead-top"><b>${esc(leadStory.kicker)}</b><span>${esc(leadStory.place)}</span></div>
    <div class="lead-main">
      <div class="lead-copy">
        <h2>${esc(leadStory.headline)}</h2>
        <p class="lede">${esc(leadStory.body)}</p>
        <div class="why lead-why"><b>WHY IT MATTERS</b> ${esc(leadStory.significance)}</div>
      </div>
      <div class="lead-art">${artworkFor(leadStory.id, true)}</div>
    </div>
    <div class="lead-bottom">
      <div class="lead-facts">${leadStory.facts.map((fact) => `<span>${esc(fact)}</span>`).join('')}</div>
      <footer><b>${esc(leadStory.source)}</b><span>${esc(leadStory.date)}</span></footer>
    </div>
  </section>`;
}

function wireStrip(): string {
  return `<section class="wire-strip">
    <div class="wire-title">WIRE<br/>BRIEFS</div>
    ${wireNotes.map(([label, note]) => `<div class="wire-note"><b>${esc(label)}</b><span>${esc(note)}</span></div>`).join('')}
  </section>`;
}

export function pageHtml(): string {
  const [firstMedium, secondMedium, ...gridStories] = stories;
  return `<!doctype html>
<html><head><meta charset="utf-8"/><title>Sunday Ledger front page</title><style>
  * { box-sizing: border-box; }
  html, body { margin: 0; width: 1024px; height: 1024px; overflow: hidden; }
  body { font-family: 'DejaVu Sans', sans-serif; background: #eee8d6; color: #172321; }
  .page {
    width: 1024px; height: 1024px; padding: 12px 16px 10px;
    display: flex; flex-direction: column; gap: 8px;
    background:
      radial-gradient(circle at 20% 8%, rgba(111,80,48,.08), transparent 22%),
      repeating-linear-gradient(0deg, rgba(40,42,35,.025) 0 1px, transparent 1px 4px),
      #f1ead6;
  }
  .masthead { height: 68px; border-bottom: 4px double #172321; position: relative; text-align: center; flex: none; }
  .masthead .micro { position: absolute; top: 0; left: 0; right: 0; display: flex; justify-content: space-between; font-size: 8.7px; font-weight: 700; letter-spacing: 1px; color: #6c332d; }
  h1 { margin: 8px 0 1px; font-family: 'DejaVu Serif', serif; font-size: 43px; line-height: 1; letter-spacing: 3px; font-weight: 700; }
  h1 .red { color: #a9362d; }
  .dateline { font-size: 9.4px; font-weight: 700; letter-spacing: 1px; color: #283430; }
  .dateline b { color: #a9362d; }
  .lead, .card, .medium-card, .wire-strip { background: rgba(255,252,239,.74); border: 1px solid #26332f; box-shadow: 2px 2px 0 rgba(38,51,47,.16); }
  .lead { height: 244px; flex: none; position: relative; padding: 8px 10px 7px; overflow: hidden; border-top: 5px solid var(--tone); display: flex; flex-direction: column; }
  .lead-top, .card-meta { display: flex; justify-content: space-between; gap: 10px; align-items: baseline; font-size: 8.6px; letter-spacing: .7px; color: #5e675f; text-transform: uppercase; }
  .lead-top b, .card-meta b { color: var(--tone); }
  .lead-main { flex: 1; min-height: 0; display: grid; grid-template-columns: 45% 55%; gap: 10px; align-items: stretch; margin-top: 4px; }
  .lead-copy { min-width: 0; display: flex; flex-direction: column; }
  .lead h2 { margin: 0 0 5px; font-family: 'DejaVu Serif', serif; font-size: 28px; line-height: 1.04; letter-spacing: -.55px; color: #101b19; }
  .lede { margin: 0 0 5px; font-family: 'DejaVu Serif', serif; font-size: 12.2px; line-height: 1.25; color: #26302d; }
  .lead-art { border: 1px solid #53615c; overflow: hidden; background: #b9d5dc; min-height: 0; }
  .lead-art .art { width: 100%; height: 100%; display: block; }
  .why { color: #9e342e; font-size: 8.8px; line-height: 1.2; font-weight: 600; }
  .why b { color: #8c2c27; letter-spacing: .4px; }
  .lead-why { margin-top: auto; font-size: 9.2px; }
  .lead-bottom { display: grid; grid-template-columns: 1.5fr 1fr; gap: 10px; align-items: center; margin: 5px -10px -7px; padding: 3px 10px 4px; background: #f7f0dc; border-top: 1px solid #9e9271; }
  .lead-facts { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; }
  .lead-facts span { border-left: 1px solid #a89773; padding-left: 5px; font-size: 8.4px; font-weight: 700; color: #26332f; text-align: left; white-space: nowrap; }
  .lead footer, .card footer, .medium-card footer { display: flex; justify-content: space-between; gap: 8px; border-top: 1px solid #b4a987; padding-top: 3px; font-family: 'DejaVu Sans Condensed', 'DejaVu Sans', sans-serif; font-size: 8.4px; line-height: 1.1; color: #59645e; letter-spacing: .15px; }
  .lead footer { border-top: 0; padding-top: 2px; }
  .lead footer b, .card footer b, .medium-card footer b { color: #2f403b; }
  .medium-row { height: 168px; flex: none; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .medium-card { overflow: hidden; display: grid; grid-template-columns: 148px 1fr; border-left: 5px solid var(--tone); min-width: 0; }
  .medium-art { height: 100%; overflow: hidden; border-right: 1px solid #7f877d; position: relative; }
  .medium-art .art { width: 148px; height: 100%; display: block; }
  .medium-copy { padding: 7px 9px 6px; min-width: 0; display: flex; flex-direction: column; }
  .medium-card h3 { margin: 3px 0 3px; font-family: 'DejaVu Serif', serif; font-size: 17.4px; line-height: 1.07; color: #111d1b; letter-spacing: -.2px; }
  .medium-card p { margin: 0 0 4px; font-family: 'DejaVu Sans Condensed', 'DejaVu Sans', sans-serif; font-size: 10.1px; line-height: 1.22; color: #303934; }
  .medium-card .why { margin-top: auto; font-family: 'DejaVu Sans Condensed', 'DejaVu Sans', sans-serif; font-size: 8.3px; }
  .wire-strip { height: 50px; flex: none; display: grid; grid-template-columns: 76px repeat(3, 1fr); overflow: hidden; border-left: 5px solid #26332f; }
  .wire-title { display: flex; align-items: center; justify-content: center; background: #26332f; color: #f2ead5; font-size: 8.4px; font-weight: 800; text-align: center; letter-spacing: .7px; line-height: 1.1; }
  .wire-note { padding: 4px 8px 3px; border-right: 1px solid #a89b79; min-width: 0; }
  .wire-note:last-child { border-right: 0; }
  .wire-note b { display: block; font-size: 8.1px; color: #96362e; letter-spacing: .45px; white-space: nowrap; margin-bottom: 2px; }
  .wire-note span { display: block; font-family: 'DejaVu Sans Condensed', 'DejaVu Sans', sans-serif; font-size: 8.7px; line-height: 1.16; color: #2e3834; }
  .story-grid { flex: 1; display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(2, 1fr); gap: 8px; min-height: 0; }
  .card { position: relative; overflow: hidden; padding: 6px 8px 5px; border-top: 4px solid var(--tone); display: flex; flex-direction: column; min-height: 0; }
  .card .thumb { height: 37px; margin: 3px 0 4px; overflow: hidden; border: 1px solid #758077; background: #d6dfd8; flex: none; }
  .card .thumb .art { width: 100%; height: 100%; display: block; }
  .card h3 { margin: 0 0 3px; font-family: 'DejaVu Serif', serif; font-size: 16px; line-height: 1.07; color: #111d1b; letter-spacing: -.2px; }
  .card p { margin: 0 0 3px; font-family: 'DejaVu Sans Condensed', 'DejaVu Sans', sans-serif; font-size: 9.9px; line-height: 1.21; color: #303934; }
  .card .why { font-family: 'DejaVu Sans Condensed', 'DejaVu Sans', sans-serif; font-size: 8.1px; margin-bottom: 3px; }
  .facts { display: flex; flex-wrap: wrap; gap: 2px 5px; margin-top: auto; padding-top: 2px; border-top: 1px dotted #a89b79; font-family: 'DejaVu Sans Condensed', 'DejaVu Sans', sans-serif; }
  .facts span { font-size: 7.8px; font-weight: 700; color: #33443f; white-space: nowrap; }
  .facts span:before { content: '■'; color: var(--tone); font-size: 5px; margin-right: 3px; vertical-align: 1px; }
  .page-footer { height: 24px; flex: none; display: flex; justify-content: space-between; align-items: end; border-top: 2px solid #172321; padding-top: 4px; font-size: 7.2px; letter-spacing: .3px; color: #4d5953; }
  .page-footer b { color: #96362e; letter-spacing: .6px; }
</style></head><body><main class="page">
  <header class="masthead">
    <div class="micro"><span>INDEPENDENT WORLD EDITION</span><span>UTC DESK · CLOSED 15:35</span></div>
    <h1>THE SUNDAY <span class="red">LEDGER</span></h1>
    <div class="dateline"><b>${esc(editionMeta.day)}</b> &nbsp;·&nbsp; ${esc(editionMeta.promise)}</div>
  </header>
  ${lead()}
  <div class="medium-row">${mediumCard(firstMedium)}${mediumCard(secondMedium)}</div>
  ${wireStrip()}
  <section class="story-grid">${gridStories.map((story) => card(story)).join('')}</section>
  <footer class="page-footer"><span><b>DATE CHECK:</b> older events appear only as background; each report carries its outlet and 6 Dec 2026 wire date.</span><span>OFFLINE RENDER · NO NETWORK</span></footer>
</main></body></html>`;
}
