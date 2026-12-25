'use strict';
/* ═════════ 10단계: 문제, 빠르기, 적의 수, 두목, 풍경 ═════════
   t 문이 오는 시간(초, '천천히' 기준)  v 적 빠르기  r0→r1 1초에 오는 적의 수(처음→끝)  hp 적 체력 배수
   bhp 두목 체력  bw 두목이 내려치기까지 시간  nq 문제 수  rew 정답마다 늘어나는 궁수 */
const FR=(a,b)=>`<span class="fr"><i>${a}</i><i>${b}</i></span>`,josa=n=>[2,4,5,9].includes(Math.abs(n)%10)?'는':'은',rI=(a,b)=>Math.floor(a+Math.random()*(b-a+1)),pick=a=>a[rI(0,a.length-1)];
const plus=(a,b)=>({h:`${a} + ${b}`,s:`${a} 더하기 ${b}${josa(b)}?`,c:a+b,w:[a+b-1,a+b+1,a+b+2,a+b-2,...(a+b>20?[a+b+10,a+b-10]:[])]}),minus=(a,b)=>({h:`${a} − ${b}`,s:`${a} 빼기 ${b}${josa(b)}?`,c:a-b,w:[a-b+1,a-b-1,a-b+2,a-b-2,...(a>20?[a-b+10,a-b-10]:[])]}),times=(a,b)=>({h:`${a} × ${b}`,s:`${a} 곱하기 ${b}${josa(b)}?`,c:a*b,w:[a*(b+1),a*(b-1),(a+1)*b,(a-1)*b,a*b+1,a*b-2]}),divide=(c,a)=>({h:`${c*a} ÷ ${a}`,s:`${c*a} 나누기 ${a}${josa(a)}?`,c,w:[c+1,c-1,c+2,c-2]});
const D1=n=>String(Math.round(n)/10),QF=[
 ()=>{const c=rI(2,5);return plus(...(a=>[a,c-a])(rI(1,c-1)))},
 ()=>{const c=rI(6,10);return plus(...(a=>[a,c-a])(rI(1,c-1)))},
 ()=>{const a=rI(4,10);return minus(a,rI(1,a-1))},
 ()=>{if(Math.random()<.5){const a=rI(3,9);return plus(a,rI(11-a,9))}const c=rI(2,9),b=rI(11-c,9);return minus(b+c,b)},
 ()=>{if(Math.random()<.5){const a=rI(12,68);return plus(a,rI(6,99-a>40?40:99-a))}const a=rI(25,95);return minus(a,rI(6,a-11))},
 ()=>times(rI(2,5),rI(2,9)),
 ()=>times(Math.random()<.7?rI(6,9):rI(2,5),rI(3,9)),
 ()=>divide(rI(2,9),rI(2,9)),
 ()=>{const k=Math.random();if(k<.36){const a=rI(1,9),b=rI(1,9),m=Math.random()<.4&&a>b;const c=m?a-b:a+b;return{h:`${D1(a)} ${m?'−':'+'} ${D1(b)}`,s:`${D1(a)} ${m?'빼기':'더하기'} ${D1(b)}${josa(b)}?`,c:D1(c),w:[c+1,c-1,c+2,c+10,c-2].filter(v=>v>0).map(D1)}}
  if(k<.72){const d=pick([3,4,5,6,7,8,9]),c=rI(2,d-1),a=rI(1,c-1);return{h:`${FR(a,d)} + ${FR(c-a,d)}`,s:`${d}분의 ${a} 더하기 ${d}분의 ${c-a}${josa(c-a)}?`,c:`${c}/${d}`,w:[`${c}/${d*2}`,`${c+1}/${d}`,`${Math.max(1,c-1)}/${d}`,`${c}/${d+1}`]}}
  const d=pick([2,2,3,4,5]),c=rI(2,9);return{h:`${c*d}의 ${FR(1,d)}`,s:`${c*d}의 ${d}분의 1은?`,c,w:[c+1,c-1,c+2,c*d-d]}},
 ()=>{const k=Math.random();if(k<.45){const a=rI(2,10);return{h:`${a}<sup>2</sup>`,s:`${a}의 제곱은?`,c:a*a,w:[a*2,a*(a+1),a*(a-1),(a+1)**2]}}if(k<.70){const a=rI(2,5);return{h:`${a}<sup>3</sup>`,s:`${a}의 세제곱은?`,c:a**3,w:[a*3,a*a,a**3+a,a**3-a]}}return QF[rI(5,8)]()}];
