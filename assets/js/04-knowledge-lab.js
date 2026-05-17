
(async function(){
  const files = {
    search:'assets/data/search/search-index.json',
    troubleshooting:'assets/data/troubleshooting/troubleshooting-trees.json',
    models:'assets/data/models/models.json',
    compatibility:'assets/data/compatibility/compatibility-tables.json',
    glossary:'assets/data/glossary/glossary.json',
    warnings:'assets/data/warnings/warnings.json',
    configs:'assets/data/compatibility/known-configurations.json',
    relationships:'assets/data/relationships/relationship-graph.json'
  };
  const data={};
  for (const [k,u] of Object.entries(files)) { try { data[k]=await fetch(u).then(r=>r.json()); } catch(e){ data[k]=[]; console.warn('Missing',u,e); } }
  const searchBox=document.getElementById('bemSearch'), results=document.getElementById('bemResults'), detail=document.getElementById('bemDetail'), filters=document.getElementById('bemFilters'), stats=document.getElementById('bemStats');
  let activeType='all';
  const items=data.search||[];
  const types=['all',...Array.from(new Set(items.map(i=>i.type))).sort()];
  filters.innerHTML=types.map(t=>`<button data-type="${t}">${t}</button>`).join('');
  filters.addEventListener('click',e=>{ if(e.target.dataset.type){ activeType=e.target.dataset.type; render(); }});
  stats.innerHTML=`${items.length} search items<br>${(data.troubleshooting||[]).length} troubleshooting trees<br>${(data.models||[]).length} model objects<br>${(data.compatibility||[]).length} compatibility tables`;
  function score(item,q){
    if(!q) return 1;
    q=q.toLowerCase(); let s=0;
    const fields=[item.title||'', item.summary||'', (item.tags||[]).join(' '), (item.keywords||[]).join(' '), item.search_text||''].map(x=>String(x).toLowerCase());
    const terms=q.split(/\s+/).filter(Boolean);
    for(const term of terms){ fields.forEach((f,idx)=>{ if(f.includes(term)) s += [20,10,8,12,2][idx]; }); }
    if((item.title||'').toLowerCase().includes(q)) s+=40;
    return s;
  }
  function render(){
    const q=searchBox.value.trim();
    let rows=items.map(i=>({...i,_score:score(i,q)})).filter(i=>i._score>0 && (activeType==='all'||i.type===activeType)).sort((a,b)=>b._score-a._score).slice(0,40);
    results.innerHTML=`<h2 class="bem-section-title">Results</h2>`+rows.map(i=>`<div class="bem-lab-card" data-id="${i.id}" data-type="${i.type}"><div class="bem-result-title">${escapeHtml(i.title)}</div><div class="bem-muted">${i.type} · score ${i._score}</div><p>${escapeHtml(i.summary||'')}</p><div>${(i.tags||[]).slice(0,8).map(t=>`<span class="bem-pill">${escapeHtml(t)}</span>`).join('')}</div></div>`).join('');
  }
  results.addEventListener('click',e=>{ const card=e.target.closest('.bem-lab-card'); if(card) showDetail(card.dataset.id, card.dataset.type); });
  function findFull(id,type){
    const pools=[data.troubleshooting,data.models,data.compatibility,data.glossary,data.warnings,data.configs];
    for(const p of pools){ const found=(p||[]).find(x=>(x.id||slug(x.term||x.title||x.model_name))===id); if(found) return found; }
    const si=items.find(x=>x.id===id); return si||{};
  }
  function showDetail(id,type){
    const obj=findFull(id,type); const rel=(data.relationships.edges||[]).filter(e=>e.from===id||e.to===id).slice(0,20);
    detail.innerHTML=`<h2 class="bem-section-title">Selected Detail</h2><div class="bem-lab-card"><h2>${escapeHtml(obj.title||obj.term||obj.model_name||id)}</h2><pre>${escapeHtml(JSON.stringify(obj,null,2))}</pre>${rel.length?'<h3>Relationships</h3>'+rel.map(r=>`<div class="bem-pill">${escapeHtml(r.from)} → ${escapeHtml(r.type)} → ${escapeHtml(r.to)}</div>`).join(''):''}</div>`;
    detail.scrollIntoView({behavior:'smooth'});
  }
  function slug(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
  function escapeHtml(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
  searchBox.addEventListener('input',render); render();
})();
