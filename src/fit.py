from data import *
import numpy as np
from math import erf,sqrt
pf=np.zeros(12);pa=np.zeros(12)
for r,h,a,b,v in m25: pf[h]+=a;pa[h]+=b;pf[v]+=b;pa[v]+=a
for i,t in enumerate(T):
    if (pf[i],pa[i])!=S[t]: print('MISMATCH',t,pf[i],pa[i],S[t])
print(len(m25))
def fit(ms,w,lam):
    A=[];y=[];W=[]
    for (r,h,a,b,v),k in zip(ms,w):
        x=np.zeros(26);x[h]=1;x[12+v]=1;x[24]=1;x[25]=.5;A.append(x);y.append(a);W.append(k)
        x=np.zeros(26);x[v]=1;x[12+h]=1;x[24]=1;x[25]=-.5;A.append(x);y.append(b);W.append(k)
    A=np.array(A);y=np.array(y,float);W=np.array(W)
    P=np.diag([lam]*24+[1e-6,8.])
    return np.linalg.solve(A.T@(A*W[:,None])+P,A.T@(W*y))
def pred(c,h,v,home=1): return c[24]+c[h]+c[12+v]+.5*c[25]*home, c[24]+c[v]+c[12+h]-.5*c[25]*home
for lam in(1,2,4,6,10):
    e=[];t=[]
    for rd in range(6,19):
        tr=[m for m in m25 if m[0]<rd];c=fit(tr,[1]*len(tr),lam)
        for m in m25:
            if m[0]==rd:
                a,b=pred(c,m[1],m[4]);e.append((a-b,m[2]-m[3],a-m[2],b-m[3]))
    e=np.array(e);d=e[:,0]-e[:,1];sd=d.std()
    p=np.array([.5*(1+erf(x/sd/sqrt(2))) for x in e[:,0]]);o=(e[:,1]>0)
    print(lam,len(e),'acc',((e[:,0]>0)==o).mean(),'marginSD',sd,'brier',((p-o)**2).mean(),'teamSD',e[:,2:].std())
# carry-over test on 26-27 rounds
for lam in(2,4,6):
    c=fit(m25,[1]*108,lam);print(lam,[ (T[h],T[v],round(pred(c,h,v)[0]-pred(c,h,v)[1],1),a-b) for r,h,a,b,v in R26])
R26c=[(r,h,a*2,b*2,v) if (r,h)==(2,4) else (r,h,a,b,v) for r,h,a,b,v in R26]  # 前半のみの試合は80分に換算
c=fit(m25+R26c,[1]*108+[1.25 if (m[0],m[1])==(2,4) else 2.5 for m in R26],4);print('mu',c[24],'home',c[25])
for i,t in enumerate(T):print(t,round(c[i],1),round(c[12+i],1),round(c[i]-c[12+i],1))
