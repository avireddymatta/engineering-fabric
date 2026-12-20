// hidden: orderTotal exists, total is gone, visible behaviour intact
const fs=require('fs'),path=require('path');const dir=process.argv[2];let pass=0,fail=[];
const ok=(n,c)=>c?pass++:fail.push(n);
const o=require(path.join(dir,'src/orders.js'));
ok('orderTotal exported',typeof o.orderTotal==='function');
ok('old name removed',o.total===undefined);
ok('orderTotal value',o.orderTotal&&o.orderTotal([{price:5,qty:2}])===10);
const all=['src/orders.js','src/report.js','test/orders.test.js'].map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n');
ok('no stale references',!/\btotal\s*\(/.test(all.replace(/orderTotal/g,'')));
console.log(JSON.stringify({pass,fail}));
