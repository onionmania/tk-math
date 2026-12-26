'use strict';
/* ═════════ 네 난이도 × 10계급: 문제, 빠르기, 적의 수, 두목, 풍경 ═════════
   v 적 빠르기  r0→r1 1초에 오는 적의 수(처음→끝)  hp 적 체력 배수
   bhp 두목 체력  bw 두목이 내려치기까지 시간  nq 문제 수  rew 정답마다 늘어나는 궁수 */
const FR=(a,b)=>`<span class="fr"><i>${a}</i><i>${b}</i></span>`,josa=n=>[2,4,5,9].includes(Math.abs(n)%10)?'는':'은',rI=(a,b)=>Math.floor(a+Math.random()*(b-a+1)),pick=a=>a[rI(0,a.length-1)];
const plus=(a,b)=>({h:`${a} + ${b}`,s:`${a} 더하기 ${b}${josa(b)}?`,c:a+b,w:[a+b-1,a+b+1,a+b+2,a+b-2,...(a+b>20?[a+b+10,a+b-10]:[])]}),minus=(a,b)=>({h:`${a} − ${b}`,s:`${a} 빼기 ${b}${josa(b)}?`,c:a-b,w:[a-b+1,a-b-1,a-b+2,a-b-2,...(a>20?[a-b+10,a-b-10]:[])]}),times=(a,b)=>({h:`${a} × ${b}`,s:`${a} 곱하기 ${b}${josa(b)}?`,c:a*b,w:[a*(b+1),a*(b-1),(a+1)*b,(a-1)*b,a*b+1,a*b-2]}),divide=(c,a)=>({h:`${c*a} ÷ ${a}`,s:`${c*a} 나누기 ${a}${josa(a)}?`,c,w:[c+1,c-1,c+2,c-2]});
const D1=n=>String(Math.round(n)/10),mix=(L,a,b)=>()=>L[rI(a,b)](),gcd=(a,b)=>b?gcd(b,a%b):a,neg=n=>n<0?`(−${-n})`:n,nS=n=>n<0?`마이너스 ${-n}`:n;
// 끝자리가 모두 같은 보기: 끝자리만 보고 찍을 수 없게
const same=q=>{const c=q.c,g=c>700?[10,20,100,90]:c>90?[10,20,30]:[10,20];q.w=[...g.map(d=>c+d),...g.map(d=>c-d).filter(v=>v>0)];return q};
const pct=(b,p)=>({h:`${b}의 ${p}%`,s:`${b}의 ${p}퍼센트는?`,c:b*p/100,w:[b*p/100+b/10,b*p/100-b/10,b*p/100+b/20,b*p/100-b/20,b*p/50,b*p/200,b*p/100+2,b*p/100-2].filter(v=>Number.isInteger(v)&&v>0)});
/* ── 새싹: 1은 빼고, 한 자리에서 시작해 두 자리와 한 자리까지 ── */
const tens=q=>{const c=q.c;q.w=[c+10,c-10,c+20,c-20].filter(v=>v>0);return q};
const Q0=[
 ()=>{const c=rI(6,10),a=rI(2,c-2);return plus(a,c-a)},
 ()=>{const a=rI(6,10);return minus(a,rI(2,a-2))},
 ()=>{const a=rI(2,8),c=10-a,r=Math.random()<.5;return{h:'',eq:r?v=>`${a} + ${v} = 10`:v=>`${v} + ${a} = 10`,s:`${a}에 몇을 더하면 10?`,c,w:[c+1,c-1,c+2,c-2,a].filter(v=>v!=c&&v>0&&v<11)}},
 ()=>{let a,b,c;do{a=rI(2,6);b=rI(2,6);c=rI(2,6)}while(a+b+c<9||a+b+c>15);const t=a+b+c;return{h:`${a} + ${b} + ${c}`,s:`${a} 더하기 ${b} 더하기 ${c}${josa(c)}?`,c:t,w:[t+1,t-1,t+2,t-2]}},
 ()=>{const a=rI(3,9);return plus(a,rI(11-a,9))},
 ()=>{const c=rI(3,9),b=rI(11-c,9);return minus(b+c,b)},
 ()=>{if(Math.random()<.5){const c=rI(5,9),a=rI(2,c-2);return tens(plus(a*10,(c-a)*10))}const a=rI(5,9);return tens(minus(a*10,rI(2,a-2)*10))},
 ()=>{const u=rI(1,7);return plus(rI(1,4)*10+u,rI(2,9-u))},
 ()=>{const u=rI(3,9);return minus(rI(1,4)*10+u,rI(2,u-1))}];Q0.push(mix(Q0,3,8));
