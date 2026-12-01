import fs from'node:fs';
const E=x=>({e:x}),I=v=>v&&typeof v=='object',F=isFinite,D=864e5,B=-2209161600000,T=Math.trunc,Q=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?%?$/i,V=E('#VALUE!'),J=E('#N/A'),U=E('#NUM!'),S=E('#REF!'),G=E('#DIV/0!'),K=E('#CIRC!'),CP='=<> <= >=',rk=v=>'nsb'.indexOf((typeof v)[0]);
function n(v){if(typeof v=='number')return v;if(typeof v=='boolean')return+v;if(v===null)return 0;let s=v.trim();if(!Q.test(s))throw V;return s.endsWith('%')?+s.slice(0,-1)/100:+s}
function t(v){if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))}
function b(v){if(typeof v=='boolean')return v;if(typeof v=='number')return!!v;if(v===null)return false;let s=v.toLowerCase();if(s=='true'||s=='false')return s=='true';throw V}
function c(a,d){a??=[0,'',false][rk(d)];d??=[0,'',false][rk(a)];let x=rk(a),y=rk(d);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();d=d.toLowerCase()}if(x<2)return a<d?-1:a>d?1:0;return a==d?0:a?1:-1}
function k(s){let w=[];s.replace(/(\s+)|(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?\w\$?\d+)|([A-Za-z]\w*)|(<=|>=|<>|[<>=&+\-*/^%(),:])/g,(m,a,b,c,d,e,f)=>{let x=b?['n',+b]:c?['s',c.slice(1,-1).replace(/""/g,'"')]:d?['r',d.replace(/\$/g,'').toUpperCase()]:e?['w',e.toUpperCase()]:f?['o',f]:0;if(x)w.push(x)});return w}
function p(s){let W=k(s),i=0;const is=o=>W[i]&&W[i][0]=='o'&&W[i][1]==o,LV=[CP,'&','+-','*/','^'];
function pr(){let y=W[i++];if(!y)return['f','?'];
if(y[0]=='n'||y[0]=='s')return y;
if(y[0]=='o'&&y[1]=='('){let z=ex(0);W[i++];return z}
if(y[0]=='r'){PF.add(y[1]);if(is(':')){W[i++];let u=W[i++],G=['g',y[1],u[1]];for(let r of g(G)[0])PF.add(r);return G}return['r',y[1]]}
if(y[0]=='w'){if('TRUE FALSE'.includes(y[1]))return['b',y[1]=='TRUE'];
if(is('(')){W[i++];let a=[];while(!is(')')){a.push(ex(0));if(!is(','))break;W[i++]}W[i++];return['f',y[1],...a]}
return['f','?']}
return['f','?']}
function ex(l){if(l>4){let z=is('-')||is('+')?['u',W[i++][1],ex(5)]:pr();for(;is('%');W[i++])z=['p',z];return z}let z=ex(l+1),y;while((y=W[i])&&y[0]=='o'&&LV[l].includes(y[1])){W[i++];z=['o',y[1],z,ex(l+1)]}return z}
return ex(0)}
function g(y){if(y[0]=='r')return[[y[1]],1,1];let s=x=>[x.charCodeAt(0)-65,+x.slice(1)],a=s(y[1]),d=s(y[2]),o=Math.min(a[0],d[0]),r=Math.max(a[0],d[0]),m=Math.min(a[1],d[1]),u=Math.max(a[1],d[1]),L=[];for(let q=m;q<=u;q++)for(let z=o;z<=r;z++)L.push(String.fromCharCode(65+z)+q);return[L,r-o+1,u-m+1]}
let X,Y,Z,PF,EG;
function v(r){if(Y.has(r))throw K;if(Z.has(r))return Z.get(r);let o=X.get(r),w=o?o.ast?e(o.ast):o.v:null;if(!I(w))Z.set(r,w);if(I(w))throw w;return w}
function vv(r){try{return v(r)}catch(x){return x}}
function l(x,cs,t,w){let q=-1;for(let i=0;i<cs.length;i+=w){let o=vv(cs[i]);if(o===null||I(o)||typeof o!=typeof x)continue;let d=c(o,x);if(t==0){if(d==0)return i/w+1}else{if(t==1?d>0:d<0)break;q=i}}if(q<0)throw J;return q/w+1}
function j(x){return T(n(e(x)))}
function H(l,a,b){if(l<a||l>b)throw V}
function R2(u){if(!'rg'.includes(u[0]))throw V;return g(u)}
function a(m,A){let s=0,o=0,hi=1/0,lo=-1/0,z='';
for(let x of A){let R=x[0]=='r'||x[0]=='g',vs;
if(R)vs=g(x)[0].map(vv);else{try{vs=[e(x)]}catch(y){if(m=='COUNT')continue;throw y}}
for(let w of vs){
if(m=='COUNT'){if(typeof w=='number'||!R&&(typeof w=='boolean'||typeof w=='string'&&Q.test(w.trim())))o++;continue}
if(I(w))throw w;
if(m=='CONCAT'){z+=t(w);continue}
if(typeof w=='number'){if(m=='SUM'||m=='AVERAGE'){s+=w;o++}else if(m=='MIN'){if(w<hi)hi=w}else if(w>lo)lo=w}
else if(!R){let y=n(w);if(m=='SUM'||m=='AVERAGE'){s+=y;o++}else if(m=='MIN'){if(y<hi)hi=y}else if(y>lo)lo=y}}}
if(m=='COUNT')return o;if(m=='CONCAT')return z;
if(m=='AVERAGE'){if(!o)throw G;if(!F(s/o))throw U;return s/o}
if(m=='SUM'){if(!F(s))throw U;return s}
return m=='MIN'?(hi==1/0?0:hi):(lo==-1/0?0:lo)}
function f(y){let d=y[1],A=y.slice(2),L=A.length;
if('SUM|AVERAGE|MIN|MAX|COUNT|CONCAT'.split('|').includes(d)){if(!L)throw V;return a(d,A)}
if(d=='IF'){H(L,2,3);return b(e(A[0]))?e(A[1]):L==3?e(A[2]):false}
if(d=='VLOOKUP'){H(L,3,4);let w=e(A[0]);if(w===null)throw J;let[l2,w2,h2]=R2(A[1]);let o=j(A[2]);let ap=L<4||b(e(A[3]));if(o<1)throw V;if(o>w2)throw S;return v(l2[(l(w,l2,ap?1:0,w2)-1)*w2+o-1])}
if(d=='INDEX'){H(L,2,3);let[l2,w2,h2]=R2(A[0]);let o=j(A[1]);let q=L==3?j(A[2]):1;if(L!=3&&h2==1&&w2>1){q=o;o=1}if(o<1)throw V;if(o>h2)throw S;if(q<1)throw V;if(q>w2)throw S;return v(l2[(o-1)*w2+q-1])}
if(d=='MATCH'){H(L,2,3);let w=e(A[0]);if(w===null)throw J;let[l2,w2,h2]=R2(A[1]);let o=L==3?Math.sign(j(A[2])):1;if(h2>1&&w2>1)throw J;return l(w,l2,o,1)}
if(d=='LEFT'||d=='RIGHT'){H(L,1,2);let s=t(e(A[0]));let o=L==2?j(A[1]):1;if(o<0)throw V;return d=='LEFT'?s.slice(0,o):s.slice(Math.max(0,s.length-o))}
if(d=='LEN'){H(L,1,1);return t(e(A[0])).length}
if(d=='DATE'){H(L,3,3);let y=j(A[0]),m=j(A[1]),q=j(A[2]);if(y<1900||y>9999)throw U;let s=(Date.UTC(y,m-1,q)-B)/D;if(!F(s)||s<61||s>2958465)throw U;return s}
if(/^(YEAR|MONTH|DAY)$/.test(d)){H(L,1,1);let o=T(n(e(A[0])));if(o<61||o>2958465)throw U;let r=new Date(B+o*D);return[r.getUTCFullYear(),r.getUTCMonth()+1,r.getUTCDate()][['YEAR','MONTH','DAY'].indexOf(d)]}
throw E('#NAME?')}
function h(o,l,r){
if(o=='&')return t(l)+t(r);
if(CP.includes(o)){let w=c(l,r);return o=='='?w==0:o=='<>'?w!=0:o=='<'?w<0:o=='>'?w>0:o=='<='?w<=0:w>=0}
let a=n(l),d=n(r);
if(o=='^'&&a==0&&d<=0)throw d?G:U;
if(o=='/'&&d==0)throw G;let x=o=='+'?a+d:o=='-'?a-d:o=='*'?a*d:o=='/'?a/d:a**d;if(!F(x))throw U;return x}
function e(y){let t0=y[0];if('nsb'.includes(t0))return y[1];if(t0=='r')return v(y[1]);if(t0=='g')throw V;if(t0=='p')return n(e(y[1]))/100;if(t0=='u')return y[1]=='+'?e(y[2]):-n(e(y[2]))||0;if(t0=='o')return h(y[1],e(y[2]),e(y[3]));return f(y)}
function z(w){return w===null?'0':typeof w=='number'?''+w:typeof w=='string'?JSON.stringify(w):typeof w=='boolean'?w?'TRUE':'FALSE':w.e}
for(let k=0;++k<11;){let id=k<10?'i00'+k:'i010',ls=fs.readFileSync('/input/'+id+'/workbook.txt','utf8').split(/\r?\n/),od=[];
X=new Map();Y=new Set();Z=new Map();EG={};
for(let ln of ls){if(!ln)continue;let[rf,o]=ln.split('\t');
if(o[0]=='='){PF=new Set();X.set(rf,{ast:p(o.slice(1))});EG[rf]=PF;od.push(rf)}
else{let u=o[0]=="'"?o.slice(1):{TRUE:true,FALSE:false}[o]??(/^-?\d+(\.\d+)?$/.test(o)?+o:o);X.set(rf,{v:u})}}
for(let rf of od){let sn=new Set([rf]),st=[...EG[rf]];while(st.length){let x=st.pop();if(x==rf){Y.add(rf);break}if(!sn.has(x)){sn.add(x);st.push(...(EG[x]||[]))}}}
let ou=[],O='/output/'+id;
for(let rf of od){let w;try{w=v(rf)}catch(x){w=x}ou.push(rf+'\t'+z(w))}
fs.mkdirSync(O,{recursive:true});fs.writeFileSync(O+'/values.txt',ou.join('\n')+'\n')}
