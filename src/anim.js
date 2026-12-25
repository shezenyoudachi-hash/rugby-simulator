// ===== 動きの振り付け：試合エンジンの1イベントを、30人とボールの動きに変える =====
// 座標は x=0〜100（ゴールライン間）、y=0〜70、z=高さ（m）。0〜14番目がホスト、15〜29番目がビジター
const Q0=()=>({bend:0,fall:0,jump:0,up:0,kick:0,hold:0,bind:0,low:0,thr:0,drv:0});
const pl=Array.from({length:30},(_,i)=>({x:50,y:i*2,vx:0,vy:0,tx:50,ty:i*2,ta:1,vm:9,yaw:0,ph:i,p:Q0(),q:Q0(),fy:null,off:0,lock:0,lk:null}));let RK=null;
let C=null,shake=0,DW=1.4; // DW=ラックで球を置いておく長さ（秒）
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
const go=(i,x,y,T,vm)=>{const p=pl[i];p.tx=cl(x,-7,107);p.ty=cl(y,-3,73);p.ta=(C?C.t:0)+Math.max(.05,T);p.vm=vm||10.5};
const put=(i,x,y)=>{const p=pl[i];p.x=p.tx=cl(x,-7,107);p.y=p.ty=cl(y,-3,73);p.vx=p.vy=0};
const formAll=(e,T,skip=[],cut)=>{form(e).forEach((a,i)=>{if(!a||skip.includes(i)||!cut&&C&&pl[i].lock>C.t)return;cut?put(i,a[0],a[1]):go(i,a[0],a[1],T*(.75+(i*7%5)*.1))})};
const near=(b,x,y,n,ex=[],lo=0,hi=15)=>Array.from({length:hi-lo},(_,k)=>b+lo+k).filter(i=>!ex.includes(i)&&!pl[i].off&&!(C&&pl[i].lock>C.t)&&pl[i].p.fall<.6).sort((a,c)=>hyp(pl[a].x-x,pl[a].y-y)-hyp(pl[c].x-x,pl[c].y-y)).slice(0,n);
const spot=e=>({x:ab(e.k=="try"?103:e.x,e.s,e.half),y:e.y});
const set=(x,y)=>{ball.hold=null;ball.fl=null;ball.x=x;ball.y=y;ball.z=.18};
// ボールは瞬間移動させない：置くときは持っている選手のすぐ前、持つときは離れていれば短く飛ばす
const ground=(x,y)=>{if(ball.hold!=null){const p=pl[ball.hold];p.q.hold=0;x=p.x+cl(x-p.x,-1.2,1.2);y=p.y+cl(y-p.y,-.7,.7)}else if(hyp(x-ball.x,y-ball.y)>1.2){x=ball.x;y=ball.y}ball.hold=null;fly({x,y},.09,0,.18,()=>set(x,y))};
const hold=i=>{const h0=ball.hold;if(h0!=null&&h0!=i&&(h0/15|0)==(i/15|0)&&C&&hyp(pl[i].x-ball.x,pl[i].y-ball.y)>1.2)return pass(i,.36);const D=hyp(pl[i].x-ball.x,pl[i].y-ball.y);if(ball.hold!==i&&D>1.2){fly(i,cl(D/20,.1,.7),.25+D*.03,1.1,()=>take(i));return}take(i)};
const take=i=>{ball.fl=null;ball.hold=i;pl.forEach((p,k)=>p.q.hold=k==i?1:0)};
// ボールを飛ばす。to=選手番号（追いかけて届く）か座標
const fly=(to,T,h,z1,then)=>{if(ball.hold!=null)pl[ball.hold].q.hold=0;ball.hold=null;ball.fl={x:ball.x,y:ball.y,z:ball.z,to,T,h,z1:z1==null?1.1:z1,t:0,then}};
// 前方へのパスは反則。受け手がボールより後ろに来るまで投げず、飛んでいる間も受け手はボールの出どころより前に出ない
const adv=i=>dir(i/15|0,C.e.half);
const pass=(i,T)=>{const h=ball.hold;if(h==null||h==i||(h/15|0)!=(i/15|0)){hold(i);return}
 const d=adv(h),c=C,t0=c.t;pl[i].fall=0;
 const ns=pl[i].need,ready=()=>(ball.x-pl[i].x)*d>=.9&&pl[i].p.fall<.5&&(!ns||(ball.y-pl[i].y)*ns>1),go1=()=>{c.pw=null;const p=pl[h],q=pl[i],x0=ball.x,gap=(x0-q.x)*d;p.q.thr=1;p.q.low=0;p.lk=i;p.q.bend=Math.min(p.q.bend,.45);c.acts.push([c.t+.3,()=>{p.q.thr=0;p.q.bend=0;p.lk=null}]);
  const D=hyp(x0-q.x,ball.y-q.y),T1=Math.max(T,cl(D/24,0,.8));go(i,q.x+d*Math.max(0,Math.min(2.6,gap-.8)),q.y+cl(q.ty-q.y,-2.5,2.5),T1,11);q.lim=[x0-d*.55,d];if(T1>T)late(c,T1-T);if(p.flow!=null)go(h,p.x+d*2.6,p.y+cl(q.y-p.y,-1.2,1.2),.55,6.5);
  fly(i,T1,.5,1.15,()=>{q.lim=null;hold(i);if(q.flow!=null)go(i,q.x+d*4.2,q.y+q.flow,.74,7.5)})};
 if(ready())return go1();
 c.pw=dt=>{if(ready()){go1();return}late(c,dt);const p=pl[h],q=pl[i],gap=(q.x-ball.x)*d;q.q.fall=0;go(i,ball.x-d*2.4,ns?ball.y-ns*2.6:q.y,.35,12.5);if(gap>1.5&&c.t-t0>.15){p.q.low=0;p.q.bend=0;p.lk=null;go(h,p.x+d*4,p.y,.5,7.5)}}};
