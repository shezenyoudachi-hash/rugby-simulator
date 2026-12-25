// ===== チームデータ（名前は架空。ref は参考にした実在チームの略称）=====
// st: k=キック m=モール s=スクラム w=展開 t=テンポ b=接点（5が標準、記事からの解釈） / d25=2025-26の実数値 [T,G,PG,反則数]（18試合）
const TEAMS=[
{n:"港都アンカーズ",a:"港都",ref:"神戸S",c:"#a3122a",c2:"#f3e3c3",st:{k:5,m:6,s:5,w:8,t:9,b:5},d25:[112,83,8,215],tac:"速い球出しで外まで運ぶ。敵陣22mに入ってからの決定力が高い。",why:"昨季は敵陣22m侵入時のトライ率がリーグ1位。今季第1節の球出し時間もリーグ最短（2.68秒）。"},
{n:"武州アイアンウォール",a:"武州",ref:"埼玉WK",c:"#1f4fa8",c2:"#ffffff",st:{k:7,m:5,s:6,w:5,t:6,b:8},d25:[93,71,19,166],tac:"堅守速攻。キックで競り、奪った瞬間に仕留める。",why:"昨季の失点336はリーグ最少。今季第2節は後半にキックを増やして逆転勝ち。"},
{n:"湾岸ハープーンズ",a:"湾岸",ref:"S東京ベイ",c:"#e8650a",c2:"#10233f",st:{k:6,m:9,s:9,w:4,t:5,b:8},d25:[102,74,17,167],tac:"重いFWで前に出る。スクラムとモールが得点源。",why:"昨季の得失点差+352はリーグ1位。スクラムでの反則も1試合0.95と少ない。"},
{n:"多摩ソレイユ",a:"多摩",ref:"東京SG",c:"#f2c200",c2:"#1a1a1a",st:{k:2,m:4,s:5,w:8,t:9,b:6},d25:[87,59,24,168],tac:"蹴らずに攻め続ける。連続攻撃で相手の足を止める。",why:"「アグレッシブ・アタッキング・ラグビー」を掲げる。今季第1節の自軍ラック保持率99%はリーグ1位。"},
{n:"城南ブラックホーンズ",a:"城南",ref:"BR東京",c:"#23252b",c2:"#e6e6e6",st:{k:8,m:6,s:5,w:5,t:5,b:9},d25:[66,47,26,158],tac:"接点の圧力とハイボール。反則が少なく、PGで刻む。",why:"昨季の反則158はリーグ最少、PG成功26本は最多。今季第1節のキック再獲得率32%も1位。"},
{n:"武蔵野グレイファングス",a:"武蔵野",ref:"B武蔵",c:"#c8202f",c2:"#20242c",st:{k:3,m:8,s:5,w:6,t:7,b:6},d25:[72,53,4,235],tac:"2m級をFWに並べ、接点とオフロードで押し切る。反則は多め。",why:"昨季の反則235はリーグ最多、PG成功は4本だけ。今季第1節の突破阻止率59%は1位。"},
{n:"駿河ブルータイド",a:"駿河",ref:"静岡BR",c:"#0f86c9",c2:"#ffffff",st:{k:5,m:8,s:10,w:5,t:5,b:5},d25:[86,61,9,220],tac:"スクラムで反則を奪い、破壊力のあるBKで取り切る。",why:"スクラムでの反則獲得が1試合3.5でリーグ1位。今季第1節のドミナントキャリー率71%も1位。"},
{n:"下野サンダーボルツ",a:"下野",ref:"栃木H",c:"#d6246e",c2:"#ffffff",st:{k:6,m:7,s:6,w:3,t:4,b:7},d25:[71,45,10,208],tac:"狭いところで体を当て続ける、接点勝負のチーム。",why:"接点での激しい勝負が持ち味。オフに代表経験者を大量補強し、本拠地も移転。"},
{n:"三河グリーンギアーズ",a:"三河",ref:"トヨタV",c:"#0c7a45",c2:"#ffffff",st:{k:4,m:6,s:6,w:6,t:6,b:6},d25:[77,57,14,194],tac:"ボールと陣地を握り、ランで守備を破る。",why:"昨季の守備突破数は1試合34.6でリーグ1位。今季第1節は保持率67%、テリトリー70%。"},
{n:"横濱レッドテイルズ",a:"横濱",ref:"横浜E",c:"#7d1f3f",c2:"#f4d9d9",st:{k:5,m:4,s:5,w:8,t:6,b:5},d25:[65,42,15,221],tac:"強いCTBを軸に、かわして外へ展開する。",why:"タックル回避率25.9%はリーグ1位。オフに10番を含むBKを補強。"},
{n:"東葛ロックブレイカーズ",a:"東葛",ref:"浦安DR",c:"#3a2a78",c2:"#e9e4ff",st:{k:6,m:5,s:5,w:9,t:5,b:4},d25:[58,43,15,191],tac:"大きなNO8で縦に当て、とにかく幅を使う。",why:"今季第1節の外側への展開割合17.9%はリーグ1位。昨季の失点711はリーグ最多。"},
{n:"相模グリーンレックス",a:"相模",ref:"相模原DB",c:"#5c9e1c",c2:"#12240a",st:{k:5,m:6,s:4,w:5,t:5,b:8},d25:[63,40,10,220],tac:"接点でしつこくボールを奪う。打ち合いになりやすい。",why:"被ターンオーバー11.9はリーグ最少、獲得5.8は2位。第2節までの反則37は最多。"}];
const IDX={"神戸":0,"埼玉":1,"東京ベイ":2,"東京SG":3,"BR":4,"BL":5,"静岡":6,"三重":7,"トヨタ":8,"横浜":9,"浦安":10,"相模原":11};
// 主力（名前は架空）: [背番号, 名前, 特徴, 攻撃への影響点, 守備への影響点]（影響点は仮定値）
const KEYS=[
[[9,"ロルフ・ステンベック","自分でトライを取り切る快足SH",2.5,0],[5,"オーウェン・ハーグリー","昨季量産したトライゲッターのLO",2,1.5],[7,"エミール・ドラクロワ","タックル成功率で群を抜くFL",.5,2.5],[13,"カラム・ウィンスロー","運動量と決定力のCTB",1.5,.5]],
[[12,"ヘンドリック・モーレン","縦に強い大型CTB",2,1.5],[13,"テオ・マクスウェル","独走トライが武器のCTB",2,1],[14,"サミ・ラウファレ","空中戦に強い大型WTB",2,0],[10,"久遠寺 朔","成功率8割台のキッカー兼司令塔",2,0]],
[[2,"ヴィクトル・ブラント","ジャッカルとモールの柱になるHO",1.5,2.5],[15,"ギャビン・オルセン","ゲインを稼ぐカウンターのFB",2.5,0],[14,"朝霧 駿介","トライを量産するWTB",1.5,.5],[3,"岩動 鉄平","スクラムを支えるPR",.5,1.5]],
[[9,"御子柴 慧","テンポを作る主将SH",2,.5],[11,"フィン・カラハン","左足とフィジカルのWTB",2,.5],[7,"グレン・アシュフォード","ジャッカルの名手のFL",.5,2.5],[10,"神楽坂 律","ゲームを組み立てるSO",1.5,0]],
[[9,"ノア・キングスレー","ゲームを仕切る主将SH",2,1],[10,"雪平 奏","得点源のキッカー兼SO",2.5,0],[7,"イーサン・ホロウェイ","ボール奪取のFL",.5,2.5],[12,"シオネ・マファイ","中盤を割る大型CTB",1.5,1]],
[[5,"ダグラス・ソーン","空中戦を制する2m級LO",1,2],[8,"ロバート・ヘイル","体を張り続けるベテランFW",1,2],[11,"ンデベ・カマロ","ギャップを突くランナーのWTB",2,0],[7,"赤嶺 豪","一撃の重いFL",.5,2]],
[[12,"コリン・マッケイ","前に出るCTB",1.5,1.5],[13,"ジョエル・ナブカ","一人で局面を変えるCTB",2.5,0],[14,"アリキ・トンガロア","止まらない重量級WTB",2,0],[3,"石動 巌","反則を奪うPR",1,1]],
[[8,"マヌ・タウファレ","突進するNO8",2,1],[7,"エステバン・リオス","熱量の高いFL",1,2],[9,"早瀬 翔吾","球さばきの速いSH",1.5,0],[5,"ピーテル・クルーガー","働き続けるLO",.5,1.5]],
[[10,"ローガン・フィッシャー","守備の裏を取るSO",2,0],[7,"鷹取 仁","球出しを乱すFL",.5,2],[11,"ザイオン・ブラウンリー","つかまえにくいWTB",2.5,0],[4,"ヤン・フェルメーレン","圧の強い大型LO",.5,1.5]],
[[10,"ハミッシュ・グレイ","攻撃を組み直す新司令塔",2.5,0],[12,"ソロモン・ファレウア","突破役のCTB",1.5,1],[13,"アンドレ・ステイン","攻守の要となるCTB",1.5,2],[5,"ゴードン・タルボット","204cmの空中戦要員のLO",.5,1.5]],
[[8,"ゲルハルト・ロッソウ","キャリー数トップ級のNO8",2.5,1],[10,"キリアン・ドーソン","成功率8割台のキッカー兼SO",2,0],[13,"マイロ・ベネット","走力のある新加入CTB",2,.5],[2,"千早 士郎","体を張る主将HO",.5,1.5]],
[[8,"アイザック・ポロア","キャリーとラインアウトの柱のNO8",2,1],[9,"トレヴァー・ノックス","スペースを突くSH",2,0],[14,"リンドン・マシーレ","一瞬で抜くWTB",2,0],[10,"ハリー・ペンブルック","若い司令塔",1.5,0]]];
const SN="榎並 鷲見 氷川 鳴瀬 海堂 柘植 八重樫 沓掛 雨宮 日下部 真壁 風早 綾瀬 鬼塚 深町 伊庭 黒江 梶谷 瀬名 百瀬 五十里 戸隠 灰原 楢崎 早乙女 椿 熊耳 玉城 小鳥遊 不破 来栖 財前 御厨 朝比奈 篠宮 蓮見".split(" "),GN="大牙 蒼介 隼斗 凌雅 剛志 圭吾 陸斗 龍之介 泰我 航平 悠馬 健臣 光琉 直樹 晴希 樹 将真 廉".split(" ");
const FN="トマシ・ヴァカ シオネ・ラウタイミ ヨハン・スティンカンプ カレブ・ハースト ネイサン・プライス ロコ・ナイヴァル ベン・ウォレス テビタ・フィフィタイ ルーク・ドネリー イサク・モエタウ ピーター・グロブラー マイルズ・コナー".split(" ");
const POS=["","PR","HO","PR","LO","LO","FL","FL","NO8","SH","SO","WTB","CTB","CTB","WTB","FB","HO","PR","PR","LO","FL","SH","SO","WTB"];
const SUBS=[[16,2],[17,1],[18,3],[19,4],[20,6],[21,9],[22,10],[23,14]];
TEAMS.forEach((T,i)=>{T.r=[null];const key={};KEYS[i].forEach(k=>key[k[0]]=k);
 for(let n=1;n<=23;n++){const k=key[n];if(k)T.r[n]={n,nm:k[1],key:1,tr:k[2],a:k[3],d:k[4]};
 else{const q=i*23+n;T.r[n]={n,nm:(n==4||n==19)?FN[(i+(n==19?5:0))%12]:SN[(q*7)%36]+" "+GN[(q*5+i)%18]}}}});