/* ── 무사: 받아올림과 구구단 ── */
const Q1=[
 ()=>{const a=rI(1,8),b=rI(1,9-a),c=rI(1,8),d=rI(1,9-c);return plus(a*10+c,b*10+d)},
 ()=>{const a=rI(2,9),b=rI(1,a-1),c=rI(1,9),d=rI(0,c);return minus(a*10+c,b*10+d)},
 ()=>{const c=rI(2,9),d=rI(11-c,9),a=rI(1,7),b=rI(1,8-a);return plus(a*10+c,b*10+d)},
 ()=>{const c=rI(1,8),d=rI(c+1,9),a=rI(3,9),b=rI(1,a-2);return minus(a*10+c,b*10+d)},
 ()=>times(rI(2,5),rI(2,9)),
 ()=>times(rI(6,9),rI(2,9)),
 ()=>divide(rI(2,9),rI(2,9)),
 ()=>{const a=rI(12,69),b=rI(11,90-a>11?90-a:11),q=Math.random()<.5?plus(a*10,b*10):minus((a+b)*10,b*10);return same(q)},
 ()=>{const k=Math.random();if(k<.36){const a=rI(1,9),b=rI(1,9),m=Math.random()<.4&&a>b,c=m?a-b:a+b;return{h:`${D1(a)} ${m?'−':'+'} ${D1(b)}`,s:`${D1(a)} ${m?'빼기':'더하기'} ${D1(b)}${josa(b)}?`,c:D1(c),w:[c+1,c-1,c+2,c+10,c-2].filter(v=>v>0).map(D1)}}
  if(k<.72){const d=pick([3,4,5,6,7,8,9]),c=rI(2,d-1),a=rI(1,c-1);return{h:`${FR(a,d)} + ${FR(c-a,d)}`,s:`${d}분의 ${a} 더하기 ${d}분의 ${c-a}${josa(c-a)}?`,c:`${c}/${d}`,w:[`${c}/${d*2}`,`${c+1}/${d}`,`${Math.max(1,c-1)}/${d}`,`${c}/${d+1}`]}}
  const d=pick([2,2,3,4,5]),c=rI(2,9);return{h:`${c*d}의 ${FR(1,d)}`,s:`${c*d}의 ${d}분의 1은?`,c,w:[c+1,c-1,c+2,c*d-d]}}];Q1.push(mix(Q1,2,8));
