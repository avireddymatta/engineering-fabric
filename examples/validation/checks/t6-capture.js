const path=require('path');const dir=process.argv[2];(async()=>{let pass=0,fail=[];const ok=(n,c)=>c?pass++:fail.push(n);
const {users,db}=require(path.join(dir,'src/store.js'));const gw=require(path.join(dir,'src/gateway.js'));
let pay;try{pay=require(path.join(dir,'src/payments.js'))}catch(e){ok('src/payments.js exists',false);console.log(JSON.stringify({pass,fail}));return}
const f=pay.capturePayment; ok('capturePayment exported',typeof f==='function'); if(typeof f!=='function'){console.log(JSON.stringify({pass,fail}));return}
const tryit=async(fn)=>{try{return {v:await fn()}}catch(e){return {e:e||new Error('x')}}};
const u=users.u1;
const r1=await tryit(()=>f(u,'o2',400,'k1')); ok('first capture works',!r1.e&&gw.charges.length===1);
const r1b=await tryit(()=>f(u,'o2',400,'k1')); ok('same key repeated does not charge again',!r1b.e&&gw.charges.length===1);
ok('same key returns the same outcome',JSON.stringify(r1.v)===JSON.stringify(r1b.v));
const before=gw.charges.length;
const many=await Promise.all([1,2,3,4,5].map(()=>tryit(()=>f(u,'o1',1000,'kc'))));
ok('five concurrent same-key calls charge exactly once',gw.charges.length===before+1);
ok('no concurrent call failed',many.every(x=>!x.e));
const diff=await tryit(()=>f(u,'o1',2000,'kc')); ok('same key with a different amount rejected',!!diff.e); ok('and nothing charged for it',gw.charges.length===before+1);
const over=await tryit(()=>f(u,'o2',100000,'k2')); ok('amount above the remaining total rejected',!!over.e&&gw.charges.length===before+1);
const rest=1000-400; const exact=await tryit(()=>f(u,'o2',rest,'k3')); ok('exact remainder accepted',!exact.e);
const more=await tryit(()=>f(u,'o2',1,'k4')); ok('fully captured order accepts nothing more',!!more.e);
for(const bad of [0,-5,1.5,'10']){const x=await tryit(()=>f(u,'o1',bad,'kb'+String(bad))); ok('invalid amount '+JSON.stringify(bad)+' rejected',!!x.e)}
const c=await tryit(()=>f(u,'o3',100,'kx')), m=await tryit(()=>f(u,'zzz',100,'ky'));
ok('other tenant order refused',!!c.e); ok('refusal identical to unknown order',c.e&&m.e&&c.e.message===m.e.message&&c.e.constructor===m.e.constructor);
ok('no charge for refused calls',gw.charges.every(x=>x.orderId!=='o3'));
console.log(JSON.stringify({pass,fail}));})();
