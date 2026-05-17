
// Big Easy Minis — Smart Assistant Engine
// Zero API cost — powered entirely by internal knowledge base
// Pass 12 / Assistant v1

(function(){

let intents = [];
let synonyms = [];
let searchIndex = [];

const input   = document.getElementById('assistant-input');
const sendBtn = document.getElementById('assistant-send');
const thread  = document.getElementById('assistant-thread');
const suggestions = document.getElementById('assistant-suggestions');

document.getElementById('nav').innerHTML = renderTopNav('Assistant');

async function init(){
  try {
    [intents, synonyms, searchIndex] = await Promise.all([
      bemFetch('assets/data/assistant/smart-answers.json'),
      bemFetch('assets/data/search/synonyms.json'),
      bemFetch('assets/data/search/search-index.json'),
    ]);
    showSuggestions();
  } catch(e) {
    thread.innerHTML = `<div class="bem-alert">Could not load assistant data: ${bemEsc(e.message)}</div>`;
  }
}

// ---- Synonym expansion ----
function buildSynMap(){
  const map = {};
  synonyms.forEach(s => {
    const term = (s.term||'').toLowerCase();
    const aliases = (s.aliases||[]).map(a=>a.toLowerCase());
    map[term] = aliases;
    aliases.forEach(a => { map[a] = [term, ...aliases.filter(x=>x!==a)]; });
  });
  return map;
}

function expandQuery(q){
  const map = buildSynMap();
  let expanded = q.toLowerCase();
  Object.entries(map).forEach(([k, vals]) => {
    if(expanded.includes(k)) expanded += ' ' + vals.join(' ');
  });
  return expanded;
}

// ---- Intent matching ----
function matchIntent(query){
  const q = expandQuery(query);
  let best = null;
  let bestScore = 0;

  intents.forEach(intent => {
    let score = 0;
    intent.triggers.forEach(trigger => {
      if(q.includes(trigger.toLowerCase())){
        // Longer trigger = more specific = higher score
        score += trigger.split(' ').length * 2;
      }
    });
    if(score > bestScore){
      bestScore = score;
      best = intent;
    }
  });

  return bestScore > 0 ? best : null;
}

// ---- Fallback: search index scan ----
function searchFallback(query){
  const q = expandQuery(query);
  const parts = q.split(/\s+/).filter(Boolean);

  const scored = searchIndex.map(item => {
    const hay = (item.search_text || [item.title, item.summary, (item.tags||[]).join(' ')].join(' ')).toLowerCase();
    let score = 0;
    parts.forEach(p => { if(hay.includes(p)) score++; });
    if((item.title||'').toLowerCase().includes(query.toLowerCase())) score += 5;
    return { ...item, _score: score };
  }).filter(i => i._score > 0).sort((a,b) => b._score - a._score).slice(0, 5);

  return scored;
}

// ---- Render functions ----
function typeIcon(type){
  const icons = {
    troubleshooting: '🔧', glossary: '📖', workshop: '🛠️',
    model_fact: '📋', guide: '📄', warning: '⚠️',
    known_configuration: '✅', diagram: '📊', restoration: '🎨',
    compatibility: '🔄', model: '📋'
  };
  return icons[type] || '📌';
}

function renderIntentAnswer(intent, query){
  const checksHtml = (intent.quick_checks||[]).map((c,i) =>
    `<li class="assistant-check"><span class="assistant-check-num">${i+1}</span>${bemEsc(c)}</li>`
  ).join('');

  const likelyHtml = (intent.most_likely||[]).length
    ? `<div class="assistant-section">
        <h4>Most Likely Causes</h4>
        <ul>${(intent.most_likely||[]).map(m=>`<li>${bemEsc(m)}</li>`).join('')}</ul>
       </div>`
    : '';

  const linksHtml = (intent.related_links||[]).map(l =>
    `<a class="assistant-link" href="${bemEsc(l.url)}">${bemEsc(l.label)} →</a>`
  ).join('');

  return `
    <div class="assistant-answer">
      <div class="assistant-answer-header">
        <span class="assistant-type-badge">${typeIcon(intent.type)} ${bemEsc(intent.type.replace('_',' '))}</span>
        <h3>${bemEsc(intent.title)}</h3>
      </div>
      <p class="assistant-confidence">${bemEsc(intent.confidence)}</p>
      <p class="assistant-main">${bemEsc(intent.answer)}</p>
      ${checksHtml ? `<div class="assistant-section"><h4>Work Through These First</h4><ol class="assistant-checks">${checksHtml}</ol></div>` : ''}
      ${likelyHtml}
      ${linksHtml ? `<div class="assistant-links">${linksHtml}</div>` : ''}
    </div>
  `;
}

function renderFallbackAnswer(results, query){
  if(!results.length){
    return `
      <div class="assistant-answer assistant-no-match">
        <h3>No direct match found</h3>
        <p>We don't have a specific answer for <strong>"${bemEsc(query)}"</strong> in our knowledge base yet.</p>
        <p>Try searching directly:</p>
        <a class="assistant-link" href="search.html?q=${encodeURIComponent(query)}">Search all content for "${bemEsc(query)}" →</a>
        <p class="assistant-hint">Or try rephrasing — for example: <em>no spark</em>, <em>brake sticking</em>, <em>clone CDI</em>, <em>Z50 battery</em>, <em>weak charging</em>.</p>
      </div>
    `;
  }

  const cards = results.map(r => {
    const typeMap = {guide:'guides.html',troubleshooting:'troubleshooting.html',model:'models.html',
      compatibility:'compatibility.html',warning:'warnings.html',glossary:'glossary.html',
      workshop:'workshop.html',restoration:'restoration.html',known_configuration:'configs.html',diagram:'diagrams.html'};
    const url = (typeMap[r.type]||'search.html') + '?id=' + encodeURIComponent(r.id||'');
    return `<a class="assistant-result-card" href="${url}">
      <span class="assistant-type-badge">${typeIcon(r.type)} ${bemEsc(r.type||'')}</span>
      <strong>${bemEsc(r.title||'')}</strong>
      <span>${bemEsc((r.summary||'').slice(0,120))}${(r.summary||'').length>120?'…':''}</span>
    </a>`;
  }).join('');

  return `
    <div class="assistant-answer">
      <p class="assistant-confidence">Here's what we found in our knowledge base for <strong>"${bemEsc(query)}"</strong>:</p>
      <div class="assistant-result-list">${cards}</div>
      <a class="assistant-link" href="search.html?q=${encodeURIComponent(query)}" style="margin-top:12px;display:inline-block">See all search results →</a>
    </div>
  `;
}

function addMessage(role, html){
  const div = document.createElement('div');
  div.className = `assistant-msg assistant-msg-${role}`;
  div.innerHTML = html;
  thread.appendChild(div);
  div.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function handleQuery(query){
  query = query.trim();
  if(!query) return;

  // User bubble
  addMessage('user', `<p>${bemEsc(query)}</p>`);

  // Hide suggestions after first use
  if(suggestions) suggestions.style.display = 'none';

  // Match intent
  const intent = matchIntent(query);

  if(intent){
    addMessage('assistant', renderIntentAnswer(intent, query));
  } else {
    const fallback = searchFallback(query);
    addMessage('assistant', renderFallbackAnswer(fallback, query));
  }

  if(input) input.value = '';
}

function showSuggestions(){
  if(!suggestions) return;
  const examples = [
    'No spark on my CT70',
    'Clone swap electrical problem',
    'Z50 battery year',
    'Brake sticking',
    'What is a CDI?',
    'Weak charging diagnosis',
    'How to set points gap',
    'Half-wave vs full-wave',
  ];
  suggestions.innerHTML = examples.map(e =>
    `<button class="assistant-suggestion" data-q="${bemEsc(e)}">${bemEsc(e)}</button>`
  ).join('');
  suggestions.querySelectorAll('button').forEach(b =>
    b.onclick = () => handleQuery(b.dataset.q)
  );
}

// ---- Events ----
if(sendBtn) sendBtn.onclick = () => handleQuery(input.value);
if(input){
  input.onkeydown = e => { if(e.key === 'Enter') handleQuery(input.value); };
}

init();

})();
