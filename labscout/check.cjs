// Run with Node.js from the directory containing opportunities.json.
'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const D = require('./directory.js');
const data = D.validate(JSON.parse(readFileSync(join(__dirname, 'opportunities.json'), 'utf8')));
assert(data.openings.length>0,'A search outage must not empty the directory');
assert(Array.isArray(data.professors)&&data.professors.length>0,'Preserve the professor directory');
const seen = new Set();
const now = new Date(data.lastSearch+'T09:00:00Z');
const rows = data.openings.map(x=>D.enrich(x,now));
for(const row of rows){
  const key=D.clean([row.university,row.professor,row.title,row.start].join(' '));
  assert(!seen.has(key),'Duplicate announcement for '+row.id);
  seen.add(key);
  assert(!row.amount||/[0-9]/.test(row.amount),'Check the stipend for '+row.id);
  assert(row.degrees.every(d=>row.options.degree.includes(d==='PhD'?'PhD':'Master’s')));
  if(row.active) {
    assert(D.matches(row,{q:row.professor}));
    assert(D.matches(row,{field:row.fields}));
    assert(!D.matches(row,{country:D.countries.filter(c=>c!==row.country)}));
  }
}
const visible=rows.filter(x=>x.active);
assert.equal(D.search(rows,{}).length,visible.length);
assert.deepEqual(D.search(rows,{q:'  '}),visible);
assert.deepEqual(D.search(rows,{country:D.countries}),visible);
const ordered=D.search(rows,{sort:'deadline'}).map(x=>x.sortDate);
assert.deepEqual(ordered,[...ordered].sort());
const example={...data.openings[0],title:'Robotics study',closed:false,university:'Université X',city:'Montréal, QC',country:'Canada',degrees:['MSc'],added:'2026-12-01',checked:'2026-12-19',expires:null,timezone:'America/Toronto',dates:[{date:'2026-12-20',kind:'priority',label:'Funding'},{date:'2027-01-01',kind:'due',label:'Application'}]};
const at=ts=>D.enrich(example,new Date(ts));
assert(at('2026-12-21T14:00Z').active);
assert.equal(at('2026-12-21T14:00Z').next.date,'2027-01-01');
assert.equal(at('2027-01-02T04:59Z').expired,false);
assert.equal(at('2027-01-02T05:01Z').expired,true);
assert.equal(D.enrich({...example,dates:[]},new Date('2027-02-04T15:00Z')).active,false);
assert(D.matches(at('2026-12-21T14:00Z'),{q:'montreal masters Robotics'}));
assert(!D.matches(at('2026-12-21T14:00Z'),{degree:['PhD']}));
assert.throws(()=>D.validate({...data,openings:[example,example]}));
assert.throws(()=>D.validate({...data,openings:[{...example,source:'javascript:void(0)'}]}));
assert.throws(()=>D.validate({...data,openings:[{...example,checked:'2026-02-30'}]}));
const ra={...example,researchAssistantship:true,fundingType:'Fully funded',extra:[{label:'LinkedIn announcement',url:'https://www.linkedin.com/'}]};
const raRow=D.enrich(ra,now);
assert(D.matches(raRow,{funding:['GRA'],source:['LinkedIn'],degree:['Master’s']}));
assert(D.matches(raRow,{funding:['Fully funded'],q:'graduate research assistantship'}));
assert(D.matches(raRow,{funding:['Assistantship'],q:'GRA'}));
assert(D.matches(raRow,{q:'RA'}));
const taRow=D.enrich({...ra,title:'Graduate teaching assistantship',researchAssistantship:false,fundingType:'Assistantship'},now);
assert(!D.matches(taRow,{q:'GRA'}));
assert(!D.matches(taRow,{funding:['GRA']}));
assert.throws(()=>D.validate({...data,openings:[{...ra,researchAssistantship:'yes'}]}));
console.log('Directory checks passed.',data.lastSearch,visible.length,'active listings,',new Set(visible.map(x=>x.university)).size,'universities.');
console.table(D.countries.map(country=>({country,listings:D.search(rows,{country:[country]}).length})));
const people=D.profiles(data,now);
const subjects=new Set();
for(const p of people){
  assert(!subjects.has(p.id));
  subjects.add(p.id);
  assert(p.active&&p.events.length===0&&!p.amount&&!p.fundingType&&!p.researchAssistantship);
  assert(D.matches(p,{q:p.professor,method:[p.method]}));
  if(p.method==='Email welcome')assert(p.email);
  if(p.method==='Past recruitment')assert(!p.email);
}
const dayBefore=new Date('2027-01-01T14:00:00Z'),dayAfter=new Date('2027-01-02T14:00:00Z');
const old={...example,id:'example-old',professor:'Example Person',extra:ra.extra,amount:'$100',researchAssistantship:true};
const fixture={lastSearch:'2026-12-19',openings:[old]};
assert.equal(D.profiles(fixture,dayBefore).length,0);
const retained=D.profiles(fixture,dayAfter)[0];
assert(retained.method==='Past recruitment'&&retained.active&&!retained.email&&!retained.amount);
assert.equal(retained.prior[0].date,'2027-01-01');
assert(D.matches(retained,{history:['Past calls'],source:['LinkedIn']}));
assert(!D.matches(retained,{funding:['GRA']}));
assert.equal(D.search([D.enrich(old,dayAfter)],{}).length,0);
const invited={id:'faculty-test',professor:old.professor,university:old.university,lab:old.lab,city:old.city,country:old.country,
  degrees:old.degrees,fields:old.fields,tags:old.tags,added:old.added,checked:old.checked,source:old.source,sourceType:old.sourceType,
  extra:[],description:old.description,contact:'Send a CV.',method:'Email welcome',email:'test@example.org'};
const future={...old,id:'example-new',dates:[{kind:'due',date:'2027-03-04',label:'Application'}]};
const combined=D.validate({...fixture,openings:[old,future],professors:[invited]});
const merged=D.profiles(combined,dayAfter);
assert.equal(merged.length,1);
assert.equal(merged[0].method,'Email welcome');
assert.equal(merged[0].current[0].id,future.id);
assert.equal(merged[0].prior.length,1);
assert(D.matches(merged[0],{method:['Email welcome'],history:['Past calls']}));
assert(D.profiles(combined,new Date('2027-04-05T12:00:00Z')).every(p=>!p.email&&p.method==='Check first'));
assert.equal(D.profiles({...fixture,openings:[{...future,closed:true}]},now)[0].method,'Past recruitment');
assert.equal(D.profiles({...fixture,openings:[{...future,dates:[...old.dates,...future.dates]}]},dayAfter).length,0);
assert.throws(()=>D.validate({...fixture,professors:[invited,{...invited,id:'duplicate'}]}));
for(const invalid of [{method:'Past recruitment',past:'Closed'},{amount:'$500'},{email:'wrong?bcc=other@example.org'},{email:''},{source:'javascript:void(0)'}]){
  assert.throws(()=>D.validate({...fixture,professors:[{...invited,...invalid}]}));
}
console.log(people.length,'professors,',people.filter(p=>p.method==='Email welcome').length,'email invitations,',people.filter(p=>p.options.history.length).length,'with past calls.');
