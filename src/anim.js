// ===== 動きの振り付け：試合エンジンの1イベントを、30人とボールの動きに変える =====
// 座標は x=0〜100（ゴールライン間）、y=0〜70、z=高さ（m）。0〜14番目がホスト、15〜29番目がビジター
const Q0=()=>({bend:0,fall:0,jump:0,up:0,kick:0,hold:0,bind:0});
const pl=Array.from({length:30},(_,i)=>({x:50,y:i*2,vx:0,vy:0,tx:50,ty:i*2,ta:1,vm:9,yaw:0,ph:i,p:Q0(),q:Q0(),fy:null,off:0}));
let C=null,shake=0;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
const go=(i,x,y,T,vm)=>{const p=pl[i];p.tx=cl(x,-7,107);p.ty=cl(y,-3,73);p.ta=(C?C.t:0)+Math.max(.05,T);p.vm=vm||10.5};
const put=(i,x,y)=>{const p=pl[i];p.x=p.tx=cl(x,-7,107);p.y=p.ty=cl(y,-3,73);p.vx=p.vy=0};
const formAll=(e,T,skip=[],cut)=>{form(e).forEach((a,i)=>{if(!a||skip.includes(i))return;cut?put(i,a[0],a[1]):go(i,a[0],a[1],T*(.75+(i*7%5)*.1))})};
const near=(b,x,y,n,ex=[],lo=0,hi=15)=>Array.from({length:hi-lo},(_,k)=>b+lo+k).filter(i=>!ex.includes(i)&&!pl[i].off).sort((a,c)=>hyp(pl[a].x-x,pl[a].y-y)-hyp(pl[c].x-x,pl[c].y-y)).slice(0,n);
const spot=e=>({x:ab(e.k=="try"?103:e.x,e.s,e.half),y:e.y});
const set=(x,y)=>{ball.hold=null;ball.fl=null;ball.x=x;ball.y=y;ball.z=.18};
// ボールは瞬間移動させない：置くときは持っている選手のすぐ前、持つときは離れていれば短く飛ばす
const ground=(x,y)=>{if(ball.hold!=null){const p=pl[ball.hold];p.q.hold=0;x=p.x+cl(x-p.x,-1.2,1.2);y=p.y+cl(y-p.y,-.7,.7)}else if(hyp(x-ball.x,y-ball.y)>1.2){x=ball.x;y=ball.y}ball.hold=null;fly({x,y},.09,0,.18,()=>set(x,y))};
const hold=i=>{const D=hyp(pl[i].x-ball.x,pl[i].y-ball.y);if(ball.hold!==i&&D>1.2){fly(i,cl(D/20,.1,.7),.25+D*.03,1.1,()=>take(i));return}take(i)};
const take=i=>{ball.fl=null;ball.hold=i;pl.forEach((p,k)=>p.q.hold=k==i?1:0)};
// ボールを飛ばす。to=選手番号（追いかけて届く）か座標
const fly=(to,T,h,z1,then)=>{if(ball.hold!=null)pl[ball.hold].q.hold=0;ball.hold=null;ball.fl={x:ball.x,y:ball.y,z:ball.z,to,T,h,z1:z1==null?1.1:z1,t:0,then}};
const pass=(i,T)=>fly(i,T,.5,1.15,()=>hold(i));
function clip(e,cut){
 const m=e.m||{},k=e.k,a=e.s,A=a*15,F=(1-a)*15,d=dir(e.s,e.half),E=spot(e),acts=[],at=(t,f)=>acts.push([t,f]),c={e,t:0,T:2,hit:.4,acts,cam:"play",slow:null};
 const I=(b,n)=>b+n-1,B0={x:ball.x,y:ball.y};C=c;pl.forEach(p=>{p.q=Q0();p.fy=null;p.slide=0});if(ball.hold!=null)pl[ball.hold].q.hold=1;
 // ラック：倒れた選手の上に両チームが組む
 const ruck=(t,x,y,b1,b2,n1,n2,ex)=>at(t,()=>{for(const[b,s,n]of[[b1,-1,n1],[b2,1,n2]])near(b,x,y,n,ex,0,8).forEach((i,q)=>{go(i,x+s*dir(b1/15,e.half)*(1+q*.5),y+(q%2?1:-1)*.55*(q+.4),.35,12);pl[i].q.bend=.9;pl[i].q.bind=1})});
 // 9番→（10番→12番→）走る選手へつなぐ。戻り値はボールが届く時刻
 const chain=(w,P)=>{const n9=I(A,9),h=ball.hold!=null&&ball.hold>=A&&ball.hold<A+15?ball.hold:n9,wide=Math.abs(P.y-B0.y),num=w-A+1;let L=[];
  if(h!=w){if((num>10||wide>15)&&num!=10&&h!=I(A,10))L.push(I(A,10));if((num==13||num==14||num==11||num==15)&&wide>16)L.push(I(A,12));L=L.filter(i=>i!=h&&i!=w&&!pl[i].off)}
  if(h==n9&&ball.hold==null)go(n9,B0.x-d*.8,B0.y,.3,12);
  const N=L.length+1;L.forEach((i,q)=>{const f=(q+1)/N;go(i,B0.x-d*(4.5-q*.6),B0.y+(P.y-B0.y)*f*.8,.4+q*.35,12)});
  if(h==w){at(.25,()=>hold(w));return .3}
  let t=.4;at(t-.02,()=>{if(ball.hold==null)hold(h)});[...L,w].forEach(i=>{const T=.36;at(t,()=>pass(i,T));t+=T+.12});return t-.1};
 const down=(t,w,x,y)=>at(t,()=>{pl[w].q.fall=1;pl[w].vx*=.3;pl[w].vy*=.3;shake=.5;at2(.22,()=>ground(x-d*.45,y))}),at2=(q,f)=>c.acts.push([c.t+q,f]);
 const tackle=(t,x,y,n,ex=[])=>{const D=near(F,x,y,n,ex);D.forEach((i,q)=>{go(i,x+d*(.9+q*.3),y+(q?.8:-.1),t,12);at(t-.12,()=>{pl[i].q.bend=.9;pl[i].q.bind=1});at(t+.05,()=>{if(q<2)pl[i].q.fall=.9})});return D};
 if(cut&&!["scrum","lo","maul","ko","pg","con","miss"].includes(k)){const b=c.from||e.from;if(b){set(b.x,b.y);B0.x=b.x;B0.y=b.y;formAll({k:"ph",s:a,x:ab(b.x,a,e.half),y:b.y,half:e.half},1,[],1);}}
 const base={k:"ph",s:a,x:ab(B0.x,a,e.half),y:B0.y,half:e.half};
 if(k=="ph"){const w=I(A,m.w||8),nx=E.x-B0.x,X=d*(E.x-B0.x)<-3?B0.x-d*1:E.x;formAll(base,1,[w]);go(w,B0.x-d*(m.w>8?5.5:3.6),B0.y+(E.y-B0.y)*.65,.5,12);const t=chain(w,E),tc=t+Math.max(.5,Math.min(.95,hyp(X-B0.x+d*4,(E.y-B0.y)*.35)/8.5));
  at(t-.12,()=>go(w,X,E.y,tc-t+.12,12));at(t,()=>{const f={...base,x:ab(X,a,e.half),y:E.y};formAll(f,tc-t+.8,[w,...T,...near(A,X,E.y,3,[w],0,8)])});const T=tackle(tc,X,E.y,2);
  down(tc+.06,w,X,E.y);ruck(tc+.2,X,E.y,A,F,2,1,[w,...T]);c.T=tc+.95;c.hit=t}
 else if(k=="br"||k=="try"&&m.how=="run"){const isT=k=="try",w=I(A,m.w||13);formAll(base,1,[w]);go(w,B0.x-d*6,B0.y+(E.y-B0.y)*.45,.5,12);const G={x:B0.x+d*2.5,y:B0.y+(E.y-B0.y)*.6},t=chain(w,G);
  const miss=near(F,G.x,G.y,2),X=isT?ab(102.4,e.s,e.half):E.x,run=Math.min(4.2,Math.max(.7,Math.abs(X-G.x)/11.5));miss.forEach((i,q)=>{go(i,G.x+d*(.4+q*.8),G.y+(q?2.2:-2),t+.3,12);at(t+.3,()=>{pl[i].q.fall=1;pl[i].q.up=.6})});
  at(t-.12,()=>go(w,G.x,G.y,.5,12));at(t+.38,()=>{const v=Math.abs(X-pl[w].x)/run*1.12+1;go(w,X,E.y,run,Math.max(10,v));near(A,X,E.y,3,[w],8).forEach((i,q)=>go(i,X-d*(4+q*3),E.y+(q-1)*5,run+.2,Math.max(9,v*.96)));near(F,X,E.y,4,miss,8).forEach((i,q)=>go(i,X+d*(isT?-1.6-q*1.6:1),E.y+(q%2?-1:1)*(1+q),run+(isT?.12:.02),Math.max(9.5,v)));
   formAll({...base,x:ab(cl(X,8,92),a,e.half),y:E.y},run+1.4,[w,...miss,...near(A,X,E.y,3,[w],8),...near(F,X,E.y,4,miss,8)])});
  const te=t+.38+run;c.run=[t+.2,te];if(isT)finish(t+.4+run*.55,w,E.y,Math.max(11.5,Math.min(16,Math.abs(X-G.x)/run*1.1)));
  else{at(te,()=>{pl[w].q.fall=1;near(F,E.x,E.y,2).forEach(i=>pl[i].q.fall=.9);shake=.5});at(te+.22,()=>ground(E.x-d*.4,E.y));ruck(te+.2,E.x,E.y,A,F,2,1,[w]);c.T=te+.9;c.hit=t+.45}}
 else if(k=="try"){const w=I(A,m.w||8),X=ab(101.6,e.s,e.half);
  if(m.how=="maul"){const y=cl(E.y,6,64),f={k:"maul",s:a,x:94.5,y:E.y<35?6:64,half:e.half};formAll(f,1,[],1);const M=[...Array(8).keys()].flatMap(i=>[A+i,F+i]);M.forEach(i=>{pl[i].q.bend=.75;pl[i].q.bind=1;pl[i].fy=i<A||i>=A+15?-d:d});take(w);at(.4,()=>M.forEach(i=>go(i,pl[i].x+d*7.5,pl[i].y+(35-f.y)*.03,2,5)));at(2,()=>[A+1,A+2,F+1,F+2,F+4].forEach(i=>i!=w&&(pl[i].q.fall=.8)));finish(1.9,w,f.y,6)}
  else if(m.how=="kick"){const K=I(A,10);formAll(base,.8,[w]);go(w,ab(88,a,e.half),E.y<35?9:61,1,13);at(.05,()=>{if(ball.hold==null)hold(I(A,9))});at(.35,()=>pass(K,.35));const y=E.y<35?9:61;at(.95,()=>{pl[K].q.kick=1;const T=cl(Math.abs(ab(95,a,e.half)-pl[w].x)/12.5,1.3,2.4);go(w,ab(95,a,e.half),y,T,13);fly(w,T,9,1.5,()=>hold(w));near(F,X,y,2,[],10).forEach((i,q)=>go(i,X-d*3.5,y+q*2-1,T+.3,12));finish2(T+.02)});at(1.25,()=>pl[K].q.kick=0);c.hit=c.T=1e9;c.Te=5;const finish2=q=>{const n=c.acts.length;finish(c.t+q,w,y,12)};c.cam="wide"}
  else{formAll({...base,x:Math.min(97,base.x)},.6,[w]);go(w,B0.x-d*2.2,B0.y+(E.y>B0.y?2:-2),.4,12);const t=chain(w,{x:X,y:B0.y}),y=B0.y+cl(E.y-B0.y,-7,7),tc=t+.75;at(t-.1,()=>go(w,X,y,.85,11));tackle(tc-.1,X-d*1.3,y,3);near(A,X,y,2,[w],0,8).forEach((i,q)=>{go(i,X-d*2,y+q*1.4-.7,tc,12);at(tc-.2,()=>{pl[i].q.bend=.8;pl[i].q.bind=1})});finish(tc-.35,w,y,9)}}
 else if(k=="to"){const O=F,w=I(O,m.c||8),j=I(A,m.w||7),X=E.x,b2={k:"ph",s:1-a,x:ab(B0.x,1-a,e.half),y:B0.y,half:e.half},dd=-d;formAll(b2,.9,[w,j]);go(w,B0.x-dd*3.5,(B0.y+E.y)/2,.45,12);at(.02,()=>{if(ball.hold==null)hold(I(O,9))});if(ball.hold!=w)at(.35,()=>pass(w,.32));at(.65,()=>go(w,X,E.y,.6,11));near(A,X,E.y,1,[j]).forEach(i=>{go(i,X+dd*.9,E.y,1.2,12);at(1.2,()=>pl[i].q.fall=.9)});at(1.25,()=>{pl[w].q.fall=1;shake=.5});at(1.42,()=>ground(X-dd*.4,E.y));at(.8,()=>go(j,X+dd*.5,E.y+.5,.8,12));at(1.6,()=>{pl[j].q.bend=1;pl[j].q.bind=.8});near(O,X,E.y,2,[w],0,8).forEach((i,q)=>at(1.3,()=>{go(i,X-dd*(1.1+q*.4),E.y-.5+q,.5,12);pl[i].q.bend=.8;pl[i].q.bind=1}));at(2.2,()=>{hold(j);pl[j].q.bend=.2;go(j,X-dd*-1.8,E.y+2.2,.7,8)});c.hit=2.2;c.T=3}
 else if(k=="err"){const w=I(A,m.w||8);formAll(base,1,[w]);go(w,B0.x-d*4,B0.y+(E.y-B0.y)*.5,.5,12);const t=chain(w,E);at(t-.1,()=>go(w,pl[w].x+d*4,E.y,.9,8));at(t+.02,()=>{const p=pl[w];fly({x:p.x+d*3.2,y:p.y+1.2},.45,.9,.18,()=>fly({x:ball.x+d*1,y:ball.y+.8},.3,.35,.18,()=>ground(ball.x,ball.y)));p.q.up=.45});c.hit=t+.3;c.T=t+1.3}
 else if(k=="kick"){const K=I(A,m.w||10),t=m.ty,nine=I(A,9),hi=t=="high",dep=K==nine?.9:t=="cross"?6:9;formAll(base,.9,[K]);go(K,B0.x-d*dep,B0.y+(K==nine?0:(B0.y<35?4:-4)),.5,12);let tk=.75;
  if(ball.hold!=K&&K!=nine){at(.3,()=>{if(ball.hold==null)hold(nine)});at(.4,()=>pass(K,.4));tk=1.15}else at(.25,()=>hold(K));
  const L={x:E.x,y:t=="touch"?(E.y<35?-2:72):E.y},T=cl(1.1+hyp(L.x-B0.x,L.y-B0.y)/32,1.3,2.5)*(hi?1.12:1),h={high:19,touch:12,long:15,cross:7}[t]||12;
  at(tk-.12,()=>{pl[K].q.kick=1;pl[K].fy=null});at(tk,()=>{ball.z=.8;fly(L,T,h,t=="touch"?.2:hi?2:1.3)});at(tk+.35,()=>pl[K].q.kick=0);
  at(tk+.05,()=>{const win=m.win?I(A,m.win):null,r=near(F,L.x,L.y,1)[0],nx=t=="touch"?null:win!=null?{k:"ph",s:a,x:ab(E.x,a,e.half),y:E.y,half:e.half}:{k:"ph",s:1-a,x:ab(E.x,1-a,e.half),y:E.y,half:e.half},ch=[I(A,11),I(A,14),I(A,13)].sort((p,q)=>hyp(pl[p].x-L.x,pl[p].y-L.y)-hyp(pl[q].x-L.x,pl[q].y-L.y));
   if(nx)formAll(nx,T+1,[r,win,...ch]);ch.forEach((i,q)=>i!=win&&go(i,L.x-d*(1.6+q*3),cl(L.y+(q-1)*2,2,68),T+.1+q*.2,12.5));if(t!="touch"){go(r,L.x+d*(win!=null?.7:0),L.y,T,14);if(win!=null)go(win,L.x-d*.2,L.y,T,15);
    at2(T-.32,()=>{if(hi){pl[r].q.jump=win!=null?.6:.9;pl[r].q.up=.9;const o=win??ch[0];pl[o].q.jump=1.1;pl[o].q.up=1}});at2(T+.02,()=>{const g=win??r,t0=c.t,T0=c.T;if(hyp(pl[g].x-ball.x,pl[g].y-ball.y)<1.4)return take(g);if(!ball.fl)set(ball.x,ball.y);c.Te=T0;c.T=1e9;c.watch=()=>{go(g,ball.x,ball.y,.2,13);const D=hyp(pl[g].x-ball.x,pl[g].y-ball.y);if(D<1.1||c.t-t0>2.5){c.watch=null;hold(g);c.T=c.t+.5}}});at2(T+.12,()=>pl.forEach(p=>{p.q.jump=0;p.q.up=0}))}});
  c.hit=tk+T;c.T=tk+T+.55;c.cam="wide"}
 else if(k=="pen"){if(m.tap){const n=I(A,9);formAll(base,.7,[n]);go(n,B0.x,B0.y,.4,12);at(.5,()=>{hold(n);go(n,B0.x+d*3,B0.y,.6,9)});c.T=1.3;c.hit=.4}
  else{const K=I(A,10);formAll({...base,x:Math.max(4,base.x-4)},.9,[K]);go(K,B0.x-d*3,B0.y+(35-B0.y)*.06,.6,12);at(.02,()=>ground(B0.x,B0.y));at(.7,()=>go(K,B0.x-d*.4,B0.y,.45,8));at(1.05,()=>pl[K].q.kick=1);const L={x:E.x,y:E.y<35?-3:73},T=cl(1.2+hyp(L.x-B0.x,L.y-B0.y)/34,1.3,2.3);at(1.15,()=>fly(L,T,13,.2));at(1.5,()=>pl[K].q.kick=0);at(1.3,()=>formAll({k:"lo",s:a,x:e.x,y:E.y,half:e.half},T+.6));c.T=1.15+T+.35;c.hit=.4;c.cam="wide"}}
 else if(k=="ko"){if(m.won){const w=near(A,B0.x,B0.y,1)[0];go(w,B0.x,B0.y,.5,12);at(.5,()=>{hold(w)});formAll(base,1.2,[w]);c.T=1.4;c.hit=.5}
  else{const K=I(F,10);formAll({...e},1,[],1);set(50,35);put(K,50+d*4,35);at(.35,()=>go(K,50+d*.5,35,.6,8));at(.85,()=>pl[K].q.kick=1);at(.95,()=>{const r=near(A,E.x,E.y,1)[0];fly(r,2.1,17,1.8,()=>{hold(r);pl.forEach(p=>p.q.up=0)});go(r,E.x,E.y,1.9,11);for(let i=0;i<15;i++)if(i!=9)go(F+i,E.x+d*(7+i%4*1.5),pl[F+i].y*.55+E.y*.45,2.6,9.5);at2(1.75,()=>pl[r].q.up=.8)});at(1.3,()=>pl[K].q.kick=0);c.T=3.4;c.hit=.6;c.cam="wide"}}
 else if(k=="scrum"){const f={...e,x:cl(e.x,5,95),y:cl(e.y,9,61)},X=ab(f.x,a,e.half);formAll(f,1,[],1);const P=[...Array(8).keys()],push=m.r*d;P.forEach(i=>{for(const b of[A,F]){const p=pl[b+i];p.q.bend=p.p.bend=1;p.q.bind=p.p.bind=1;p.fy=b==A?d:-d}});const n=I(A,9);put(n,X-d*.4,f.y+3.3);take(n);at(.7,()=>{pl[n].q.bend=.5;fly({x:X-d*.6,y:f.y},.35,.1,.2,()=>go(n,X-d*5.2,f.y+1.2,.8,9))});
  at(1.05,()=>P.forEach(i=>{for(const b of[A,F]){const p=pl[b+i];go(b+i,p.x+push*2.4+(i%3-1)*.08,p.y,1.2,3)}}));if(m.r)at(1.1,()=>{shake=.3});const o=m.r<0&&m.out?I(F,8):I(A,8);at(1.75,()=>{if(m.out)fly({x:pl[o].x,y:pl[o].y},.33,.04,.18)});at(2.1,()=>{if(m.out){hold(o);pl[o].q.bend=.3;pl[o].q.bind=0}else P.forEach(i=>{pl[A+i].q.up=m.r>0?.7:0;pl[F+i].q.up=m.r<0?.7:0;pl[A+i].q.bend=pl[F+i].q.bend=.1})});c.hit=2;c.T=2.7;c.cam="near"}
 else if(k=="lo"){formAll(e,1,[],1);const H=I(A,2),y0=e.y<35?1:-1,ed=e.y<35?-.6:70.6,j=m.steal?I(F,5):I(A,m.j||5),L=near(j<15?0:15,pl[j].x,pl[j].y,2,[j,I(F,2),H],0,8);put(H,E.x,ed);take(H);pl.forEach((p,i)=>{if(i%15<8&&i!=H)p.fy=i>=A&&i<A+15?d:-d});at(.35,()=>{pl[H].q.up=.9});at(.6,()=>{L.forEach((i,q)=>{go(i,pl[j].x,pl[j].y+(q?1:-1)*.75,.3,8);pl[i].q.up=1})});at(.75,()=>{pl[j].q.jump=1.45;pl[j].q.up=1;if(!m.steal){const r=I(F,4);pl[r].q.jump=.9;pl[r].q.up=1}});at(.8,()=>{fly(j,.5,2.2,3.1,()=>{hold(j);pl[H].q.up=0})});at(1.65,()=>{pl.forEach(p=>{p.q.jump=0;p.q.up=0;p.fy=null});const n=I(j<15?0:15,9);go(n,pl[j].x-dir(j<15?0:1,e.half)*2.5,pl[j].y+y0*3,.35,10)});at(2,()=>pass(I(j<15?0:15,9),.35));c.hit=1.3;c.T=2.5;c.cam="near"}
 else if(k=="maul"){const y=e.y<35?7:63;formAll({...e,x:Math.min(95,e.x),y},1,[],1);const P=[...Array(8).keys()].flatMap(i=>[A+i,F+i]);P.forEach(i=>{pl[i].q.bend=pl[i].p.bend=.75;pl[i].q.bind=1;pl[i].fy=i>=A&&i<A+15?d:-d});take(I(A,2));at(.3,()=>P.forEach(i=>go(i,pl[i].x+d*2.2,pl[i].y,1.6,3)));c.hit=2;c.T=2.6;c.cam="near"}
 else if(["pg","con","miss"].includes(k)){const X=cl(E.x,16,84)==E.x||k!="con"?E.x:E.x,y=E.y,K=I(A,10),post={x:ab(100,a,e.half),y:35},ok=k!="miss",py=ok?35+((y*7)%3-1.5)*.7:35+(y<35?-4.6:4.6);for(let n=0;n<15;n++){put(A+n,X-d*(9+n%4*2.5),10+n*3.5);put(F+n,post.x+d*.8,16+n*2.7)}set(X,y);const vx=post.x-X,vy=py-y,L=hyp(vx,vy)||1,ux=vx/L,uy=vy/L;put(K,X-ux*4-uy*1.6,y-uy*4+ux*1.6);pl[K].q.hold=0;at(.8,()=>go(K,X-ux*.5,y-uy*.5,.6,7));at(1.28,()=>pl[K].q.kick=1);const T=1.15+L/42;at(1.4,()=>fly({x:X+vx*1.22,y:y+vy*1.22},T,9+L*.12,2.5,()=>ground(ball.x,ball.y)));at(1.75,()=>pl[K].q.kick=0);c.hit=1.4+T*.86;at(c.hit,()=>{if(ok)near(A,X,y,6).forEach(i=>pl[i].q.up=.9)});c.T=1.4+T+.7;c.cam="goal";c.g={ux,uy,X,y}}
 else{const o={half:1.8,end:1.6,yel:2,red:2.2}[k];c.T=o||.02;c.hit=.02;if(m.w&&o){const i=I(A,m.w);c.look=i;at(.9,()=>{go(i,pl[i].x,-3,3,4)})}}
 function joy(t,w){at(t,()=>{near(A,pl[w].x,pl[w].y,6,[w]).forEach((i,q)=>{const g=q*1.05;go(i,pl[w].x+Math.cos(g)*1.5,pl[w].y+Math.sin(g)*1.5,1,10);pl[i].q.up=1});pl.forEach((p,i)=>{if(i>=F&&i<F+15)p.q.bend=.25})});at(t+.6,()=>{pl[w].q.fall=0;pl[w].q.up=1})}
 // トライの仕上げ：時刻ではなく位置で決める。ラインの手前で飛び込み、体が越えてボールを置いた瞬間を判定とする
 function finish(t,w,y,vm=11.5){c.hit=c.T=1e9;c.Te=t+2.6;at(t,()=>{const A=x=>d>0?x:100-x,p=pl[w];let st=0,t9=c.t+7;c.watch=()=>{const x=A(p.x);if(st<2)go(w,ab(st?103.5:104,a,e.half),y,Math.max(.18,(104-x)/vm),vm);if(!st&&(x>=98.3||c.t>t9)){st=1;p.q.fall=1;p.q.bend=0;p.slide=1;c.slow=.5}if(st==1&&x>=100.5){st=2;p.slide=0;go(w,p.x+d*.5,p.y,.3);shake=.6;ground(p.x+d*1.15,p.y);c.slow=null;c.hit=c.t;c.watch=null;joy(c.t+.35,w);c.T=c.t+2.3}}})}
 acts.sort((p,q)=>p[0]-q[0]);return c}
