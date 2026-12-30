'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const paths = {
  book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  list:'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
  mark:'M6 3h12a1 1 0 0 1 1 1v17l-7-4.6L5 21V4a1 1 0 0 1 1-1Z',
  dice:'M14 2 22 10Q23 12 21 14L14 21Q12 23 10 21L3 14Q1 12 3 10L10 3Q12 1 14 2ZM8 12h.4M16 12h.4M12 8h.4M12 16h.4',
  spark:'M12 1Q13 11 22 12Q13 13 12 23Q11 13 2 12Q11 11 12 1Z',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  filter:'M3 6h4m4 0h10M3 12h11m4 0h3M3 18h6m4 0h8M11 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M13 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2C6 7 6 17 12 22 18 17 18 7 12 2Z',
  planet:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M4 13Q-4 22 12 15T19 8',
  close:'M5 5l14 14M19 5 5 19', next:'m9 5 7 7-7 7', prev:'m15 5-7 7 7 7',
  external:'M6 18 18 6M7 6h11v11'
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
$$('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const fold = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[ʻ’'-]/g,'');
const esc = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const get = id=>fichas.find(f=>f.id===Number(id));
const terms = {1:'banshees',5:'pixies',8:'nueva zelanda maori',9:'unicornios',11:'tengus',12:'alienigena ovni',13:'fairy',18:'gnomos',21:'trasgos',22:'kappas',34:'long dragon oriental',35:'vampiro zombi',39:'big foot',42:'brasil',55:'antartico',56:'aliens marcianos',57:'aliens selenitas',88:'vampiros dracula vlad tepes strigoi moroi vrykolakas upir nosferatu orlok carmilla lestat lord ruthven varney mercy brown'};
for(const f of fichas){
  f.slug=fold(f.name).replace(/[^a-z0-9]+/g,'-');
  f.index=fold([f.name,f.name+'s',...f.regions,f.origin,f.family,f.kind,f.alias,f.title,f.lead,f.story,f.note,terms[f.id],fichasExtendidas[f.id]?.celebridades.flat().join(" "),fichasExtendidas[f.id]?.tipos.flat().join(" ")].join(' '));
}
const regions=['Todas','Europa','Asia','África','América','Oceanía','Antártida','Espacio'];
const key='arcana.guardados.v1';
let saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
const state={view:'all',region:regions[0],page:1};
const query=$('#query'),family=$('#family'),kind=$('#kind'),sort=$('#sort'),reader=$('#reader');
for(const select of [family,kind]){
  [...new Set(fichas.map(f=>f[select.id]))].sort((a,b)=>a.localeCompare(b,'es')).forEach(v=>select.add(new Option(v,v)));
}
$('#regions').innerHTML=regions.map((r,i)=>`<button data-region="${r}">${i===0?icon('globe'):i===7?icon('planet'):''}${r}</button>`).join('');
function artwork(f,variant=0){
  if(fichasExtendidas[f.id]){const a=fichasExtendidas[f.id].gallery[0];return `<span class="art art-archive" role="img" aria-label="${esc(a.title)}" style="background-image:url(${esc(a.src)})"></span>`;}
  if(dossiers[f.id])return '<span class="art art-archive" role="img" aria-label="Fotograma de Nosferatu (1922)" style="background-image:url(img/vampiro/orlok.jpg)"></span>';
  if(f.atlas){const n=f.cell+12*variant;return `<span class="art art-new" role="img" aria-label="${variant?'Escena de':'Retrato de'} ${esc(f.name)}" style="background-image:url(img/atlas-${f.atlas}.webp);background-position:${n%4*100/3}% ${Math.floor(n/4)*20}%"></span>`;}
  const n=f.id-1;
  return `<span class="art" role="img" aria-label="Ilustración de ${f.name}" style="background-image:url(img/lamina-${1+Math.floor(n/12)}.webp);background-position:${n%4*100/3}% ${Math.floor(n%12/4)*50}%"></span>`;
}
function bookmark(f){
  const yes=saved.has(f.id);
  return `<button class="save" data-save="${f.id}" aria-pressed="${yes}" aria-label="${yes?'Quitar de guardados':'Guardar'} ${f.name}">${icon('mark')}</button>`;
}
function card(f){
  return `<article><a href="#${f.slug}">${artwork(f)}<div class="caption"><h3>${f.name}</h3><span>${icon('pin')}${f.origin}</span></div></a>${bookmark(f)}</article>`;
}
function mini(f){
  return `<a class="mini" href="#${f.slug}">${artwork(f)}<span>${f.name}<small>${f.origin}</small></span>${icon('next')}</a>`;
}
let matches=[];
function render(){
  const words=fold(query.value).trim().split(/\s+/);
  const az=state.view==='az', only=state.view==='saved';
  matches=fichas.filter(f=>(!only||saved.has(f.id)) &&
    (state.region==='Todas'||f.regions.includes(state.region)) &&
    (!family.value||f.family===family.value)&&(!kind.value||f.kind===kind.value)&&
    words.every(t=>f.index.includes(t)));
  if(!az&&!sort.value&&query.value.trim()){
    const score=f=>words.reduce((n,t)=>n+(fold(f.name).includes(t)?3:fold(f.alias+' '+f.origin).includes(t)?2:0),0);
    matches.sort((a,b)=>score(b)-score(a));
  }
  if(az||sort.value)matches.sort((a,b)=>a.name.localeCompare(b.name,'es')*(az||sort.value==='az'?1:-1));
  const size=az?60:12, total=matches.length, pages=Math.ceil(total/size);
  state.page=Math.max(1,Math.min(state.page,pages));
  const offset=(state.page-1)*size;
  $$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===state.view));
  $$('[data-region]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.region===state.region));
  $('#num').textContent=saved.size||'';
  sort.parentElement.hidden=az;
  const count=[family.value,kind.value,!az&&sort.value].filter(Boolean).length;
  $('#filter span').textContent=count||'';
  $('#heading').textContent=az?'Índice A–Z':only?'Guardados':query.value?'Resultados':state.region==='Todas'?'Todas las criaturas':state.region;
  $('#results').textContent=total;
  $('#results').setAttribute('aria-label',total+' resultados');
  $('#summary .reset').hidden=!(count||query.value||state.region!==regions[0]);
  const grid=$('#grid');
  grid.className=az?'az':'';
  grid.innerHTML=matches.slice(offset,offset+size).map(az?mini:card).join('')||
    `<div class="empty">${icon(only?'mark':'search')}<h3>${only&&!saved.size?'Todavía no tienes fichas guardadas':'Sin coincidencias'}</h3><p>${only&&!saved.size?'Usa el marcapáginas de cada ilustración para volver a ella.':'Prueba con otro nombre o amplía la región.'}</p><button class="link" data-view="all">Ver todo el bestiario</button></div>`;
  $('#pages').innerHTML=pages<=1?'':`<button data-page="${state.page-1}" aria-label="Anterior" ${state.page===1?'disabled':''}>${icon('prev')}</button>`+
    Array.from({length:pages},(_,i)=>i+1).filter(p=>p===1||p===pages||Math.abs(p-state.page)<=1).map((p,i,arr)=>(i>0&&p-arr[i-1]>1?'<span class="dots" aria-hidden="true">…</span>':'')+`<button data-page="${p}" ${p===state.page?'aria-current="page"':''}>${p}</button>`).join('')+
    `<button data-page="${state.page+1}" aria-label="Siguiente" ${state.page===pages?'disabled':''}>${icon('next')}</button>`;
}
function reset(){
  query.value=family.value=kind.value=sort.value='';
  state.page=1;state.region=regions[0];
}
function filterResults(){state.page=1;render()}
query.oninput=filterResults;
$('#filters').onchange=filterResults;
$('#filter').onclick=()=>{
  $('#filters').hidden=!$('#filters').hidden;
  $('#filter').setAttribute('aria-expanded',!$('#filters').hidden);
};
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!reader.open&&document.activeElement!==query&&!e.ctrlKey&&!e.metaKey){
    e.preventDefault();query.focus();
  }
});
function selectPage(){
  render();
  $('#catalog').scrollIntoView({block:'start'});
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const d=b.dataset;
  if(d.region){state.region=d.region;filterResults()}
  else if(d.view){reset();state.view=d.view;selectPage()}
  else if(d.page){state.page=Number(d.page);selectPage()}
  else if(d.section){document.getElementById(d.section)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
  else if(d.archiveGallery!==undefined){const f=fichas.find(x=>x.slug===location.hash.slice(1));const doc=f&&fichasExtendidas[f.id],i=Number(d.archiveGallery);if(doc?.gallery[i]){$('#archive-gallery-view').innerHTML=archiveGallery(doc,i);$$('[data-archive-gallery]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#archive-gallery-view').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}}
  else if(d.vampGallery!==undefined){const doc=dossiers[88],i=Number(d.vampGallery);if(doc.gallery[i]){$('#vamp-gallery-view').innerHTML=vampGallery(doc,i);$$('[data-vamp-gallery]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#vamp-gallery-view').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}}
  else if(d.art!==undefined){const f=fichas.find(x=>x.slug===location.hash.slice(1));if(f?.atlas){$('#reader .portrait .art').outerHTML=artwork(f,Number(d.art));$('#reader [data-art]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}}
  else if(b.classList.contains('reset')){reset();render()}
  else if(d.save){
    const id=Number(d.save);
    if(saved.has(id))saved.delete(id);else saved.add(id);
    try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{}
    render();
    if(reader.open)$('#reader .save').outerHTML=bookmark(get(id));
    const replacement=$(`${reader.open?'#reader':'#grid'} [data-save="${id}"]`);
    replacement?.focus({preventScroll:true});
  }
  else if(b.classList.contains('close'))closeSheet();
  else if(b.id==='random')location.hash=fichas[Math.floor(Math.random()*fichas.length)].slug;
  else if(b.id==='about')location.hash='fuentes';
});
const about=`<div class="copy"><div class="label">Arcana</div><h2 id="name">Cómo leer el bestiario</h2>
<p>Estas ${fichas.length} fichas reúnen relatos orales, testimonios históricos, tradiciones religiosas vivas, literatura y leyendas modernas. La mayoría de las ilustraciones de las fichas breves se han creado con IA y se toman libertades artísticas. Las fichas ampliadas utilizan exclusivamente imágenes de archivo con créditos y fuentes reales. Otras fichas incluyen un retrato y una escena alternativa.</p>
<h3>El lugar y el relato</h3><p>Una región indica dónde se cuenta una historia o dónde se sitúa. Cuando son lugares distintos, como en el Ningen, la ficha explica la diferencia. Una misma criatura puede aparecer en varias regiones.</p>
<h3>Lecturas y variantes</h3><p>Cada ficha enlaza las fuentes de su texto, desde museos y archivos hasta obras literarias y recopilaciones de folclore. Algunas están en otros idiomas o en PDF. Elegimos versiones concretas de cada tradición. Pueden existir otras en la misma comunidad.</p>
<h3>Tu colección</h3><p>Los marcadores se guardan en este navegador si permite almacenamiento local. No necesitas cuenta. Puedes compartir cada ficha copiando su dirección.</p></div>`;
function route(){
  const slug=location.hash.slice(1), f=fichas.find(x=>x.slug===slug);
  if(!f&&slug!=='fuentes'){
    if(reader.open)reader.close();
    document.title='Arcana · Bestiario del mundo';return;
  }
  const expanded=f&&fichasExtendidas[f.id],dossier=f&&dossiers[f.id];
  reader.classList.toggle('reader-dossier',!!(expanded||dossier));
  document.title=(f?.name||'Fuentes')+' · Arcana';
  $('#sheet').innerHTML=`<button class="close" aria-label="Cerrar">${icon('close')}</button>`+(expanded?archivoView(f,expanded):dossier?dossierView(f,dossier):f?
    `<div class="detail"><div class="portrait">${artwork(f)}${bookmark(f)}${f.atlas?`<div class="gallery-switch" role="group" aria-label="Ilustraciones de ${esc(f.name)}"><button data-art="0" aria-pressed="true">Retrato</button><button data-art="1" aria-pressed="false">Escena</button></div><p class="art-credit">Interpretaciones originales · IA</p>`:''}</div>
    <div class="copy">
    <div class="label">Ficha ${String(f.id).padStart(2,'0')} · ${f.kind}</div>
    <h2 id="name">${f.name}</h2><p class="origin">${icon('pin')}${f.origin} · ${f.family}</p>
    <p class="alias">${f.alias}</p>
    <h3>${f.title}</h3><p>${f.lead}</p><p>${f.story}</p>
    <aside>${f.note}</aside>
    <h4>Fuentes y lecturas</h4>
    ${f.sources.map(([label,url])=>`<a class="source" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label} ${icon('external')}</a>`).join('')}
    <h4>Historias relacionadas</h4>${f.more.map(id=>mini(get(id))).join('')}
    </div></div>`:about);
  if(!reader.open)reader.showModal();
  reader.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
function closeSheet(){
  history.replaceState(null,'',location.pathname+location.search);
  route();
}
reader.addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
reader.onclick=e=>{if(e.target===reader)closeSheet()};
window.addEventListener('hashchange',route);
render();route();