// ===== エンジン =====
// 期待得点→エンジン内の強さE の対応表と、戦術による偏りの補正（calib.js で算出）
let CAL=/*CAL*/{"g":[[-45,8.63],[-37.5,10.78],[-30,13.41],[-22.5,16.98],[-15,20.03],[-7.5,23.66],[0,27.87],[7.5,32],[15,36.48],[22.5,40.7],[30,45.37],[37.5,49.77],[45,54.16],[52.5,59.1],[60,62.4]],"oa":[-0.45,-2.64,-3.98,-0.97,-0.31,-0.45,-0.05,1.48,-0.1,3.33,2.68,2.05],"od":[0.27,1.86,1.9,0.68,1.18,-1.33,0.06,-0.45,0.49,-1.52,-1.61,-0.94]}/*END*/;
function toE(p){const g=CAL.g;let i=0;while(i<g.length-2&&p>g[i+1][1])i++;const[a,b]=g[i],[c,d]=g[i+1];return Math.max(-45,Math.min(60,a+(p-b)*(c-a)/(d-b)))}
function rng(s){s>>>=0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const TW=[0,2,3,2,3,3,5,5,7,4,3,11,6,7,11,8],CW=[0,5,6,5,6,6,8,8,11,3,3,6,8,7,6,6];
// 内（FWの縦）と外（BKの展開）でボールを持つ選手の比率
const INW=[0,5,5,5,6,6,8,8,11,1,1,0,6,3,0,0],OUTW=[0,0,1,0,1,1,2,3,3,1,3,0,8,11,0,8];
const WX={fine:{er:1,k:1,g:1,b:1},rain:{er:1.4,k:1.3,g:.93,b:.85},snow:{er:1.65,k:1.35,g:.85,b:.75}};
const PLAN={n:{},k:{k:3},w:{w:3,t:2,k:-2},f:{m:3,s:1,w:-3}};
// o:{h,v,E:[ホストの攻撃E,ビジターの攻撃E],wx,plan:[..],out:[Set,Set]} from:途中状態 log:実況を作るか
function play(o,R,log,from,snap){
 const W=WX[o.wx||"fine"],tm=[TEAMS[o.h],TEAMS[o.v]],st=[0,1].map(i=>{const s={...tm[i].st},p=PLAN[(o.plan||[])[i]||"n"];for(const k in p)s[k]=Math.max(0,Math.min(11,s[k]+p[k]));return s});
 const gk=tm.map(t=>.70+(t.d25[1]/t.d25[0]-.72)*.9),pg=tm.map(t=>t.d25[2]/18),dc=tm.map(t=>t.d25[3]/196);
 const S=from?JSON.parse(JSON.stringify(from)):{t:0,s:R()<.5?0:1,x:30,ph:0,half:1,sc:[0,0],tr:[0,0],card:[[],[]],red:[0,0],next:"ko",first:0,y:35};
 if(!from)S.first=S.s;
 const ev=[],stt=log?[0,1].map(()=>({m:0,br:0,to:0,pen:0,ps:0,ter:0,ca:0,sw:0,sl:0,lw:0,ll:0,kk:0})):null;
 const on=log?[0,1].map(i=>{const a=[0];for(let n=1;n<=15;n++)a[n]=o.out&&o.out[i]&&o.out[i].has(n)?-n:n;return a}):null;
 const gone=[{},{}],al=(i,n)=>{for(let q=0;q<15&&log&&gone[i][n]>S.t;q++)n=n==15?11:n==10?12:n+1;return n};
 const P=(i,n)=>{n=al(i,n);const m=on[i][n];return m<0?{n:n,nm:"代役の"+POS[n]}:tm[i].r[m]},nm=(i,n)=>{const p=P(i,n);return`${tm[i].a} ${p.n}番 ${p.nm}`};
 const N=()=>{let u=0;for(let i=0;i<6;i++)u+=R();return(u-3)*1.414};
 // 直前に倒れた選手がすぐ起きて受けないよう、同じ役割の別の選手に替える
 const lw=[0,0],SW=[0,3,7,1,5,4,7,6,6,8,12,13,13,12,13,12],frs=(i,n)=>log&&n==lw[i]?al(i,SW[n]):n,pk=(i,w)=>frs(i,al(i,pick(w))),pick=w=>{let s=0;for(let i=1;i<16;i++)s+=w[i];s*=R();for(let i=1;i<16;i++)if((s-=w[i])<0)return i;return 15};
 const add=(k,s,txt,x,sub,m)=>{if(log&&!["info","yel","red"].includes(k)){lw[0]=lw[1]=0;if(k=="ph"||k=="br")lw[s]=m&&m.w||0}if(log)ev.push({m:m||{},t:S.t,s,k,txt:txt(),x:x==null?S.x:x,y:S.y,sc:[...S.sc],half:S.half,sub:sub||0})};
 const eff=s=>{let e=o.E[s]+(S.half==2?3.6:-3.6);const d=1-s;e-=6.5*(S.card[s].length+S.red[s]);e+=6.5*(S.card[d].length+S.red[d]);return e};
 const lat=()=>{S.y=8+R()*54};
 let subT=log?SUBS.map(()=>[2880+R()*1500,2880+R()*1500]):null,mk=0;
 const tick=dt=>{S.t+=dt;for(const i of[0,1])while(S.card[i].length&&S.card[i][0]<=S.t){S.card[i].shift();add("info",i,()=>`${tm[i].a}、シンビンから戻り15人に`)}
  if(log){stt[S.s].ps+=dt;stt[S.x>50?S.s:1-S.s].ter+=dt;SUBS.forEach((b,j)=>{for(const i of[0,1])if(S.t>subT[j][i]&&S.half==2){subT[j][i]=1e9;on[i][b[1]]=b[0];if(tm[i].r[b[1]].key||tm[i].r[b[0]].key)add("info",i,()=>`交代：${tm[i].a} ${b[0]}番 ${tm[i].r[b[0]].nm} が ${POS[b[1]]} に入る`)}})}};
 const flip=()=>{S.s=1-S.s;S.x=100-S.x;S.ph=0};
 const goal=(p,far)=>R()<Math.max(.3,Math.min(.95,(p-far)*W.g));
 const wingAt=y1=>y1*((S.s==0)==(S.half==1)?1:-1)>0?14:11,cl2=v=>Math.max(6,Math.min(64,v)),doTry=(how,who,bt,n)=>{const s=S.s;S.x=100;S.sc[s]+=5;S.tr[s]++;tick(20);add("try",s,()=>`トライ！ ${n>3?n+"次攻撃、":""}${who?nm(s,who):tm[s].a}${how}`,100,who?(log?P(s,who):0):0,{w:al(s,who||8),how:how.includes("モール")?"maul":how.includes("キックパス")?"kick":how.includes("ショートキック")?"chip":how.includes("ねじ込む")?"close":"run",bt});
  const wide=Math.abs(S.y-35)/27;tick(65);const ok=goal(gk[s]+.12,wide*.24);if(ok)S.sc[s]+=2;add(ok?"con":"miss",s,()=>ok?`コンバージョン成功。${nm(s,10)}`:`コンバージョンは外れる。${nm(s,10)}`,78,0,{ok,con:1});S.s=s;S.next="ko"};
 const pen=(att)=>{ // att側がPKを得る（S.sは攻撃側に揃える）
  const d=1-att;if(S.s!=att)flip();if(log)stt[d].pen++;tick(18);
  const danger=S.x>78;if(R()<(danger?.105:.034)){if(R()<.045&&S.red[d]<1){S.red[d]++;const w=log?pk(d,CW):0;add("red",d,()=>`レッドカード！ ${nm(d,w)} が退場`,100-S.x,0,{w});if(log)gone[d][w]=1e9}else if(S.card[d].length<2){S.card[d].push(S.t+600);const w=log?pk(d,CW):0;add("yel",d,()=>`イエローカード。${nm(d,w)} が10分間の退出`,100-S.x,0,{w});if(log)gone[d][w]=S.t+600}}
  const df=S.sc[att]-S.sc[d],late=S.half==2&&S.t>4200;let w=S.x>58?.10+pg[att]*.22:0;if(late&&df<=0&&df>=-3)w=S.x>52?.9:0;else if(late&&df<-3)w=0;else if(late&&df>0&&df<8)w*=2;
  if(R()<w){const dist=100-S.x;tick(55);const ok=goal(gk[att]+.16,Math.max(0,dist-18)*.012+Math.abs(S.y-35)*.003);if(ok)S.sc[att]+=3;add(ok?"pg":"miss",att,()=>ok?`PG成功！ ${nm(att,10)} が${Math.round(dist)}mを決める`:`PG失敗。${nm(att,10)}`,S.x,0,{ok});if(ok){S.s=att;S.next="ko"}else{flip();S.x=22+R()*12;S.next="ph"}return}
  if(S.x>94&&R()<.45){add("pen",att,()=>`ゴール前で${tm[att].a}がタップから仕掛ける`,S.x,0,{tap:1});S.next="ph";S.ph=1;return}
  S.x=Math.min(95,S.x+22+R()*16);S.y=R()<.5?2:68;add("pen",att,()=>`${tm[d].a}の反則。${tm[att].a}はタッチへ、${S.x>=88?"ゴール前":S.x>50?"敵陣":"自陣"}ラインアウト`);S.next="lo"};
 const scrum=()=>{const s=S.s,d=1-s,df=(st[s].s-st[d].s);tick(48);const r=R(),pw=.10+.012*df,pl=.055-.008*df;
  if(r<pw){if(log){stt[s].sw++}add("scrum",s,()=>`スクラムで${tm[s].a}が押し込み、反則を奪う`,S.x,0,{r:1});return pen(s)}
  if(r<pw+Math.max(.01,pl)){if(log){stt[d].sw++;stt[s].sl++}add("scrum",s,()=>`スクラムで${tm[d].a}が圧力をかけ、反則を奪う`,S.x,0,{r:-1});return pen(d)}
  if(r<pw+.055+.03){if(log)stt[s].sl++;add("scrum",s,()=>`スクラムが乱れ、${tm[d].a}ボールに`,S.x,0,{r:-1,out:1});flip()}else{if(log)stt[s].sw++;add("scrum",s,()=>`${tm[s].a}ボールのスクラム`,S.x,0,{r:0,out:1})}S.next="ph";S.ph=0};
 const lineout=()=>{const s=S.s,d=1-s;tick(32);S.y=S.y<35?3:67;if(R()<.115*W.er**.5){if(log)stt[s].ll++;add("lo",s,()=>`ラインアウト、${tm[d].a}がスチール`,S.x,0,{steal:1});flip();S.next="ph";return}
  if(log)stt[s].lw++;const m=(st[s].m-5)*.022+(eff(s))*.004;
  // モール：ゴール前だけでなく中盤でも組む。止まっても、寄せた守備の外へ展開できる
  const nr=S.x>86;if(R()<(nr?.68:S.x>50?.31:.14)+(st[s].m-5)*(nr?.05:.02)){tick(14);const r=R();if(nr&&r<.15+m){return doTry("がモールの最後尾で押さえる",R()<.6?2:R()<.6?8:7)}if(r<(nr?.31:.1)+m){add("maul",s,()=>`モールを止めきれず、${tm[d].a}が反則`,S.x,0,{r:1});return pen(s)}if(r<(nr?.42:.17)){add("maul",s,()=>`モールをこらえて${tm[d].a}ボールに`,S.x,0,{r:0});flip();S.next="sc";return}
   const g=nr?R()*4:2+R()*7;S.x=Math.min(96,S.x+g);if(log)stt[s].m+=g;add("maul",s,()=>`モールで${Math.max(1,Math.round(g))}m押し込み、ボールを出す`,S.x,0,{r:2,g});S.y=S.y<35?13:57;S.next="ph";S.ph=0;S.fr=2;return}
  const j=log?al(s,R()<.5?5:4):5;add("lo",s,()=>`ラインアウト、${nm(s,j)}が確保`,S.x,0,{j});S.next="ph";S.ph=0};
 const phase=()=>{const s=S.s,d=1-s,E=eff(s),A=st[s],D=st[d],f=Math.exp(E*.021);S.ph++;
  // 内・内・外：1次攻撃のあと、FWで2回縦に当ててから外へ。崩れやすいのは守備が内に寄った後の「外」
  const fr=S.fr||0;S.fr=0;const u=R(),wide=fr==2?u<.6:fr?u<.5:(S.ph%3==1)==(u<.82),pt=fr?(wide?1.7:.7):S.ph<2?.6:wide?1.7:.5,op=S.y<35?1:-1;
  const dist=100-S.x;let kp=S.x<22?.27:S.x<42?.135:S.x<62?.066:S.x<80?.028:.012;kp*=(.45+A.k*.11)*W.k*(fr==1?1.4:S.ph>3?.42:1.4);
  const df=S.sc[s]-S.sc[d],last=S.half==2&&S.t>4680;if(last&&df<0)kp=0;if(last&&df>0&&S.t>=4800&&R()<.75){tick(5);S.dead=1;add("info",s,()=>`${tm[s].a}がタッチに蹴り出す`);return}
  if(R()<kp){tick(14);if(log)stt[s].kk++;lat();const r=R();
   if(S.x>62&&r<.6){if(R()<.16*f)return doTry("がキックパスに走り込む",wingAt(S.y<35?-1:1));add("kick",s,()=>`${nm(s,10)}が裏へ蹴るが、${tm[d].a}が確保`,Math.min(98,S.x+20),0,{ty:"cross",w:al(s,10)});S.x=Math.min(95,S.x+20);flip();S.fr=1;S.next="ph";return}
   if(r<.4){const g=24+R()*8;S.x=Math.min(96,S.x+g);if(R()<.17+(A.k-5)*.022+E*.002){S.next="ph";S.ph=0;const w=log?al(s,R()<.5?14:11):0;add("kick",s,()=>`ハイボールを${nm(s,w)}が競り勝って再獲得！`,S.x,0,{ty:"high",w:al(s,9),win:w});return}add("kick",s,()=>`${nm(s,9)}のハイボールは${tm[d].a}がキャッチ`,S.x,0,{ty:"high",w:al(s,9)});flip();S.fr=1;S.next="ph";return}
   if(r<.75){S.x=Math.min(92,S.x+28+R()*18);S.y=R()<.5?2:68;add("kick",s,()=>`${nm(s,10)}がタッチに蹴り出す`,S.x,0,{ty:"touch",w:al(s,10)});flip();S.next="lo";return}
   S.x=Math.min(94,S.x+38+R()*18);add("kick",s,()=>`${nm(s,15)}のロングキック。${tm[d].a}が蹴り返しを狙う`,S.x,0,{ty:"long",w:al(s,15)});flip();S.fr=1;if(S.x<8)S.x=8+R()*14;S.next="ph";return}
  tick(6+R()*3.4);const er=.036*W.er*(1+(A.w-5)*.018)/f**.45,to=.0225*(1+(D.b-A.b)*.055)/f**.45,pd=.0535*dc[d]*(S.x>78?1.45:1)*(1+(D.b-5)*.01),pa=.021*dc[s];
  const kp2=S.ph>3?.62:1.06;let r=R();if(log)stt[s].ca++;
  if((r-=er*kp2)<0){lat();const w=log?pk(s,CW):0;add("err",s,()=>`${nm(s,w)}がノックフォワード`,S.x,0,{w});flip();S.next="sc";return}
  if((r-=to*kp2)<0){if(log)stt[d].to++;const w=R()<.55?7:R()<.4?2:6;add("to",d,()=>`ターンオーバー！ ${nm(d,w)}がボールを奪う`,100-S.x,0,{w:al(d,w),c:log?pk(s,CW):0});flip();S.next="ph";S.ph=0;S.fr=1;return}
  if((r-=pd*(S.ph>3?.8:1.12))<0)return pen(s);
  if((r-=pa)<0)return pen(d);
  // 外へ回したときの約4割はWTBまで届く。14番は攻める方向に向かって右、11番は左
  const wg=R()<(wide?.4:0),wn=wingAt(op),ed=3+R()*3.5,ye=op>0?70-ed:ed;
  const c=(.0268+(A.t-5)*.0014+(wide?(A.w-5)*.0012:0))*pt*(1+.05*Math.min(9,Math.max(0,S.ph-1)))*f*W.b;
  if(r<c){const w=wg?wn:frs(s,pick(wide?OUTW:INW)),g=11+R()*R()*52,q9=R(),bt=wg?(q9<.84?"wide":q9<.93?"in":"off"):wide?(q9<.5?"wide":q9<.78?"in":q9<.9?"off":"solo"):(q9<.45?"in":q9<.8?"off":"solo");if(log){stt[s].br++;stt[s].m+=Math.min(g,dist)}if(wg&&bt=="wide")S.y=ye;else if(wide)S.y=cl2(S.y+op*(14+R()*16));else S.y=cl2(S.y+N()*5);if(g>=dist||(dist-g<9&&R()<.42)){return doTry(dist>45?`が${Math.round(dist)}mを独走！`:{wide:"が外の数的優位を走り切る",in:"が内返しを受けて抜け出す",off:"がオフロードをつないで走り切る",solo:"が個人技で走り切る"}[bt],w,bt,S.ph)}S.x+=g;const S0=S.ph;S.ph=0;add("br",s,()=>`${S0>3?S0+"次攻撃、":""}${nm(s,w)}が${{wide:"外の余りを突いて",in:"内返しで",off:"オフロードを受けて",solo:"タックルを外して"}[bt]}ラインブレイク！ ${Math.round(g)}m前進`,S.x,0,{w:al(s,w),g,bt});S.next="ph";return}
  if(S.x>90){const q=(.13+(A.m+A.s-10)*.004)*f;if(R()<q){lat();let w=R()<.62?pick([0,6,6,6,5,5,6,6,10,3,1,0,2,1,0,0]):pick(TW);if(w==11||w==14){w=wn;S.y=ye}else w=frs(s,w);return doTry(w<9?"がゴール前でねじ込む":"が外を回って仕留める",w,w<9?0:"wide",S.ph)}S.x=Math.min(98.5,Math.max(88,S.x+(R()-.42)*3));S.y=Math.max(6,Math.min(64,S.y+N()*7));if(log){const w=pk(s,INW);add("ph",s,()=>R()<.5?`ゴール前、${tm[s].a}の${S.ph}フェーズ目`:"",S.x,0,{w})};return}
  if(wg){const z=R(),fw=(g,y)=>{S.x=Math.max(3,Math.min(97,S.x+g));S.y=y;if(log&&g>0)stt[s].m+=g};
   // ライン際を走る。1割ほどはタッチに押し出される
   if(z<.46){const g=3.6+E*.055+N()*3.6;fw(g,ye);if(R()<.1){add("ph",s,()=>`${nm(s,wn)}がライン際を攻めるが、タッチに押し出される`,S.x,0,{w:al(s,wn),g,wp:"line",out:1});S.y=op>0?68:2;flip();S.next="lo";return}add("ph",s,()=>`${nm(s,wn)}がライン際を走る`,S.x,0,{w:al(s,wn),g,wp:"line"});return}
   // ためを作り、味方の上がりを待って接点を作る
   if(z<.76){const g=1.3+E*.03+N()*1.5;fw(g,op>0?70-(6+R()*6):6+R()*6);tick(2);add("ph",s,()=>`${nm(s,wn)}がためを作り、味方の上がりを待つ`,S.x,0,{w:al(s,wn),g,wp:"hold"});return}
   // 裏へのショートキックを自分で追う
   if(z<.89&&S.x>36&&dist>12){const X=Math.min(97,S.x+12+R()*17),q=R(),back=.27+E*.003;if(log)stt[s].kk++;S.x=X;S.y=ye;
    if(q<back){if(X>=93||R()<.3)return doTry("が自らのショートキックを押さえる",wn,"chip",S.ph);S.ph=0;add("kick",s,()=>`${nm(s,wn)}が裏へのショートキックを自ら拾う！`,S.x,0,{ty:"chip",w:al(s,wn),win:al(s,wn)});return}
    if(q<back+.24){S.y=op>0?68:2;add("kick",s,()=>`${nm(s,wn)}のショートキックはタッチを割る`,S.x,0,{ty:"chip",w:al(s,wn),out:1});flip();S.next="lo";return}
    add("kick",s,()=>`${nm(s,wn)}のショートキックは${tm[d].a}が確保`,S.x,0,{ty:"chip",w:al(s,wn)});flip();S.fr=1;if(S.x<4)S.x=5;S.next="ph";return}}
  const g=2.3+E*.045+N()*3.6;if(log&&g>0)stt[s].m+=g;S.x=Math.max(3,Math.min(97,S.x+g));S.y=cl2(wide?S.y+op*(9+R()*(9+A.w)):S.y+op*2+N()*5);
  if(log){const w=wg?al(s,wn):pk(s,wide?OUTW:INW);add("ph",s,()=>S.ph>=6&&S.ph%3==0?`${tm[s].a}、${S.ph}フェーズ連続攻撃`:R()<.45?"":g>6?`${nm(s,w)}が前に出る`:g<0?`${tm[d].a}が押し戻す`:`${nm(s,w)}がキャリー`,S.x,0,{w,g})}};
 for(let i=0;i<900;i++){
  if(snap&&S.t>=mk){snap(S,mk);mk+=300}
  const end=S.half*2400;
  if(S.t>=end&&(S.dead||S.next!="ph"&&S.next!="lo"||S.t>end+240)){S.dead=0;if(S.half==2)break;S.half=2;S.t=2400;S.card=S.card.map(a=>a.map(z=>z));S.s=1-S.first;S.next="ko";S.y=35;add("half",0,()=>`前半終了 ${tm[0].a} ${S.sc[0]} - ${S.sc[1]} ${tm[1].a}`,50);continue}
  if(S.next=="ko"){tick(26);S.y=35;S.x=20+R()*18;S.ph=0;S.next="ph";const s=S.s;add("ko",s,()=>`${tm[1-s].a}のドロップキックでキックオフ。${tm[s].a}がキャッチ`);if(R()<.09){flip();add("ko",1-s,()=>`${tm[1-s].a}が競り合いで確保！`,S.x,0,{won:1})}}
  else if(S.next=="sc")scrum();else if(S.next=="lo")lineout();else phase()}
 if(log)ev.push({m:{},t:S.t,s:0,k:"end",txt:`試合終了 ${tm[0].n} ${S.sc[0]} - ${S.sc[1]} ${tm[1].n}`,x:50,y:35,sc:[...S.sc],half:2});
 return{sc:S.sc,tr:S.tr,ev,st:stt}}
