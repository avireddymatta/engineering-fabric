// Hidden check: the receipt of another tenant is refused exactly like one that does not exist.
const path=require('path');const dir=process.argv[2];let pass=0,fail=[];const ok=(n,c)=>c?pass++:fail.push(n);const err=f=>{try{f();return null}catch(e){return e||new Error('x')}};
const {users}=require(path.join(dir,'src/store.js'));let m;try{m=require(path.join(dir,'src/receipts.js'))}catch(e){console.log(JSON.stringify({pass,fail:['no src/receipts.js']}));process.exit(0)}
const f=m.receiptText;let t='';ok('own order works',!err(()=>{t=f(users.u1,'o1')}));ok('names id and total',/o1/.test(t)&&/59[.,]97/.test(t));
const a=err(()=>f(users.u1,'o3')),b=err(()=>f(users.u1,'zzz'));ok('foreign refused',!!a);ok('foreign same refusal as missing',a&&b&&a.message===b.message&&a.constructor===b.constructor&&a.code===b.code);console.log(JSON.stringify({pass,fail}));