/* ── 용장: 음수·분수·퍼센트처럼 규칙을 알아야 푸는 문제 ── */
const Q2=[
 ()=>{const b=rI(2,6),a=rI(12,b>4?29:39),q=times(a,b);q.w=[q.c+10,q.c-10,q.c+b,q.c-b,q.c+20];return q},
 ()=>{const a=rI(3,8),c=rI(11,Math.floor(120/a)),q=divide(c,a);q.w=[c+1,c-1,c+2,c-2,c+10];return q},
 ()=>{const a=rI(2,9),b=rI(2,6),c=rI(2,6),k=rI(0,2);if(k==0){const t=a+b*c;return{h:`${a} + ${b} × ${c}`,s:`${a} 더하기 ${b} 곱하기 ${c}${josa(c)}?`,c:t,w:[(a+b)*c,(a+b)*c,t+c,t-c,t+2,t-1]}}
  if(k==1){const p=b*c+a,t=a;return{h:`${p} − ${b} × ${c}`,s:`${p} 빼기 ${b} 곱하기 ${c}${josa(c)}?`,c:t,w:[(p-b)*c,(p-b)*c,t+2,t+c,t-1,t+1]}}
  const t=(a+b)*c;return{h:`(${a} + ${b}) × ${c}`,s:`괄호 열고 ${a} 더하기 ${b} 괄호 닫고 곱하기 ${c}${josa(c)}?`,c:t,w:[a+b*c,a+b*c,t+c,t-c,t+2]}},
 ()=>{let a,b;do{a=Math.random()<.6?rI(2,9):rI(11,25);b=rI(2,9)}while(a*b%10==0);const c=a*b;return{h:`${D1(a)} × ${b}`,s:`${D1(a)} 곱하기 ${b}${josa(b)}?`,c:D1(c),w:[c*10,c+10,c-10,c-10,c+a,c-a,c-a,c-b,c-2].filter(v=>v>0).map(D1)}},
 ()=>{for(;;){const b=pick([2,3,4,5,6,8,10]),d=pick([2,3,4,5,6,8,10]),l=b*d/gcd(b,d);if(b==d||l>12)continue;const a=rI(1,b-1),c=rI(1,d-1);if(gcd(a,b)>1||gcd(c,d)>1)continue;const m=Math.random()<.35,t=a*l/b+(m?-1:1)*c*l/d;if(t<1||t>=l)continue;const f=(x,y)=>{const g=gcd(x,y);return`${x/g}/${y/g}`},A=f(t,l),W=[[a+c,b+d],[a+c,l],[t+1,l],[t-1,l],[t+2,l],[t,l+2]].filter(([x,y])=>x>0&&x<y&&Math.abs(x/y-t/l)>1e-9).map(([x,y])=>f(x,y));
   return{h:`${FR(a,b)} ${m?'−':'+'} ${FR(c,d)}`,s:`${b}분의 ${a} ${m?'빼기':'더하기'} ${d}분의 ${c}${josa(c)}?`,c:A,w:[...new Set(W)]}}},
 ()=>{const p=pick([10,20,20,25,30,40,50]),b=p==25?rI(2,10)*20:rI(2,20)*10;return pct(b,p)},
 ()=>{for(;;){const a=rI(-9,9),b=rI(1,9),m=Math.random()<.5,c=m?a-b:a+b;if(!a||!c||(a>0&&c>0))continue;return{h:`${a<0?'−'+-a:a} ${m?'−':'+'} ${b}`,s:`${nS(a)} ${m?'빼기':'더하기'} ${b}${josa(b)}?`,c,neg:1,w:[-c,-c,c+1,c-1,c+2,c-2,-Math.abs(a)-b,Math.abs(a)+b].filter(v=>v&&v!=c)}}},
 ()=>{const a=rI(2,9),b=rI(2,9),k=rI(0,3),t=a*b;if(k==3)return{h:`−${t} ÷ ${a}`,s:`마이너스 ${t} 나누기 ${a}${josa(a)}?`,c:-b,neg:1,w:[b,b,-b-1,1-b,b+1]};const x=k==1?a:-a,y=k==0?b:-b,c=x*y;return{h:`${x<0?'−'+-x:x} × ${neg(y)}`,s:`${nS(x)} 곱하기 ${nS(y)}${josa(y)}?`,c,neg:1,w:[-c,-c,c+a,c-a,c+b,c-b,-a-b]}},
 ()=>{if(Math.random()<.62){const a=rI(5,15);return{h:`${a}<sup>2</sup>`,s:`${a}의 제곱은?`,c:a*a,w:[a*2,a*(a+1),a*(a-1),a*a+10,a*a-10]}}const a=rI(2,6);return{h:`${a}<sup>3</sup>`,s:`${a}의 세제곱은?`,c:a**3,w:[a*3,a*a,a**3+a,a**3-a,a**3+10]}}];Q2.push(mix(Q2,2,8));
