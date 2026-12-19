/* Data model used by the board, deadline calendar, and maintenance checks. */
(function(root) {
  'use strict';
  const countries = ['USA', 'Canada', 'Australia'];
  const types = ['Fully funded', 'Stipend', 'Scholarship', 'Assistantship', 'Funded', 'Conditional'];
  const groups = ['Computer science','Engineering','Life sciences','Environment','Health sciences','Mathematics','Social sciences','Physical sciences','Agriculture'];
  const audiences = ['International welcome','International only','Domestic only','Unspecified'];
  const sources = ['University','Faculty','Lab','LinkedIn'];
  const titles = {country:'Country',degree:'Degree level',field:'Research field',funding:'Funding',audience:'Applicant eligibility',source:'Source',period:'Deadline'};
  const day=86400000;
  const dateRE=/^\d{4}-\d{2}-\d{2}$/;
  const iso=d=>d.toISOString().slice(0,10);
  const datestring=s=>dateRE.test(s)&&Number.isFinite(Date.parse(s))&&iso(new Date(s))===s;
  const dateIn=(tz,d=new Date())=>new Intl.DateTimeFormat('sv-SE',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
  function zone(x) {
    if (x.timezone) return x.timezone;
    if (x.country==='Australia') return x.city.endsWith('WA')?'Australia/Perth':x.city.endsWith('QLD')?'Australia/Brisbane':'Australia/Sydney';
    if (x.country==='Canada') return x.city.endsWith('AB')?'America/Edmonton':x.city.endsWith('BC')?'America/Vancouver':'America/Toronto';
    if (/(TX|ND|WI|IL|MN|MO|KS|OK|IA|AL|NE|LA|MS|AR)$/.test(x.city)) return 'America/Chicago';
    if (/(UT|CO|NM|MT|WY)$/.test(x.city)) return 'America/Denver';
    if (/(CA|WA|OR|NV)$/.test(x.city)) return 'America/Los_Angeles';
    return 'America/New_York';
  }
  function urlOK(str) {
    try { const u=new URL(str); return u.protocol==='https:' && !u.username && !u.password && u.hostname.includes('.') && !/\s/.test(str) } catch {return false}
  }
  function validate(data) {
    if (!data || !datestring(data.lastSearch) || !Array.isArray(data.openings)) throw Error('Invalid directory');
    const seen=new Set();
    for (const x of data.openings) {
      const fail=k=>{throw Error('Invalid '+k+' for '+x.id)};
      for(const k of ['id','title','university','country','city','professor','lab','start','fundingType','funding','description','international','eligibility','apply','source','sourceType']) {
        if(typeof x[k]!=='string'||!x[k].trim()) fail(k);
      }
      if(!/^[a-z0-9-]+$/.test(x.id)||seen.has(x.id)) fail('id');
      seen.add(x.id);
      if(!datestring(x.checked)||!datestring(x.added)||x.checked<x.added||x.checked>data.lastSearch) fail('review dates');
      if(!countries.includes(x.country)||!types.includes(x.fundingType)||!sources.includes(x.sourceType)||!audiences.includes(x.international)) fail('category');
      if(typeof x.amount!=='string'||typeof x.untilFilled!=='boolean') fail('funding or deadline');
      if(x.researchAssistantship!==undefined&&typeof x.researchAssistantship!=='boolean') fail('research assistantship');
      for(const k of ['tags','fields','degrees']) if(!Array.isArray(x[k])||!x[k].length||x[k].some(v=>typeof v!=='string'||!v.trim())) fail(k);
      if(x.fields.some(f=>!groups.includes(f))) fail('field');
      if(x.degrees.some(d=>!['PhD','MS','MA','MSc','MASc','MPhil','MRes','MEng','Master’s','MFA','MMath','MEd'].includes(d))) fail('degree');
      if(!urlOK(x.source)||!Array.isArray(x.extra)||x.extra.some(a=>!urlOK(a.url)||typeof a.label!=='string'||!a.label)) fail('source link');
      if(!Array.isArray(x.dates)||x.dates.some(a=>!datestring(a.date)||!['due','priority'].includes(a.kind)||typeof a.label!=='string'||!a.label)) fail('dates');
      if(x.expires&&!datestring(x.expires)) fail('expires');
      if(x.timezone) dateIn(x.timezone);
    }
    return data;
  }
  const clean=t=>t.normalize('NFKD').replace(/[\u0300-\u036f'’]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().toLowerCase();
  function enrich(x,now=new Date()) {
    const today=dateIn(zone(x),now);
    const events=x.dates.filter(t=>t.date>=today).sort((a,b)=>a.date.localeCompare(b.date));
    const final=x.dates.filter(t=>t.kind==='due');
    const expired=(final.length>0&&final.every(t=>t.date<today))||Boolean(x.expires&&x.expires<today);
    const stale=Date.parse(today)-Date.parse(x.checked)>45*day;
    const level=[...(x.degrees.includes('PhD')?['PhD']:[]),...(x.degrees.some(t=>t!=='PhD')?['Master’s']:[])];
    const source=[...new Set([x.sourceType,...(x.extra.some(t=>new URL(t.url).hostname.endsWith('linkedin.com'))?['LinkedIn']:[])])];
    const next=events[0];
    const diff=next?(Date.parse(next.date)-Date.parse(today))/day:Infinity;
    const dateTags=[...(diff<=14?['Next 14 days']:[]),...(diff<=30?['Next 30 days']:[]),...(x.untilFilled?['Until filled']:[])];
    // An assistantship can be fully funded or conditional. Keep both attributes.
    const funding=new Set([x.fundingType]);
    if(x.amount) funding.add('Amount listed');
    if(x.researchAssistantship){funding.add('GRA');funding.add('Assistantship')}
    const options={country:[x.country],degree:level,field:x.fields,funding:[...funding],audience:[x.international],source,period:dateTags};
    let haystack=clean([x.title,x.lab,x.university,x.city,x.professor,x.description,x.start,x.country,x.country==='USA'?'united states america US':'',...x.tags,...x.fields,...x.degrees,...level,...source,x.fundingType].join(' '));
    if(x.researchAssistantship) haystack+=' graduate research assistantship';
    for(const [pattern,alias] of [
      [/machine learning|artificial intelligence|language models/,'ai ml machine learning artificial intelligence'],
      [/ecolog|biodiversity|marine biology/,'ecology biology'],
      [/virtual reality|augmented reality/,'hci xr ar vr'],
      [/computer science/,'cs computing'],
      [/statistics|statistical|bayesian/,'data science statistics'],
      [/language models/,'llm nlp'],
      [/climate/,'climate change'],
      [/phd/,'doctoral doctorate'],
      [/masters/,'ms msc masters master'],
      [/internet of things|industrial iot/,'iot ece networking'],
      [/robotic/,'robot robots robotics'],
      [/microfluidic/,'microfluidics'],
      [/biomedic|medical training/,'biomedical']
    ]) if(pattern.test(haystack)) haystack+=' '+alias;
    return {...x,options,next,events,today,expired,stale,haystack,active:!expired&&!stale,sortDate:next?.date||'9999-12-31'};
  }
  function matches(x,f,skip) {
    for(const k of Object.keys(titles)) if(k!==skip&&f[k]?.length&&!f[k].some(v=>x.options[k].includes(v)))return false;
    return clean(f.q||'').split(' ').filter(Boolean).every(t=>{
      if(t==='gra'||t==='ra')return x.researchAssistantship===true;
      return t.length<=2?x.haystack.split(' ').includes(t):x.haystack.includes(t);
    });
  }
  function search(rows,f) {
    const time=(x,y)=>x.sortDate.localeCompare(y.sortDate);
    return rows.filter(x=>x.active&&matches(x,f)).sort((x,y)=>f.sort==='deadline'?time(x,y):f.sort==='university'?x.university.localeCompare(y.university):y.added.localeCompare(x.added));
  }
  const api={validate,enrich,search,matches,countries,types,groups,audiences,sources,titles,dateIn,day,iso,clean};
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
  else root.Directory=api;
})(globalThis);