const makeQ=()=>{let q,k=0;do q=QF[G.sg]();while(k++<20&&G.last&&(G.last.h==q.h||G.last.c==q.c));return q};
const choice=(q,n)=>{const s=[q.c],W=q.w.filter(v=>typeof v=='string'||v>0).sort(()=>Math.random()-.5);for(const v of W)if(s.length<n&&!s.includes(v))s.push(v);let k=1;while(s.length<n){const v=typeof q.c=='number'?q.c+k:D1(Math.round(parseFloat(q.c)*10)+k);k++;if(!s.includes(v))s.push(v)}return s.sort(()=>Math.random()-.5)};
const ansH=v=>String(v).includes('/')?FR(...v.split('/')):v,ansS=v=>String(v).includes('/')?`${v.split('/')[1]}분의 ${v.split('/')[0]}`:v;
const RANKS=[
 {n:'병졸',d:'5까지 덧셈',e:'2 + 3',lv:'유치원',nm:'황건적의 난',boss:'황건 두목',line:'누런 두건을 쓴 도적 떼가 마을로 몰려와요! 궁수를 모아 마을을 지켜 주세요.',say:'이 마을은 우리 차지다!'},
 {n:'십인장',d:'10까지 덧셈',e:'4 + 5',lv:'초등 1학년',nm:'들판을 지켜라',boss:'황건 대두목',line:'더 많은 황건적이 들판을 넘어와요. 부하 열 명을 이끄는 십인장이 되어 보세요!',say:'이번엔 봐주지 않는다!'},
 {n:'백인장',d:'10까지 뺄셈',e:'9 − 4',lv:'초등 1학년',nm:'노을 진 산길',boss:'흑산적 두목',line:'검은 두건을 쓴 산적들이 산길을 막았어요. 해가 지기 전에 뚫어야 해요!',say:'이 산은 내 것이다!'},
 {n:'천인장',d:'10이 넘는 덧셈·뺄셈',e:'8 + 7',lv:'초등 1학년',nm:'단풍 골짜기',boss:'백파적 두목',line:'단풍 든 골짜기에 흰 두건 도적이 숨어 있어요.',say:'골짜기에서 나갈 수 없다!'},
 {n:'교위',d:'두 자리 덧셈·뺄셈',e:'46 + 27',lv:'초등 2학년',nm:'안개 속의 습격',boss:'안개 장군',line:'짙은 안개 속에서 적이 불쑥 나타나요. 정신을 바짝 차리세요!',say:'안개 속에서 길을 잃어라!'},
 {n:'장군',d:'구구단 2·3·4·5단',e:'4 × 7',lv:'초등 2학년',nm:'눈 덮인 관문',boss:'서량 맹장',line:'추운 서쪽 땅에서 사나운 군대가 내려왔어요. 눈길을 지켜 주세요!',say:'눈밭에 묻어 주마!'},
 {n:'대장군',d:'구구단 전체',e:'8 × 7',lv:'초등 2학년',nm:'달밤의 기습',boss:'밤의 맹장',line:'달밤에 적이 몰래 쳐들어와요. 횃불을 밝히고 막아 내요!',say:'어둠은 나의 편이다!'},
 {n:'승상',d:'나눗셈',e:'56 ÷ 8',lv:'초등 3학년',nm:'붉은 단풍의 성',boss:'철갑 대장',line:'온몸에 쇠 갑옷을 두른 대장이 성을 지키고 있어요.',say:'내 갑옷은 뚫을 수 없다!'},
 {n:'왕',d:'쉬운 분수·소수',e:'0.4 + 0.5',lv:'초등 3~4학년',nm:'황금빛 들녘',boss:'황금 장군',line:'황금 갑옷의 장군이 들녘을 뒤덮었어요. 왕의 자리가 눈앞이에요!',say:'왕은 나 하나뿐이다!'},
 {n:'황제',d:'제곱·세제곱과 섞어 풀기',e:'7²',lv:'도전',nm:'붉은 폭풍의 결전',boss:'천하의 폭군',line:'하늘이 붉게 물들었어요. 마지막 싸움이에요. 천하를 구해 주세요!',say:'천하는 나의 것이다!'}];
RANKS.forEach((r,i)=>Object.assign(r,{t:11-i*.55,v:1+i*.055,r0:8+i*.4,r1:18.5+i*.85,hp:1,bhp:460+i*45,bw:1.45-i*.045,nq:8+(i/3|0),rew:3}));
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