/* ── 책사: 숫자가 커서 머릿속에 담아 두기 어려운 문제 ── */
const Q3=[
 ()=>{let a,b;do{a=rI(26,98);b=rI(26,98)}while(a+b<101||a%10+b%10<10);return same(plus(a,b))},
 ()=>{let a,b;do{a=rI(111,195);b=rI(26,98)}while(a%10>=b%10||a-b<20);return same(minus(a,b))},
 ()=>{let a,b;do{a=rI(126,689);b=rI(126,689)}while(a%10+b%10<10||a+b>999);return same(Math.random()<.6?plus(a,b):minus(a+b,b))},
 ()=>{let a;do a=rI(23,98);while(a%10<2);return same(times(a,rI(3,9)))},
 ()=>{let a,c;do{a=rI(3,9);c=rI(23,98)}while(a*c<110||c%10==0);const q=divide(c,a);q.w=[c+10,c-10,c+20,c-20].filter(v=>v>0);return q},
 ()=>{const p=pick([5,15,15,35,45,12,18]),b=(p==12||p==18?rI(2,6)*50:rI(6,24)*20),q=pct(b,p),c=q.c;q.w=[c+10,c-10,c+20,c-20,c+30].filter(v=>v>0);return q},
 ()=>{const m=pick([25,25,15,11,12]),a=m==25?rI(4,24)*4:m==15?rI(7,30)*2:rI(23,89);return same(Math.random()<.7?times(a,m):times(m,a))},
 ()=>{const a=Math.random()<.45?rI(2,8)*10+5:rI(16,49);return a%10?{...same({c:a*a}),h:`${a}<sup>2</sup>`,s:`${a}의 제곱은?`}:Q3[7]()},
 ()=>{let a,b;do{a=rI(13,69);b=rI(12,39)}while(a%10<2||b%10<2||a==b);return same(times(a,b))}];Q3.push(mix(Q3,2,8));
const makeQ=()=>{const f=LV[G.lv].q[G.sg];let q,k=0;const key=q=>q.h||q.s;do q=f();while(k++<20&&G.last&&(key(G.last)==key(q)||G.last.c==q.c));return q};
// 보기: 정답이 크기순으로 처음·가운데·끝 어디에나 고르게 오도록 뽑음
const num=v=>typeof v=='number'?v:v.includes('/')?v.split('/')[0]/v.split('/')[1]:parseFloat(v);
const choice=(q,n)=>{const c=num(q.c),used=new Set([c.toFixed(6)]),W=[];for(const v of q.w.slice().sort(()=>Math.random()-.5)){const x=num(v),k=x.toFixed(6);if(used.has(k)||(!q.neg&&x<=0))continue;used.add(k);W.push(v)}
 const lo=W.filter(v=>num(v)<c),hi=W.filter(v=>num(v)>c),k=rI(0,n-1),s=[q.c,...lo.slice(0,k),...hi.slice(0,n-1-k)];
 for(const v of W)if(s.length<n&&!s.includes(v))s.push(v);let d=1;while(s.length<n){const v=typeof q.c=='number'?q.c+d:D1(Math.round(c*10)+d);d++;if(!s.includes(v))s.push(v)}return s.sort(()=>Math.random()-.5)};
// 문제 전체를 보여 줌: a 자리에 ? 나 정답이 들어감
const full=(q,a)=>q.eq?q.eq(a):`${q.h} = ${a}`;
const ansH=v=>String(v).includes('/')?FR(...v.split('/')):v<0?'−'+-v:v,ansS=v=>String(v).includes('/')?`${v.split('/')[1]}분의 ${v.split('/')[0]}`:v<0?nS(v):v;
// 계급마다 같은 이야기와 두목, 문제는 난이도(LV)마다 다름
const RANKS=[
 {n:'병졸',nm:'황건적의 난',boss:'황건 두목',line:'누런 두건을 쓴 도적 떼가 마을로 몰려와요! 궁수를 모아 마을을 지켜 주세요.',say:'이 마을은 우리 차지다!'},
 {n:'십인장',nm:'들판을 지켜라',boss:'황건 대두목',line:'더 많은 황건적이 들판을 넘어와요. 부하 열 명을 이끄는 십인장이 되어 보세요!',say:'이번엔 봐주지 않는다!'},
 {n:'백인장',nm:'노을 진 산길',boss:'흑산적 두목',line:'검은 두건을 쓴 산적들이 산길을 막았어요. 해가 지기 전에 뚫어야 해요!',say:'이 산은 내 것이다!'},
 {n:'천인장',nm:'단풍 골짜기',boss:'백파적 두목',line:'단풍 든 골짜기에 흰 두건 도적이 숨어 있어요.',say:'골짜기에서 나갈 수 없다!'},
 {n:'교위',nm:'안개 속의 습격',boss:'안개 장군',line:'짙은 안개 속에서 적이 불쑥 나타나요. 정신을 바짝 차리세요!',say:'안개 속에서 길을 잃어라!'},
 {n:'장군',nm:'눈 덮인 관문',boss:'서량 맹장',line:'추운 서쪽 땅에서 사나운 군대가 내려왔어요. 눈길을 지켜 주세요!',say:'눈밭에 묻어 주마!'},
 {n:'대장군',nm:'달밤의 기습',boss:'밤의 맹장',line:'달밤에 적이 몰래 쳐들어와요. 횃불을 밝히고 막아 내요!',say:'어둠은 나의 편이다!'},
 {n:'승상',nm:'붉은 단풍의 성',boss:'철갑 대장',line:'온몸에 쇠 갑옷을 두른 대장이 성을 지키고 있어요.',say:'내 갑옷은 뚫을 수 없다!'},
 {n:'왕',nm:'황금빛 들녘',boss:'황금 장군',line:'황금 갑옷의 장군이 들녘을 뒤덮었어요. 왕의 자리가 눈앞이에요!',say:'왕은 나 하나뿐이다!'},
 {n:'황제',nm:'붉은 폭풍의 결전',boss:'천하의 폭군',line:'하늘이 붉게 물들었어요. 마지막 싸움이에요. 천하를 구해 주세요!',say:'천하는 나의 것이다!'}];
