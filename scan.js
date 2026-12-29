// أفضل مسار واحد داخل البحر الفائز: أي حرف قُرئ متحركًا وأيها ساكنًا. للعرض فقط، القرار من bahr().
function cells(h){
  let a=[...h].map((c,i)=>({c,i}));const str=()=>a.map(x=>x.c).join("");
  const drop=new Set();for(const m of str().matchAll(/[\p{L}\p{N}_](?=[ً-ْ])|[اويى] (?=ال)/gu))for(let k=0;k<m[0].length;k++)drop.add(m.index+k);
  a=a.filter((_,k)=>!drop.has(k));
  const b=[];for(let k=0;k<a.length;k++)if(a[k].c==="ا"&&a[k+1]?.c==="ل"){b.push({c:"S",i:a[k].i});k++}else b.push(a[k]);
  const s=clean(h);b.forEach((x,k)=>x.c=s[k]);return b;
}
function rows(){const o=[];let s=0;T.forEach((t,i)=>{if(t>8){o.push([s,i]);s=i+1}});return o}
function best(h,[s,e]){
  const m=e-s+1,l=Math.log,cs=cells(h);let f=Array(m).fill(-1e9),tr=[];f[0]=0;
  for(const {c} of cs){
    const k=c.codePointAt(0)%56,w=[0,1,2,3].map(j=>W[k+51*j]/7-11),sk=Array(m).fill(0),g=f.slice();
    for(let j=1;j<m;j++)if(K[s+j-1]){const v=f[j-1]+l(K[s+j-1]);if(v>g[j]){g[j]=v;sk[j]=1}}
    const nf=Array(m).fill(-1e9),op=Array(m).fill("");
    for(let j=0;j<m;j++){
      const ok=(p,bit)=>p>=0&&(bit?A[s+p]:Z[s+p]);
      const t=[["",0,w[0],1],["0",1,w[1],ok(j-1,0)],["1",1,0,ok(j-1,1)],["01",2,w[2],ok(j-2,0)&&ok(j-1,1)],["10",2,w[3],ok(j-2,1)&&ok(j-1,0)]];
      for(const[o,d,x,y]of t)if(y&&g[j-d]+x>nf[j]){nf[j]=g[j-d]+x;op[j]=o}
    }
    tr.push([op,sk]);f=nf;
  }
  let j=0,v=-1e9;f.forEach((x,i)=>{const y=x+l(E[s+i]);if(y>v){v=y;j=i}});
  const out=[];for(let k=cs.length-1;k>=0;k--){const[op,sk]=tr[k],o=op[j];out.unshift({i:cs[k].i,o});j-=o.length;if(sk[j])j--}
  return{v,out};
}
// يعيد لكل شطر كلماته مع نبض كل كلمة: 1 متحرك، 0 ساكن
function scan(s,p){
  const hs=s.split("#"),r=rows().filter((_,i)=>L[i+1]%14===p).map(x=>hs.map(h=>best(h,x))).sort((a,b)=>b.reduce((t,x)=>t+x.v,0)-a.reduce((t,x)=>t+x.v,0))[0];
  return hs.map((h,q)=>{const w=[...h.matchAll(/\S+/g)].map(m=>({t:m[0],a:m.index,b:m.index+m[0].length,o:""}));for(const{i,o}of r[q].out){const x=w.find(x=>i<x.b)||w.at(-1);if(x)x.o+=o}return w});
}