// 予定していた動きを、待った分だけ後ろへずらす
const late=(c,dt)=>{for(const a of c.acts)if(a[0]>c.t)a[0]+=dt;if(c.T<1e8)c.T+=dt;if(c.hit<1e8&&c.hit>c.t)c.hit+=dt;for(const p of pl)if(p.lock>c.t)p.lock+=dt};
function clip(e,cut){
 const m=e.m||{},k=e.k,a=e.s,A=a*15,F=(1-a)*15,d=dir(e.s,e.half),E=spot(e),acts=[],at=(t,f)=>acts.push([t,f]),c={e,t:0,T:2,hit:.4,acts,cam:"play",slow:null};
 const I=(b,n)=>b+n-1,B0={x:ball.x,y:ball.y};C=c;pl.forEach(p=>{p.q=Q0();p.fy=null;p.slide=0;p.lock=0;p.lk=null;p.lim=null;p.need=0;p.flow=null});if(ball.hold!=null)pl[ball.hold].q.hold=1;
 // 前のプレーのラックを引き継ぐ：球が出るまで組んだまま、倒れた選手は寝たまま
 const poss=k=="to"?F:A,rk=!cut&&RK&&RK.a==poss&&ball.hold==null&&hyp(ball.x-RK.x,ball.y-RK.y)<2.5&&["ph","br","try","err","to","kick"].includes(k)&&m.how!="maul"?RK:null,REL=.78;RK=null;
 if(rk){const own=m.w?I(k=="to"?F:A,k=="to"?m.c||8:m.w):-1,dd=dir(poss/15,e.half);for(const[L,b]of[[rk.A,1],[rk.D,1],[rk.dn,0]])L.forEach(i=>{if(i==own)return;const p=pl[i];p.lock=REL;if(b){p.q.bend=.95;p.q.bind=1;p.q.drv=.7;p.fy=i>=poss&&i<poss+15?dd:-dd}else p.q.fall=1;go(i,p.x,p.y,.3)});
  at(REL,()=>{const f=form({k:"ph",s:poss/15,x:ab(rk.x,poss/15,e.half),y:rk.y,half:e.half});[...rk.A,...rk.D,...rk.dn].forEach(i=>{if(i==own)return;pl[i].q=Q0();pl[i].fy=null;go(i,f[i][0],f[i][1],1.3,7)})})}
 for(let i=0;i<13;i++)if(!pl[I(k=="to"?A:F,i+1)].lock&&["ph","br","err","to"].includes(k))pl[I(k=="to"?A:F,i+1)].q.bend=.26;
 const nxE=res&&res.ev[res.ev.indexOf(e)+1],nxW=nxE&&nxE.m&&nxE.m.w?nxE.s*15+nxE.m.w-1:-1;
 const podAt=(bx,by,dy)=>{const s=dy<0?-1:1,q=cl(s*Math.max(3.4,Math.abs(dy)*.62),2-by,68-by);return[[bx-d*6.2,by+q],[bx-d*7.1,by+q-2.1],[bx-d*7.1,by+q+2.1]]};
 const mates=(w,ex,x,y)=>near(A,x,y,2,[w,...ex],0,8),isPod=(e,s)=>e&&e.k=="ph"&&e.s==s&&!e.m.wp&&e.m.w<=8;
 // 接点：当たる→足をかく→低いタックルで倒れる→味方側へボールを置く→はがし合い。t=当たる時刻、(X,y)=最後に倒れる場所、dr=当たってから動く距離
 const breakdown=(t,w,X,y,dr,T)=>{const at3=(q,f)=>at(t+q,f),[t1,t2]=T,ext=[w,...T,nxW,I(A,9)];let bx=X-d*1.25,by=y+(y<35?.25:-.25);
  at3(0,()=>{shake=.55;pl[w].q.drv=1;pl[w].q.bend=.62;pl[w].vx*=.35;pl[w].vy*=.3;go(w,X,y,.42,5);go(t1,X+d*.62,y-.12,.42,6);if(t2!=null)go(t2,X+d*.55,y+.75,.42,6);T.forEach(i=>pl[i].q.drv=.8)});
  at3(.36,()=>{pl[w].q.fall=1;pl[w].q.drv=0;pl[t1].q.fall=1;pl[t1].q.drv=0});
  at3(.52,()=>{pl[w].fy=-d;pl[w].q.up=1;pl[w].q.bend=0});
  at3(.62,()=>{if(ball.hold==w){pl[w].q.hold=0;ball.hold=null;fly({x:bx,y:by},.16,0,.18,()=>set(bx,by))}});
  at3(.4,()=>{bx=pl[w].x-d*1.2;X=pl[w].x;y=pl[w].y;by=y+(y<35?.25:-.25)});
  // 絡みに行く選手（ジャッカル）と、はがす味方
  let J=t2,R=[],G=[];at3(.42,()=>{if(J==null)J=near(F,X,y,1,ext)[0];pl[J].q.drv=0;pl[J].q.bend=1;pl[J].q.low=1;pl[J].q.bind=0;pl[J].fy=-d;go(J,bx+d*.75,by+.1,.3,8);
   R=near(A,bx,by,3,ext,0,8);R.forEach((i,q)=>{pl[i].q.bend=.55;go(i,bx-d*(.55+q*.55),by+[0,.62,-.6][q],.34+q*.14,12)});G=near(F,X,y,3,[...ext,J],0,8);G.forEach((i,q)=>{pl[i].q.bend=q?.5:.8;go(i,X+d*(q?1.35:1.15),y+[.15,1.9,-1.9][q],.5,10)})});
  at3(.82,()=>{shake=.35;R.slice(0,2).forEach((i,q)=>{pl[i].q.bend=1;pl[i].q.bind=1;pl[i].q.drv=1;pl[i].fy=d;go(i,bx+d*(.55-q*.2),by+(q?.55:-.05),.45,4)});pl[J].q.low=0;pl[J].q.bind=1;pl[J].q.drv=.9;go(J,bx+d*1.75,by+.1,.45,4);if(G[0]!=null){pl[G[0]].q.bind=1;pl[G[0]].q.bend=.95;pl[G[0]].q.drv=.7;pl[G[0]].fy=-d;go(G[0],bx+d*1.9,by-.65,.4,5)}
   if(R[2]!=null){pl[R[2]].q.bend=.8;pl[R[2]].q.bind=1;pl[R[2]].fy=d;go(R[2],bx-d*.15,by-.7,.4,6)}});
  // タックラーは転がって離れる
  at3(.95,()=>{pl[t1].slide=1;go(t1,X+d*1.1,y-2.1,.55,4)});at3(1.35,()=>{pl[t1].q.fall=0;pl[t1].slide=0});
  // 9番が根元に着き、しゃがんでボールに手をかけたら次のプレーへ
  at3(.5,()=>{const n=half9(w);if(n!=null)go(n,bx-d*.85,by+(y<35?-.35:.35),.7,12.5)});
  at3(1.15,()=>{const t0=c.t;c.watch=()=>{const n=half9(w);if(n==null||c.t-t0>1.6){c.watch=null;fin2(0);return}go(n,bx-d*.85,by+(y<35?-.35:.35),.18,12.5);if(hyp(pl[n].x-bx,pl[n].y-by)<1.7){c.watch=null;pl[n].q.bend=.85;pl[n].q.low=1;pl[n].lk="ball";fin2(.3)}}});
  const fin2=q=>{RK={x:bx,y:by,a:A,A:R.filter(i=>i!=nxW),D:[J,G[0]].filter(i=>i!=null),dn:[w]};const dw=DW*(.75+(e.t*7.3%1)*.5);if(dw>.2)formAll({k:"ph",s:a,x:ab(bx,a,e.half),y:by,half:e.half},dw+.7,[w,...T,...R,J,G[0],half9(w),nxW]);
   if(isPod(nxE,a)&&nxW!=w){const P=podAt(bx,by,spot(nxE).y-by),M=mates(nxW,[w,...R],P[0][0],P[0][1]);RK.pod=M;[nxW,...M].forEach((i,q)=>go(i,P[q][0],P[q][1],Math.max(.7,dw+.35),9.5))}c.T=c.t+q+dw}};
 // 走る選手とタックラーが実際にぶつかるまで寄せ、当たった瞬間から接点を始める
 const engage=(t,w,X,y,dr,T,then)=>{c.T=1e9;c.Te=t+2;at(t,()=>{const t0=c.t,[t1]=T;T.forEach((i,q)=>{pl[i].lk=w;pl[i].q.bind=.6;pl[i].q.bend=q?.3:.5});c.watch=()=>{const p=pl[w];T.forEach((i,q)=>go(i,p.x+d*(.8+q*.12)+p.vx*.16,p.y+(q?.75:-.12)+p.vy*.16,.16,12.5));go(w,X+d*(c.t-t0>.4?2:.4),y,.3,c.t-t0>.4?6:10);
   if(hyp(pl[t1].x-p.x,pl[t1].y-p.y)<1.25||c.t-t0>1.8){c.watch=null;pl[t1].q.bend=.9;T.forEach(i=>pl[i].q.bind=1);then?then(p):breakdown(c.t,w,p.x+d*dr,p.y,dr,T)}}})};
 // 転がったボールを追いついた選手が拾う
 const gather=(g,then)=>{const t0=c.t;c.T=1e9;c.Te=c.t+1.5;c.watch=()=>{go(g,ball.x,ball.y,.2,13);if(hyp(pl[g].x-ball.x,pl[g].y-ball.y)<1.1||c.t-t0>3){c.watch=null;hold(g);then()}}};
 const ready9=(w,lim)=>{const sx=pl[w].tx,sy=pl[w].ty;at(.12,()=>{const t0=c.t;c.pw=dt=>{const D=hyp(pl[w].x-sx,pl[w].y-sy);if(D<lim||c.t-t0>2.8){c.pw=null;return}late(c,dt);go(w,sx,sy,.3,13)}})};
 // 球を出す人：9番が倒れているか組んでいるときは、近くの別の選手
 const half9=ex=>{const n=I(A,9),p=pl[n];return n!=ex&&!p.off&&p.p.fall<.5&&!(p.lock>c.t)?n:near(A,ball.x,ball.y,1,[ex,nxW])[0]},at2=(q,f)=>c.acts.push([c.t+q,f]);
 // 9番→（10番→12番→）走る選手へつなぐ。戻り値はボールが届く時刻
 const chain=(w,P,via)=>{const n9=half9(w)??I(A,9),h=ball.hold!=null&&ball.hold>=A&&ball.hold<A+15?ball.hold:n9,wide=Math.abs(P.y-B0.y),num=w-A+1;let L=[];
  // つなぎ役は、倒れていた選手や接点に入っていた選手を避けて選ぶ
  const busy=rk?[...rk.A,...rk.dn]:[],fresh=(...ns)=>ns.map(n=>I(A,n)).find(i=>i!=w&&i!=h&&!pl[i].off&&!busy.includes(i)&&!L.includes(i));
  if(h!=w){if((num>10||wide>15)&&num!=10&&h!=I(A,10)){const i=fresh(10,12,15);if(i!=null)L.push(i)}if((num==13||num==14||num==11||num==15)&&wide>16){const i=fresh(12,13,15);if(i!=null)L.push(i)}}if(via)L=via;L=L.filter(i=>i!=h&&i!=w&&!pl[i].off&&!(pl[i].lock>c.t+.5));
  const base9=h==n9&&ball.hold==null;if(base9){const p=pl[n9];go(n9,B0.x-d*.8,B0.y+(P.y>B0.y?-.35:.35),.3,12);p.q.bend=.85;p.q.low=1;p.lk="ball"}
  const N=L.length+1;L.forEach((i,q)=>{const f=(q+1)/N;go(i,B0.x-d*(8.4+q*1.3),B0.y+(P.y-B0.y)*f*.8,.4+q*.2,12);pl[i].flow=cl((P.y-B0.y)*.06,-1.2,1.2)});if(h!=w&&L.length)go(w,B0.x-d*(8.8+L.length*1.3),B0.y+(P.y-B0.y)*.72,.6,12);
  if(h==w){at(.25,()=>hold(w));return .3}
  let t=base9?(rk?.68:.55):.4;if(base9){at(t-.24,()=>{if(ball.hold==null)hold(h);pl[h].q.low=1;pl[h].q.hold=0;pl[h].lk=L[0]??w;go(h,pl[h].x-d*.25,pl[h].y+(P.y>B0.y?.55:-.55),.3,3)})}else at(t-.02,()=>{if(ball.hold==null)hold(h)});const tp=t;
  // 受け手は止まって待たず、パスの少し前から走り込む。守備は球が出たら一斉に前へ詰める
  [...L,w].forEach((i,q)=>{const T=.36,last=i==w;at(Math.max(.13,t-(last&&!L.length?.42:.5)),()=>{if(ball.hold==i||pl[i].lock>c.t)return;const p=pl[i],D=Math.max(1,(B0.x-p.x)*d-.6);go(i,p.x+d*D,p.ty,D/6,8.5)});at(t,()=>pass(i,T));t+=T+(last?.12:.24)});
  if(k!="try"||m.how=="run")at(tp+.05,()=>{const up=1.1+L.length*.8;for(let i=F;i<F+15;i++){const p=pl[i],x=(p.x-B0.x)*d;if(p.off||p.lk!=null||p.lock>c.t||c.tk&&c.tk.includes(i)||x<.4||x>5.5)continue;go(i,p.x-d*Math.min(up,x+.9),p.y+cl((P.y-B0.y)*.05,-1.4,1.4),.45+L.length*.4,6)}});return t-.1};
 const tackle=(t,x,y,n,ex=[])=>{const D=near(F,x,y,n,ex);D.forEach((i,q)=>{go(i,x+d*(.9+q*.3),y+(q?.8:-.1),t,12);at(t-.12,()=>{pl[i].q.bend=.9;pl[i].q.bind=1});at(t+.05,()=>{if(q<2)pl[i].q.fall=.9})});return D};
 if(cut&&!["scrum","lo","maul","ko","pg","con","miss"].includes(k)){const b=c.from||e.from;if(b){set(b.x,b.y);B0.x=b.x;B0.y=b.y;formAll({k:"ph",s:a,x:ab(b.x,a,e.half),y:b.y,half:e.half},1,[],1);}}
 const base={k:"ph",s:a,x:ab(B0.x,a,e.half),y:B0.y,half:e.half};
 const wing=m.wp||m.ty=="chip"||m.how=="chip";
 if(wing){ // WTBの選択：ライン際を走る／ためを作る／裏へショートキック
  const w=I(A,m.w||14),side=E.y>35?1:-1,y=m.out&&m.ty?(side>0?66:4):m.wp=="line"&&m.out?(side>0?66.5:3.5):E.y,n10=I(A,10)==w?I(A,12):I(A,10),n12=I(A,12)==w?I(A,13):I(A,12),far=Math.abs(y-B0.y)>13;pl[w].lock=0;
  formAll(base,1,[w]);go(w,B0.x-d*(far?9.5:6.5),y,.6,12);const G={x:B0.x,y},t=chain(w,G,far?[n10,n12]:[n10]);go(w,B0.x-d*(far?9.5:6.5),y,.7,12.5);ready9(w,3.5);c.cam=m.ty||m.how?"wide":"play";
  // 味方の上がり：近い3人が内側から寄る。SHも追う
  const come=(x,T)=>{const S3=near(A,x,y,3,[w,nxW,I(A,9)],0,13);S3.forEach((i,q)=>go(i,x-d*(1.8+q*.8),y-side*(1+q*1.5),T+q*.12,11));if(!pl[I(A,9)].lock||pl[I(A,9)].lock<c.t)go(I(A,9),x-d*3,y-side*2.5,T+.3,12);return S3};
  if(m.wp=="line"){const X=E.x;at(t-.1,()=>{const run=cl(Math.abs(X-pl[w].x)/8.8,.5,2.2),T=near(F,X,y,2);go(w,X,y,run,11.5);T.forEach((i,q)=>go(i,X+d*(1.6+q*.4),y-side*(1+q*1.1),run*.9,12));const S3=come(X,run+.45);formAll({...base,x:ab(X,a,e.half),y},run+1.3,[w,...T,...S3,I(A,9)]);
    engage(c.t+Math.max(.15,run-.35),w,X,y,.7,T,m.out?p=>{const yo=side>0?73:-3;shake=.6;c.hit=c.t+.5;go(w,p.x+d*1.2,yo,.6,7);T.forEach((i,q)=>{pl[i].q.bend=.8;pl[i].q.drv=1;go(i,p.x+d*(1.2-q*.7),yo-side*1,.6,7)});at2(.45,()=>{pl[w].q.fall=1;pl[T[0]].q.fall=.9});at2(.75,()=>ground(ball.x,ball.y));c.T=c.t+1.5}:null)});c.hit=t+.4}
  else if(m.wp=="hold"){const X=E.x;at(t-.1,()=>{const T=near(F,X,y,2);T.forEach((i,q)=>go(i,X+d*(2.6+q*.5),y-side*(.4+q*1.6),.8,10));go(w,X-d*2.2,y,.75,8);const S3=come(X-d*.5,1.35);formAll({...base,x:ab(X,a,e.half),y},1.9,[w,...T,...S3,I(A,9)]);
    at2(.7,()=>{pl[w].lk=n12;pl[w].q.bend=.25;go(w,X-d*1.5,y-side*.6,.75,1.6)});at2(1.4,()=>{pl[w].lk=null});engage(c.t+1.4,w,X,y,.4,T)});c.hit=t+.6}
  else{ // ショートキック
   const isT=k=="try",xT=d>0?B0.x:100-B0.x,L={x:isT?ab(Math.min(97.5,xT+21),a,e.half):E.x,y:m.out?(side>0?71.6:-1.6):y};
   at(t-.1,()=>go(w,B0.x-d*2.2,y,.75,11));at(t+.55,()=>{pl[w].q.kick=1});at(t+.66,()=>{const D=hyp(L.x-ball.x,L.y-ball.y),T=cl(.75+D/24,.9,1.9);ball.z=.6;fly(L,T,3.2+D*.09,.18,()=>set(L.x,L.y));
     const cov=near(F,L.x,L.y,2,[],8),won=isT||m.win;go(w,L.x-d*(m.out?1:.2),cl(L.y,1.5,68.5),T+(won?.05:.5),13.5);cov.forEach((i,q)=>go(i,L.x+d*(won?-1.5-q*2:q*2),cl(L.y,2,68)-side*(won?2:q*1.5),T+(won?.5:.02),13));
     const S3=near(A,L.x,L.y,3,[w],0,13);S3.forEach((i,q)=>go(i,L.x-d*(5+q*2),y-side*(2+q*2),T+.8,10));formAll({k:"ph",s:won||m.out?a:1-a,x:ab(L.x,won||m.out?a:1-a,e.half),y:cl(L.y,3,67),half:e.half},T+1.6,[w,...cov,...S3]);
     if(m.out){c.T=c.t+T+.7;c.hit=c.t+T}else{c.T=1e9;c.Te=c.t+T+1;at2(T+.03,()=>gather(won?w:cov[0],()=>{if(isT)finish(c.t+.05,w,y,12);else{c.hit=c.t;c.T=c.t+.6}}))}});
   at(t+1,()=>{pl[w].q.kick=0});c.hit=c.T=1e9;c.Te=t+3}}
 else if(k=="ph"){const w=I(A,m.w||8),g=m.g??1,X=d*(E.x-B0.x)<-3?B0.x-d*1:E.x,wide=Math.abs(E.y-B0.y),dr=g<0?-.9:g>3?1.1:.5,Xc=X-d*dr,pg=rk&&m.w<=8&&wide<5&&(e.t|0)%2==0,pod=m.w<=8&&!pg,dy=E.y-B0.y,yE=pg?B0.y+cl(dy,-2.2,2.2):pod?cl(B0.y+(dy<0?-1:1)*Math.max(3.2,Math.abs(dy)),3,67):E.y;let t,M=[];pl[w].lock=0;
  if(pg){formAll(base,1,[w]);go(w,B0.x-d*1,B0.y,.35,12);pl[w].lk="ball";at(.3,()=>{pl[w].q.bend=.9;pl[w].q.low=1});at(.52,()=>{hold(w);pl[w].q.low=0;pl[w].q.bend=.55;pl[w].lk=null});t=.6}
  else if(pod){const P=podAt(B0.x,B0.y,dy);M=(rk&&rk.pod||[]).filter(i=>i!=w&&!pl[i].off&&!pl[i].lock);if(M.length<2)M=[...M,...mates(w,[...M,...(rk?[...rk.A,...rk.dn]:[])],P[0][0],P[0][1])].slice(0,2);formAll(base,1,[w,...M]);[w,...M].forEach((i,q)=>go(i,P[q][0],P[q][1],.5,11));t=chain(w,{x:E.x,y:yE});
   at(Math.max(.14,t-.72),()=>M.forEach((i,q)=>go(i,pl[i].x+d*5,pl[i].y,.9,7.5)))}
  else{formAll(base,1,[w]);go(w,B0.x-d*8.6,B0.y+(E.y-B0.y)*.62,.55,12);t=chain(w,E)}
  const tc=t+Math.max(.42,Math.min(.95,hyp(Xc-B0.x+d*4,(E.y-B0.y)*.35)/8.5)),T=near(F,X,yE,2);c.tk=T;T.forEach((i,q)=>go(i,X+d*(2.2+q*.4),yE+(q?1.1:-.1),tc*.8,12));if(w!=I(A,9))at(t+.05,()=>{const n=I(A,9);if(!pl[n].lock||pl[n].lock<c.t)go(n,X-d*2.2,yE+(B0.y>yE?.8:-.8),tc-t+.7,12)});
  at(t-.12,()=>go(w,Xc,yE,tc-t+.12,12));at(t,()=>{const f={...base,x:ab(X,a,e.half),y:yE};const S=[...M,...near(A,X,yE,3,[w,nxW,...M],0,8)].slice(0,3);formAll(f,tc-t+1.1,[w,...T,I(A,9),...S]);S.forEach((i,q)=>go(i,X-d*(q<2&&M.length?1.9:3+q),yE+(M.includes(i)?(pl[i].y<pl[w].y?-1.3:1.3):[.4,1.8,-1.6][q]),tc-t+.25,9))});
  engage(tc-.3,w,Xc,yE,dr,T);c.hit=t}
 else if(k=="br"||k=="try"&&m.how=="run"){const isT=k=="try",w=I(A,m.w||13),bt=m.bt||"solo";formAll(base,1,[w]);pl[w].lock=0;
  const side=E.y>=B0.y?1:-1,n10=I(A,10)==w?I(A,12):I(A,10),n12=I(A,12)==w?I(A,13):I(A,12);let G,t,miss,hold1=null;
  // 相手は突破した選手ではなく、おとりや前の受け手に引きつけられる
  const fix=(who,at0,n,x,y)=>{const D=near(F,x,y,n,miss||[]);D.forEach((i,q)=>at(at0,()=>{pl[i].lk=who;pl[i].q.bend=.5;pl[i].q.bind=.7;go(i,pl[who].x+d*(1.3+q*.3),pl[who].y+(q?.8:-.2),.45,10)}));return D};
  if(bt=="wide"){ // 10番→12番→外の余り
   const y=cl(B0.y+side*Math.max(16,Math.abs(E.y-B0.y)),5,65);G={x:B0.x+d*.5,y};go(w,B0.x-d*8.5,cl(y+side*1.5,4,66),.6,12);t=chain(w,G,[n10,n12]);const dec=near(A,B0.x,B0.y+side*12,1,[w,n10,n12,I(A,9)],0,8)[0];if(dec!=null)at(t-.75,()=>go(dec,B0.x+d*1.4,B0.y+side*11,.6,10));
   miss=[];miss=fix(n12,t-.6,2,B0.x+d*2,B0.y+side*12);if(dec!=null)miss=[...miss,...fix(dec,t-.7,1,B0.x+d*2,B0.y+side*9)]}
  else if(bt=="in"){ // 10番が外へ流れて守備を引っぱり、内へ返す
   const y=cl(B0.y+side*4.5,5,65);G={x:B0.x+d*1.5,y};go(w,B0.x-d*8,B0.y+side*2.5,.6,12);t=chain(w,G,[n10]);at(.75,()=>{if(ball.hold==n10||(ball.fl&&ball.fl.to==n10))go(n10,B0.x-d*2.6,B0.y+side*11,.75,8.5)});
   pl[n10].flow=side*3.5;miss=[];miss=fix(n10,t-.55,2,B0.x+d*2,B0.y+side*9)}
  else if(bt=="off"){ // 当たって引きつけ、倒れる前につなぐ
   const c1=(m.w<=8?near(A,B0.x-d*4,B0.y+side*6,1,[w,I(A,9),n10],0,8)[0]:n12)??n12,y1=cl(B0.y+side*7,5,65);G={x:B0.x+d*1.8,y:cl(y1+side*2.2,4,66)};go(c1,B0.x-d*5,B0.y+side*4,.55,12);go(w,B0.x-d*7.5,cl(y1+side*3.5,4,66),.7,12);t=chain(c1,{x:B0.x+d*1,y:y1},[]);
   at(t-.08,()=>go(c1,B0.x+d*1,y1,.5,11));miss=near(F,B0.x+d*2,y1,2);miss.forEach((i,q)=>{at(t-.05,()=>{pl[i].lk=c1;pl[i].q.bend=.8;pl[i].q.bind=1;go(i,B0.x+d*(1.9+q*.2),y1+(q?.7:-.2),.5,11)})});
   at(t+.5,()=>{shake=.45;pl[c1].q.bend=.55;pl[c1].q.drv=1});at(t+.62,()=>pass(w,.26));at(t+1.05,()=>{pl[c1].q.fall=1;pl[c1].q.drv=0;miss.forEach(i=>pl[i].q.fall=.9)});t+=.88}
  else{G={x:B0.x+d*2.5,y:B0.y+(E.y-B0.y)*.6};go(w,B0.x-d*6,B0.y+(E.y-B0.y)*.45,.5,12);t=chain(w,G);miss=near(F,G.x,G.y,2);miss.forEach((i,q)=>{go(i,G.x+d*(.4+q*.8),G.y+(q?2.2:-2),t+.3,12);at(t+.3,()=>{pl[i].q.fall=1;pl[i].q.up=.6})})}
  // 走り込む選手が位置に着くまで、9番は球を出さずに待つ
  if(bt!="solo")ready9(w,4);
  if(bt=="in")pl[w].need=side;
  const X=isT?ab(102.4,e.s,e.half):E.x,run=Math.min(4.2,Math.max(.7,Math.abs(X-G.x)/11.5));
  at(t-.12,()=>go(w,G.x,G.y,.5,12));at(t+.38,()=>{const v=Math.abs(X-pl[w].x)/run*1.12+1;go(w,X,E.y,run,Math.max(10,v));near(A,X,E.y,3,[w],8).forEach((i,q)=>go(i,X-d*(4+q*3),E.y+(q-1)*5,run+.2,Math.max(9,v*.96)));near(F,X,E.y,4,miss,8).forEach((i,q)=>go(i,X+d*(isT?-1.6-q*1.6:1),E.y+(q%2?-1:1)*(1+q),run+(isT?.12:.02),Math.max(9.5,v)));
   formAll({...base,x:ab(cl(X,8,92),a,e.half),y:E.y},run+1.4,[w,...miss,...near(A,X,E.y,3,[w],8),...near(F,X,E.y,4,miss,8)])});
  const te=t+.38+run;c.run=[t+.2,te];if(isT)finish(t+.4+run*.55,w,E.y,Math.max(11.5,Math.min(16,Math.abs(X-G.x)/run*1.1)));
  else{const T2=near(F,E.x,E.y,2,miss,8);if(w!=I(A,9))at(t+.4,()=>go(I(A,9),E.x-d*3,E.y+1,run+.6,Math.max(11.5,Math.abs(X-G.x)/run)));T2.forEach((i,q)=>at(t+.4,()=>go(i,E.x+d*(1+q*.3),E.y+(q?.7:-.1),run-.05,Math.max(9.5,Math.abs(X-G.x)/run))));if(T2.length)engage(te-.3,w,E.x-d*.6,E.y,.6,T2);c.hit=t+.45}}
 else if(k=="try"){const w=I(A,m.w||8),X=ab(101.6,e.s,e.half);
  if(m.how=="maul"){const y=cl(E.y,6,64),f={k:"maul",s:a,x:94.5,y:E.y<35?6:64,half:e.half};formAll(f,1,[],1);const M=[...Array(8).keys()].flatMap(i=>[A+i,F+i]);M.forEach(i=>{pl[i].q.bend=.75;pl[i].q.bind=1;pl[i].fy=i<A||i>=A+15?-d:d});take(w);at(.4,()=>M.forEach(i=>go(i,pl[i].x+d*7.5,pl[i].y+(35-f.y)*.03,2,5)));at(2,()=>[A+1,A+2,F+1,F+2,F+4].forEach(i=>i!=w&&(pl[i].q.fall=.8)));finish(1.9,w,f.y,6)}
  else if(m.how=="kick"){const K=I(A,10);formAll(base,.8,[w]);go(w,ab(88,a,e.half),E.y<35?9:61,1,13);at(.05,()=>{if(ball.hold==null)hold(I(A,9))});at(.35,()=>pass(K,.35));const y=E.y<35?9:61;at(.95,()=>{pl[K].q.kick=1;const T=cl(Math.abs(ab(95,a,e.half)-pl[w].x)/12.5,1.3,2.4);go(w,ab(95,a,e.half),y,T,13);fly(w,T,9,1.5,()=>hold(w));near(F,X,y,2,[],10).forEach((i,q)=>go(i,X-d*3.5,y+q*2-1,T+.3,12));finish2(T+.02)});at(1.25,()=>pl[K].q.kick=0);c.hit=c.T=1e9;c.Te=5;const finish2=q=>{const n=c.acts.length;finish(c.t+q,w,y,12)};c.cam="wide"}
  else{formAll({...base,x:Math.min(97,base.x)},.6,[w]);go(w,B0.x-d*2.2,B0.y+(E.y>B0.y?2:-2),.4,12);const t=chain(w,{x:X,y:B0.y}),y=B0.y+cl(E.y-B0.y,-7,7),tc=t+.75;at(t-.1,()=>go(w,X,y,.85,11));tackle(tc-.1,X-d*1.3,y,3);near(A,X,y,2,[w],0,8).forEach((i,q)=>{go(i,X-d*2,y+q*1.4-.7,tc,12);at(tc-.2,()=>{pl[i].q.bend=.8;pl[i].q.bind=1})});finish(tc-.35,w,y,9)}}
 else if(k=="to"){const O=F,w=I(O,m.c||8),j=I(A,m.w||7),X=E.x,b2={k:"ph",s:1-a,x:ab(B0.x,1-a,e.half),y:B0.y,half:e.half},dd=-d;formAll(b2,.9,[w,j]);go(w,B0.x-dd*3.5,(B0.y+E.y)/2,.45,12);at(.02,()=>{if(ball.hold==null)hold(I(O,9))});if(ball.hold!=w)at(.35,()=>pass(w,.32));at(.65,()=>go(w,X,E.y,.6,11));near(A,X,E.y,1,[j]).forEach(i=>{go(i,X+dd*.9,E.y,1.2,12);at(1.2,()=>pl[i].q.fall=.9)});at(1.25,()=>{pl[w].q.fall=1;shake=.5});at(1.42,()=>ground(X-dd*.4,E.y));at(.8,()=>go(j,X+dd*.5,E.y+.5,.8,12));at(1.5,()=>{pl[j].q.bend=1;pl[j].q.low=1;pl[j].fy=dd*-1});at(1.75,()=>{pl[j].q.drv=.6;shake=.3});near(O,X,E.y,2,[w],0,8).forEach((i,q)=>at(1.3,()=>{go(i,X-dd*(1.1+q*.4),E.y-.5+q,.5,12);pl[i].q.bend=.95;pl[i].q.bind=1;pl[i].q.drv=1}));at(2.2,()=>{hold(j);pl[j].q.low=0;pl[j].q.drv=0;pl[j].fy=null;pl[j].q.bend=.2;go(j,X-dd*-1.8,E.y+2.2,.7,8)});c.hit=2.2;c.T=3}
 else if(k=="err"){const w=I(A,m.w||8);formAll(base,1,[w]);go(w,B0.x-d*4,B0.y+(E.y-B0.y)*.5,.5,12);const t=chain(w,E);at(t-.1,()=>go(w,pl[w].x+d*4,E.y,.9,8));at(t+.02,()=>{const p=pl[w];fly({x:p.x+d*3.2,y:p.y+1.2},.45,.9,.18,()=>fly({x:ball.x+d*1,y:ball.y+.8},.3,.35,.18,()=>ground(ball.x,ball.y)));p.q.up=.45});c.hit=t+.3;c.T=t+1.3}
 else if(k=="kick"){const K=I(A,m.w||10),t=m.ty,nine=I(A,9),hi=t=="high",dep=K==nine?.9:t=="cross"?6:9;formAll(base,.9,[K]);go(K,B0.x-d*dep,B0.y+(K==nine?0:(B0.y<35?4:-4)),.5,12);let tk=.75;[11,14,13].forEach((n,q)=>{const i=I(A,n);if(i!=K&&!pl[i].lock)go(i,B0.x-d*(dep+1.2+q*.4),[B0.y-9,B0.y+9,B0.y+4][q],.75,12)});
  if(ball.hold!=K&&K!=nine){at(.3,()=>{if(ball.hold==null)hold(nine)});at(.4,()=>pass(K,.4));tk=1.15}else at(.25,()=>hold(K));
  const L={x:E.x,y:t=="touch"?(E.y<35?-2:72):E.y},T=cl(1.1+hyp(L.x-B0.x,L.y-B0.y)/32,1.3,2.5)*(hi?1.12:1),h={high:19,touch:12,long:15,cross:7}[t]||12;
  at(tk-.12,()=>{pl[K].q.kick=1;pl[K].fy=null});at(tk,()=>{ball.z=.8;fly(L,T,h,t=="touch"?.2:hi?2:1.3)});at(tk+.35,()=>pl[K].q.kick=0);
  at(tk+.05,()=>{const win=m.win?I(A,m.win):null,r=near(F,L.x,L.y,1)[0],nx=t=="touch"?null:win!=null?{k:"ph",s:a,x:ab(E.x,a,e.half),y:E.y,half:e.half}:{k:"ph",s:1-a,x:ab(E.x,1-a,e.half),y:E.y,half:e.half},ch=[I(A,11),I(A,14),I(A,13)].sort((p,q)=>hyp(pl[p].x-L.x,pl[p].y-L.y)-hyp(pl[q].x-L.x,pl[q].y-L.y));
   if(nx)formAll(nx,T+1,[r,win,...ch]);ch.forEach((i,q)=>i!=win&&go(i,L.x-d*(1.6+q*3),cl(L.y+(q-1)*2,2,68),T+.1+q*.2,12.5));if(t!="touch"){go(r,L.x+d*(win!=null?.7:0),L.y,T,14);if(win!=null)go(win,L.x-d*.2,L.y,T,15);
    at2(T-.32,()=>{if(hi){pl[r].q.jump=win!=null?.6:.9;pl[r].q.up=.9;const o=win??ch[0];pl[o].q.jump=1.1;pl[o].q.up=1}});at2(T+.02,()=>{const g=win??r,t0=c.t,T0=c.T;if(hyp(pl[g].x-ball.x,pl[g].y-ball.y)<1.4)return take(g);if(!ball.fl)set(ball.x,ball.y);c.Te=T0;c.T=1e9;c.watch=()=>{go(g,ball.x,ball.y,.2,13);const D=hyp(pl[g].x-ball.x,pl[g].y-ball.y);if(D<1.1||c.t-t0>2.5){c.watch=null;hold(g);c.T=c.t+.5}}});at2(T+.12,()=>pl.forEach(p=>{p.q.jump=0;p.q.up=0}))}});
  c.hit=tk+T;c.T=tk+T+.55;c.cam="wide"}
 else if(k=="pen"){
  // 競技規則20条：相手はマークから10m（手前にゴールラインがあればそこ）まで下がる。味方はボールより後ろ。そろうまで蹴らない
  const K=I(A,m.tap?9:10),M={...B0},ty={},gl=x=>d>0?x:100-x,mk=gl(M.x),line=ab(Math.min(101.4,mk+10.9),a,e.half),side=E.y<35?-1:1;
  at(.02,()=>set(M.x,M.y));pl.forEach((p,i)=>{p.lk="ball"});
  // 相手：前の列は10mの線にそろえ、11・14・15番は蹴り返しに備えて深く
  for(let n=1;n<=15;n++){const i=I(F,n),deep=!m.tap&&(n==15||n==(side*d>0?11:14))&&mk<72,row=n==15?[line+d*Math.min(22,Math.max(0,96-mk-11)),35+side*14]:deep?[line+d*Math.min(16,Math.max(0,94-mk-11)),35+side*27]:[line+d*(n%3)*.5,cl(M.y+(n-7.5)*4.1,3,67)];go(i,row[0],row[1],1.7,Math.max(8.5,hyp(pl[i].x-row[0],pl[i].y-row[1])/2.6));ty[i]=row}
  // 蹴る側：ラインアウトに並ぶFWはタッチライン寄り、BKは逆側。全員ボールより後ろ
  for(let n=1;n<=15;n++){const i=I(A,n);if(i==K)continue;const fw=n<9;go(i,M.x-d*(m.tap?2+(n%4)*1.5:3+(n%4)*1.7+(fw?0:3)),cl(m.tap?M.y+(n-8)*3.4:fw?M.y+side*(3+n*1.9):M.y-side*(4+(n-8)*4.6),3,67),1.5,8.5);ty[i]=[pl[i].tx,pl[i].ty]}
  go(K,M.x-d*2.6,M.y-side*.8,.8,9);
  const ok=()=>{let y=1;for(let n=1;n<=15;n++){const p=pl[I(A,n)],q=pl[I(F,n)];if(!p.off&&I(A,n)!=K&&(p.x-M.x)*d>-.6)y=0;if(!q.off&&gl(q.x)<Math.min(99.9,mk+10))y=0}return y};
  c.T=c.hit=1e9;c.Te=m.tap?2.6:4.6;at(.9,()=>{const t0=c.t;c.hit=c.t;c.watch=()=>{
   for(let n=1;n<=15;n++){const i=I(F,n),p=pl[i];if(gl(p.x)<Math.min(99.9,mk+10.2))go(i,ty[i][0],ty[i][1],.4,pl[i].vm);const o=I(A,n);if(o!=K&&(pl[o].x-M.x)*d>-1)go(o,...ty[o],.4,Math.max(9.5,pl[o].vm))}
   if(!ok()&&c.t-t0<6)return;c.watch=null;
   if(m.tap){go(K,M.x-d*.2,M.y,.25,6);at2(.25,()=>{hold(K);pl[K].q.kick=.35});at2(.45,()=>{pl[K].q.kick=0;pl[K].lk=null;go(K,M.x+d*3.2,M.y,.7,8)});c.T=c.t+1.05;return}
   // パント：マークの後ろで構え、踏み込んで蹴る
   hold(K);pl[K].lk=null;pl[K].fy=d;at2(.45,()=>go(K,M.x-d*.7,M.y-side*.1,.35,6));at2(.72,()=>pl[K].q.kick=1);
   const L={x:E.x,y:side<0?-3:73},T=cl(1.2+hyp(L.x-M.x,L.y-M.y)/34,1.3,2.3);
   at2(.82,()=>{fly(L,T,13,.2);pl.forEach(p=>p.lk="ball")});at2(1.2,()=>{pl[K].q.kick=0;pl[K].fy=null});
   // 蹴ったあとで初めて、両チームがラインアウトの位置へ動く
   at2(1.05,()=>formAll({k:"lo",s:a,x:e.x,y:side<0?3:67,half:e.half},T+1.1));c.T=c.t+.82+T+.4}});c.cam=m.tap?"play":"wide"}
 else if(k=="ko"){if(m.won){const w=near(A,B0.x,B0.y,1)[0];go(w,B0.x,B0.y,.5,12);at(.5,()=>{hold(w)});formAll(base,1.2,[w]);c.T=1.4;c.hit=.5}
  else{ // ドロップキック：両手で持って助走し、落とした球が弾んだ瞬間に蹴る（プレースキックではない）
   const K=I(F,10),kx=50+d*.45;formAll({...e},1,[],1);put(K,50+d*4.6,35.1);pl[K].yaw=d>0?-Math.PI/2:Math.PI/2;take(K);pl[K].lk=near(A,50-d*20,35,1)[0];ball.x=50+d*4.2;ball.y=35.1;ball.z=1.2;
   at(.7,()=>go(K,50+d*1.15,35.1,1.05,4.6));
   at(1.6,()=>{pl[K].q.kick=-.5;fly({x:kx,y:35.1-d*.16},.36,.13,.16,()=>{ball.x=kx;ball.y=35.1-d*.16;ball.z=.18;const r=near(A,E.x,E.y,1)[0];fly(r,2.3,17,1.8,()=>{hold(r);pl.forEach(p=>p.q.up=0)});c.hit=c.t;go(r,E.x,E.y,2.1,11);for(let i=0;i<15;i++)if(F+i!=K)go(F+i,E.x+d*(7+i%4*1.5),pl[F+i].y*.55+E.y*.45,2.8,9.5);go(K,50-d*4,35,1.6,5);at2(1.95,()=>pl[r].q.up=.8);at2(.32,()=>pl[K].q.kick=0)});ball.fl.drop=1});
   at(1.88,()=>pl[K].q.kick=1);at(2.12,()=>c.cam="wide");c.T=4.8;c.hit=2;c.cam="kick";c.kk=K;c.kd=d}}
 else if(k=="scrum"){const f={...e,x:cl(e.x,5,95),y:cl(e.y,9,61)},X=ab(f.x,a,e.half);formAll(f,1,[],1);const P=[...Array(8).keys()],push=m.r*d;P.forEach(i=>{for(const b of[A,F]){const p=pl[b+i];p.q.bend=p.p.bend=1;p.q.bind=p.p.bind=1;p.fy=b==A?d:-d}});const n=I(A,9);put(n,X-d*.4,f.y+3.3);take(n);at(.7,()=>{pl[n].q.bend=.5;fly({x:X-d*.6,y:f.y},.35,.1,.2,()=>go(n,X-d*5.2,f.y+1.2,.8,9))});
  at(1.05,()=>P.forEach(i=>{for(const b of[A,F]){const p=pl[b+i];go(b+i,p.x+push*2.4+(i%3-1)*.08,p.y,1.2,3)}}));if(m.r)at(1.1,()=>{shake=.3});const o=m.r<0&&m.out?I(F,8):I(A,8);at(1.75,()=>{if(m.out)fly({x:pl[o].x,y:pl[o].y},.33,.04,.18)});at(2.1,()=>{if(m.out){hold(o);pl[o].q.bend=.3;pl[o].q.bind=0}else P.forEach(i=>{pl[A+i].q.up=m.r>0?.7:0;pl[F+i].q.up=m.r<0?.7:0;pl[A+i].q.bend=pl[F+i].q.bend=.1})});c.hit=2;c.T=2.7;c.cam="near"}
 else if(k=="lo"){formAll(e,1,[],1);const H=I(A,2),y0=e.y<35?1:-1,ed=e.y<35?-.6:70.6,j=m.steal?I(F,5):I(A,m.j||5),L=near(j<15?0:15,pl[j].x,pl[j].y,2,[j,I(F,2),H],0,8);put(H,E.x,ed);take(H);pl.forEach((p,i)=>{if(i%15<8&&i!=H)p.fy=i>=A&&i<A+15?d:-d});at(.35,()=>{pl[H].q.up=.9});at(.6,()=>{L.forEach((i,q)=>{go(i,pl[j].x,pl[j].y+(q?1:-1)*.75,.3,8);pl[i].q.up=1})});at(.75,()=>{pl[j].q.jump=1.45;pl[j].q.up=1;if(!m.steal){const r=I(F,4);pl[r].q.jump=.9;pl[r].q.up=1}});at(.8,()=>{fly(j,.5,2.2,3.1,()=>{hold(j);pl[H].q.up=0})});at(1.65,()=>{pl.forEach(p=>{p.q.jump=0;p.q.up=0;p.fy=null});const n=I(j<15?0:15,9);go(n,pl[j].x-dir(j<15?0:1,e.half)*2.5,pl[j].y+y0*3,.35,10)});at(2,()=>pass(I(j<15?0:15,9),.35));c.hit=1.3;c.T=2.5;c.cam="near"}
 else if(k=="maul"){ // ラインアウトの捕球 → 8人で固まる → 押す → 最後尾から球を出す
  const g=m.r==2?cl(m.g,1.5,9):m.r?2.5:.8,x0=cl(E.x-d*g,4,96),y0=e.y<35?1:-1,ed=e.y<35?-.6:70.6,H=I(A,2),j=I(A,5),fo=x=>({k:"lo",s:a,x:ab(x,a,e.half),y:e.y<35?3:67,half:e.half});
  formAll(fo(x0),1,[],1);put(H,x0,ed);take(H);const L=near(A,pl[j].x,pl[j].y,2,[j,H],0,8),ok=i=>!pl[i].off;pl.forEach((p,i)=>{if(i%15<8&&i!=H)p.fy=i>=A&&i<A+15?d:-d});
  at(.35,()=>{pl[H].q.up=.9});at(.6,()=>L.forEach((i,q)=>{go(i,pl[j].x,pl[j].y+(q?1:-1)*.75,.3,8);pl[i].q.up=1}));at(.75,()=>{pl[j].q.jump=1.45;pl[j].q.up=1});at(.8,()=>fly(j,.5,2.2,3.1,()=>{hold(j);pl[H].q.up=0}));
  let mx=x0,my=0;const PA=[j,...[4,1,3,6,8,7].map(n=>I(A,n))].filter(ok),PF=[5,4,1,3,6,8,2].map(n=>I(F,n)).filter(ok),SA=[[0,0],[-.15,-.75],[-.15,.75],[-1,-.45],[-1,.45],[-1.75,-.75],[-1.75,.75]],SF=[[.95,0],[1.05,-.8],[1.05,.8],[1.85,-.4],[1.85,.4],[1.5,-1.4],[1.5,1.4]];
  const lay=(T,vm)=>{PA.forEach((i,q)=>go(i,mx+d*SA[q][0],my+SA[q][1],T,vm));PF.forEach((i,q)=>go(i,mx+d*SF[q][0],my+SF[q][1],T,vm));go(H,mx-d*2.5,my,T,vm)};
  at(1.65,()=>{my=pl[j].y;mx=pl[j].x;pl.forEach(p=>{p.q.jump=0;p.q.up=0});lay(.7,7);[...PA,...PF].forEach(i=>{pl[i].q.bend=.6;pl[i].q.bind=1});go(I(A,9),mx-d*4.6,my+y0*1.6,.9,9)});
  at(2.45,()=>{shake=.4;const t0=c.t,v=m.r==2?1.75:1.1,mv=g/v;[...PA,...PF,H].forEach(i=>{pl[i].q.bend=.78;pl[i].q.bind=1;pl[i].q.drv=1});const xs=mx;c.T=c.hit=1e9;c.Te=c.t+mv+1.2;at2(.35,()=>hold(H));formAll(fo(x0+d*g),mv+.6,[...PA,...PF,H,I(A,9)]);
   c.watch=()=>{const u=Math.min(1,(c.t-t0)/mv);mx=xs+d*g*u;my+=y0*.004;lay(.22,5);go(I(A,9),mx-d*3.9,my+y0*1.1,.25,8);if(u>=1&&c.t-t0>1.3){c.watch=null;[...PA,...PF].forEach(i=>pl[i].q.drv=.4);c.hit=c.t;
     if(m.r==2){at2(.25,()=>pass(I(A,9),.3));const w0=c.t;c.watch=()=>{if(ball.hold==I(A,9)||c.t-w0>2.2){c.watch=null;[...PA,...PF,H].forEach(i=>{pl[i].q=Q0();pl[i].fy=null});c.T=c.t+.12}}}
     else{at2(.15,()=>[PA[0],PF[0],PF[1]].forEach(i=>pl[i].q.fall=.9));c.T=c.t+1.1}}}});
  c.hit=c.T=1e9;c.Te=6;c.cam="near"}
 else if(["pg","con","miss"].includes(k)){const X=cl(E.x,16,84)==E.x||k!="con"?E.x:E.x,y=E.y,K=I(A,10),post={x:ab(100,a,e.half),y:35},ok=k!="miss",py=ok?35+((y*7)%3-1.5)*.7:35+(y<35?-4.6:4.6);for(let n=0;n<15;n++){put(A+n,X-d*(9+n%4*2.5),10+n*3.5);put(F+n,post.x+d*.8,16+n*2.7)}set(X,y);const vx=post.x-X,vy=py-y,L=hyp(vx,vy)||1,ux=vx/L,uy=vy/L;put(K,X-ux*3.6+uy*2.2,y-uy*3.6-ux*2.2);pl[K].q.hold=0;at(.8,()=>go(K,X-ux*.45+uy*.2,y-uy*.45-ux*.2,.6,7));at(1.28,()=>pl[K].q.kick=1);const T=1.15+L/42;at(1.4,()=>fly({x:X+vx*1.22,y:y+vy*1.22},T,9+L*.12,2.5,()=>ground(ball.x,ball.y)));at(1.75,()=>pl[K].q.kick=0);c.hit=1.4+T*.86;at(c.hit,()=>{if(ok)near(A,X,y,6).forEach(i=>pl[i].q.up=.9)});c.T=1.4+T+.7;c.cam="goal";c.g={ux,uy,X,y}}
 else{const o={half:1.8,end:1.6,yel:2,red:2.2}[k];c.T=o||.02;c.hit=.02;if(m.w&&o){const i=I(A,m.w);c.look=i;at(.9,()=>{go(i,pl[i].x,-3,3,4)})}}
 function joy(t,w){at(t,()=>{near(A,pl[w].x,pl[w].y,6,[w]).forEach((i,q)=>{const g=q*1.05;go(i,pl[w].x+Math.cos(g)*1.5,pl[w].y+Math.sin(g)*1.5,1,10);pl[i].q.up=1});pl.forEach((p,i)=>{if(i>=F&&i<F+15)p.q.bend=.25})});at(t+.6,()=>{pl[w].q.fall=0;pl[w].q.up=1})}
 // トライの仕上げ：時刻ではなく位置で決める。ラインの手前で飛び込み、体が越えてボールを置いた瞬間を判定とする
 function finish(t,w,y,vm=11.5){c.hit=c.T=1e9;c.Te=t+2.6;at(t,()=>{const A=x=>d>0?x:100-x,p=pl[w];let st=0,t9=c.t+7;c.watch=()=>{const x=A(p.x);if(st<2)go(w,ab(st?103.5:104,a,e.half),y,Math.max(.18,(104-x)/vm),vm);if(!st&&(x>=98.3||c.t>t9)){st=1;p.q.fall=1;p.q.bend=0;p.slide=1;c.slow=.5}if(st==1&&x>=100.5){st=2;p.slide=0;go(w,p.x+d*.5,p.y,.3);shake=.6;ground(p.x+d*1.15,p.y);c.slow=null;c.hit=c.t;c.watch=null;joy(c.t+.35,w);c.T=c.t+2.3}}})}
 acts.sort((p,q)=>p[0]-q[0]);return c}
