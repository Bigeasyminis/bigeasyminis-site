let tables=[],configs=[];
document.getElementById('nav').innerHTML=renderTopNav('Compatibility');

async function init(){
  try{
    [tables,configs]=await Promise.all([
      bemFetch('assets/data/compatibility/compatibility-tables.json'),
      bemFetch('assets/data/compatibility/known-configurations.json')
    ]);
    render();
    const id=bemParams().get('id');
    if(id) show(id);
  }catch(e){bemError(tableDetail,e)}
}

function allItems(){
  const cfgItems=configs.map(c=>({...c,_isConfig:true}));
  return [...tables,...cfgItems];
}

function render(){
  const q=(document.getElementById('q')||{}).value||'';
  let shown=tables;
  let cfgs=configs;
  if(q.trim()){
    const parts=q.toLowerCase().split(/\s+/);
    shown=tables.filter(t=>parts.every(p=>(t.title+' '+(t.summary||'')+' '+(t.tags||[]).join(' ')).toLowerCase().includes(p)));
    cfgs=configs.filter(c=>parts.every(p=>(c.title+' '+(c.summary||'')+' '+(c.systems||[]).join(' ')+' '+(c.models||[]).join(' ')).toLowerCase().includes(p)));
  }
  tableList.innerHTML=shown.map(t=>`<button data-id="${bemEsc(t.id)}"><strong>${bemEsc(t.title)}</strong><br><small>${bemEsc(t.category||'matrix')}</small></button>`).join('')
    +'<button data-id="__configs"><strong>Known Setups ('+cfgs.length+')</strong><br><small>Known-good / known-bad patterns</small></button>';
  [...tableList.querySelectorAll('button')].forEach(b=>b.onclick=()=>show(b.dataset.id,cfgs));
  const first=shown[0];
  if(first&&!bemParams().get('id')) show(first.id,cfgs);
  else if(!first&&!bemParams().get('id')) show('__configs',cfgs);
}

function configBadge(c){
  if(c.type==='known-good') return '<span class="bem-tag bem-pill-green">known-good</span>';
  if(c.type==='known-bad') return '<span class="bem-tag bem-pill-red">known-bad</span>';
  return '';
}

function show(id,cfgList){
  cfgList=cfgList||configs;
  bemSetActive(tableList,id);
  history.replaceState(null,'',`compatibility.html?id=${encodeURIComponent(id)}`);
  if(id==='__configs'){
    tableDetail.innerHTML=`<h2>Known Setups</h2><p>Known-good and known-bad configuration patterns. Use these as a baseline before replacing parts.</p><div class="bem-grid">`
      +cfgList.map(c=>`<article class="bem-card"><h3>${bemEsc(c.title)}</h3>${configBadge(c)}<p>${bemEsc(c.summary||'')}</p><div class="bem-tag-row">${bemTags([...(c.models||[]),(c.type||'')])}</div>${(c.failure_symptoms||[]).length?'<div class="bem-section"><h3>Symptoms</h3><ul>'+bemList(c.failure_symptoms)+'</ul></div>':''}`
      +`${(c.components||[]).length?'<div class="bem-section"><h3>Components</h3><ul>'+bemList(c.components)+'</ul></div>':''}`
      +`${(c.warnings||[]).length?'<div class="bem-section"><h3>Warnings</h3><ul>'+bemList(c.warnings)+'</ul></div>':''}`
      +'</article>').join('')
      +'</div>';
    return;
  }
  const t=tables.find(x=>x.id===id);
  if(!t)return;
  const rows=t.rows||[];
  const keys=bemUnique(rows.flatMap(r=>Object.keys(r)));
  tableDetail.innerHTML=`<h2>${bemEsc(t.title)}</h2><p>${bemEsc(t.summary||'')}</p><div class="bem-tag-row">${bemTags(t.tags)}</div><div class="bem-section table-wrap"><table class="bem-table"><thead><tr>${keys.map(k=>`<th>${bemEsc(k.replaceAll('_',' '))}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${keys.map(k=>`<td>${bemEsc(bemText(r[k]))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

const qEl=document.getElementById('q');
const resetEl=document.getElementById('reset');
if(qEl) qEl.oninput=()=>{history.replaceState(null,'','compatibility.html');render()};
if(resetEl) resetEl.onclick=()=>{if(qEl)qEl.value='';history.replaceState(null,'','compatibility.html');render()};
init();
