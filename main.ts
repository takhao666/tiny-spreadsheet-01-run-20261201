import fs from"node:fs";
const E=process.env,I=E.MAKEFUN_INPUT_DIR||"/input",O=E.MAKEFUN_OUTPUT_DIR||"/output";
const Z=v=>v&&typeof v=="object";
const[D0,V0,R0,M0,A0,U0,C0]="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" ").map(s=>({e:s}));
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const ar=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function pf(s){let t=[],p=0,m,rf=[];
while(p<s.length&&(TK.lastIndex=p,m=TK.exec(s))){p=TK.lastIndex;t.push(m)}
p=0;let op=v=>t[p]?.[5]==v;
function at(){let k=t[p++];
if(k[1])return[0,+k[1]];
if(k[2]!=null)return[0,k[2].slice(1,-1).replaceAll('""','"')];
if(k[3]){let q=k[3].replaceAll("$","").split(":"),u=ar(q[0]),z=q[1]?ar(q[1]):u;
let n=q[1]?[2,Math.min(u[0],z[0]),Math.min(u[1],z[1]),Math.max(u[0],z[0]),Math.max(u[1],z[1])]:[1,u[0],u[1]];
rf.push(n);return n}
if(!k[4])return(k=cm(),p++,k)
let w=k[4].toUpperCase();
if(op("(")){p++;let a=[];
for(;!op(")");p++){a.push(cm());if(!op(","))break}
p++;return[4,w,a]}
return w=="TRUE"?[0,true]:w=="FALSE"?[0,false]:[3,w]}
function un(){if(op("-")){p++;return[6,un()]}if(op("+")){p++;return un()}let n=at();
for(;op("%");p++)n=[7,n];return n}
function pw(){let n=un();for(;op("^");n=[5,"^",n,un()])p++;return n}
function ml(){let n=pw();for(;op("*")||op("/");n=[5,t[p++][5],n,pw()]);return n}
function al(){let n=ml();for(;op("+")||op("-");n=[5,t[p++][5],n,ml()]);return n}
function cn(){let n=al();for(;op("&");n=[5,"&",n,al()])p++;return n}
function cm(){let n=cn(),o;
while((o=t[p]?.[5])&&"=<>".includes(o[0])){p++;n=[5,o,n,cn()]}return n}
let r=cm();r.refs=rf;return r}
const fn=x=>isFinite(x)?x:U0;
const rn=v=>v===+v?0:typeof v=="string"?1:2;
const tn=v=>v===+v?v:v==null?0:Z(v)?v:typeof v=="boolean"?+v:(m=>m?+m[1]*(m[2]?.01:1):V0)(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(%?)$/.exec(v.trim()));
const tt=v=>typeof v=="string"?v:v==null?"":Z(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":""+1*v.toPrecision(15);
const tb=v=>typeof v=="boolean"?v:Z(v)?v:v==null?false:v===+v?!!v:{TRUE:true,FALSE:false}[v.toUpperCase()]??V0;
const fb=(v,o)=>v??({number:0,string:""}[typeof o]??false);
const cp=(a,b)=>{a=fb(a,b);b=fb(b,a);let x=rn(a),y=rn(b);if(x!==y)return x<y?-1:1;if(x&1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
function bs(cs){let mp={},fs=[];
for(let c of cs){let s=c.x;
c.a=s[0]=="="?pf(s.slice(1)):null;
c.v=c.a?undefined:s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
if(c.a)fs.push(c);mp[c.r*64+c.c]=c}
let bd=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null;
for(let f of fs){f.dp=[];
for(let n of f.a.refs){let q=bd(n);
for(let g of fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])f.dp.push(g)}}
for(let f of fs){let s=[f];
while(s.length&&!f.ci){let v=s.pop();
for(let w of v.dp){if(w===f)f.ci=1;else if(w.mk!==f)w.mk=f,s.push(w)}}}
let cv=(c,r)=>{let x=mp[r*64+c];
return!x?null:x.a?x.ci?C0:x.v??(x.v=vl(x.a)??0):x.v};
let rv=q=>{let o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
let fk=(v,l,t)=>{let f=-1,k=0;
for(let x of l){if(x==null||Z(x)||rn(x)-rn(v)){k++;continue}
let o=cp(x,v);if(!t&&!o)return k;
if(t){if(t>0?o>0:o<0)break;f=k}k++}return f};
let am=(a,j)=>{let x=[];
for(let q of a){let b=bd(q);
for(let v of b?rv(b):[tn(vl(q))]){if(Z(v))return v;if(v===+v)x.push(v)}}
if(!x.length)return j==1?D0:0;
if(j<2){let s=0;for(let v of x)s+=v;return fn(j?s/x.length:s)}
return j==2?Math.min(...x):Math.max(...x)};
let dt=(a,k)=>{if(a.length-1)return V0;let n=tn(vl(a[0]));
if(Z(n))return n;if((n=Math.floor(n))<61|n>2958465)return U0;
return+new Date((n-25569)*864e5).toISOString().split(/[-T]/)[k]};
let ia=x=>{let v=tn(vl(x));return Z(v)?v:Math.trunc(v)};
let et=(a,l)=>{if(a.length-1>>1)return V0;let t=tt(vl(a[0]));
if(Z(t))return t;let n=a.length>1?ia(a[1]):1;
if(Z(n))return n;if(n<0)return V0;return l?t.slice(0,n):t.slice(-n||1/0)};
let FN={
SUM:a=>am(a,0),AVERAGE:a=>am(a,1),MIN:a=>am(a,2),MAX:a=>am(a,3),
COUNT:a=>{let n=0;
for(let x of a){let q=bd(x);
if(q)for(let v of rv(q))n+=v===+v;
else{let v=vl(x);n+=v===+v|typeof v=="boolean"|typeof v=="string"&&!Z(tn(v))}}
return n},
IF:a=>{if(a.length<2|a.length>3)return V0;let c=tb(vl(a[0]));
return Z(c)?c:c?vl(a[1]):a.length>2?vl(a[2]):false},
VLOOKUP:a=>{if(a.length<3|a.length>4)return V0;let v=vl(a[0]);
if(Z(v))return v;if(v==null)return A0;let q=bd(a[1]);if(!q)return V0;
let c=ia(a[2]),p=a.length>3?tb(vl(a[3])):true;
if(Z(c)||Z(p))return Z(c)?c:p;if(c<1)return V0;if(c>q[2]-q[0]+1)return R0;
let k=fk(v,rv([q[0],q[1],q[0],q[3]]),p?1:0);
return k<0?A0:cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2|a.length>3)return V0;let q=bd(a[0]);if(!q)return V0;
let r=ia(a[1]),c=a.length>2?ia(a[2]):1;
if(Z(r)||Z(c))return Z(r)?r:c;
if(a.length<3&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return V0;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R0;
return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2|a.length>3)return V0;let v=vl(a[0]);
if(Z(v))return v;if(v==null)return A0;let q=bd(a[1]);if(!q)return V0;
let t=a.length>2?ia(a[2]):1;if(Z(t))return t;t=Math.sign(t);
if(q[1]!=q[3]&&q[0]!=q[2])return A0;let k=fk(v,rv(q),t);
return k<0?A0:k+1},
CONCAT:a=>{let s="";
for(let x of a){let q=bd(x),w=q?rv(q):[vl(x)];
for(let v of w){let t=tt(v);if(Z(t))return t;s+=t}}return s},
LEFT:a=>et(a,1),RIGHT:a=>et(a,0),
LEN:a=>{if(a.length-1)return V0;let t=tt(vl(a[0]));return Z(t)?t:t.length},
DATE:a=>{if(a.length-3)return V0;let p=a.map(ia),e=p.find(Z);
if(e)return e;if(p[0]<1900||p[0]>9999)return U0;
let m=p[0]*12+p[1]-1,y=Math.floor(m/12),s=new Date(0).setUTCFullYear(y,m-y*12,1)/864e5+25569+p[2]-1;
return s>=61&&s<=2958465?s:U0},
YEAR:a=>dt(a,0),MONTH:a=>dt(a,1),DAY:a=>dt(a,2)};
function vl(n){switch(n[0]){
case 0:return n[1];
case 1:return cv(n[1],n[2]);
case 2:return V0;
case 3:return M0;
case 4:return(FN[n[1]]||(()=>M0))(n[2]);
case 6:case 7:{let x=tn(vl(n[1]));return Z(x)?x:n[0]==6?-x||0:x/100}
default:return bo(n[1],vl(n[2]),vl(n[3]))}}
function bo(o,a,b){if(o=="&"){let s=tt(a),t=tt(b);return Z(s)?s:Z(t)?t:s+t}
if("=<>".includes(o[0])){if(Z(a)|Z(b))return Z(a)?a:b;let q=cp(a,b);
return{"=":q==0,"<>":q!=0,"<":q<0,">":q>0,"<=":q<=0,">=":q>=0}[o]}
let x=tn(a),y=tn(b);if(Z(x)|Z(y))return Z(x)?x:y;
let r={"+":x+y,"-":x-y,"*":x*y,"/":x/y,"^":x**y}[o];
if(o=="/"&&!y)return D0;if(o=="^"&&!x)return!y?U0:y<0?D0:fn(r);return r!=r?U0:fn(r)}
return cv}
const fv=v=>Z(v)?v.e:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):""+(v??0);
for(let id of fs.readdirSync(I).sort()){let cs=[],p=I+"/"+id,q=O+"/"+id;
for(let ln of fs.readFileSync(p+"/workbook.txt","utf8").split("\n").filter(Boolean)){
let[r,ct]=ln.split("\t");
cs.push({c:r.charCodeAt(0)-64,r:+r.slice(1),x:ct,ref:r})}
let V=bs(cs);fs.mkdirSync(q,{recursive:true});
fs.writeFileSync(q+"/values.txt",cs.map(x=>x.a?x.ref+"\t"+fv(V(x.c,x.r))+"\n":"").join(""))}
