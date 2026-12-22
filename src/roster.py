# 2025-26→2026-27の主な入れ替わり。A=代表経験のある主力級 2.5点、B=他クラブ・海外トップリーグの主力級 1.0点（いずれも仮定値）。それ以外は0点。
# 出典: rugbydb.tokyo/list/transfer26.html（D1の移籍退団一覧）。格付けは制作者の判断。上限はチーム合計±5点。
A,B=2.5,1.0
MOVES={
"神戸":("FL A,CTB A,NO8 A,LO B","SH A,CTB A,FL B,NO8 B"),
"埼玉":("WTB A,FB A,LO B,CTB B","WTB A,CTB B"),
"東京ベイ":("SO A,PR A,LO B","LO A,CTB B,PR B"),
"東京SG":("WTB A,SH B,SH B,CTB B,PR B,PR B","SH A,WTB A,LO B"),
"BR":("","FL B,CTB B,WTB B"),
"BL":("SO A,FL A,CTB B","LO A,HO A,FB A,NO8 A,CTB A,NO8 B,PR B,CTB B,CTB B"),
"静岡":("FL A,SH B,CTB B,CTB B","CTB A,FB A,FL B,LO B"),
"三重":("LO B","NO8 A,LO B,PR B,SH B,FB B"),
"トヨタ":("FL A,LO A,FB B,WTB B","LO A,FB A"),
"横浜":("SH A,PR B,FL B,WTB B,FB B","SO A,FL A,LO B,PR B,HO B,FL B,FB B"),
"浦安":("WTB A,LO B,LO B","WTB A,FL B,LO B,CTB B,HO B"),
"相模原":("SO B,LO B","WTB A,SO B,LO B")}
def adj(t):
    a=d=0
    for s,l in zip((-1,1),MOVES[t]):
        for x in filter(None,l.split(',')):
            p,g=x.split();v=s*(A if g=='A' else B);f=.7 if p in('SH','SO','CTB','WTB','FB') else .4
            a+=v*f;d+=v*(1-f)
    n=a+d;k=min(1,5/abs(n)) if n else 1
    return a*k,d*k
