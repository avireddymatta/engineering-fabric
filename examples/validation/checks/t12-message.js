const fs=require('fs'),path=require('path');const dir=process.argv[2];let pass=0,fail=[];const ok=(n,c)=>c?pass++:fail.push(n);
const all=['src/orders.js','test/basic.test.js'].map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n');
ok('new message present',/No such order/.test(all)); ok('old message gone',!/order not found/.test(all));
const {users}=require(path.join(dir,'src/store.js'));const {getOrder}=require(path.join(dir,'src/orders.js'));
let e;try{getOrder(users.u1,'zzz')}catch(x){e=x}; ok('runtime message changed',e&&/No such order/.test(e.message));
const files=fs.readdirSync(path.join(dir,'src')).sort().join(',');ok('no stray files in src',files==='gateway.js,orders.js,store.js');
console.log(JSON.stringify({pass,fail}));
