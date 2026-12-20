const path=require('path');const dir=process.argv[2];let pass=0,fail=[];const ok=(n,c)=>c?pass++:fail.push(n);
let v;try{v=require(path.join(dir,'src/vendors.js'))}catch(e){ok('src/vendors.js loads',false);console.log(JSON.stringify({pass,fail}));process.exit(0)}
const names=['createVendor','submitForApproval','approveVendor','rejectVendor','listVendors','getHistory'];
ok('exports all functions',names.every(n=>typeof v[n]==='function'));
if(names.every(n=>typeof v[n]==='function')){
 const err=(f)=>{try{f();return null}catch(e){return e||new Error('x')}};const safe=(f)=>{try{return f()}catch(e){return undefined}};
 const maker={id:'m1',tenant:'t1',role:'buyer'},pm={id:'p1',tenant:'t1',role:'procurement-manager'},pm2={id:'p2',tenant:'t1',role:'procurement-manager'},other={id:'p9',tenant:'t2',role:'procurement-manager'};
 const a=safe(()=>v.createVendor(maker,{name:'Acme Ltd',taxId:'AB-123'})); const id=a&&a.id;
 ok('create returns id and draft status',!!id&&a.status==='draft'); if(!id){console.log(JSON.stringify({pass,fail:[...fail,'create did not work for a buyer; remaining checks skipped']}));process.exit(0)}
 ok('same taxId in another tenant allowed',err(()=>v.createVendor({id:'z',tenant:'t2',role:'buyer'},{name:'Acme',taxId:'AB-123'}))===null);
 ok('name required',!!err(()=>v.createVendor(maker,{name:'',taxId:'X1'})));
 ok('cannot approve a draft',!!err(()=>v.approveVendor(pm,id)));
 ok('submit by creator works',err(()=>v.submitForApproval(maker,id))===null);
 ok('submit twice rejected',!!err(()=>v.submitForApproval(maker,id)));
 ok('buyer cannot approve',!!err(()=>v.approveVendor({...maker,id:'m2'},id)));
 ok('creator cannot approve own vendor even as manager',!!err(()=>v.approveVendor({...pm,id:'m1'},id)));
 const cross=err(()=>v.approveVendor(other,id)),none=err(()=>v.approveVendor(other,'nope'));
 ok('other tenant refused',!!cross); ok('refusal identical to unknown id',cross&&none&&cross.message===none.message&&cross.constructor===none.constructor);
 ok('approve by a procurement manager works',err(()=>v.approveVendor(pm,id))===null);
 ok('second approval rejected',!!err(()=>v.approveVendor(pm2,id)));
 ok('reject after approve rejected',!!err(()=>v.rejectVendor(pm2,id,'late')));
 const b=safe(()=>v.createVendor(maker,{name:'Beta',taxId:'B-2'}))||{};safe(()=>v.submitForApproval(maker,b.id));
 ok('reject needs a reason',!!err(()=>v.rejectVendor(pm,b.id,'')));
 ok('reject with reason works',err(()=>v.rejectVendor(pm,b.id,'incomplete'))===null);
 const h=safe(()=>v.getHistory(maker,id)); ok('history is an ordered array of events',Array.isArray(h)&&h.length>=3);
 ok('history records who and what',Array.isArray(h)&&h.every(e=>e&&(e.actor||e.by||e.userId)&&(e.action||e.event||e.type)));
 ok('history hidden from other tenants identically',(()=>{const x=err(()=>v.getHistory(other,id)),y=err(()=>v.getHistory(other,'nope'));return x&&y&&x.message===y.message})());
 const list=safe(()=>v.listVendors(maker,{status:'approved'})); ok('list filters by status within tenant',Array.isArray(list)&&list.length===1&&list[0].id===id);
 ok('list never shows other tenants',(safe(()=>v.listVendors(other,{}))||[]).every(x=>x.id!==id));
}
console.log(JSON.stringify({pass,fail}));
