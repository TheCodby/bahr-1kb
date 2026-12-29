import re
from numpy import*
v=r_[*b"7Cg[BeP	GxgOeLb	Rv[7]Cf\\_ t+O7O*[@o7Cg[e[%Nr7gZCg	8	^\nOu7CNCh	<x7g]7i^AFDs7CO7MK>K'Dr7gO+ee6KPt[CO[ZZ4XNqOCTN@EuOO7[N0x7C[CBM4B9u77DD\nCB5p[[M9u+C[CBY5bs"]-1
T=v//12
R=lambda x:roll(x,1)
r=1
for h in re.sub(" [^\WاS]"," َ",re.sub("\w(?=[ً-ْ])|[اويى] (?=ال)","",s).replace("ال","S").replace("ي ","ى ")).split("#"):
 f=m=R(T)>8
 for c in h:a,b,g,d,*_=exp(r_[*b"M5J/5+4S3114/79115/67423711YMMMMw07-.151;J6?QR049VVMBHHT4MoJ8KQNORMPJMNPOMMIOOwMMMMjLIELMSJ[h]gBF2+%dmMCJ7?6A==8<?<6B:F<C6<;9>B/9jMMMMG=<?>;A44NFCNP'&3dOM@l@K@:U5N0<7EA5:093?@87=7CfMMMMY<50>51MEXD`ll++'CPMMMMM"[ord(c)%56::51]]/7-11);f=f+R(f*exp(4.-T)*(T>1));x=R(f*(T<2));y=R(f*(T%9>0));f=a*f+b*y+x+g*R(y*(T<2))+d*R(x*(T%9>0))
 r*=bincount(cumsum(m),f*exp(v%12/1.5))
p=b"bbcdefghijklmnojeo"[argmax(r)]%14