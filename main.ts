import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const X=v=>v&&typeof v=='object';
const[DV,VA,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(x=>({e:x}));
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){let t=[],a=0,m,refs=[];while(a<s.length&&(m=(RX.lastIndex=a,RX.exec(s)))){a=RX.lastIndex;t.push(m)}
let i=0,op=v=>t[i]?.[5]==v;
let pr=()=>{let x=t[i++];
if(x[1])return[0,+x[1]];
if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){let p=x[3].replaceAll('$','').split(':'),[a,b]=cc(p[0]),[c,d]=p[1]?cc(p[1]):[a,b];let n=p[1]?[2,Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)]:[1,a,b];refs.push(n);return n}
if(x[4]){let w=x[4].toUpperCase();if(op('(')){i++;let a=[];for(;!op(')');i++){a.push(ex(1));if(!op(','))break}i++;return[4,w,a]}
return w=='TRUE'||w=='FALSE'?[0,w=='TRUE']:[3,w]}
let q=ex(1);i++;return q};
let un=()=>{let a=op('-')?(i++,[6,un()]):op('+')?(i++,un()):pr();for(;op('%');i++)a=[7,a];return a};
let ex=p=>{let a=un();for(;;){let q=P[t[i]?.[5]];if(!q||q<p)break;a=[5,t[i++][5],a,ex(q+1)]}return a};
let r=ex(1);r.refs=refs;return r}
const cf=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const DD=(y,m,d)=>new Date(0).setUTCFullYear(y,m-1,d)/864e5+25569;
const CV=s=>(t=>[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()])(new Date((s-25569)*864e5));
const fi=x=>isFinite(x)?x:NU,rk=v=>v===+v?0:typeof v=='string'?1:2;
const N=v=>v===+v?v:v==null?0:X(v)?v:typeof v=='boolean'?+v:(m=>m? +m[1]*(m[2]?.01:1):VA)(NR.exec(v));
const T=v=>typeof v=='string'?v:v==null?'':X(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:X(v)?v:v==null?false:v===+v?!!v:{TRUE:true,FALSE:false}[v.toUpperCase()]??VA;
const bl=(v,o)=>v??(typeof o=='number'?0:typeof o=='string'?'':false);
const od=(a,b)=>{a=bl(a,b);b=bl(b,a);let x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
function sh(cs){let at={},fs=[];
for(let c of cs){let s=c.content;c.a=s[0]=='='?ps(s.slice(1)):null;c.v=c.a?undefined:cf(s);
at[c.r*32+c.c]=c;if(c.a)fs.push(c)}
let rt=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null;
for(let f of fs){f.dp=[];for(let n of f.a.refs){let q=rt(n);f.dp.push(...fs.filter(g=>g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3]))}}
let k=0;
for(let f of fs){k++;let s=[f];
while(s.length&&!f.ci){let v=s.pop();for(let w of v.dp){if(w===f){f.ci=1;break}if(w.mk!==k)s.push(w),w.mk=k}}}
let V=(c,r)=>{let x=at[r*32+c];if(!x)return null;if(!x.a||x.ci)return x.a?CI:x.v;return x.v??(x.v=ev(x.a)??0)};
let co=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o};
let ns=a=>{let o=[];for(let x of a){let q=rt(x);for(let v of q?co(q):[N(ev(x))])if(X(v))return v;else if(v===+v)o.push(v)}return o};
let lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||X(x)||rk(x)!==rk(v))continue;let o=od(x,v);if(!t&&!o)return k;if(t){if(t>0?o>0:o<0)break;f=k}}return f};
let pt=(a,k)=>{if(a.length!==1)return VA;let n=N(ev(a[0]));return X(n)?n:(n=Math.floor(n))>=61&&n<=2958465?CV(n)[k]:NU};
let gi=x=>{let v=N(ev(x));return X(v)?v:Math.trunc(v)};
let sd=(a,l)=>{if(!a.length||a.length>2)return VA;let t=T(ev(a[0]));if(X(t))return t;let n=a.length>1?gi(a[1]):1;if(X(n))return n;return n<0?VA:l?t.slice(0,n):n==0?'':t.slice(-n)};
let ag=(a,j)=>{let x=ns(a);if(x.e)return x;if(!x.length)return j==1?DV:0;let s=j<2?x.reduce((p,v)=>p+v,0):(j==2?Math.min:Math.max)(...x);return j==1?fi(s/x.length):j<2?fi(s):s};
let F={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(let x of a){let q=rt(x);if(q){for(let v of co(q))n+=v===+v}else{let v=ev(x);n+=v===+v||typeof v=='boolean'||typeof v=='string'&&!X(N(v))}}return n},
IF:a=>{if(a.length<2||a.length>3)return VA;let c=B(ev(a[0]));return X(c)?c:c?ev(a[1]):a.length>2?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return VA;let v=ev(a[0]);if(X(v))return v;if(v==null)return NA;let q=rt(a[1]);if(!q)return VA;let c=gi(a[2]),p=a.length>3?B(ev(a[3])):true;if(X(c))return c;if(X(p))return p;if(c<1)return VA;if(c>q[2]-q[0]+1)return RF;let k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:V(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return VA;let q=rt(a[0]);if(!q)return VA;let r=gi(a[1]);if(X(r))return r;let c=1;if(a.length>2){c=gi(a[2]);if(X(c))return c}else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)return VA;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return VA;let v=ev(a[0]);if(X(v))return v;if(v==null)return NA;let q=rt(a[1]);if(!q)return VA;let t=a.length>2?gi(a[2]):1;if(X(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return NA;let k=lk(v,co(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=rt(x),w=q?co(q):[ev(x)];for(let v of w){let t=T(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return VA;let t=T(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(a.length!==3)return VA;let p=a.map(gi),e=p.find(X);if(e)return e;if(p[0]<1900||p[0]>9999)return NU;let m=p[0]*12+p[1]-1,y=Math.floor(m/12),s=DD(y,m-y*12+1,1)+p[2]-1;return s>=61&&s<=2958465?s:NU},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){
case 0:return n[1];
case 1:return V(n[1],n[2]);
case 2:return VA;
case 3:return NM;
case 4:return(F[n[1]]||(()=>NM))(n[2])
case 6:{let x=N(ev(n[1]));return X(x)?x:-x||0}
case 7:{let y=N(ev(n[1]));return X(y)?y:y/100}
default:return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(o,a,b){if(o=='&'){let s=T(a),t=T(b);return X(s)?s:X(t)?t:s+t}
if('=<>'.includes(o[0])){if(X(a))return a;if(X(b))return b;let q=od(a,b);return{'=':q==0,'<>':q!=0,'<':q<0,'>':q>0,'<=':q<=0,'>=':q>=0}[o]}
let x=N(a);if(X(x))return x;let y=N(b);if(X(y))return y;
let r=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?x/y:x**y;
return o=='/'&&!y?DV:o=='^'&&!x&&!y?NU:o=='^'&&!x&&y<0?DV:r!=r?NU:fi(r)}
return V}
const fm=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
for(let id of fs.readdirSync(I).sort()){let cs=[],p=I+'/'+id,q=O+'/'+id;
for(let ln of fs.readFileSync(p+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let[r,ct]=ln.split('\t'),g=cc(r);cs.push({c:g[0],r:g[1],content:ct,ref:r})}
let V=sh(cs);fs.mkdirSync(q,{recursive:true});
fs.writeFileSync(q+'/values.txt',cs.filter(x=>x.a).map(x=>x.ref+'\t'+fm(V(x.c,x.r))+'\n').join(''))}