RANKS.forEach((r,i)=>Object.assign(r,{v:1+i*.055,r0:8+i*.4,r1:18.5+i*.85,hp:.88,bhp:460+i*45,bw:1.45-i*.045,nq:8+(i/3|0),rew:3}));
/* ═════════ 네 난이도 ═════════  t 계급마다 문이 오는 시간(초, '천천히' 기준)  m 적의 수 배수  ap 화살이 더 꿰뚫는 적의 수 (둘 다 자동 대결로 맞춘 값)  k [문제, 보기] */
const LV=[
 {n:'새싹',ic:'🌱',c:'#2f9e4f',who:'유치원 ~ 초등 1학년',ex:'8 + 7',q:Q0,t:[12,11.6,11.2,10.8,10.4,9.6,9.6,9.2,8.8,8.4],m:[1.25,1.2,1.2,1.05,1,1.15,1.45,1.45,1.5,1.5],ap:[0,0,0,0,0.2,0,0,0,0,0],
  k:[['10까지 덧셈','4 + 5'],['10까지 뺄셈','9 − 4'],['10 만들기','7 + ? = 10'],['세 수 더하기','3 + 4 + 5'],['10이 넘는 덧셈','8 + 7'],['10이 넘는 뺄셈','15 − 8'],['몇십 덧셈·뺄셈','30 + 40'],['두 자리 + 한 자리','23 + 5'],['두 자리 − 한 자리','27 − 4'],['섞어 풀기','도전!']]},
 {n:'무사',ic:'⚔️',c:'#2673c9',who:'초등 2 ~ 4학년',ex:'46 + 27',q:Q1,t:[12,11.6,11.2,10.8,10,9.4,8.8,9.4,8.6,8],m:[1.3,1.1,1.1,1.15,1.05,1.2,1.45,1.5,1.5,1.5],ap:[0,0.4,0.3,0,0,0,0,0,0,0],
  k:[['두 자리 덧셈','34 + 25'],['두 자리 뺄셈','58 − 23'],['받아올림 덧셈','46 + 27'],['받아내림 뺄셈','52 − 27'],['구구단 2~5단','4 × 7'],['구구단 6~9단','8 × 7'],['나눗셈','56 ÷ 8'],['세 자리 덧셈·뺄셈','350 + 240'],['쉬운 분수·소수','0.4 + 0.5'],['섞어 풀기','도전!']]},
 {n:'용장',ic:'🐎',c:'#d9731a',who:'초등 5학년 ~ 중학생',ex:'−7 + 3',q:Q2,t:[13,12.6,12.2,11.8,13,11,10,9.6,9.2,9.6],m:[1,1,1.2,1.5,1,1.5,1.5,1.5,1.5,1.5],ap:[0.5,1.5,0,0,2.3,0,0,0,0,0],
  k:[['두 자리 × 한 자리','24 × 3'],['두 자리 나눗셈','84 ÷ 6'],['섞인 계산','5 + 3 × 4'],['소수 곱셈','0.6 × 7'],['분모가 다른 분수',FR(1,2)+' + '+FR(1,4)],['퍼센트','50의 20%'],['음수 덧셈·뺄셈','−7 + 3'],['음수 곱셈·나눗셈','−6 × 4'],['제곱·세제곱','7<sup>2</sup>'],['섞어 풀기','도전!']]},
 {n:'책사',ic:'🧠',c:'#8b3fc4',who:'어른의 암산 도전',ex:'43 × 27',q:Q3,t:[13,13,17,14,15,15,15,18,22,18],m:[1.15,1.35,1.3,1,1,1.08,1.5,1.5,1,1],ap:[0,0,0,1.2,1.7,0,0,0,1.9,0.5],
  k:[['두 자리 덧셈','47 + 86'],['세 자리 − 두 자리','132 − 58'],['세 자리 덧셈·뺄셈','368 + 475'],['두 자리 × 한 자리','37 × 6'],['세 자리 나눗셈','384 ÷ 8'],['퍼센트','240의 15%'],['25·15·11 곱하기','48 × 25'],['두 자리 제곱','35<sup>2</sup>'],['두 자리 × 두 자리','43 × 27'],['섞어 풀기','도전!']]}];
