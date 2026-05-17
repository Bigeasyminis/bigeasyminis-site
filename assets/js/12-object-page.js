
(function(){
const cfg = window.BEM_OBJECT_PAGE;
let items=[];
document.getElementById('nav').innerHTML=renderTopNav(cfg.active);
async function init(){
  try{
    items=await bemFetch(cfg.dataPath);
    if(!Array.isArray(items)) items = Object.values(items||{});
    fillFilters();
    render();
    const id=bemParams().get('id');
    if(id) show(id);
  }catch(e){bemError(document.getElementById('detail'),e)}
}
function fieldArray(obj,names){
  const out=[];
  names.forEach(n=>{const v=obj[n]; if(Array.isArray(v)) out.push(...v); else if(v) out.push(v);});
  return out.filter(Boolean);
}
function fillFilters(){
  const filter=document.getElementById('filter');
  if(!filter) return;
  bemUnique(items.flatMap(it=>fieldArray(it,cfg.filterFields||['category','systems','models','tags','severity','type']))).forEach(v=>filter.insertAdjacentHTML('beforeend',`<option>${bemEsc(v)}</option>`));
}
function itemTitle(it){return it.title||it.term||it.model_name||it.id||'Untitled';}
function itemSummary(it){return it.summary||it.simple||it.warning||it.plain_language_description||it.production_years||it.type||'';}
function itemTags(it){return bemUnique([...(it.tags||[]),...(it.models||[]),...(it.systems||[]),...(it.symptoms||[]),it.category,it.type,it.severity,it.verification_level,it.confidence].filter(Boolean));}
function render(){
  const q=document.getElementById('q'); const filter=document.getElementById('filter');
  let shown=bemFilter(items,q?q.value:'', ['title','term','model_name','summary','simple','technical','warning','tags','models','systems','symptoms','procedure','warnings','aliases','category','type']);
  if(filter && filter.value){
    shown=shown.filter(it=>itemTags(it).map(String).includes(filter.value));
  }
  const stats=document.getElementById('stats');
  if(stats) stats.innerHTML=`<div><strong>${shown.length}</strong>Showing</div><div><strong>${items.length}</strong>Total</div><div><strong>${bemUnique(items.flatMap(itemTags)).length}</strong>Tags</div>`;
  const list=document.getElementById('list');
  list.innerHTML=shown.map(it=>`<button data-id="${bemEsc(it.id||itemTitle(it))}"><strong>${bemEsc(itemTitle(it))}</strong><br><small>${bemEsc(itemSummary(it))}</small></button>`).join('')||'<button>No matching records</button>';
  [...list.querySelectorAll('button[data-id]')].forEach(b=>b.onclick=()=>show(b.dataset.id));
  if(shown[0]&&!bemParams().get('id')) show(shown[0].id||itemTitle(shown[0]));
}
function section(label, content){return `<div class="bem-section"><h3>${bemEsc(label)}</h3>${content}</div>`;}
function renderValue(k,v){
  if(v==null || v==='' || (Array.isArray(v)&&!v.length)) return '';
  const label=k.replace(/_/g,' ').replace(/\b\w/g,m=>m.toUpperCase());
  if(['id','title','term','model_name'].includes(k)) return '';
  if(Array.isArray(v)) return section(label, `<ul>${bemList(v)}</ul>`);
  if(typeof v==='object') return section(label, `<ul>${Object.entries(v).map(([a,b])=>`<li><strong>${bemEsc(a.replaceAll('_',' '))}:</strong> ${bemEsc(bemText(b))}</li>`).join('')}</ul>`);
  return section(label, `<p>${bemEsc(v)}</p>`);
}
function show(id){
  const it=items.find(x=>String(x.id||itemTitle(x))===String(id)); if(!it) return;
  bemSetActive(document.getElementById('list'),String(id));
  history.replaceState(null,'',`${location.pathname.split('/').pop()}?id=${encodeURIComponent(id)}`);
  const detail=document.getElementById('detail');
  const title=itemTitle(it);
  const summary=itemSummary(it);
  const ordered=['simple','technical','summary','warning','procedure','prevention','warnings','common_mistakes','related_objects','related_troubleshooting','related_guides','related_diagrams','models','systems','symptoms','tags','verification_level','source','confidence','components','known_good','known_bad','notes'];
  let keys=[...ordered.filter(k=>k in it), ...Object.keys(it).filter(k=>!ordered.includes(k))];
  detail.innerHTML=`<h2>${bemEsc(title)}</h2><p>${bemEsc(summary)}</p><div class="bem-tag-row">${bemTags(itemTags(it))}</div>` + keys.map(k=>renderValue(k,it[k])).join('');
}
const q=document.getElementById('q'), filter=document.getElementById('filter'), reset=document.getElementById('reset');
if(q) q.oninput=()=>{history.replaceState(null,'',location.pathname.split('/').pop());render()};
if(filter) filter.oninput=()=>{history.replaceState(null,'',location.pathname.split('/').pop());render()};
if(reset) reset.onclick=()=>{if(q)q.value=''; if(filter)filter.value=''; history.replaceState(null,'',location.pathname.split('/').pop()); render()};
init();
})();