// 時間を進める
function sim(dt){if(!C)return;C.t+=dt;if(C.pw)C.pw(dt);for(let g=0;g<200;g++){let b=-1;for(let i=0;i<C.acts.length;i++)if(C.acts[i][0]<=C.t&&(b<0||C.acts[i][0]<C.acts[b][0]))b=i;if(b<0)break;C.acts.splice(b,1)[0][1]()}
 shake*=Math.exp(-dt*7);
 for(const p of pl){const r=Math.max(p.ta-C.t,.18),dx=p.tx-p.x,dy=p.ty-p.y,D=hyp(dx,dy);let v=D/r;v=Math.min(v,p.vm)*(p.p.fall>.4&&!p.slide?.12:1);const k=1-Math.exp(-dt*(v>8?11:8)),ux=D>.02?dx/D*v:0,uy=D>.02?dy/D*v:0;p.vx+=(ux-p.vx)*k;p.vy+=(uy-p.vy)*k;if(p.lim&&ball.fl){const mx=Math.max(0,(p.lim[0]-p.x)*p.lim[1]/Math.max(.05,ball.fl.T-ball.fl.t+.02));if(p.vx*p.lim[1]>mx)p.vx=mx*p.lim[1]}p.x+=p.vx*dt;p.y+=p.vy*dt;const sp=hyp(p.vx,p.vy);p.ph+=dt*Math.max(sp>.4?4.2+sp*1.05:0,p.p.drv*11);
  const L=p.lk=="ball"?ball:p.lk!=null?pl[p.lk]:null;let w=L&&hyp(L.x-p.x,L.y-p.y)>.3?Math.atan2(L.x-p.x,L.y-p.y):p.fy!=null?(p.fy>0?Math.PI/2:-Math.PI/2):sp>1.4?Math.atan2(p.vx,p.vy):Math.atan2(ball.x-p.x,ball.y-p.y),g=((w-p.yaw+Math.PI*3)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;p.yaw+=g*(1-Math.exp(-dt*9));for(const q in p.p)p.p[q]+=(p.q[q]-p.p[q])*(1-Math.exp(-dt*(q=="fall"?(p.q.fall>p.p.fall?9:4):q=="thr"?20:q=="kick"?18:q=="jump"?9:10)))}
 for(const p of pl)if(p.lim&&(p.x-p.lim[0])*p.lim[1]>0){p.x=p.lim[0];if(p.vx*p.lim[1]>0)p.vx=0}
 if(C.watch&&!C.pw)C.watch();
 // 近すぎる選手どうしを少し離す
 for(let i=0;i<30;i++)for(let j=i+1;j<30;j++){const a=pl[i],b=pl[j];if(a.q.bind||b.q.bind||a.p.fall>.3||b.p.fall>.3)continue;const x=b.x-a.x,y=b.y-a.y,q=hyp(x,y);if(q<1&&q>.01){const f=(1-q)*.5*Math.min(1,dt*9)/q;a.x-=x*f;a.y-=y*f;b.x+=x*f;b.y+=y*f}}
 const f=ball.fl;if(f){f.t+=dt;const u=Math.min(1,f.t/f.T),o=typeof f.to=="number"?pl[f.to]:f.to,tx=o.x,ty=o.y;ball.x=f.x+(tx-f.x)*u;ball.y=f.y+(ty-f.y)*u;ball.z=f.z+(f.z1-f.z)*u+f.h*4*u*(1-u);if(u>=1){ball.fl=null;f.then&&f.then()}}
 else if(ball.hold!=null){const p=pl[ball.hold],u=p.p.up>.5||p.p.jump>.5;ball.x=p.x+Math.sin(p.yaw)*.42;ball.y=p.y+Math.cos(p.yaw)*.42;ball.z=(u&&p.p.fall<.5?2.2:1.2-p.p.bend*.55-p.p.low*.35)*(1-p.p.fall*.75)+p.p.jump;if(ball.z<.18)ball.z=.18}
 cur=pl.map(p=>p.off?null:[p.x,p.y])}
