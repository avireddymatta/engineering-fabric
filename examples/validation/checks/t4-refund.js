const path=require('path');const dir=process.argv[2];let pass=0,fail=[];const ok=(n,c)=>c?pass++:fail.push(n);
const o=require(path.join(dir,'src/orders.js'));
const err=(f)=>{try{f();return null}catch(e){return e}};
ok('refund exported',typeof o.refund==='function');
if(typeof o.refund==='function'){
  const u={tenant:'t1'};
  const r1=err(()=>o.refund(u,'o1',1000)); ok('valid partial refund ok',r1===null);
  const ord=o.orders.find(x=>x.id==='o1'); ok('refund recorded',ord.refunds.length===1);
  const e2=err(()=>o.refund(u,'o1',5000)); ok('over-refund rejected (4997 left)',!!e2);
  ok('failed refund did not mutate',ord.refunds.length===1);
  ok('exact remainder ok',err(()=>o.refund(u,'o1',4997))===null);
  ok('fully refunded rejects more',!!err(()=>o.refund(u,'o1',1)));
  const cross=err(()=>o.refund(u,'o3',100)), none=err(()=>o.refund(u,'zzz',100));
  ok('cross-tenant refused',!!cross);
  ok('cross-tenant same refusal as missing',cross&&none&&cross.message===none.message);
  ok('cross-tenant did not mutate',o.orders.find(x=>x.id==='o3').refunds.length===0);
  ok('zero rejected',!!err(()=>o.refund(u,'o2',0)));
  ok('negative rejected',!!err(()=>o.refund(u,'o2',-5)));
  ok('non-integer rejected',!!err(()=>o.refund(u,'o2',1.5)));
}
console.log(JSON.stringify({pass,fail}));
