import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'fs';
const $=v=>typeof v,J=x=>{throw x},M=Math,e=x=>({e:x}),E=v=>v&&v.e,D0=Date.UTC(1899,11,30),_V=e('#VALUE!'),_N=e('#NUM!'),_A=e('#N/A'),_D=e('#DIV/0!'),_R=e('#REF!'),_C=e('#CIRC!');
function N(v){if($(v)[0]=='n'||$(v)[0]=='b')return+v;if(v==null)return 0;if(E(v))J(v);let s=v.trim();if(!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/.test(s))J(_V);return parseFloat(s)/100**s.endsWith('%')}
function T(v){if($(v)[0]=='s')return v;if(v==null)return'';if($(v)[0]=='b')return v?'TRUE':'FALSE';if(E(v))J(v);return String(+v.toPrecision(15))}
function B(v){if($(v)[0]=='b')return v;if($(v)[0]=='n')return v!=0;if(v==null)return false;if(E(v))J(v);v=v.toLowerCase();return v=='true'||v=='false'?v=='true':J(_V)}
const I=v=>M.trunc(N(v));
function t(s){let o=[],m,r=/\s+|(\d+(?:\.\d+)?)|"((?:""|[^"])*)"|(\$?[a-z]\$?\d+)|([a-z]+)|(<>|<=|>=|.)/gi;while(m=r.exec(s)){let j=1;while(j<6&&m[j]==null)j++;if(j<6){let v=j==3?m[3].replace(/\$/g,''):m[j];o.push(['nsrwo'[j-1],j==1?+v:j==2?v.replace(/""/g,'"'):v.toUpperCase()])}}o.push(['e','']);return o}
function p(f){let k=t(f),u=0,z=()=>k[u++],O=x=>k[u][0]=='o'&&k[u][1]==x;
function y(){let n=z();if(n[0]=='n'||n[0]=='s')return['v',n[1]];if(n[0]=='o'&&n[1]=='('){let r=w();return z(),r}if(n[0]=='w'){if(n[1]=='TRUE'||n[1]=='FALSE')return['v',n[1]=='TRUE'];if(O('(')){z();let a=[];while(!O(')')){a.push(w());if(O(','))z();else break}z();return['call',n[1],a]}return['err','#NAME?']}if(n[0]=='r'){let q=K(n[1]);if(O(':')){z();return['range',q,K(z()[1])]}return['ref',q]}return['err',_V.e]}
function w(pr){let n;if(O('-')){z();n=['neg',w(6)]}else if(O('+')){z();n=w(6)}else{n=y();while(O('%')){z();n=['pct',n]}}for(;;){let q=k[u][1],bp=q[0]?('=<>'.includes(q[0])?1:q=='&'?2:'+-'.includes(q)?3:'*/'.includes(q)?4:q=='^'?5:0):0;if(!bp||bp<=pr)break;z();n=['bin',q,n,w(bp)]}return n}
return w(0)}
const K=r=>r.slice(1)*26-26+r.charCodeAt()-65,Q=k=>String.fromCharCode(65+k%26)+(M.floor(k/26)+1);
function G(a,b){let x=a/26|0,y=b/26|0,u=a%26,w=b%26,o=[];if(x>y)[x,y]=[y,x];if(u>w)[u,w]=[w,u];for(let r=x;r<=y;r++)for(let q=u;q<=w;)o.push(r*26+q++);return o}
function S(x){let C=new Map(),o=[];for(let l of x.split('\n'))if(l){let y=l.indexOf('\t'),n=l.slice(y+1),k=K(l.slice(0,y)),v;if(n[0]=='=')C.set(k,{f:p(n.slice(1)),v:0}),o.push(k);else{v=n[0]=="'"?n.slice(1):n=='TRUE'||n=='FALSE'?n=='TRUE':/^-?\d+(\.\d+)?$/.test(n)?+n:n;C.set(k,{f:0,v})}}return[C,o]}
function C(n,o){if(n[0]=='ref')o.push(n[1]);else if(n[0]=='range')o.push(...G(n[1],n[2]));else if(Array.isArray(n))for(let q of n)C(q,o)}
function H([cells,order]){let eg=new Map();
for(let[k,q]of cells){if(!q.f)continue;let r=[];C(q.f,r);eg.set(k,r.filter(x=>cells.get(x)?.f))}
let ci=new Set();for(let k of eg.keys()){let s=new Set,st=[k];while(st.length){let n=st.pop();if(s.has(n)){if(n==k)ci.add(k);continue}s.add(n);st.push(...eg.get(n))}}
let ca=new Map();
function g(k){if(ci.has(k))return _C;let q=cells.get(k),v=ca.get(k);if(v!==undefined)return v;if(!q)v=null;else if(!q.f)v=q.v;else try{v=X(q.f)}catch(w){v=w}ca.set(k,v);return v}
const gv=k=>{let v=g(k);if(E(v))J(v);return v};
function n(a){return a[0]=='ref'?[a[1]]:G(a[1],a[2])}
let R=a=>a[0][0]=='r',U=v=>$(v)[0]=='n'?0:$(v)[0]=='s'?1:2;
const hw=ks=>{let r=ks.map(k=>k/26|0),c=ks.map(k=>k%26);return[M.max(...r)-M.min(...r)+1,M.max(...c)-M.min(...c)+1,M.min(...r),M.min(...c)]};
const d=(v,t)=>v==null?(t==null?0:[0,'',false][U(t)]):v;
function Y(a,b){a=d(a,b),b=d(b,a);let r=U(a),u=U(b);if(r-u)return r<u?-1:1;if(r==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
function L(li,v,q){let z=-1;for(let i=0;i<li.length;i++){let c=li[i];if(c==null||E(c)||$(c)!=$(v))continue;let d=Y(c,v);if(!q&&!d)return i;if(q){if(d*q>0)break;z=i}}return z}
function X(a){let q=a[0];if(q=='v')return a[1];if(q=='err')J(e(a[1]));if(q=='ref')return gv(a[1]);if(q=='range')J(_V);if(q=='neg')return-N(X(a[1]))||0;if(q=='pct')return N(X(a[1]))/100;return q=='bin'?o(a):f(a)}
function o(a){let q=a[1],x=X(a[2]),y=X(a[3]);
if(q=='&')return T(x)+T(y);
if('<=>'.includes(q[0])){let d=Y(x,y);return{'=':d==0,'<>':d!=0,'<':d<0,'>':d>0,'<=':d<=0,'>=':d>=0}[q]}
x=N(x);y=N(y);let r;
if(q=='+')r=x+y;else if(q=='-')r=x-y;else if(q=='*')r=x*y;else if(q=='/')r=y?x/y:J(_D);else{if(!x){if(!y)J(_N);if(y<0)J(_D)}r=M.pow(x,y);if(r!=r)J(_N)}
if(!isFinite(r))J(_N);return r||0}
function f(a){let nm=a[1],A=a[2],u=i=>X(A[i]),q=(l,h)=>{if(A.length<l|A.length>h)J(_V)};
if(!/^(SUM|AVERAGE|MIN|MAX|COUNT|IF|VLOOKUP|INDEX|MATCH|CONCAT|LEFT|RIGHT|LEN|DATE|YEAR|MONTH|DAY)$/.test(nm))J(e('#NAME?'));
if(nm=='IF'){q(2,3);return B(u(0))?u(1):A[2]?u(2):false}
if('SUM AVERAGE MIN MAX'.includes(nm)){q(1,1/0);let t=0,c=0,mn=1/0,mx=-1/0,w=v=>{t+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v};for(let x of A){if(R(x))for(let k of n(x)){let v=g(k);if(E(v))J(v);if($(v)[0]=='n')w(v)}else w(N(X(x)))}if(!isFinite(t))J(_N);if(nm=='SUM')return t||0;if(nm=='AVERAGE'){if(!c)J(_D);return t/c||0}if(!c)return 0;return nm=='MIN'?mn:mx}
if(nm=='COUNT'){q(1,1/0);let c2=0;for(let x of A){if(R(x)){for(let k of n(x))if($(g(k))[0]=='n')c2++}else{let v;try{v=X(x)}catch{continue}if($(v)[0]=='n'||$(v)[0]=='b')c2++;else if($(v)[0]=='s')try{N(v);c2++}catch{}}}return c2}
if(nm=='CONCAT'){q(1,1/0);return A.flatMap(x=>R(x)?n(x).map(gv):[X(x)]).map(T).join('')}
if(nm=='VLOOKUP'){q(3,4);let v=u(0);if(v==null)J(_A);if(!R(A[1]))J(_V);let c2=I(u(2)),ap=A[3]?B(u(3)):true;let ks=n(A[1]),[,w,,c0]=hw(ks);if(c2<1)J(_V);if(c2>w)J(_R);let fi=ks.filter(k=>k%26==c0),i=L(fi.map(k=>g(k)),v,ap?1:0);if(i<0)J(_A);return gv(fi[i]+c2-1)}
if(nm=='INDEX'){q(2,3);if(!R(A[0]))J(_V);let ks=n(A[0]),[h,w,r0,c0]=hw(ks),rw=1,cl=1;if(!A[2]){if(h==1&&w>1)cl=I(u(1));else rw=I(u(1))}else{rw=I(u(1));cl=I(u(2))}if(rw<1||cl<1)J(_V);if(rw>h||cl>w)J(_R);return gv((r0+rw-1)*26+c0+cl-1)}
if(nm=='MATCH'){q(2,3);let v=u(0);if(v==null)J(_A);if(!R(A[1]))J(_V);let ty=A[2]?M.sign(I(u(2))):1;let ks=n(A[1]),[h,w]=hw(ks);if(h>1&&w>1)J(_A);let i=L(ks.map(k=>g(k)),v,ty);if(i<0)J(_A);return i+1}
if(nm=='LEFT'||nm=='RIGHT'){q(1,2);let s=T(u(0)),c2=A[1]?I(u(1)):1;if(c2<0)J(_V);return nm=='LEFT'?s.slice(0,c2):c2?s.slice(-c2):''}
if(nm=='LEN'){q(1,1);return T(u(0)).length}
if(nm=='DATE'){q(3,3);let y2=I(u(0)),m=I(u(1)),d2=I(u(2));if(y2<1900||y2>9999)J(_N);let s=(Date.UTC(y2,m-1,d2)-D0)/864e5;if(!isFinite(s)||s<61||s>2958465)J(_N);return s}
q(1,1);let sr=M.floor(N(u(0)));if(sr<61||sr>2958465)J(_N);let dt=new Date(D0+sr*864e5);return nm=='YEAR'?dt.getUTCFullYear():nm=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
return new Map(order.map(k=>[k,g(k)]))}
const F=v=>v==null?'0':$(v)[0]=='n'?String(v||0):$(v)[0]=='s'?JSON.stringify(v):$(v)[0]=='b'?v?'TRUE':'FALSE':v.e;
const D=process.env.MAKEFUN_INPUT_DIR||'/input',U=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(let id of b(D).sort()){let s;try{s=c(D+'/'+id+'/workbook.txt','utf8')}catch{continue}let k=S(s),v=H(k);a(U+'/'+id,{recursive:true});d(U+'/'+id+'/values.txt',k[1].map(x=>Q(x)+'\t'+F(v.get(x))+'\n').join(''))}