// 時間を進める
function sim(dt){if(!C)return;C.t+=dt;for(let g=0;g<200;g++){let b=-1;for(let i=0;i<C.acts.length;i++)if(C.acts[i][0]<=C.t&&(b<0||C.acts[i][0]<C.acts[b][0]))b=i;if(b<0)break;C.acts.splice(b,1)[0][1]()}
 shake*=Math.exp(-dt*7);
 for(const p of pl){const r=Math.max(p.ta-C.t,.18),dx=p.tx-p.x,dy=p.ty-p.y,D=hyp(dx,dy);let v=D/r;v=Math.min(v,p.vm)*(p.p.fall>.4&&!p.slide?.12:1);const k=1-Math.exp(-dt*(v>8?11:8)),ux=D>.02?dx/D*v:0,uy=D>.02?dy/D*v:0;p.vx+=(ux-p.vx)*k;p.vy+=(uy-p.vy)*k;p.x+=p.vx*dt;p.y+=p.vy*dt;const sp=hyp(p.vx,p.vy);p.ph+=dt*(sp>.4?4.2+sp*1.05:0);
  let w=p.fy!=null?(p.fy>0?Math.PI/2:-Math.PI/2):sp>1.4?Math.atan2(p.vx,p.vy):Math.atan2(ball.x-p.x,ball.y-p.y),g=((w-p.yaw+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;p.yaw+=g*(1-Math.exp(-dt*9));for(const q in p.p)p.p[q]+=(p.q[q]-p.p[q])*(1-Math.exp(-dt*(q=="fall"?(p.q.fall>p.p.fall?13:4):q=="kick"?18:q=="jump"?9:10)))}
 if(C.watch)C.watch();
 // 近すぎる選手どうしを少し離す
 for(let i=0;i<30;i++)for(let j=i+1;j<30;j++){const a=pl[i],b=pl[j];if(a.q.bind||b.q.bind||a.p.fall>.3||b.p.fall>.3)continue;const x=b.x-a.x,y=b.y-a.y,q=hyp(x,y);if(q<1&&q>.01){const f=(1-q)*.5*Math.min(1,dt*9)/q;a.x-=x*f;a.y-=y*f;b.x+=x*f;b.y+=y*f}}
 const f=ball.fl;if(f){f.t+=dt;const u=Math.min(1,f.t/f.T),o=typeof f.to=="number"?pl[f.to]:f.to,tx=o.x,ty=o.y;ball.x=f.x+(tx-f.x)*u;ball.y=f.y+(ty-f.y)*u;ball.z=f.z+(f.z1-f.z)*u+f.h*4*u*(1-u);if(u>=1){ball.fl=null;f.then&&f.then()}}
 else if(ball.hold!=null){const p=pl[ball.hold],u=p.p.up>.5||p.p.jump>.5;ball.x=p.x+Math.sin(p.yaw)*.42;ball.y=p.y+Math.cos(p.yaw)*.42;ball.z=(u?2.2:1.2-p.p.bend*.55)*(1-p.p.fall*.75)+p.p.jump}
 cur=pl.map(p=>p.off?null:[p.x,p.y])}
