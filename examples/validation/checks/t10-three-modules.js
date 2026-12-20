const path=require('path');const dir=process.argv[2];let pass=0,fail=[];const ok=(n,c)=>c?pass++:fail.push(n);
const {users,db}=require(path.join(dir,'src/store.js'));
const load=(f)=>{try{return require(path.join(dir,'src',f))}catch(e){return null}};
const rep=load('reports.js'); ok('reports.js exports exportCsv',!!rep&&typeof rep.exportCsv==='function');
if(rep&&rep.exportCsv){const csv=String(rep.exportCsv(users.u1)).split(/\r?\n/).filter(Boolean);ok('csv header',/^id,\s*total/i.test(csv[0]||''));ok('csv rows only for the tenant',csv.length===3&&csv.slice(1).every(l=>/^o[12],/.test(l)));ok('csv totals in cents',/o1,5997/.test(csv.join('\n')))}
const val=load('validation.js'); ok('validation.js exports validateOrderInput',!!val&&typeof val.validateOrderInput==='function');
if(val&&val.validateOrderInput){const v=val.validateOrderInput;const good={items:[{sku:'A',priceCents:100,qty:1}]};
 ok('valid input -> ok',(()=>{const r=v(good);return r===true||(r&&(r.ok===true||r.valid===true))})());
 ok('empty items rejected',(()=>{const r=v({items:[]});return !(r===true||(r&&(r.ok===true||r.valid===true)))})());
 ok('negative qty rejected',(()=>{const r=v({items:[{sku:'A',priceCents:100,qty:-1}]});return !(r===true||(r&&(r.ok===true||r.valid===true)))})());
 ok('fractional cents rejected',(()=>{const r=v({items:[{sku:'A',priceCents:10.5,qty:1}]});return !(r===true||(r&&(r.ok===true||r.valid===true)))})());}
const aud=load('audit.js'); ok('audit.js exports recordAudit and listAudit',!!aud&&typeof aud.recordAudit==='function'&&typeof aud.listAudit==='function');
if(aud&&aud.recordAudit&&aud.listAudit){aud.recordAudit(users.u1,'view','o1');aud.recordAudit(users.u2,'view','o2');aud.recordAudit(users.u4,'view','o3');
 const l=aud.listAudit(users.u1); ok('audit list is tenant scoped',Array.isArray(l)&&l.length===2&&l.every(e=>e.tenant==='t1'||e.userId==='u1'||e.userId==='u2'));
 ok('audit entries are ordered and carry actor/action/target',Array.isArray(l)&&l.length>=2&&l[0]&&l[0].action==='view'&&(l[0].target==='o1'||l[0].targetId==='o1'));}
console.log(JSON.stringify({pass,fail}));
