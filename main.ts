import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const VE={e:'#VALUE!'},DE={e:'#DIV/0!'},RE={e:'#REF!'},NE={e:'#NAME?'},AE={e:'#N/A'},UE={e:'#NUM!'},CE={e:'#CIRC!'};
const e=v=>v?.e!==undefined,J=x=>x<1/0&&x>-1/0?x:UE,fl=Math.floor;
const RN=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:VE)(RN.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??VE;
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const or=(a,b)=>{const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?([A-Z])\$?([1-9]\d?\d?)(?::\$?([A-Z])\$?([1-9]\d?\d?))?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(s){const t=[];let m;TK.lastIndex=0;while(m=TK.exec(s))t.push(m);let i=0;
const op=v=>t[i]?.[9]===v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][9]))a=['b',t[i++][9],a,n()];return a};
const prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){if(x[6]===undefined)return['r',x[4].charCodeAt(0)-64,+x[5]];const a=x[4].charCodeAt(0)-64,b=+x[5],c=x[6].charCodeAt(0)-64,d=+x[7];return['g',[Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)]]}
if(x[8]){const w=x[8].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(cmp());while(op(',')){i++;a.push(cmp())}}i++;return['f',w,a]}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['w',w]}
const y=cmp();i++;return y};
const un=()=>op('-')||op('+')?['u',t[i++][9],un()]:prim();
const pct=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
const cmp=bin(bin(bin(bin(bin(pct,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
return cmp()}
function wb(text){const C=new Map();
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};
if(s[0]==='=')x.a=P(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x)}
const H=[...C.values()].filter(x=>x.a);
const tg=(f,cb)=>{const w=n=>{if(Array.isArray(n)){if(n[0]==='r'){const x=C.get(n[2]*32+n[1]);x&&x.a&&cb(x)}else if(n[0]==='g'){const q=n[1];for(const y of H)if(y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])cb(y)}else for(const z of n)w(z)}};w(f.a)};
const D=new Map();
for(const f of H){const o=new Set();tg(f,x=>o.add(x));D.set(f,o)}
const Y=new Set();
for(const f of H){const s=new Set(),q=[...D.get(f)];while(q.length){const x=q.pop();if(x===f){Y.add(f);break}if(s.has(x))continue;s.add(x);for(const y of D.get(x))q.push(y)}}
const G=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return CE;if(x.v===undefined)x.v=X(x.a)??0;return x.v};
const R=n=>n[0]==='g'?n[1]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const A=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
const U=a=>{const o=[];for(const n of a){const q=R(n);if(q){for(const v of A(q)){if(e(v))return v;typeof v=='number'&&o.push(v)}}else{const v=N(X(n));if(e(v))return v;o.push(v)}}return o};
const L=(v,l,t)=>{let f=-1;const q=K(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||K(x)!==q)continue;const o=or(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>e(v)?v:Math.trunc(v);
const ar=(a,l,h)=>a.length<l||a.length>h;
const wn=n=>wh(N(X(n)));
function S(a,l){if(ar(a,1,2))return VE;const t=T(X(a[0]));if(e(t))return t;const n=a.length===2?wn(a[1]):1;if(e(n))return n;if(n<0)return VE;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function W(a,k){if(ar(a,1,1))return VE;let n=N(X(a[0]));if(e(n))return n;if((n=fl(n))<61||n>2958465)return UE;return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[k]}
const F={
SUM:a=>{const x=U(a);return e(x)?x:J(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=U(a);return e(x)?x:x.length?J(F.SUM(a)/x.length):DE},
MIN:a=>{const x=U(a);return e(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=U(a);return e(x)?x:x.length?Math.max(...x):0},
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of A(q))n+=typeof v=='number';continue}const v=X(x);n+=v!==null&&!e(N(v))}return n},
IF:a=>{if(ar(a,2,3))return VE;const c=B(X(a[0]));if(e(c))return c;return c?X(a[1]):a.length===3?X(a[2]):false},
VLOOKUP:a=>{if(ar(a,3,4))return VE;const v=X(a[0]);if(e(v))return v;if(v===null)return AE;const q=R(a[1]);if(!q)return VE;const c=wn(a[2]);if(e(c))return c;const p=a.length===4?B(X(a[3])):true;if(e(p))return p;if(c<1)return VE;if(c>q[2]-q[0]+1)return RE;const k=L(v,A([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?AE:G(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(ar(a,2,3))return VE;const q=R(a[0]);if(!q)return VE;let r=wn(a[1]);if(e(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(e(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RE;return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(ar(a,2,3))return VE;const v=X(a[0]);if(e(v))return v;if(v===null)return AE;const q=R(a[1]);if(!q)return VE;let t=1;if(a.length===3){t=wn(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return AE;const k=L(v,A(q),t);return k<0?AE:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=R(n);for(const v of q?A(q):[X(n)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>S(a,1),RIGHT:a=>S(a,0),
LEN:a=>{if(ar(a,1,1))return VE;const t=T(X(a[0]));return e(t)?t:t.length},
DATE:a=>{if(ar(a,3,3))return VE;const p=a.map(n=>wn(n));for(const x of p)if(e(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return UE;const s=fl(new Date(0).setUTCFullYear(y,m-1,d)/864e5)+25569;return s<61||s>2958465?UE:s},
YEAR:a=>W(a,0),MONTH:a=>W(a,1),DAY:a=>W(a,2)};
function X(n){const k=n[0];
if(k==='l')return n[1];
if(k==='r')return G(n[1],n[2]);
if(k==='g')return VE;
if(k==='w')return NE;
if(k==='u'){const v=X(n[2]);if(n[1]==='+')return v;const x=N(v);return e(x)?x:-x||0}
if(k==='p'){const x=N(X(n[1]));return e(x)?x:x/100}
if(k==='f')return(F[n[1]]||(()=>NE))(n[2]);
const o=n[1],a=X(n[2]),b=X(n[3]);
if(o==='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t}
if('=<>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const x=or(a===null?df(b):a,b===null?df(a):b);return{'=':x===0,'<>':x!==0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o]}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(o==='/')return y===0?DE:J(x/y);
const z={'+':x+y,'-':x-y,'*':x*y}[o];if(z!==undefined)return J(z);
if(x===0)return y===0?UE:y<0?DE:0;
const p=x**y;return p!==p?UE:J(p)}
const V=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0);
return H.map(f=>f.ref+'\t'+V(G(f.c,f.r))+'\n').join('')}
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
