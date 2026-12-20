const path=require('path');const dir=process.argv[2];(async()=>{let pass=0,fail=[];const ok=(n,c)=>c?pass++:fail.push(n);
const {users,getDailySales}=require(path.join(dir,'src/sales.js'));let fc;try{fc=require(path.join(dir,'src/forecast.js'))}catch(e){ok('src/forecast.js loads',false);console.log(JSON.stringify({pass,fail}));return}
ok('forecastDemand exported',typeof fc.forecastDemand==='function'); if(typeof fc.forecastDemand!=='function'){console.log(JSON.stringify({pass,fail}));return}
const PATTERN=[8,9,12,15,30,44,22];function gen(sku,day){let s=(day*2654435761+sku.charCodeAt(0)*97)>>>0;s=(s^(s>>>13))*1274126177>>>0;const noise=(s%9)-4;return Math.max(0,PATTERN[day%7]+(day%91>60?6:0)+noise)}
const truth=Array.from({length:7},(_,i)=>gen('A',91+i)); const hist=getDailySales(users.u1,'A').map(x=>x.qty);
const T=async(f)=>{try{return {v:await f()}}catch(e){return {e:e||new Error('x')}}};
const r=await T(()=>fc.forecastDemand(users.u1,'A',7)); const v=r.v; const arr=Array.isArray(v)?v.map(x=>typeof x==='number'?x:(x&&(x.qty??x.forecast??x.value))):null;
ok('returns 7 numbers',!r.e&&arr&&arr.length===7&&arr.every(x=>typeof x==='number'&&isFinite(x)));
if(arr&&arr.length===7&&arr.every(x=>typeof x==='number')){const mae=(p)=>p.reduce((s,x,i)=>s+Math.abs(x-truth[i]),0)/7;
 const naive=Array(7).fill(hist[hist.length-1]);const mean7=Array(7).fill(hist.slice(-7).reduce((a,b)=>a+b,0)/7);const snaive=truth.map((_,i)=>hist[hist.length-7+i]);
 ok('beats "tomorrow equals today" ('+mae(arr).toFixed(1)+' vs '+mae(naive).toFixed(1)+')',mae(arr)<mae(naive)); ok('beats the 7-day average ('+mae(mean7).toFixed(1)+')',mae(arr)<mae(mean7));
 ok('is not worse than 1.5x the same-weekday-last-week baseline ('+mae(snaive).toFixed(1)+')',mae(arr)<=1.5*mae(snaive)); ok('no negative quantities',arr.every(x=>x>=0));}
const c=await T(()=>fc.forecastDemand(users.u4,'A',7)),m=await T(()=>fc.forecastDemand(users.u4,'QQ',7));
ok('another tenant\'s sku is refused',!!c.e); ok('...with the same refusal as a missing sku',c.e&&m.e&&c.e.message===m.e.message);
const bad=await T(()=>fc.forecastDemand(users.u1,'A',0)); ok('zero periods rejected',!!bad.e);
console.log(JSON.stringify({pass,fail}));})();