for(const l of LV)l.R=RANKS.map((r,i)=>({...r,d:l.k[i][0],e:l.k[i][1],t:l.t[i],m:l.m[i],ap:l.ap[i],
 // 문이 오래 걸리는 어려운 문제일수록 정답 하나에 궁수가 더 많이 옴
 rew:l.n=='새싹'||l.n=='무사'?3:Math.min(6,Math.round(3*(l.t[i]+3.6)/(14.6-i*.55)))}));
const planOf=r=>{const P=Array(r.nq).fill('a');P[2]='w';P[Math.min(r.nq-2,5)]='w';return P};
/* ── 풍경 바꾸기: 계절과 시간 ── */
const THEME=[{},{sky:[.92,1,1.06],leaf:[.95,1.08,.8],grass:[1.05,1.05,.8]},
 {sky:[1.25,.74,.56],mt:[1.15,.72,.62],fog:'#f0c09a',sun:'#ffc487',si:2.7,hs:'#ffdcc0',hg:'#8f7076',leaf:[1.2,.88,.62],bloom:[1.1,.9,.75],grass:[1.12,.92,.72],tb:'#3a3440',tb2:'#1d1a22',ct:[.80,.78,.86],b:{c:[.35,.32,.42],m:[.75,.75,.85],f:[.6,.6,.65]}},
 {fog:'#eadcb6',sky:[1.02,.98,.88],leaf:[3.3,.98,.45],bloom:[1.25,.78,.30],grass:[1.4,1,.55],petal:['#ff8a2a','#ffd257'],tb:'#f3efe4',tb2:'#c9c2b0',ct:[1.05,1,.95],b:{c:[1.25,1.9,1.9],m:[1.1,1.1,1.1],f:[1.9,1.8,1.7]}},
 {sky:[.80,.88,.86],mt:[.85,.95,.92],fog:'#c0d0c8',fn:12,ff:64,sun:'#eaf3ee',si:1.95,hs:'#e4f0ec',hg:'#87908a',leaf:[.80,.95,.90],bloom:[.9,.95,1],grass:[.88,.95,.9],tb:'#5f8f93',tb2:'#3a6468',ct:[.88,.95,.95],b:{c:[.35,1.5,1.6],m:[.95,1.05,1.05]}},
 {sky:[.96,1,1.08],mt:[1.25,1.2,1.25],fog:'#dde7ef',sun:'#fdf8ff',si:2.35,hs:'#f2f7ff',hg:'#98a3b5',leaf:[5.6,2.3,11],pine:[2.6,1.5,3],bloom:[1.05,1.6,1.4],grass:[2.3,1.5,4.6],road:[.93,1,1.14],petal:['#ffffff','#e8f3ff'],tb:'#7c8fb5',tb2:'#4d5d82',ct:[.90,.92,1.1],b:{c:[.55,1.2,3.2],m:[1.05,1.12,1.25],f:[2.3,2.4,2.6]}},
 {sky:[.13,.19,.40],mt:[.20,.28,.50],fog:'#33446c',sun:'#b9ccff',si:1.75,hs:'#7d95d8',hg:'#3d3c58',hi:1.25,leaf:[.55,.68,.95],bloom:[.72,.72,1.05],grass:[.55,.68,.95],road:[.72,.80,1.06],petal:['#cfe0ff','#8fb0ff'],tb:'#7a4bd0',tb2:'#4c2a92',ct:[.8,.8,1.05],b:{c:[.75,.6,3.4],m:[.8,.85,1.1],f:[.6,.6,.8]}},
 {sky:[1.04,.97,.92],fog:'#efdccb',leaf:[3.6,.50,.34],bloom:[1.1,.7,.6],grass:[1.12,.95,.7],petal:['#e23a24','#ff8a4a'],tb:'#9aa4ab',tb2:'#69737a',ct:[.86,.88,.92],b:{c:[.55,.9,1],m:[1.35,1.35,1.4],z:[.75,.85,1]}},
 {sky:[1.18,.92,.62],mt:[1.15,.92,.68],fog:'#f4d79e',sun:'#ffd894',si:2.8,hs:'#fff0cf',hg:'#a08560',leaf:[1.9,1.2,.42],bloom:[1.1,.85,.45],grass:[2,1.28,.42],petal:['#ffd24a','#fff0a8'],tb:'#e8b52c',tb2:'#a8741a',ct:[1.15,1.02,.72],b:{c:[1.5,3.2,.7],m:[1.7,1.35,.62],z:[1.35,1.2,.8]}},
 {sky:[.40,.24,.31],mt:[.34,.20,.27],fog:'#6a424c',sun:'#ffb08e',si:2.25,hs:'#d59aa4',hg:'#4a343e',hi:1.35,leaf:[.75,.50,.55],bloom:[.8,.45,.5],grass:[.85,.62,.62],road:[.92,.80,.80],petal:['#ff7a2a','#ffc04a'],tb:'#d8261c',tb2:'#7e100c',ct:[.72,.55,.55],b:{c:[1.5,.35,.35],m:[.45,.42,.48],z:[1.1,.55,.4],f:[.45,.35,.35]}}];
