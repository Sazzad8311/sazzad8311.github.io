'use strict';
const D=window.Directory;
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
  search:'<circle cx="10.6" cy="10.6" r="7.3"/><path d="m16 16 5 5"/>',
  bookmark:'<path d="M6.5 3.25h11c.83 0 1.5.67 1.5 1.5V21l-7-4.6L5 21V4.75c0-.83.67-1.5 1.5-1.5Z"/>',
  sliders:'<path d="M3 6h3m4 0h11M3 12h11m4 0h3M3 18h5m4 0h9"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  x:'<path d="m6 6 12 12M6 18 18 6"/>',
  sort:'<path d="M8 4v16m-4-4 4 4 4-4M16 20V4m-4 4 4-4 4 4"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
  list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1m-1 7h1m-1 7h1" stroke-width="2.1"/>',
  user:'<circle cx="12" cy="7" r="4"/><path d="M4.5 21v-2.25c0-3 2.9-4.75 7.5-4.75s7.5 1.75 7.5 4.75V21"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  date:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7 3v4m10-4v4M3 10h18m-11 5 2 2 3-4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  school:'<path d="m2 8 10-5 10 5-10 5L2 8zm4 2v6c3.5 3 8.5 3 12 0v-6m4-2v7"/>',
  pin:'<path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  cash:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.1m11.8 0h.1"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  copy:'<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V5c0-1.1.9-2 2-2h9a1 1 0 0 1 1 1v1"/>',
  link:'<path d="M10 13a4.5 4.5 0 0 0 6.6.2l3.1-3.1a4.3 4.3 0 0 0-6.1-6.1l-1.9 1.9M14 11a4.5 4.5 0 0 0-6.6-.2L4.3 14a4.3 4.3 0 0 0 6.1 6.1l1.9-1.9"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.25"/>',
  book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14"/>'
};
function icon(name,n=20) {
  return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
}
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const flagArt={
  USA:'<rect width="36" height="24" fill="#fff"/>'+Array.from({length:7},(_,i)=>'<rect width="36" height="1.85" y="'+3.69*i+'" fill="#c63a4e"/>').join('')+'<rect width="16" height="13" fill="#234786"/>'+Array.from({length:9},(_,i)=>Array.from({length:i%2?5:6},(_,j)=>'<circle cx="'+(1.4+2.65*j+1.32*(i%2))+'" cy="'+(1.3+i*1.3)+'" r=".55" fill="#fff"/>').join('')).join(''),
  Canada:'<rect width="36" height="24" fill="#fff"/><path fill="#df2238" d="M0 0h8v24H0zm28 0h8v24h-8zM18 2l2 5 2.2-1-.9 5 2.7-2.5.7 1.6 2.3-.3-1.4 3 .9.8-5 3.5.5 1.8-3.5-.6v4h-1v-4l-3.5.6.5-1.8-5-3.5.9-.8-1.4-3 2.3.3.7-1.6 2.7 2.5-.9-5 2.2 1Z"/>',
  Australia:'<rect width="36" height="24" fill="#173674"/><path d="m0 0 18 12m0-12L0 12" stroke="white" stroke-width="3"/><path d="m0 0 18 12m0-12L0 12" stroke="#de3447" stroke-width="1.1"/><path d="M9 0v12M0 6h18" stroke="#fff" stroke-width="4.5"/><path d="M9 0v12M0 6h18" stroke="#e33348" stroke-width="2.3"/>'+[[9,18,1.4],[27,4,.85],[22,10,.84],[32,9,.8],[29,13,.6],[27,19,.85]].map(([x,y,k])=>'<path transform="translate('+x+' '+y+') scale('+k+')" d="m0-2.7.6 1.5L2-1.7 1.35-.3 2.6.5 1 .8l.2 1.6L0 1.3l-1.2 1.1L-1 .8-2.6.5l1.25-.8L-2-1.7l1.4.5Z" fill="#fff"/>').join('')
};
function flag(c) {return '<svg class="flag" aria-hidden="true" width="20" height="14" viewBox="0 0 36 24" preserveAspectRatio="none">'+flagArt[c]+'</svg>'}
const marks={
  'University at Albany, SUNY':['A','#502c86','#ffcc57'],'McGill University':['M','#ca162e'],'University of Queensland':['UQ','#502182'],
  'Queen’s University':['Q','#123566','#e7b64b'],'University of Wisconsin–Madison':['W','#bd142e'],'University of Sydney':['S','#c44721'],
  'Toronto Metropolitan University':['TMU','#164fa6','#f9b62b'],'Edith Cowan University':['ECU','#132548'],'University of Connecticut':['U','#102b57'],
  'University of Calgary':['C','#bc122d','#f2bc31'],'Purdue University':['P','#28292a','#c4a46d'],'La Trobe University':['LT','#c61e31'],
  'University of Ottawa':['O','#872945'],'North Dakota State University':['N','#16563c','#e7bc3b'],'University of Tasmania':['T','#292d38'],
  'Utah State University':['U','#132e54'],'Texas Christian University':['TCU','#53298a'],'Polytechnique Montréal':['P','#075997'],
  'Southern Cross University':['SC','#185d6e'],'University of Maine':['M','#1d5283'],'University of North Dakota':['ND','#087753'],'Concordia University':['C','#822440']
};
function monogram(name) {
  const [letter,color,trim]=marks[name]||[name.split(' ').filter(t=>/^[A-Z]/.test(t)).map(t=>t[0]).slice(0,2).join('')||'U','#2c59a0'];
  let inside;
  if(letter==='A') inside='<path fill="'+color+'" stroke="#edb942" stroke-width="2" paint-order="stroke" fill-rule="evenodd" d="M7 43v-6h4L21 9h13L44 37h4v6H31v-6h4l-1.5-5h-12L20 37h4v6Zm17-18h7l-3.5-11Z"/>';
  else if(letter==='M'&&name.startsWith('McGill')) inside='<path d="M10 9h35v18c0 11-8 16-17.5 20C18 43 10 38 10 27Z" fill="'+color+'"/><path d="M12 11h31v11H12Z" fill="white"/>'+[17,27.5,38].map(x=>'<path fill="'+color+'" transform="translate('+x+' 16.5)" d="M0-4-1-2-2-3-1.8 0-4-1-3 1-4 2-.4 2.4 0 4 .4 2.4 4 2 3 1 4-1 1.8 0 2-3 1-2Z"/>').join('')+'<path fill="#fff" d="M17 26q4-1 10 2v10q-6-3-10-2Zm21 0q-4-1-10 2v10q6-3 10-2Z"/><path stroke="#fff" fill="none" d="M15 28v10q7-.8 12.5 2 6-2.8 12.5-2V28"/>';
  else inside='<text x="27.5" y="28.5" text-anchor="middle" dominant-baseline="central" font-size="'+(letter.length===1?40:letter.length===2?26:19)+'" font-weight="bold" letter-spacing="-1.5" font-family="Georgia,serif" fill="'+color+'" stroke="'+(trim||color)+'" stroke-width="'+(trim?2:.55)+'" paint-order="stroke">'+esc(letter)+'</text>';
  return '<div class="monogram" aria-hidden="true"><svg viewBox="0 0 55 55" width="54" height="54">'+inside+'</svg></div>';
}
const readLocal=(k,fallback)=>{try{return JSON.parse(localStorage.getItem('labscout:'+k))??fallback}catch{return fallback}};
const putLocal=(k,value)=>{try{localStorage.setItem('labscout:'+k,JSON.stringify(value));return true}catch{return false}};
const fmt=(s,opts={year:'numeric',month:'short',day:'numeric'})=>new Intl.DateTimeFormat('en-US',{...opts,timeZone:'UTC'}).format(new Date(s+'T00:00:00Z'));
const pr='PhD';
const levels=[pr,'Master’s'];
const statuses=['Saved','Preparing','Contacted','Applied','Interview','Offer','Closed'];
const opportunityChoices={country:D.countries,degree:levels,field:D.groups,funding:['Amount listed','GRA',...D.types],audience:D.audiences,source:D.sources,period:['Next 14 days','Next 30 days','Until filled']};
const categoryNames={'USA':'United States','Unspecified':'Ask the lab','Funded':'Other funding','GRA':'Research assistantship'};
const professorChoices={country:D.countries,degree:levels,method:D.methods,field:D.groups,history:['Past calls'],source:D.sources};
let choices=opportunityChoices,facets=Object.keys(choices);
let positions=[],people=[],allRecords=new Map();
const isPeople=()=>route==='professors';
const isDirectory=()=>route==='explore'||isPeople();
const noun=n=>isPeople()?(n===1?'professor':'professors'):(n===1?'opportunity':'opportunities');
const heroDefault=[$('#hero-title').innerHTML,$('.hero p').textContent];
const modal=$('#modal'),drawer=$('#filter-drawer');
let data,rows=[],filters={},route='explore',entry=null,ready=false,toastTimer,searchTimer,restoreFocus=null;
let saved=readLocal('saved',{}), view=readLocal('view','list')==='grid'?'grid':'list',limit=10,month='',onlySaved=false;
const savedIDs=()=>Object.keys(saved).filter(k=>saved[k]&&typeof saved[k]==='object');
function toast(message) {
  clearTimeout(toastTimer);
  const place=modal.open?modal:document.body;
  const el=$('#toast');place.append(el);el.textContent=message;el.classList.add('show');
  toastTimer=setTimeout(()=>el.classList.remove('show'),2600);
}
function getParams() {
  const p=new URLSearchParams(location.search);
  const page=p.get('page');
  const previous=route;
  route=['deadlines','saved','professors'].includes(page)?page:'explore';
  if(previous!==route)limit=10;
  rows=isPeople()?people:positions;
  choices=isPeople()?professorChoices:opportunityChoices;
  facets=Object.keys(choices);
  const secondary=isPeople()?'professor':'deadline';
  $('.sort .sr').textContent=isPeople()?'Sort professors':'Sort opportunities';
  $('#sort').options[1].value=secondary;
  $('#sort').options[1].textContent=isPeople()?'Professor A–Z':'Deadline soonest';
  filters={q:(p.get('q')||'').slice(0,140),sort:['university',secondary].includes(p.get('sort'))?p.get('sort'):'recent'};
  facets.forEach(k=>filters[k]=[...new Set(p.getAll(k).filter(t=>choices[k].includes(t)))]);
  entry=p.get('profile')||p.get('opening');
  $('#query').value=filters.q;
  $('#sort').value=filters.sort;
}
function directoryURL(current=route,id=null) {
  const url=new URL(location.pathname,location.href);
  if(current!=='explore')url.searchParams.set('page',current);
  if(current===route&&isDirectory()) {
    if(filters.q)url.searchParams.set('q',filters.q);
    if(filters.sort!=='recent')url.searchParams.set('sort',filters.sort);
    for (const k of facets) for (const v of filters[k]) url.searchParams.append(k,v);
  }
  if(id)url.searchParams.set(allRecords.get(id)?.isProfile?'profile':'opening',id);
  return url;
}
function navigate(page,clear=false) {
  closeMenu();
  if(modal.open) closeModal();
  if(clear&&isDirectory()) resetFilters(false);
  month='';onlySaved=false;
  const next=directoryURL(page);
  if(next.href!==location.href)history.pushState({},'',next);
  getParams(); renderRoute(); window.scrollTo(0,0);
}
function closeMenu() {
  $('#main-nav').classList.remove('open');$('[data-action="menu"]').setAttribute('aria-expanded','false');
}
function resetFilters(draw=true) {
  filters.q='';$('#query').value='';
  facets.forEach(k=>filters[k]=[]);
  if(draw) changed();
}
function changed() {
  limit=10;filters.q=$('#query').value.trim();
  history.replaceState({},'',directoryURL());
  render();
}
function filterCount(){return facets.reduce((sum,k)=>sum+filters[k].length,0)}
function makeFacets() {
  $('#filters').innerHTML=facets.map((k,i)=>'<details '+(i<3||filters[k].length?'open':'')+'><summary>'+esc(D.titles[k])+icon('down',17)+'</summary><div class="options">'+choices[k].filter(v=>rows.some(x=>x.options[k].includes(v))).map(v=>'<label><input type="checkbox" name="'+k+'" value="'+esc(v)+'">'+(k==='country'?flag(v):'')+'<span>'+esc(categoryNames[v]||v)+'</span><small></small></label>').join('')+'</div></details>').join('');
}
function refreshFacets(hits) {
  const count=filterCount();
  $('#filter-text').textContent='Filters'+(count?' ('+count+')':'');
  $('#reset').disabled=!count&&!filters.q;
  $('#apply').textContent='Show '+hits.length+' '+noun(hits.length);
  const counts={};
  for(const k of facets) {
    counts[k]={};
    for (const x of rows) if(x.active&&D.matches(x,filters,k)) for(const v of x.options[k])counts[k][v]=(counts[k][v]||0)+1;
  }
  $$('#filters input').forEach(el=>{
    const n=counts[el.name][el.value]||0;
    el.checked=filters[el.name].includes(el.value);
    el.disabled=!n&&!el.checked;
    el.parentNode.querySelector('small').textContent=n;
    if(el.checked)el.closest('details').open=true;
  });
  const chip=(k,v)=>'<button type="button" class="chip" data-remove="'+k+'" data-value="'+esc(v)+'" aria-label="Remove '+esc(v)+'">'+esc(categoryNames[v]||v)+icon('x',15)+'</button>';
  $('#applied').innerHTML=(filters.q?chip('q',filters.q):'')+facets.map(k=>filters[k].map(v=>chip(k,v)).join('')).join('')+(count||filters.q?'<button class="link-btn share-search" data-action="share-search">'+icon('link',16)+' Copy search</button>':'');
  $$('#quick button:not([data-route])').forEach(b=>{
    const {facet,value,suggest}=b.dataset;
    b.setAttribute('aria-pressed',String(facet?filters[facet].includes(value):D.clean(suggest)===D.clean(filters.q)));
  });
}
function badges(x) {
  if(x.isProfile) {
    const color=x.method==='Email welcome'?'money':x.method==='Program first'?'degree':'money conditional';
    return '<div class="badges"><span class="badge '+color+'">'+esc(x.method)+'</span><span class="badge degree">'+x.degrees.map(esc).join(' / ')+'</span>'+
      x.tags.slice(0,2).map(t=>'<span class="badge topic">'+esc(t)+'</span>').join('')+'</div>';
  }
  return '<div class="badges"><span class="badge degree">'+x.options.degree.map(esc).join(' / ')+'</span><span class="badge money '+(x.fundingType==='Conditional'?'conditional':'')+'">'+esc(x.amount||x.fundingType)+'</span>'+x.tags.slice(0,2).map(v=>'<span class="badge topic">'+esc(v)+'</span>').join('')+'</div>';
}
function saveBtn(x,long=false) {
  const set=!!saved[x.id];
  return '<button type="button" class="save-btn '+(long?'control':'icon-btn')+'" data-save="'+esc(x.id)+'" aria-pressed="'+set+'" aria-label="'+(set?'Remove from saved':'Save')+' '+esc(x.title)+'" title="'+(set?'Remove from saved':x.isProfile?'Save professor':'Save opportunity')+'">'+icon('bookmark',21)+(long?(set?'Saved':'Save'):'')+'</button>';
}
function dateLabel(x) {
  if(x.isProfile)return esc(x.method);
  if(x.closed)return 'Closed';
  if(!x.active)return x.expired?'Deadline passed':'Check availability';
  if(!x.next)return x.untilFilled?'Until filled':'No date listed';
  const group=x.next.label.match(/^(International|Domestic|Canadian residents)\b/i);
  const label=x.next.kind==='priority'?x.next.label:group?group[0]:x.next.label==='Submit before'?'Before':'Apply by';
  return esc(label)+' '+fmt(x.next.date);
}
function school(x) {
  return '<div class="institution"><span>'+esc(x.university)+'</span><i></i><span>'+flag(x.country)+esc(x.country)+'</span></div>';
}
function titleLink(x) {
  return '<a data-open="'+x.id+'" href="'+esc(directoryURL(route,x.id).href)+'">'+esc(x.title)+'</a>';
}
function profileCard(x) {
  const info=x.current.length?'Also recruiting':x.options.history.length&&x.method!=='Past recruitment'?'Past call on file':'';
  return '<article class="card profile-card">'+monogram(x.university)+'<div class="card-intro"><h3>'+titleLink(x)+'</h3>'+school(x)+'</div>'+saveBtn(x)+
    '<div class="meta"><span>'+icon('book',16)+esc(x.lab)+'</span></div><div class="card-end">'+badges(x)+
    (info?'<span class="deadline">'+icon('info',15)+esc(info)+'</span>':'')+'</div></article>';
}
function card(x) {
  if(x.isProfile)return profileCard(x);
  return '<article class="card">'+monogram(x.university)+'<div class="card-intro"><h3>'+titleLink(x)+'</h3>'+school(x)+'</div>'+saveBtn(x)+
    '<div class="meta"><span>'+icon('user',16)+esc(x.professor)+'</span>'+(x.start.startsWith('Confirm')?'':'<span>'+icon('calendar',16)+esc(x.start)+'</span>')+'</div><div class="card-end">'+badges(x)+'<span class="deadline">'+icon('clock',16)+dateLabel(x)+'</span></div></article>';
}
function render() {
  const hits=D.search(rows,filters);
  refreshFacets(hits);
  $('#total').textContent=hits.length+' '+noun(hits.length);
  $('#cards').className='cards '+view;
  $('#cards').innerHTML=hits.length? hits.slice(0,limit).map(card).join(''):empty(isPeople()?'No matching professors':'No matching opportunities','Try a broader topic or remove a filter to include more labs.','reset','Clear search and filters','search');
  $('#cards').setAttribute('aria-busy','false');
  $$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(view===b.dataset.view)));
  $('#pagination').innerHTML=hits.length>limit?'<button type="button" class="control" data-action="more">Show '+Math.min(10,hits.length-limit)+' more '+icon('down',16)+'</button><span>'+limit+' of '+hits.length+' shown</span>':'';
}
function empty(title,body,action,btn,symbol='bookmark') {
  return '<div class="empty">'+icon(symbol,32)+'<h3>'+esc(title)+'</h3><p>'+esc(body)+'</p><button class="primary" data-action="'+action+'">'+btn+'</button></div>';
}
function updateSaveNumber() {$('#save-number').textContent=savedIDs().length}
function renderRoute() {
  if(!ready)return;
  updateSaveNumber();
  $$('[data-route]').forEach(b=>{if(b.dataset.route===route)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  $('.skip').href=isDirectory()?'#results':'#workspace';
  $('.skip').textContent=isPeople()?'Skip to professors':route==='explore'?'Skip to opportunities':'Skip to content';
  $('#hero').hidden=$('#results').hidden=!isDirectory();
  $('#workspace').hidden=isDirectory();
  if(isDirectory()){
    $('#hero-title').innerHTML=isPeople()?'Find a <em>supervisor.</em>':heroDefault[0];
    $('.hero p').textContent=isPeople()?'Find labs that welcome inquiries or have recruited before. Confirm funding for your intended term.':heroDefault[1];
    $('#hero').classList.toggle('people',isPeople());
    $('#sidebar').setAttribute('aria-label',isPeople()?'Professor filters':'Opportunity filters');
    drawer.setAttribute('aria-label',isPeople()?'Filter professors':'Filter opportunities');
    buildQuick();
    makeFacets();
    render();
  }else if(route==='deadlines')renderDeadlines();
  else renderSaved();
  document.title=(isPeople()?'Professors':route==='deadlines'?'Deadlines':route==='saved'?'Saved':'Funded PhD and master’s opportunities')+' | LabScout';
  if(entry)openDetails(entry,false);
}
function storedRows() {
  return savedIDs().map(id=>allRecords.get(id)||{id,title:saved[id].title||'Archived opportunity',university:saved[id].university,source:saved[id].source,events:[],active:false,archived:true});
}
function renderSaved() {
  const items=storedRows();
  const header='<div class="page-head"><div><h1>Saved</h1><p>Track professors and applications in this browser. Export a copy before switching devices.</p></div>'+
    (items.length?'<button class="control" data-action="csv">'+icon('download',17)+' Export CSV</button>':'')+'</div>';
  const contents=items.length?'<div class="saved-rows">'+items.map(x=>'<article class="tracker">'+monogram(x.university||'Lab')+'<div><h3>'+(x.archived?esc(x.title):titleLink(x))+'</h3><p>'+esc(x.university)+'</p><span class="deadline">'+icon('clock',16)+(x.archived?'Archived by LabScout':dateLabel(x))+'</span></div><label class="control select-box"><span class="sr">Application status for '+esc(x.title)+'</span><select data-stage="'+esc(x.id)+'">'+statuses.map(v=>'<option '+(v===saved[x.id].stage?'selected':'')+'>'+v+'</option>').join('')+'</select>'+icon('down',17)+'</label>'+saveBtn(x)+'</article>').join('')+'</div>':empty('Your saved list is empty','Use the bookmark on a listing to save it here and track your progress.','explore','Explore opportunities');
  $('#workspace').innerHTML=header+contents;
}
function eventRows(){
  return positions.filter(x=>x.active&&(!onlySaved||saved[x.id])).flatMap(x=>x.events.map(t=>({...t,x}))).sort((a,b)=>a.date.localeCompare(b.date)||a.x.title.localeCompare(b.x.title));
}
function renderDeadlines() {
  const dates=eventRows();
  const months=[...new Set(dates.map(e=>e.date.slice(0,7)))];
  if(!months.includes(month))month='';
  const filtered=dates.filter(t=>t.date.startsWith(month));
  let last='';
  $('#workspace').innerHTML='<div class="page-head"><div><h1>Upcoming deadlines</h1><p>Dates follow the university’s local time. Check the source for the exact cutoff.</p></div>'+(filtered.length?'<button class="control" data-action="ical-all">'+icon('download',17)+' Export calendar</button>':'')+'</div><div class="cal-filters"><label class="control select-box"><span class="sr">Choose a month</span><select id="month"><option value="">All months</option>'+months.map(m=>'<option value="'+m+'" '+(month===m?'selected':'')+'>'+fmt(m+'-01',{month:'long',year:'numeric'})+'</option>').join('')+'</select>'+icon('down',17)+'</label><label class="inline-label"><input type="checkbox" id="saved-only" '+(onlySaved?'checked':'')+'> Saved only</label><span>'+filtered.length+(filtered.length===1?' date':' dates')+'</span></div>'+
    (filtered.length?filtered.map(({x,date,label,kind})=>{
      const heading=last===date?'':'<h2 class="when">'+fmt(date,{weekday:'long',month:'long',day:'numeric',year:'numeric'})+'</h2>';last=date;
      return heading+'<article class="cal-item"><div><h3>'+titleLink(x)+'</h3>'+school(x)+'</div><div class="event-kind '+(kind==='priority'?'soft':'')+'">'+esc(label)+(kind==='priority'&&!/priority/i.test(label)?' · Priority':'')+'</div>'+saveBtn(x)+'</article>';
    }).join(''):empty('No upcoming dates here',onlySaved?'Some labs review applicants until a position is filled. Check your saved list for those calls.':'Listings without a dated cutoff are still available under Explore.',onlySaved?'all-dates':'explore',onlySaved?'Show all dates':'Explore opportunities','calendar'));
}
function showModal(html) {
  document.body.append($('#toast'));
  modal.innerHTML='<div class="dialog-body"><button type="button" class="icon-btn close" data-action="close" aria-label="Close dialog">'+icon('x',23)+'</button>'+html+'</div>';
  if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function closeModal() {
  document.body.append($('#toast'));
  if(entry) {entry=null;history.replaceState({},'',directoryURL());}
  if(modal.open)modal.close();
  if(restoreFocus?.isConnected)restoreFocus.focus({preventScroll:true});
  else if(restoreFocus?.dataset.open) document.querySelector('[data-open="'+restoreFocus.dataset.open+'"]')?.focus({preventScroll:true});
  restoreFocus=null;
}
function sourceLink(href,txt,cls='link-btn') {
  return '<a href="'+esc(href)+'" class="'+cls+'" target="_blank" rel="noopener noreferrer">'+esc(txt)+'</a>';
}
function profileDetails(x) {
  const head='<div class="detail-head">'+monogram(x.university)+'<div><strong>'+esc(x.university)+'</strong><span>'+flag(x.country)+esc(x.city)+', '+esc(x.country)+'</span></div></div>';
  const prior=x.prior.map(t=>'<li>'+sourceLink(t.source,t.title)+(t.date?' · Deadline passed '+fmt(t.date):' · Closed')+
    (t.post?' · '+sourceLink(t.post,'Previous LinkedIn post'):'')+'</li>').join('');
  const active=x.current.map(t=>'<li><a class="link-btn" href="'+esc(directoryURL('explore',t.id).href)+'">'+esc(t.title)+'</a></li>').join('');
  const historical=x.method==='Past recruitment';
  const caution=historical?'This profile records past recruitment. No new place or funding has been confirmed.':
    'Confirm whether the professor has space and funding for your intended term.';
  showModal(head+'<h2 id="modal-title">'+esc(x.professor)+'</h2>'+badges(x)+'<h3>'+esc(x.lab)+'</h3><p>'+esc(x.description)+'</p>'+
    (x.past||prior?'<div class="past-note"><h3>Previous recruitment</h3>'+(x.past?'<p>'+esc(x.past)+'</p>':'')+(prior?'<ul>'+prior+'</ul>':'')+'</div>':'')+
    (active?'<h3>Current funded listings</h3><ul class="direct-links">'+active+'</ul>':'')+
    '<h3>'+(historical?'How to check for updates':x.method==='Program first'?'How to apply':x.method==='Check first'?'Check availability':'How to get in touch')+'</h3>'+
    '<p>'+esc(x.contact)+'</p>'+(x.email?'<a class="contact-email" href="mailto:'+esc(x.email)+'">'+esc(x.email)+'</a>':'')+
    '<h3>Funding</h3><p>'+esc(x.fundingNote&&!x.needsReview?x.fundingNote:caution)+'</p>'+
    '<div class="sources"><span>Source checked '+fmt(x.checked)+'</span>'+x.extra.map(a=>sourceLink(a.url,a.label)).join('')+'</div>'+
    '<div class="detail-actions">'+sourceLink(x.source,x.derived?'View previous notice':x.sourceType==='Lab'?'Visit lab website':x.sourceType==='LinkedIn'?'Read LinkedIn post':x.sourceType==='University'?'Visit university page':'Visit faculty page','primary')+
    saveBtn(x,true)+'<button class="control copy-btn" data-action="share">'+icon('link',18)+' Copy link</button></div>');
}
function openDetails(id,push=true) {
  const x=allRecords.get(id);
  if(push) {
    restoreFocus=document.activeElement;
    history.pushState({detail:true},'',directoryURL(route,id));
  }
  entry=id;
  if(!x){showModal('<h2 id="modal-title">Listing unavailable</h2><p>This opening may have closed or been removed since the link was shared.</p><button class="primary" data-action="close">Return to directory</button>');return}
  if(x.isProfile){profileDetails(x);return}
  const profile=people.find(p=>D.personKey(x)===D.personKey(p));
  if(x.expired&&profile){entry=profile.id;profileDetails(profile);return}
  const cross=profile?'<p class="prof-link"><a class="link-btn" href="'+esc(directoryURL('professors',profile.id).href)+'">See '+esc(profile.professor)+'’s supervision profile</a></p>':'';
  const dated=x.dates.map(t=>'<li><span>'+esc(t.label)+(t.kind==='priority'&&!/priority/i.test(t.label)?' (priority)':'')+'</span><time datetime="'+t.date+'">'+fmt(t.date)+(t.date<x.today?' · Passed':'')+'</time></li>').join('');
  const urgency=x.expired?'This deadline has passed.':x.stale?'This listing needs a fresh source check.':'';
  showModal('<div class="detail-head">'+monogram(x.university)+'<div><strong>'+esc(x.university)+'</strong><span>'+flag(x.country)+esc(x.city)+', '+esc(x.country)+'</span></div></div><h2 id="modal-title">'+esc(x.title)+'</h2>'+badges(x)+
    (urgency?'<p class="warning">'+urgency+' Confirm availability with the lab.</p>':'')+
    '<p>'+esc(x.description)+'</p><div class="detail-meta"><span>'+icon('user',18)+esc(x.professor)+'</span><span>'+icon('book',18)+esc(x.lab)+'</span><span>'+icon('school',18)+esc(x.degrees.join(' / '))+'</span><span>'+icon('calendar',18)+esc(x.start)+'</span></div>'+
    '<h3>Funding'+(x.amount?' · '+esc(x.amount):'')+'</h3><p>'+esc(x.funding)+'</p><h3>Who can apply</h3><p>'+esc(x.eligibility)+' '+esc(x.international==='Unspecified'?'The call does not confirm international eligibility.':x.international==='International welcome'?'International applicants may apply.':'')+'</p>'+
    cross+'<h3>How to apply</h3><p>'+esc(x.apply)+'</p><div class="dates">'+(dated?'<ul>'+dated+'</ul>':'')+(x.untilFilled?'<p>Applications are reviewed until the position is filled. Apply early.</p>':!dated?'<p>No closing date is listed. Confirm the program deadline with the university.</p>':'')+
    (x.events.length&&x.active?'<button class="link-btn" data-action="ical">'+icon('calendar',16)+' Add to calendar</button>':'')+'</div>'+
    '<div class="sources"><span>'+esc(x.sourceType)+' source · Checked '+fmt(x.checked)+'</span>'+x.extra.map(a=>sourceLink(a.url,a.label)).join('')+'</div><div class="detail-actions">'+sourceLink(x.source,x.sourceType==='LinkedIn'?'View LinkedIn post':'View original listing','primary')+saveBtn(x,true)+'<button class="control copy-btn" data-action="share">'+icon('link',18)+' Copy link</button></div>');
}
function about() {
  closeMenu();
  showModal('<h2 id="modal-title">How LabScout works</h2><p>LabScout collects research opportunities from professors recruiting graduate students in the USA, Canada and Australia. It is independent of the universities listed.</p>'+
  '<h3>Finding a supervisor</h3><p>The professor directory includes standing invitations and past calls. “Email welcome” means the lab explicitly invites inquiries. “Program first” means to follow the university application route. “Check first” means capacity or timing needs confirmation. A past call records previous recruitment only. Never assume the same funding is still available.</p>'+
  '<h3>Where listings come from</h3><p>Daily searches cover public LinkedIn posts, university pages and faculty or lab websites. Posts behind a sign-in screen may be missed. We look for a named supervisor, a research degree and a stated source of funding. Each listing links to the original call.</p>'+
  '<h3>Reading the funding terms</h3><p>“Fully funded” means the call uses that description or explicitly includes both a stipend and tuition coverage. A stipend alone may leave fees to pay. Conditional support depends on a further decision. Ask for the terms in your offer letter.</p>'+
  '<p>The GRA filter finds graduate research assistantships. Some labs offer a choice of research or teaching appointments. Check each listing for the funding terms and ask which appointment you would receive.</p>'+
  '<h3>Finding an opening</h3><p>Select several options within a filter to include any of them. Different filters work together. “Master’s” includes thesis degrees such as MSc, MASc and MPhil. The eligibility filter reflects what the announcement states.</p>'+
  '<h3>Dates and applications</h3><p>“Newest first” uses the date added to LabScout. Priority dates are for early review or funding. After the last application deadline, a call leaves Explore. Look under Professors to find the supervisor and past calls. Listings also leave Explore after 45 days without a source check. Labs may fill places earlier.</p>'+
  '<p>Open the original listing to confirm requirements before applying. LabScout never collects application documents. Saved positions and their statuses stay in this browser. Calendar exports are snapshots.</p>'+
  '<div class="sources">Last directory search · '+fmt(data.lastSearch)+'</div>');
}
function persistSaved(){
  const ok=putLocal('saved',saved);updateSaveNumber();return ok;
}
function toggleSave(id) {
  const x=allRecords.get(id);
  if(saved[id])delete saved[id];
  else if(x)saved[id]={stage:statuses[0],title:x.title,university:x.university,source:x.source};
  const ok=persistSaved();
  $$('[data-save]').filter(b=>b.dataset.save===id).forEach(b=>{
    if(!x)return;
    const set=!!saved[id],label=set?'Remove from saved':x.isProfile?'Save professor':'Save opportunity';
    b.setAttribute('aria-pressed',String(set));b.title=label;b.setAttribute('aria-label',label+' '+x.title);
    if(b.classList.contains('control'))b.innerHTML=icon('bookmark',21)+(set?'Saved':'Save');
  });
  if(route==='saved')renderSaved();
  if(route==='deadlines'&&onlySaved)renderDeadlines();
  toast(!ok?'Browser storage is unavailable. Changes last for this tab only.':saved[id]?'Saved to your list':'Removed from your list');
}
async function copy(value) {
  try {await navigator.clipboard.writeText(value);toast('Link copied')}
  catch {window.prompt('Copy this link',value)}
}
function downloadFile(text,filename,mime) {
  const url=URL.createObjectURL(new Blob([text],{type:mime}));
  const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
}
function exportCSV() {
  const cell=v=>{let s=String(v??'');if(/^[=+@\-\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};
  const lines=[['Opportunity or professor','University','Country','Professor','Status','Degree','Funding','Upcoming dates','Source','Contact method','Email'],...storedRows().map(x=>[x.title,x.university,x.country,x.professor,saved[x.id].stage,x.degrees?.join(' / '),x.active?x.funding:dateLabel(x),x.active?x.events.map(t=>t.label+' '+t.date).join(' | '):'',x.source,x.method,x.email])];
  downloadFile('\ufeff'+lines.map(l=>l.map(cell).join(',')).join('\r\n'),'labscout-saved.csv','text/csv;charset=utf-8');
}
function calendar(events) {
  if(!events.length)return;
  const z=s=>s.replaceAll('-','');
  const safe=s=>s.replaceAll('\\','\\\\').replaceAll(';','\\;').replaceAll(',','\\,').replace(/\r?\n/g,'\\n');
  const stamp=new Date().toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','CALSCALE:GREGORIAN','PRODID:-//LabScout//Funding deadlines//EN'];
  for(const {date,label,kind,x} of events) {
    lines.push('BEGIN:VEVENT','UID:'+x.id+'-'+z(date)+'-'+D.clean(label).replaceAll(' ','-')+'@labscout',
      'DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+z(date),'DTEND;VALUE=DATE:'+z(D.iso(new Date(Date.parse(date)+D.day))),
      'SUMMARY:'+safe(label+(kind==='priority'&&!/priority/i.test(label)?' (priority)':'')+' | '+x.university+' | '+x.title),
      'DESCRIPTION:'+safe(x.professor+'\nCheck the local submission time and eligibility at '+x.source),
      'URL:'+x.source,'TRANSP:TRANSPARENT','END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  const bytes=new TextEncoder();
  function fold(l){
    let out='',len=0;
    for(const c of l){let size=bytes.encode(c).length;if(len+size>75){out+='\r\n ';len=1}out+=c;len+=size}
    return out;
  }
  downloadFile(lines.map(fold).join('\r\n')+'\r\n','labscout-deadlines.ics','text/calendar;charset=utf-8');
}
function reveal(){
  const top=$('#results').getBoundingClientRect().top;
  if(top>100||top<0)$('#results').scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function syncFilterPanel(){
  $('#query').placeholder=matchMedia('(max-width:385px)').matches?'Search topics':matchMedia('(max-width:590px)').matches?'Topic, name or school':'Search by topic, professor, or university';
  const small=matchMedia('(max-width: 860px)').matches;
  if(!small&&drawer.open) drawer.close();
  const holder=$(small?'#mobile-filters':'#sidebar');
  if(!holder.contains($('#filter-body')))holder.append($('#filter-body'));
}
function showRows(n=10){
  const old=$$('#cards article').length;limit+=n;render();
  $$('#cards article h3 a')[old]?.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');
  if(!e.target.closest('#main-nav,.mobile-nav'))closeMenu();
  if(!b)return;
  if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
  const p=b.dataset;
  if(p.action==='retry'){location.reload();return}
  if(p.action==='menu'){
    const open=$('#main-nav').classList.toggle('open');
    b.setAttribute('aria-expanded',String(open));return;
  }
  if(!ready)return;
  if(p.route){e.preventDefault();navigate(p.route,p.route===route&&isDirectory());return}
  if(p.open){e.preventDefault();openDetails(p.open);return}
  if(p.save){toggleSave(p.save);return}
  if(p.view){view=p.view;putLocal('view',view);render();return}
  if(p.remove){
    if(p.remove==='q')$('#query').value='';
    else filters[p.remove]=filters[p.remove].filter(a=>a!==p.value);
    changed();return;
  }
  if(p.facet){
    const selected=filters[p.facet];
    filters[p.facet]=selected.includes(p.value)?selected.filter(v=>v!==p.value):[p.value];
    changed();return;
  }
  if(p.suggest){
    $('#query').value=filters.q===p.suggest?'':p.suggest;changed();return;
  }
  switch(p.action){
    case 'reset': resetFilters();break;
    case 'explore': navigate('explore',true);break;
    case 'about': about();break;
    case 'close': closeModal();break;
    case 'share': {const url=new URL(location.pathname,location.href);const item=allRecords.get(entry);if(item?.isProfile)url.searchParams.set('page','professors');url.searchParams.set(item?.isProfile?'profile':'opening',entry);copy(url.href);break}
    case 'share-search': copy(directoryURL().href);break;
    case 'more': showRows();break;
    case 'filters': syncFilterPanel();drawer.showModal();break;
    case 'apply': drawer.close();reveal();break;
    case 'all-dates': onlySaved=false;renderDeadlines();break;
    case 'csv': exportCSV();break;
    case 'ical':calendar(eventRows().filter(t=>t.x.id===entry));break;
    case 'ical-all':calendar(eventRows().filter(t=>t.date.startsWith(month)));break;
  }
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(!ready)return;
  if(el.matches('#filters input')){
    filters[el.name]=$$('#filters input:checked').filter(b=>b.name===el.name).map(b=>b.value);
    changed();
  }
  if(el.id==='sort'){filters.sort=el.value;changed()}
  if(el.id==='month'){month=el.value;renderDeadlines()}
  if(el.id==='saved-only'){onlySaved=el.checked;renderDeadlines()}
  if(el.dataset.stage){
    saved[el.dataset.stage].stage=el.value;
    toast(persistSaved()?'Application status updated':'Status kept for this tab only');
  }
});
$('#query').addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{if(ready&&isDirectory()&&!entry)changed()},130)});
$('#search').addEventListener('submit',e=>{e.preventDefault();if(!ready)return;clearTimeout(searchTimer);changed();reveal()});
modal.addEventListener('cancel',e=>{e.preventDefault();closeModal()});
[modal,drawer].forEach(el=>el.addEventListener('click',e=>{
  const rect=el.getBoundingClientRect();
  if(e.target===el&&(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom))el===modal?closeModal():drawer.close();
}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
window.addEventListener('resize',syncFilterPanel);
window.addEventListener('popstate',()=>{if(modal.open){entry=null;closeModal()}if(drawer.open)drawer.close();getParams();renderRoute()});
window.addEventListener('storage',e=>{if(e.key==='labscout:saved'){saved=readLocal('saved',{});renderRoute()}});
function populate(incoming) {
  data=incoming;
  positions=data.openings.map(x=>D.enrich(x));
  people=D.profiles(data);
  allRecords=new Map([...positions,...people].map(x=>[x.id,x]));
  const today=D.dateIn('America/Chicago'),last=data.lastSearch;
  $('#updated').innerHTML='<i></i>'+(last===today?'Updated today':'Checked '+fmt(last,{month:'short',day:'numeric'}));
  $('#updated').title='Last directory search: '+fmt(last);
  $('#updated').classList.toggle('past',Date.parse(today)-Date.parse(last)>D.day*2);
  $('#footer-status').textContent='Last search '+fmt(last)+' · Check deadlines with each university.';
  getParams();syncFilterPanel();ready=true;renderRoute();
}
function buildQuick() {
  const quickFilters=isPeople()?[['method','Email welcome','Professors who welcome email'],['history','Past calls','Past calls'],['source','LinkedIn','Profiles with LinkedIn posts']]:[['source','LinkedIn','LinkedIn posts'],['funding','GRA','GRA · Graduate research assistantships']];
  $('#quick').innerHTML='<span>Try</span>'+quickFilters.filter(([k,v])=>rows.some(x=>x.active&&x.options[k].includes(v)))
    .map(([k,v,title])=>'<button type="button" data-facet="'+k+'" data-value="'+v+'" title="'+title+'" aria-label="'+title+'">'+v+'</button>').join('')+
    (isPeople()?'':'<button type="button" data-route="professors">Professors</button>')+
    (isPeople()?[]:['Machine learning']).filter(q=>rows.some(x=>x.active&&D.matches(x,{q}))).map(q=>'<button type="button" data-suggest="'+q+'">'+q+'</button>').join('');

}
async function fetchData(href) {
  const r=await fetch(href,{cache:'no-cache',credentials:'omit',signal:AbortSignal.timeout(12000)});
  if(!r.ok)throw Error('No directory response');
  return D.validate(await r.json());
}
const githubFeed='https://sazzad8311.github.io/labscout/opportunities.json';
const mirror=/\.chatgpt(?:-team)?\.site$/.test(location.hostname);
async function loadBoard() {
  try {
    const local=await fetchData('opportunities.json');populate(local);
    if(mirror) {
      try {
        const newer=await fetchData(githubFeed);
        if(newer.lastSearch>local.lastSearch)populate(newer);
      } catch {/* The bundled edition works independently of the public feed. */}
    }
  } catch (err) {
    console.error(err);
    $('#cards').innerHTML=empty('The directory could not load','Check your internet connection and reload the listings.','retry','Try again','info');
    $('#cards').setAttribute('aria-busy','false');
  }
}
loadBoard();
