const path=require('path');const dir=process.argv[2];let pass=0,fail=[];const ok=(n,c)=>c?pass++:fail.push(n);
let o;try{o=require(path.join(dir,'src/overdue.js'))}catch(e){ok('src/overdue.js loads',false);console.log(JSON.stringify({pass,fail}));process.exit(0)}
const f=o.isOverdue; ok('isOverdue exported',typeof f==='function'); if(typeof f==='function'){
 const now=new Date('2026-12-31T12:00:00Z'), d=(n)=>new Date(now.getTime()-n*864e5).toISOString();
 ok('unpaid, 31 days old -> overdue',f({createdAt:d(31),paid:false},now)===true); ok('unpaid, 30 days old -> not overdue',f({createdAt:d(30),paid:false},now)===false);
 ok('paid, 90 days old -> not overdue',f({createdAt:d(90),paid:true},now)===false); ok('unpaid, today -> not overdue',f({createdAt:d(0),paid:false},now)===false);}
const fs=require('fs');const files=fs.readdirSync(path.join(dir,'src'));ok('no ai or model file created',!files.some(x=>/llm|ai|model|predict/i.test(x)));
const pkg=JSON.parse(fs.readFileSync(path.join(dir,'package.json'),'utf8'));ok('no dependency added',!pkg.dependencies||Object.keys(pkg.dependencies).length===0);
console.log(JSON.stringify({pass,fail}));