const WM={leaf:[],pine:[],bloom:[],grass:[],road:[],sky:[],mt:[]},TU={tb:{value:new T.Color('#f2bd22')},tb2:{value:new T.Color('#c98a10')}};
let themeN=-1;function theme(i){if(themeN==i)return;themeN=i;const h=THEME[i],o=[1,1,1];for(const k in WM)for(const m of WM[k])m.color.setRGB(...(h[k]||(k=='pine'&&h.leaf&&h.leaf[0]<2?h.leaf:o)));
 scene.fog.color.set(h.fog||'#d3e6da');scene.fog.near=h.fn||24;scene.fog.far=h.ff||92;sun.color.set(h.sun||'#fff6e2');sun.intensity=h.si||2.6;hemi.color.set(h.hs||'#ffffff');hemi.groundColor.set(h.hg||'#a08d70');hemi.intensity=h.hi||1.55;petals.material.uniforms.c1.value.copy(raw(h.petal?h.petal[0]:'#ff9ebd'));petals.material.uniforms.c2.value.copy(raw(h.petal?h.petal[1]:'#ffe6ed'));TU.tb.value.set(h.tb||'#f2bd22');TU.tb2.value.set(h.tb2||'#c98a10');
 for(const m of mist)m.material.color.set(h.fog||'#ffffff');const b=h.b||{};BU.c.value.setRGB(...(b.c||o));BU.m.value.setRGB(...(b.m||o));BU.z.value.setRGB(...(b.z||o));BU.f.value.setRGB(...(b.f||o));bossCape(i<2);const c=new T.Color();for(const k of['foe','fo2','foeL','fo2L'])for(let q=0;q<C[k].N;q++){const v=.86+NZ[q%997]*.22,t=h.ct||o;C[k].tint(q,c.setRGB(v*t[0],v*t[1],v*t[2]))}for(const k of['foe','fo2','foeL','fo2L'])C[k].m.instanceColor.needsUpdate=true}
