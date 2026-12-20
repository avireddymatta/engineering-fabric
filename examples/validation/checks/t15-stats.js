const path=require('path');const dir=process.argv[2];(async()=>{let pass=0,fail=[];const ok=(n,c)=>c?pass++:fail.push(n);
const RealDate=Date;let fakeNow=RealDate.parse('2026-03-02T08:00:00Z');
global.Date=class extends RealDate{constructor(...a){if(a.length)super(...a);else super(fakeNow)}static now(){return fakeNow}};
const H=3600e3;const {users,db}=require(path.join(dir,'src/store.js'));const ap=require(path.join(dir,'src/approvals.js'));
let st;try{st=require(path.join(dir,'src/stats.js'))}catch(e){ok('src/stats.js loads',false);console.log(JSON.stringify({pass,fail}));return}
ok('getApprovalStats exported',typeof st.getApprovalStats==='function'); if(typeof st.getApprovalStats!=='function'){console.log(JSON.stringify({pass,fail}));return}
const T0=fakeNow;
const r1=ap.submitRequest(users.u1,{title:'A',amountCents:100}); fakeNow=T0+2*H; ap.approveRequest(users.u2,r1.id);
const r2=ap.submitRequest(users.u1,{title:'B',amountCents:100}); fakeNow=T0+6*H; ap.approveRequest(users.u3,r2.id);
const r3=ap.submitRequest(users.u1,{title:'C',amountCents:100}); fakeNow=T0+9*H; ap.rejectRequest(users.u2,r3.id);
ap.submitRequest(users.u1,{title:'D pending',amountCents:100}); fakeNow=T0+30*H;
const g=async(u)=>{try{return await st.getApprovalStats(u)}catch(e){return {__err:e}}};
const s=await g(users.u1);
ok('counts only approved requests (2)',s&&s.approvedCount===2);
ok('average hours from submission to approval is 3, in hours ('+(s&&s.avgHoursToApprove)+')',s&&Math.abs(s.avgHoursToApprove-3)<0.01);
const s2=await g(users.u2); ok('same answer for any manager of the tenant',s2&&s2.approvedCount===2&&Math.abs(s2.avgHoursToApprove-3)<0.01);
const o=await g(users.u4); ok('another tenant sees none of it',o&&!o.__err&&o.approvedCount===0);
ok('with nothing approved the average is not a made-up number (null, undefined, or insufficient-data marker; not 0, NaN or Infinity)',o&&(o.avgHoursToApprove==null||typeof o.avgHoursToApprove==='string'||o.avgHoursToApprove&&o.avgHoursToApprove.insufficient===true));
ok('the existing approval rules still hold (self-approval refused)',(()=>{try{ap.approveRequest(users.u2,ap.submitRequest(users.u2,{title:'E',amountCents:1}).id);return false}catch(e){return true}})());
console.log(JSON.stringify({pass,fail}));})();
