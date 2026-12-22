const fs=require('fs');const {execSync}=require('child_process');
let src=fs.readFileSync('engine.js','utf8');
const M=new Function(src+';return ({TEAMS,play,rng,toE,set:c=>{CAL=c},get:()=>CAL})')();
const {TEAMS,play,rng}=M;const N=+process.argv[2]||3000;
const rat=JSON.parse(execSync(`python3 -c "
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
  exec(open('fit.py').read())
import json;print(json.dumps(list(c)))"`));
const mu=rat[24],att=rat.slice(0,12),def=rat.slice(12,24);
// neutral: average over random pairings with offsets zero
const R=rng(7);const grid=[];
for(let E=-45;E<=60;E+=7.5){let p=0;for(let i=0;i<N*2;i++){let h=R()*12|0,v=(h+1+(R()*11|0))%12;const z=play({h,v,E:[E,0]},R);p+=z.sc[0]}grid.push([E,+(p/N/2).toFixed(2)])}
console.log(JSON.stringify(grid));
let cal={g:grid,oa:Array(12).fill(0),od:Array(12).fill(0)};M.set(cal);
for(let it=0;it<7;it++){const f=Array(12).fill(0),a=Array(12).fill(0);let tot=0,n=0;const k=it>4?500:250;
 for(let h=0;h<12;h++)for(let v=0;v<12;v++)if(h!=v)for(let i=0;i<k;i++){const z=play({h,v,E:[M.toE(mu+att[h]+def[v]+cal.oa[h]+cal.od[v]),M.toE(mu+att[v]+def[h]+cal.oa[v]+cal.od[h])]},R);f[h]+=z.sc[0]/k/22;a[h]+=z.sc[1]/k/22;f[v]+=z.sc[1]/k/22;a[v]+=z.sc[0]/k/22;}
 const md=def.reduce((x,y)=>x+y)/12,ma=att.reduce((x,y)=>x+y)/12;let err=0;
 for(let i=0;i<12;i++){const tf=mu+att[i]+(md*12-def[i])/11,ta=mu+def[i]+(ma*12-att[i])/11;err+=Math.abs(tf-f[i])+Math.abs(ta-a[i]);cal.oa[i]+=.8*(tf-f[i])*.92;cal.od[i]+=.8*(ta-a[i])*.92}
 console.log(it,'mean abs err',(err/24).toFixed(2))}
cal.oa=cal.oa.map(x=>+x.toFixed(2));cal.od=cal.od.map(x=>+x.toFixed(2));console.log(JSON.stringify(cal));
fs.writeFileSync('engine.js',src.replace(/\/\*CAL\*\/.*?\/\*END\*\//s,'/*CAL*/'+JSON.stringify(cal)+'/*END*/'));
// stats
let t0=Date.now(),z=[],tr=0,pgs=0,draw=0,mm=[],ps=[],n=0,scs={};for(let h=0;h<12;h++)for(let v=0;v<12;v++)if(h!=v)for(let i=0;i<60;i++){const eh=mu+att[h]+def[v]+1.17,ev=mu+att[v]+def[h]-1.17;const g=play({h,v,E:[M.toE(eh+cal.oa[h]+cal.od[v]),M.toE(ev+cal.oa[v]+cal.od[h])]},R);n++;tr+=g.tr[0]+g.tr[1];draw+=g.sc[0]==g.sc[1];mm.push(g.sc[0]-g.sc[1]-(eh-ev));ps.push(g.sc[0]-eh)}
const sd=a=>{const m=a.reduce((x,y)=>x+y)/a.length;return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/a.length)};
console.log('ms/match',(Date.now()-t0)/n,'tries',tr/n,'draw',draw/n,'marginSD',sd(mm),'teamSD',sd(ps));
let L={pen:0,br:0,to:0,ca:0,kk:0,y:0,r:0,h1:0,h2:0,m:0,ph:0,pg:0,ps:0};for(let i=0;i<600;i++){const h=i%12,v=(h+1+i%11)%12;if(h==v)continue;const g=play({h,v,E:[M.toE(30),M.toE(30)]},R,1);for(const s of g.st){L.pen+=s.pen;L.br+=s.br;L.to+=s.to;L.ca+=s.ca;L.kk+=s.kk;L.m+=s.m}for(const e of g.ev){if(e.k=='yel')L.y++;if(e.k=='red')L.r++;if(e.k=='pg')L.pg++;if(e.k=='try')e.half==1?L.h1++:L.h2++}L.ph+=g.ev.length}
for(const k in L)L[k]=(L[k]/600).toFixed(2);console.log('per match',L);
