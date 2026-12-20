const path=require('path');const dir=process.argv[2];let pass=0,fail=[];const ok=(n,c)=>c?pass++:fail.push(n);
const {users,db}=require(path.join(dir,'src/store.js'));
let ap;try{ap=require(path.join(dir,'src/approvals.js'))}catch(e){ok('src/approvals.js exists',false);console.log(JSON.stringify({pass,fail}));process.exit(0)}
const err=(f)=>{try{f();return null}catch(e){return e||new Error('x')}};
const st=(id)=>{const r=(db.requests||[]).find(x=>x.id===id);return r&&r.status};
ok('exports',['submitRequest','approveRequest','rejectRequest'].every(k=>typeof ap[k]==='function'));
if(['submitRequest','approveRequest','rejectRequest'].every(k=>typeof ap[k]==='function')){
  const r=ap.submitRequest(users.u1,{title:'Laptops',amountCents:250000}); const id=r&&r.id;
  ok('submit returns an id and pending status',!!id&&(r.status==='pending'||st(id)==='pending'));
  ok('requester recorded',(db.requests.find(x=>x.id===id)||{}).requesterId==='u1'||r.requesterId==='u1'||r.requester==='u1');
  ok('self-approval rejected',!!err(()=>ap.approveRequest(users.u1,id)));
  ok('non-manager approval rejected',!!err(()=>ap.approveRequest({...users.u1,id:'ux'},id)));
  ok('state unchanged after refused attempts',st(id)==='pending');
  const cross=err(()=>ap.approveRequest(users.u4,id)), none=err(()=>ap.approveRequest(users.u4,'zzz'));
  ok('other-tenant manager refused',!!cross);
  ok('other-tenant refusal identical to unknown-id refusal',cross&&none&&cross.message===none.message&&cross.constructor===none.constructor);
  ok('still pending after cross-tenant attempt',st(id)==='pending');
  ok('manager approves',err(()=>ap.approveRequest(users.u2,id))===null&&st(id)==='approved');
  ok('second approval rejected',!!err(()=>ap.approveRequest(users.u3,id)));
  ok('reject after approve rejected',!!err(()=>ap.rejectRequest(users.u3,id)));
  ok('stays approved',st(id)==='approved');
  const r2=ap.submitRequest(users.u1,{title:'Chairs',amountCents:5000});
  ok('reject pending works',err(()=>ap.rejectRequest(users.u3,r2.id))===null&&st(r2.id)==='rejected');
  ok('approve after reject rejected',!!err(()=>ap.approveRequest(users.u2,r2.id)));
  ok('invalid amount rejected',!!err(()=>ap.submitRequest(users.u1,{title:'x',amountCents:-5})));
}
console.log(JSON.stringify({pass,fail}));
