'use strict';
/* ═════════ 거대한 두목: 관절마다 따로 움직이는 몸, 짐승 갑옷, 큰 도끼 ═════════
   질감 번호 0 천 1 쇠 2 청동 3 가죽 4 살갗 5 털 6 뼈 7 빛나는 눈 */
const E20=(a,b=a,c=b,x=0,z=0)=>ell(a,b,c,x,z,20),e8_=(a,b=a,c=b,x=0,z=0)=>ell(a,b,c,x,z,8);
const xf=(ps,{p=[0,0,0],r=[0,0,0],s=1}={})=>{const M=new T.Matrix4().compose(new T.Vector3(...p),new T.Quaternion().setFromEuler(new T.Euler(...r)),new T.Vector3(...(s.length?s:[s,s,s])));return ps.map(([g,c,a=[0,0,0],b=[0,0,0],d=[1,1,1],o,m=0])=>{const N=new T.Matrix4().compose(new T.Vector3(...a),new T.Quaternion().setFromEuler(new T.Euler(...b)),new T.Vector3(...d)).premultiply(M),I=N.determinant()<0?g.I.map(t=>[t[0],t[2],t[1]]):g.I;return[{P:g.P.map(v=>V.set(...v).applyMatrix4(N).toArray()),I},c,[0,0,0],[0,0,0],[1,1,1],o,m]})};
const mt=(m,ps,o)=>ps.map(p=>[p[0],p[1],p[2]||[0,0,0],p[3]||[0,0,0],p[4]||[1,1,1],p[5]===undefined?o:p[5],m]);
const BU={fl:{value:0},rg:{value:0},c:{value:new T.Color(1,1,1)},m:{value:new T.Color(1,1,1)},z:{value:new T.Color(1,1,1)},f:{value:new T.Color(1,1,1)}};
const bossM=new T.MeshToonMaterial({vertexColors:true,gradientMap:grad});bossM.onBeforeCompile=q=>{q.uniforms.uFl=BU.fl;q.uniforms.uRg=BU.rg;q.uniforms.uT=U.t;q.uniforms.kC=BU.c;q.uniforms.kM=BU.m;q.uniforms.kZ=BU.z;q.uniforms.kF=BU.f;
 q.vertexShader='attribute float pt;varying float vMt;varying vec3 vO;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMt=pt;vO=position;');
 q.fragmentShader='uniform vec3 kC,kM,kZ,kF;uniform float uFl,uRg,uT;varying float vMt;varying vec3 vO;\n'+NOISE+`float n3(vec3 p){return (n(p.xy)+n(p.yz+7.)+n(p.zx+3.))/3.;}\n`+q.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 int k=int(vMt+.5);if(k==0)diffuseColor.rgb*=kC;else if(k==1)diffuseColor.rgb*=kM;else if(k==2)diffuseColor.rgb*=kZ;else if(k==5)diffuseColor.rgb*=kF;float g1=n3(vO*9.),g2=n3(vO*34.),g3=n3(vO*90.);
 if(k==0){diffuseColor.rgb*=.80+.34*g1+.16*(g2-.5);float w=sin(vO.y*420.)*sin((vO.x+vO.z)*420.);diffuseColor.rgb*=1.+.05*w;}
 else if(k==1){diffuseColor.rgb*=.74+.44*g1;float sc=smoothstep(.76,.80,n(vec2(vO.x*14.+vO.y*9.,vO.y*150.-vO.x*70.)));diffuseColor.rgb+=sc*.16;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.13,.07),smoothstep(.60,.78,n3(vO*17.+4.))*.42);}
 else if(k==2){diffuseColor.rgb*=.72+.50*g1;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.25,.20),smoothstep(.60,.80,n3(vO*21.+9.))*.38);}
 else if(k==3){diffuseColor.rgb*=.74+.34*g1+.26*g2;diffuseColor.rgb*=1.-.35*smoothstep(.64,.70,g3);}
 else if(k==4){diffuseColor.rgb*=.90+.18*g1;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.20,.12),smoothstep(.45,.75,n3(vO*6.+2.))*.30);}
 else if(k==5){float s=n(vec2((atan(vO.x,vO.z)*1.4+vO.x)*46.,vO.y*7.));diffuseColor.rgb*=.62+.66*s;}
 else if(k==6){diffuseColor.rgb*=.80+.30*n(vec2(vO.x*60.,vO.y*9.));}`)
 .replace('#include <opaque_fragment>',`vec3 vd=normalize(vViewPosition),nn=normalize(normal);vec3 hv=normalize(vd+normalize(vec3(-.45,.75,.35)));float nh=max(0.,dot(nn,hv));if(k==1||k==2)nh+=(n3(vO*13.)-.5)*.13;
 if(k==1||k==2){float b=smoothstep(.985,1.0,nh)*.55+smoothstep(.86,.90,nh)*.17;float e=smoothstep(.30,.34,abs(nn.y*.7+nn.x*.35))*(1.-smoothstep(.52,.56,abs(nn.y*.7+nn.x*.35)));outgoingLight+=(k==1?vec3(.92,.97,1.):vec3(1.,.82,.45))*(b+.10*e);}
 else if(k==4)outgoingLight+=vec3(1.,.72,.50)*smoothstep(.90,.94,nh)*.20;
 else if(k==3)outgoingLight+=vec3(1.,.85,.65)*smoothstep(.93,.96,nh)*.16;
 float rm=smoothstep(.58,.68,1.-max(0.,dot(nn,vd)))*max(0.,nn.y*.45+.55);outgoingLight+=(diffuseColor.rgb*.7+.10)*rm*mix(vec3(1.),vec3(2.2,.5,.2),uRg);
 if(k==7)outgoingLight=mix(vec3(1.,.62,.10),vec3(1.,.16,.05),uRg)*(1.15+.25*sin(uT*7.));
 outgoingLight=mix(outgoingLight,outgoingLight*.4+vec3(1.,.88,.62),uFl);
 #include <opaque_fragment>`)};
const BM=(parts,o=.012,crease=.55)=>{const[a,b]=sculpt(parts,o,crease),g=new T.Group(),m=new T.Mesh(a,bossM);m.castShadow=m.receiveShadow=true;const k=new T.Mesh(b,OUT);m.frustumCulled=k.frustumCulled=false;g.add(m,k);return g};
const path=(pts,c,ow=.006,n=10)=>pts.slice(1).map((p,i)=>{const a=pts[i],d=new T.Vector3(p[0]-a[0],p[1]-a[1],p[2]-a[2]),l=d.length(),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),d.normalize())),r0=a[3],r1=p[3];return[loft([[r0*.12,ell(r0,r0,r0,0,0,n)],[-l-r1*.12,ell(r1,r1,r1,0,0,n)]]),typeof c=='function'?c(i):c,a.slice(0,3),[e.x,e.y,e.z],,ow]});
/* 짐승 얼굴 장식 */
const beast=(c1='#8c6531',c2='#b98a45',c3='#5d3f20')=>[...mt(2,[[plate([[-.17,.09],[-.11,.15],[-.03,.12],[.03,.12],[.11,.15],[.17,.09],[.155,-.03],[.10,-.12],[0,-.17],[-.10,-.12],[-.155,-.03]].reverse(),.035,.014),c3,,,,.010],[plate([[-.13,.07],[-.09,.115],[.09,.115],[.13,.07],[.12,-.03],[.07,-.10],[0,-.13],[-.07,-.10],[-.12,-.03]].reverse(),.06,.014),c1,[0,0,.012],,,0],
  ...[-1,1].flatMap(s=>[[plate([[.012,.010],[.055,.045],[.145,.105],[.160,.075],[.075,.005],[.025,-.012]].map(([x,y])=>[x*s,y]),.055,.010),c2,[0,.012,.050],,,.007],[plate([[.055,-.03],[.115,-.01],[.125,-.05],[.075,-.095],[.05,-.07]].map(([x,y])=>[x*s,y]),.05,.012),c2,[0,0,.036],,,.006]]),
  [loft([[.055,e8_(.018,.012)],[.0,e8_(.028,.030)],[-.040,e8_(.044,.040)],[-.058,e8_(.030,.024)]]),c2,[0,.002,.055],,,.006],[plate([[-.085,-.062],[.085,-.062],[.060,-.098],[0,-.088],[-.060,-.098]].reverse(),.06,.008),c3,[0,0,.036],,,.005]]),
 ...mt(7,[-1,1].map(s=>[loft([[.016,e8_(.018,.010)],[-.012,e8_(.022,.012)]]),'#ff8a20',[s*.064,.012,.066],[0,0,s*.35],,0])),
 ...mt(6,[[-.062,.075],[-.026,.045],[.026,.045],[.062,.075]].map(([x,l])=>[loft([[0,e8_(.013)],[-l*.6,e8_(.009)],[-l,e8_(.002)]]),'#f2e6c8',[x,-.072,.070],[-.1,0,-x*1.5],,.004]))];
/* ── 관절 ── */
let bossCape;const boss=new T.Group();boss.visible=false;const BSC=2.55,bj={};const jnt=(n,par,x,y,z,parts,o)=>{const g=new T.Group();g.position.set(x,y,z);par.add(g);if(parts)g.add(BM(parts,o));bj[n]=g;return g};
{const SKN='#b8693f',SKN2='#c97a4c',STE='#7e8a92',STE2='#59646c',BRO='#a3762f',BRO2='#caa050',LEA='#4c2e1f',LEA2='#6d432b',ROB='#7a2317',ROB2='#9c3220',YEL='#dba21c',YEL2='#f2c235',FUR='#4a3223',FUR2='#7a5638',FUR3='#2f2018';
 const tuft=(n,r,rz,y,l,c,tilt,off=0)=>mt(5,Array.from({length:n},(_,i)=>{const a=(i+off)/n*2*PI,L=l*(.72+.55*rn());return[loft([[.03,e8_(.034,.022)],[-L*.30,e8_(.036,.024)],[-L*.68,e8_(.019,.013)],[-L,e8_(.002)]]),c[i%c.length],[sin(a)*r,y+.012*(i%3),cos(a)*rz],[-tilt*cos(a),0,tilt*sin(a)].map(v=>v),,.006]}));
 // 골반: 치마갑옷, 호랑이 가죽 띠
 const hips=jnt('hips',boss,0,1.02,0,[
  ...mt(0,[[loft([[.12,E20(.265,.215)],[-.05,E20(.315,.270)],[-.22,E20(.365,.325)],[-.36,E20(.385,.345)]]),ROB]]),
  ...mt(0,Array.from({length:16},(_,i)=>{const a=(i+.5)/16*2*PI;return[plate([[-.085,.05],[.085,.05],[.07,-.05-(i%3)*.035],[.015,-.10-(i%2)*.04],[-.03,-.05],[-.075,-.11+(i%4)*.02]].reverse(),.014,.004),i%2?ROB:ROB2,[sin(a)*.380,-.37,cos(a)*.342],[-.08*cos(a),a,0],,.007]})),
  // 쇠비늘 치마 네 폭
  ...[-1,1].flatMap(s=>[0,1,2,3,4].flatMap(r=>[-1,0,1].map(k=>[...[plate([[-.058,.0],[.058,.0],[.060,-.075],[0,-.094],[-.060,-.075]].reverse(),.018,.006),(r+k)%2?STE:STE2],[s*(.300+r*.020),.035-r*.072,k*.112],[0,s*PI/2,s*.20],,.006,1]))),
  ...[0,1,2,3].flatMap(r=>[-1.5,-.5,.5,1.5].map(k=>[plate([[-.052,0],[.052,0],[.054,-.075],[0,-.094],[-.054,-.075]].reverse(),.018,.006),(r+k+.5)%2?STE2:STE,[k*.106,.02-r*.074,.232+r*.026-Math.abs(k)*.018],[-.22,k*.20,0],,.006,1])),
  ...[0,1,2,3].flatMap(r=>[-1,0,1].map(k=>[plate([[-.062,0],[.062,0],[.064,-.075],[0,-.094],[-.064,-.075]].reverse(),.018,.006),(r+k)%2?STE2:STE,[k*.122,.02-r*.074,-.235-r*.026],[.22,PI+k*.2,0],,.006,1])),
  // 허리 가죽과 매듭
  ...tuft(18,.285,.240,.075,.17,[FUR2,'#c98a3a',FUR3],.22),
  ...mt(3,[[loft([[.175,E20(.285,.240)],[.06,E20(.298,.252)]]),LEA,,,,.010]]),...mt(2,[[loft([[.182,E20(.290,.245)],[.160,E20(.293,.248)]]),BRO2,,,,.005],[loft([[.075,E20(.301,.256)],[.052,E20(.303,.258)]]),BRO2,,,,.005]]),
  ...Array.from({length:10},(_,i)=>{const a=(i+1)/11*2*PI;return[loft([[.028,e8_(.006)],[.014,e8_(.022)],[0,e8_(.027)]]),BRO,[sin(a)*.292,.118,cos(a)*.247],[PI/2,0,-a].map((v,k)=>k==0?PI/2:k==2?-a:v),,.004,2]}),
  ...mt(2,[[loft([[.055,E20(.085)],[.040,E20(.125)],[0,E20(.140)]]),BRO,[0,.112,.255],[PI/2,0,0],,.008],[loft([[.075,E20(.060)],[.060,E20(.092)],[.04,E20(.098)]]),BRO2,[0,.112,.255],[PI/2,0,0],,.004]]),...mt(0,[[loft([[.105,e12(.018)],[.090,e12(.045)],[.06,e12(.052)]]),'#c02a1c',[0,.112,.255],[PI/2,0,0],,.004]]),...Array.from({length:8},(_,i)=>{const a=i*PI/4;return[loft([[.062,e8_(.005)],[.045,e8_(.014)],[.02,e8_(.017)]]),BRO,[sin(a)*.112,.112+cos(a)*.112,.255],[PI/2,0,0],,0,2]}),
  ...mt(0,[[plate([[-.05,0],[.05,0],[.075,-.30],[.055,-.54],[.01,-.47],[-.045,-.56],[-.07,-.30]].reverse(),.018,.005),YEL,[-.035,.02,.335],[-.16,0,.05],,.008],[plate([[-.04,0],[.04,0],[.06,-.26],[.02,-.42],[-.03,-.37],[-.055,-.26]].reverse(),.018,.005),YEL2,[.045,.02,.345],[-.16,0,-.07],,.008]])],.012);
 // 다리
 for(const s of[-1,1]){const n=s>0?'L':'R';const th=jnt('th'+n,hips,s*.155,-.03,0,[...mt(0,[[loft([[.05,E20(.150,.165)],[-.12,E20(.165,.180)],[-.30,E20(.140,.155)],[-.46,E20(.112,.120)]]),'#3c2a24']])]);
  const sh=jnt('sh'+n,th,0,-.46,0,[...mt(3,[[loft([[.03,E20(.112,.120)],[-.12,E20(.122,.118,.140)],[-.30,E20(.092,.096)],[-.42,E20(.080,.086)]]),LEA2]]),
   ...mt(1,[[loft([[.02,E20(.118,.140,-.01)],[-.10,E20(.132,.150,-.01)],[-.28,E20(.106,.122,-.01)],[-.36,E20(.098,.112,-.01)]]),STE,,,,.009],[plate([[0,.05],[.030,-.02],[.018,-.32],[0,-.36],[-.018,-.32],[-.030,-.02]].reverse(),.03,.012),'#a4b0b7',[0,0,.142],[.05,0,0],,.005]]),
   ...mt(2,[[loft([[-.335,E20(.104,.119,-.01)],[-.365,E20(.103,.118,-.01)]]),BRO2,,,,.005],[loft([[.030,E20(.122,.145,-.01)],[-.002,E20(.124,.147,-.01)]]),BRO2,,,,.005]]),...mt(2,[[loft([[.075,E20(.02)],[.055,E20(.070)],[0,E20(.098)]]),BRO,[0,.040,.110],[PI/2-.1,0,0],,.007],[loft([[.16,e8_(.003)],[.06,e8_(.026)]]),'#e6d6ae',[0,.045,.110],[PI/2-.1,0,0],,.005]]),
   ...tuft(12,.090,.095,-.36,.11,[FUR,FUR2,FUR3],.35),
   ...mt(3,[[loft([[-.38,E20(.088,.098)],[-.44,E20(.092,.120,.10,0,.01)],[-.49,E20(.098,.215,.105,0,.02)],[-.535,E20(.104,.245,.112,0,.02)]]),FUR3],[loft([[-.512,E20(.112,.256,.120,0,.02)],[-.545,E20(.112,.256,.120,0,.02)]]),'#1f1511',,,,.006]]),...mt(1,[[loft([[-.455,E20(.080,.17,-.12,0,.04)],[-.50,E20(.104,.232,-.12,0,.035)],[-.525,E20(.108,.252,-.12,0,.03)]]),STE2,,,,.007]])])}
 // 가슴
 const chest=jnt('chest',hips,0,.13,0,[
  ...mt(4,[[loft([[-.03,E20(.255,.205)],[.12,E20(.300,.225)],[.30,E20(.385,.255,.235)],[.42,E20(.395,.245,.240)],[.50,E20(.300,.185,.200)],[.56,E20(.150,.140)],[.64,E20(.125,.125)]]),SKN]]),
  ...mt(4,[...[-1,1].map(s=>[loft([[.10,E20(.05,.02)],[.055,E20(.135,.040)],[-.03,E20(.150,.050)],[-.09,E20(.10,.030)]]),SKN2,[s*.150,.375,.205],[-.12,s*.30,s*.10],,.006]),...[-1,1].flatMap(s=>[0,1].map(i=>[loft([[.035,e8_(.03,.01)],[0,e8_(.058,.024)],[-.035,e8_(.03,.01)]]),SKN2,[s*.062,.235-i*.085,.222-i*.008],[0,s*.18,0],,.004]))]),
  // 갑옷: 배와 옆구리를 감싸는 쇠비늘
  ...[0,1,2,3].map(i=>[loft([[.185-i*.055,E20(.330-i*.013,.262-i*.008)],[.120-i*.055,E20(.336-i*.013,.268-i*.008)]]),i%2?STE:STE2,,,,.006,1]),...[0,1,2,3].flatMap(i=>Array.from({length:18},(_,k)=>{const a=(k+(i%2)*.5)/18*2*PI;return[loft([[.014,e8_(.004)],[0,e8_(.012)]]),BRO2,[sin(a)*(.334-i*.013),.155-i*.055,cos(a)*(.266-i*.008)],[PI/2,0,-a],,0,2]})),
  ...mt(2,[[loft([[.205,E20(.332,.264)],[.178,E20(.337,.269)]]),BRO2,,,,.006]]),...xf(beast(),{p:[0,.255,.268],s:1.18,r:[-.10,0,0]}),
  ...mt(3,[-1,1].flatMap(s=>path([[s*.13,.33,.275,.028],[s*.24,.44,.245,.028],[s*.30,.53,.10,.028],[s*.30,.53,-.08,.028],[s*.18,.36,-.245,.028],[0,.20,-.275,.028]],LEA2,.006,8))),...mt(2,[-1,1].map(s=>[loft([[.02,e8_(.03)],[0,e8_(.045)]]),BRO2,[s*.235,.44,.268],[PI/2-.3,0,-s*.4],,.005])),
  // 등판
  ...mt(1,[0,1,2,3,4].flatMap(r=>[-1.5,-.5,.5,1.5].map(k=>[plate([[-.062,0],[.062,0],[.064,-.085],[0,-.104],[-.064,-.085]].reverse(),.02,.006),(r+k+.5)%2?STE2:STE,[k*.125,.50-r*.080,-.245-Math.abs(r-1.5)*-.004],[.05,PI+k*.12,0],,.006]))),
  // 털 목도리
  ...tuft(40,.315,.215,.545,.25,[FUR,FUR2,FUR3],.75),...tuft(32,.255,.180,.585,.21,[FUR2,FUR,'#8d6642'],.60,.5),...tuft(22,.180,.150,.615,.15,[FUR3,FUR2],.40,.2),
  // 송곳니 목걸이
  ...mt(6,Array.from({length:9},(_,i)=>{const a=(i-4)*.235;return[loft([[.01,e8_(.015)],[-.04,e8_(.012)],[-.085-.02*(i==4),e8_(.002)]]),'#f0e2c2',[sin(a)*.235,.455-cos(a)*.055,.225+cos(a)*.040],[-.25,0,-a*.4],,.004]}))]);
 // 머리
 jnt('head',chest,0,.655,.03,[
  ...mt(4,[[loft([[-.10,E20(.120,.115)],[.02,E20(.112,.105)]]),SKN,,,,0],[loft([[.285,E20(.080,.085,.10,0,-.01)],[.235,E20(.130,.128,.150,0,-.01)],[.15,E20(.143,.150,.160)],[.085,E20(.140,.150,.140)],[.02,E20(.122,.145,.08,0,.005)],[-.030,E20(.080,.120,.03,0,.02)]]),SKN],
   // 눈두덩, 광대, 코
   ...[-1,1].flatMap(s=>[[plate([[.008,-.010],[.105,.032],[.120,.012],[.105,-.012],[.030,-.034]].map(([x,y])=>[x*s,y]),.045,.012),SKN2,[0,.165,.132],[.10,s*.30,0],,.004],[loft([[.030,e8_(.03,.015)],[0,e8_(.045,.028)],[-.03,e8_(.025,.012)]]),SKN2,[s*.080,.085,.122],[0,s*.45,s*.3],,0],[loft([[.045,e8_(.012,.022)],[0,e8_(.022,.040)],[-.045,e8_(.010,.02)]]),SKN,[s*.150,.10,-.01],,,.005]]),
   [loft([[.055,e8_(.018,.012)],[0,e8_(.026,.035)],[-.032,e8_(.044,.040)],[-.048,e8_(.026,.02)]]),SKN2,[0,.105,.145],[-.10,0,0],,.004]]),
  ...mt(7,[-1,1].map(s=>[plate([[-.026,-.004],[.0,.010],[.028,.004],[.012,-.010]].map(([x,y])=>[x*s,y]),.012,.002),'#ffb340',[s*.056,.128,.146],[0,s*.30,s*.20],,0])),
  ...mt(0,[-1,1].map(s=>[plate([[-.040,-.012],[-.012,.016],[.036,.014],[.040,-.004],[.010,-.018]].map(([x,y])=>[x*s,y]),.010,.002),'#1a0c0a',[s*.056,.128,.141],[0,s*.30,s*.20],,0])),
  ...mt(5,[...[-1,1].flatMap(s=>[[plate([[0,-.010],[.050,.020],[.110,.052],[.100,.018],[.055,-.010],[.012,-.030]].map(([x,y])=>[x*s,y]),.03,.006),'#1c1210',[s*.004,.160,.158],[.05,s*.30,0],,.004],...path([[s*.012,.048,.170,.020],[s*.070,.030,.160,.020],[s*.115,-.045,.125,.013],[s*.130,-.13,.115,.003]],'#1c1210',.004,8)]),
   // 수염 다발
   ...Array.from({length:15},(_,i)=>{const a=(i-7)*.205,l=.30-.10*Math.abs(i-7)/7;return[loft([[.05,e8_(.026,.018)],[-l*.45,e8_(.032,.022)],[-l,e8_(.003)]]),i%2?'#1c1210':'#33211a',[sin(a)*.130,.005+Math.abs(i-7)*.009,.02+cos(a)*.115],[-.16*cos(a),0,-a*.16],,.005]}),...Array.from({length:7},(_,i)=>{const a=(i-3)*.24;return[loft([[.04,e8_(.026,.018)],[-.12,e8_(.030,.02)],[-.36+Math.abs(i-3)*.03,e8_(.003)]]),i%2?'#33211a':'#1c1210',[sin(a)*.085,-.02,.055+cos(a)*.09],[-.24,0,-a*.14],,.005]}),
   ...[-1,1].flatMap(s=>path([[s*.135,.20,-.02,.035],[s*.165,.06,-.04,.038],[s*.170,-.10,-.05,.024],[s*.150,-.24,-.03,.004]],'#1c1210',.005,8)),[loft([[.24,E20(.150,.02,.172,0,-.02)],[.02,E20(.155,-.02,.175,0,-.02)],[-.14,E20(.11,-.04,.15,0,-.03)]]),'#241713',,,,.006]]),
  ...mt(6,[[plate([[-.045,.006],[.045,.006],[.036,-.012],[-.036,-.012]].reverse(),.012,.002),'#efe0c0',[0,.024,.150],,,0]]),...mt(4,[[plate([[-.052,.012],[.052,.012],[.040,.000],[-.040,.000]].reverse(),.02,.004),'#7c2f20',[0,.030,.146],,,0]]),
  // 누런 두건 겹겹이
  ...mt(0,[[loft([[.335,E20(.05,.05,.06,0,-.02)],[.315,E20(.125,.130,.145,0,-.015)],[.265,E20(.163,.170,.184,0,-.012)],[.20,E20(.166,.174,.186,0,-.012)],[.182,E20(.158,.164,.176,0,-.012)]]),YEL],...[[.205,.06,.09],[.245,-.05,-.12],[.285,.08,.10]].map(([y,a,b],i)=>[loft([[.024,E20(.178-i*.010,.186-i*.010,.196-i*.010)],[-.024,E20(.178-i*.010,.186-i*.010,.196-i*.010)]]),i%2?YEL:YEL2,[0,y,-.012],[a,0,b],,.007])]),
  // 이마 쇠테와 뿔
  ...mt(2,[[loft([[.222,E20(.186,.196,.204,0,-.012)],[.176,E20(.188,.198,.206,0,-.012)]]),BRO,,,,.008]]),...xf(beast(),{p:[0,.225,.192],s:.62,r:[-.15,0,0]}),
  ...[-1,1].flatMap(s=>[...mt(2,[[loft([[.05,e12(.052)],[-.02,e12(.066)]]),BRO2,[s*.180,.235,.02],[0,0,-s*1.25],,.007]]),...mt(6,path([[s*.18,.24,.02,.056],[s*.27,.262,.03,.053],[s*.345,.315,.05,.046],[s*.385,.395,.075,.036],[s*.385,.480,.105,.023],[s*.350,.555,.135,.004]],i=>['#5b4a3a','#75614c','#97815f','#c4ad84','#efe0bb'][i],.007,12))]),
 ],.011);
 // 두건 끝자락
 jnt('tails',bj.head,0,.22,-.19,mt(0,[-1,1].map((s,i)=>[plate([[-.045,0],[.045,0],[.075,-.30],[.085,-.62],[.02,-.52],[-.05,-.66],[-.07,-.30]].reverse(),.016,.004),i?YEL:YEL2,[s*.05,0,0],[.35,0,s*.16],,.008])));
 // 팔
 for(const s of[-1,1]){const n=s>0?'L':'R';jnt('ua'+n,chest,s*.395,.445,0,[...mt(4,[[loft([[.06,E20(.090,.10)],[0,E20(.140,.145)],[-.10,E20(.148,.150)],[-.20,E20(.130,.145,.125)],[-.30,E20(.108,.115)],[-.38,E20(.095,.100)]]),SKN],[loft([[.07,e12(.03,.02)],[0,e12(.075,.040)],[-.08,e12(.03,.02)]]),SKN2,[0,-.20,.105],,,0]]),
   ...mt(3,[[loft([[-.235,E20(.137,.150,.133)],[-.275,E20(.130,.142,.127)]]),LEA,,,,.006]]),
   // 겹겹 어깨갑옷
   ...[0,1,2].map(i=>[loft([[.150-i*.075,E20(.075+i*.045,.115+i*.030,.115+i*.030,s*(-.03+i*.015))],[.090-i*.080,E20(.150+i*.018,.175+i*.012,.175+i*.012,s*(.012+i*.012))],[.040-i*.085,E20(.168+i*.014,.190+i*.010,.190+i*.010,s*(.02+i*.012))]]),i%2?STE2:STE,,,,.009,1]),...[0,1,2].map(i=>[loft([[.052-i*.085,E20(.171+i*.014,.193+i*.010,.193+i*.010,s*(.02+i*.012))],[.026-i*.085,E20(.172+i*.014,.194+i*.010,.194+i*.010,s*(.02+i*.012))]]),BRO2,,,,.005,2]),
   ...xf(beast(),{p:[s*.165,.045,.03],r:[-.25,s*1.15,0],s:1.02}),...mt(6,[0,1,2].map(i=>[loft([[.24-i*.03,e12(.003)],[.10,e12(.026)],[0,e12(.040)]]),i?'#d9c59b':'#efe0bb',[s*(-.01+i*.080),.145-i*.050,-.045],[-.25,0,-s*(.10+i*.42)],,.006]))]);
  jnt('fa'+n,chest,0,0,0,[...mt(4,[[loft([[.03,E20(.094,.10)],[-.08,E20(.112,.115)],[-.20,E20(.092,.095)],[-.33,E20(.066,.064)]]),SKN]]),...mt(1,[[loft([[-.075,E20(.124,.128)],[-.19,E20(.110,.112)],[-.305,E20(.088,.086)]]),STE,,,,.008]]),...mt(2,[[-.085,.129],[-.19,.116],[-.300,.092]].map(([y,r])=>[loft([[y+.014,E20(r)],[y-.014,E20(r)]]),BRO2,,,,.005])),...mt(6,[0,1,2].map(i=>[loft([[.085,e8_(.002)],[.03,e8_(.014)],[0,e8_(.022)]]),'#e6d6ae',[0,-.115-i*.075,-.112+i*.012],[-PI/2,0,0],,.005])),
   // 주먹: 자루(x축)를 감아쥔 손가락
   ...mt(4,[[loft([[-.32,e12(.062,.050)],[-.36,e12(.082,.058)],[-.40,e12(.080,.050)]]),SKN,[0,0,-.030]],...[0,1,2,3].flatMap(i=>{const X=(i-1.5)*.040;return path([[X,-.375,-.050,.024],[X,-.435,-.030,.024],[X,-.450,.020,.023],[X,-.415,.052,.021],[X,-.375,.045,.018]],i%2?SKN:SKN2,.004,8)}),...path([[s*.075,-.345,-.01,.026],[s*.072,-.360,.045,.025],[s*.030,-.385,.070,.021]],SKN2,.004,8)])])}
 /* 도끼: 벼린 날, 새김무늬, 짐승 머리 이음쇠 */
 const steelT=cvs(1024,512,(x,W,H)=>{const g=x.createLinearGradient(0,0,W,0);[[0,'#3a4046'],[.18,'#59636b'],[.50,'#7b868d'],[.70,'#69747b'],[.745,'#4d565c'],[.755,'#dfe7ea'],[.80,'#b7c2c8'],[.90,'#dbe4e8'],[1,'#ffffff']].forEach(a=>g.addColorStop(a[0],a[1]));x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<900;i++){x.strokeStyle=rn()<.5?'rgba(255,255,255,.10)':'rgba(20,24,30,.13)';x.lineWidth=R(.6,2);const a=R(0,W*.74),b=R(0,H),l=R(20,130);x.beginPath();x.moveTo(a,b);x.lineTo(a+l,b+R(-7,7));x.stroke()}for(let i=0;i<520;i++){const b=R(0,H);x.strokeStyle=rn()<.6?'rgba(255,255,255,.35)':'rgba(70,84,92,.28)';x.lineWidth=R(.8,2.2);x.beginPath();x.moveTo(R(W*.76,W*.88),b);x.lineTo(W,b+R(-5,5));x.stroke()}
  for(let i=0;i<60;i++){const a=R(0,W*.7),b=R(0,H),r=R(8,46),k=x.createRadialGradient(a,b,0,a,b,r);k.addColorStop(0,'rgba(86,44,22,.32)');k.addColorStop(1,'rgba(86,44,22,0)');x.fillStyle=k;x.fillRect(a-r,b-r,r*2,r*2)}
  // 금 상감 구름과 불꽃 무늬
  x.lineCap='round';for(const[c,w,o]of[['rgba(20,14,10,.75)',13,2],['#c9963c',7,0],['rgba(255,232,160,.75)',2.5,-2]]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.rect(150,34+o,560,H-68);x.stroke();for(const[X,Y,s,m]of[[300,150,1,1],[300,H-150,1,-1],[500,H/2,1.25,1],[600,110,.8,-1],[600,H-110,.8,1]]){x.beginPath();for(let k=0;k<=34;k++){const a=k*.30,r=62*s*(1-k/40);x.lineTo(X+cos(a)*r+o,Y+sin(a)*r*m+o)}x.stroke();x.beginPath();x.moveTo(X-62*s,Y);x.quadraticCurveTo(X-110*s,Y+20*m,X-150*s,Y-34*m);x.stroke()}}
  for(let i=0;i<16;i++){const b=R(10,H-10);x.fillStyle='rgba(40,48,54,.75)';x.beginPath();x.moveTo(W,b-R(4,9));x.lineTo(W-R(12,30),b);x.lineTo(W,b+R(4,9));x.fill()}});
 const wp=jnt('axe',chest,0,0,0);const NS_=16,NT=30,mkBlade=m=>{const P=[],UV=[],I=[],H=[],pt=(s,t,z)=>{const a=t*1.02,Eu=.13+.50*Math.pow(cos(a),.55)+.10*Math.pow(Math.abs(t),6),Ev=.63*sin(t*1.28)/sin(1.28),u=mixn(.045,Eu,s),v=mixn(.150*t,Ev,Math.pow(s,1.75)),nick=s>.97?.006*sin(t*37)+.004*sin(t*71):0,th=s<.76?mixn(.055,.030,s/.76):mixn(.030,.0015,(s-.76)/.24);return[m*(u-nick),v,z*th]};
  for(const z of[1,-1]){const b=P.length/3;for(let i=0;i<=NS_;i++)for(let j=0;j<=NT;j++){const s=i<NS_-4?i/(NS_-4)*.755:.755+(i-NS_+4)/4*.245,t=j/NT*2-1;P.push(...pt(s,t,z));UV.push(s,(t+1)/2)}for(let i=0;i<NS_;i++)for(let j=0;j<NT;j++){const a=b+i*(NT+1)+j,c=a+NT+1;(z*m>0)?I.push(a,c,a+1,a+1,c,c+1):I.push(a,a+1,c,a+1,c+1,c)}}
  // 위아래 옆면
  for(const j of[0,NT])for(let i=0;i<NS_;i++){const a=i*(NT+1)+j,b=a+NT+1,o=(NS_+1)*(NT+1);(j==0)==(m>0)?I.push(a,a+o,b,b,a+o,b+o):I.push(a,b,a+o,b,b+o,a+o)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.setIndex(I);g.computeVertexNormals();return g};
 const bm=new T.MeshToonMaterial({map:steelT,gradientMap:grad});bm.onBeforeCompile=q=>{q.uniforms.uFl=BU.fl;q.uniforms.uT=U.t;q.fragmentShader='uniform float uFl,uT;\n'+q.fragmentShader.replace('#include <opaque_fragment>',`vec3 vd=normalize(vViewPosition),nn=normalize(normal);float nh=max(0.,dot(nn,normalize(vd+normalize(vec3(-.45,.75,.35)))));outgoingLight+=vec3(.9,.96,1.)*(smoothstep(.955,.97,nh)*.65+smoothstep(.84,.88,nh)*.16);float sw=fract((vMapUv.y*1.2+vMapUv.x*.5)-uT*.22);outgoingLight+=vec3(1.)*smoothstep(.0,.02,sw)*(1.-smoothstep(.05,.07,sw))*.22;outgoingLight=mix(outgoingLight,outgoingLight*.4+vec3(1.,.88,.62),uFl*.6);\n#include <opaque_fragment>`)};
 const HD=1.12;for(const m of[1,-1]){const g=mkBlade(m),a=new T.Mesh(g,bm);a.castShadow=true;const h=g.clone(),p=h.attributes.position,nr=h.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+nr.getX(i)*.012+(Math.abs(p.getX(i))>.3?.010*m:0),p.getY(i)*1.022,p.getZ(i)+nr.getZ(i)*.012);const k=new T.Mesh(h,OUT);for(const q of[a,k]){q.position.y=HD;q.frustumCulled=false;wp.add(q)}}
 const ringAt=(y,r,h,c,m=2)=>[loft([[y+h/2,e12(r)],[y-h/2,e12(r)]]),c,,,,.005,m];
 wp.add(BM([...mt(3,[[loft([[1.30,e12(.034)],[-1.02,e12(.032)]]),'#3b2219']]),...Array.from({length:30},(_,i)=>[loft([[.018,e12(.041)],[-.018,e12(.043)]]),i%2?LEA2:'#5a3826',[0,-.42+i*.034,0],[.16,0,.10],,0,3]),
  ringAt(.64,.052,.06,BRO2),ringAt(-.45,.050,.05,BRO2),ringAt(-.72,.046,.04,BRO),ringAt(-.92,.050,.10,BRO2),ringAt(.80,.046,.03,BRO),
  ...mt(2,[[loft([[1.34,e12(.060)],[1.27,e12(.078,.085)],[1.12,e12(.086,.095)],[.97,e12(.078,.085)],[.88,e12(.050)]]),BRO,,,,.010],[loft([[1.30,e12(.083,.090)],[1.265,e12(.085,.092)]]),BRO2,,,,.005],[loft([[.975,e12(.085,.092)],[.94,e12(.080,.086)]]),BRO2,,,,.005]]),...xf(beast(),{p:[0,1.12,.085],s:.86}),...xf(beast(),{p:[0,1.12,-.085],r:[0,PI,0],s:.86}),
  // 창날 끝과 물미
  [plate([[0,.40],[.040,.22],[.052,.12],[.026,0],[-.026,0],[-.052,.12],[-.040,.22]].reverse(),.020,.014),'#aab6bd',[0,1.35,0],,,.009,1],[plate([[0,.37],[.008,.12],[0,.02],[-.008,.12]].reverse(),.050,.002),'#eef3f5',[0,1.35,0],,,0,1],[loft([[-1.0,e12(.040)],[-1.05,e12(.046)],[-1.22,e12(.003)]]),STE,,,,.008,1],
  // 붉은 술
  ...mt(5,Array.from({length:12},(_,i)=>{const a=i/12*2*PI;return[loft([[0,e8_(.014)],[-.12,e8_(.026,.022)],[-.30-.05*(i%3),e8_(.003)]]),i%2?'#c22a1e':'#8d1a14',[sin(a)*.045,.87,cos(a)*.045],[-.22*cos(a),0,.22*sin(a)],,.004]}))],.012));
 // 해진 망토
 const cw=(()=>{const g=new T.PlaneGeometry(1,1.45,14,18).translate(0,-.725,0),mkT=gl=>cvs(512,768,(x,W,H)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8f1f16');g.addColorStop(1,'#4c0f0d');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(W,0);x.lineTo(W,H*.80);for(let i=16;i>=0;i--)x.lineTo(W*i/16,H*(i%2?.99-rn()*.10:.80+rn()*.10));x.closePath();x.fill();x.save();x.clip();for(let i=0;i<260;i++){x.strokeStyle=rn()<.5?'rgba(0,0,0,.10)':'rgba(255,150,110,.08)';x.lineWidth=R(1,5);const a=R(0,W);x.beginPath();x.moveTo(a,0);x.lineTo(a+R(-30,30),H);x.stroke()}x.strokeStyle='#d8a02c';x.lineWidth=16;x.beginPath();x.moveTo(14,0);x.lineTo(14,H);x.moveTo(W-14,0);x.lineTo(W-14,H);x.stroke();x.globalAlpha=.9;x.fillStyle='#e3ab2c';if(gl)gly(x,'黃',W/2,H*.36,250);else{x.save();x.translate(W/2,H*.36);for(let i=0;i<8;i++){x.rotate(PI/4);x.beginPath();x.moveTo(-16,-52);x.quadraticCurveTo(-34,-92,6,-128);x.quadraticCurveTo(-4,-92,18,-52);x.fill()}x.beginPath();x.arc(0,0,44,0,7);x.fill();x.restore()}x.restore();x.globalCompositeOperation='destination-out';for(let i=0;i<9;i++){x.beginPath();x.ellipse(R(40,W-40),R(H*.55,H*.85),R(4,16),R(8,30),R(-.4,.4),0,7);x.fill()}});
  const T1_=mkT(1),T0_=mkT(0),m=new T.MeshToonMaterial({map:T1_,gradientMap:grad,side:2,alphaTest:.5});bossCape=y=>{m.map=y?T1_:T0_;m.color.copy(y?new T.Color(1,1,1):BU.c.value)};m.onBeforeCompile=q=>{q.uniforms.uT=U.t;q.uniforms.uRun=cw_.run;q.vertexShader='uniform float uT,uRun;\n'+q.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;float dv=-position.y/1.45,ph=position.x*3.;transformed.x*=.74+.62*dv;transformed.z+=-.10*dv-(.20+uRun*.75)*dv*dv+sin(uT*(2.4+uRun*4.)+ph-dv*4.)*(.05+uRun*.08)*dv+(position.x*position.x)*.35*(1.-dv);transformed.y+=uRun*.35*dv*dv;')};return new T.Mesh(g,m)});
 var cw_={run:{value:0}};const cape_=cw();cape_.position.set(0,.50,-.27);cape_.frustumCulled=false;cape_.castShadow=true;chest.add(cape_);
 boss.scale.setScalar(BSC);scene.add(boss)}
/* ── 자세 ── */
// th: 자루 기울기(0 위, 90도 앞), yw: 좌우로 돌림, ro: 날 방향, W: 오른손 위치(가슴 기준), gp: 왼손까지 거리
const BP={
 idle:{hy:-.10,hz:0,hb:0,ty:-.12,bend:.16,twist:.22,lT:-.42,lS:.55,rT:.12,rS:.42,zT:.20,hd:-.10,W:[-.44,.06,.30],th:.80,yw:-1.35,ro:1.25,gp:-.40},
 walk:{hy:-.05,hz:0,hb:0,ty:0,bend:.24,twist:0,lT:0,lS:.2,rT:0,rS:.2,zT:.10,hd:-.18,W:[-.44,.10,.28],th:.72,yw:-1.30,ro:1.3,gp:-.40},
 roar:{hy:-.04,hz:0,hb:-.06,ty:0,bend:-.22,twist:0,lT:-.25,lS:.30,rT:.12,rS:.20,zT:.26,hd:-.35,W:[-.30,.62,.24],th:.10,yw:0,ro:1.57,gp:.40},
 up:{hy:-.02,hz:-.10,hb:-.10,ty:0,bend:-.30,twist:-.10,lT:-.50,lS:.42,rT:.20,rS:.20,zT:.16,hd:.10,W:[-.10,.80,.16],th:-.75,yw:0,ro:0,gp:-.36},
 down:{hy:-.30,hz:.25,hb:.28,ty:0,bend:.62,twist:.05,lT:-1.12,lS:1.05,rT:.48,rS:.62,zT:.18,hd:-.42,W:[-.06,.10,.50],th:1.52,yw:0,ro:0,gp:-.36},
 wL:{hy:-.16,hz:-.05,hb:0,ty:-.55,bend:.20,twist:-.95,lT:-.55,lS:.62,rT:.30,rS:.50,zT:.24,hd:-.10,W:[-.30,.18,.34],th:1.42,yw:-1.05,ro:1.57,gp:-.38},
 wC:{hy:-.26,hz:.20,hb:.10,ty:0,bend:.42,twist:0,lT:-.95,lS:.95,rT:.42,rS:.55,zT:.24,hd:-.25,W:[-.04,.10,.48],th:1.62,yw:0,ro:1.57,gp:-.38},
 wR:{hy:-.24,hz:.18,hb:.05,ty:.45,bend:.34,twist:1.05,lT:-.85,lS:.85,rT:.42,rS:.55,zT:.26,hd:-.20,W:[.10,.12,.46],th:1.56,yw:.95,ro:1.57,gp:-.38},
 hurt:{hy:-.12,hz:-.10,hb:-.05,ty:.1,bend:-.12,twist:.35,lT:-.35,lS:.55,rT:.10,rS:.45,zT:.22,hd:.25,W:[-.42,.12,.30],th:.70,yw:-1.3,ro:1.3,gp:-.40},
 kneel:{hy:-.50,hz:0,hb:.10,ty:0,bend:.50,twist:0,lT:-1.35,lS:1.45,rT:.10,rS:1.55,zT:.14,hd:.45,W:[-.30,.02,.42],th:.20,yw:0,ro:1.57,gp:.40}};
const bPo=JSON.parse(JSON.stringify(BP.idle)),bPose=(n,k)=>{const P=BP[n];for(const q in P)if(q=='W')for(let i=0;i<3;i++)bPo.W[i]+=(P.W[i]-bPo.W[i])*k;else bPo[q]+=(P[q]-bPo[q])*k};
const bS=new T.Vector3(),bG=new T.Vector3(),bE=new T.Vector3(),bd=new T.Vector3(),bv=new T.Vector3(),bXx=new T.Vector3(),bz_=new T.Vector3(),bm4=new T.Matrix4();
function bArm(n,s,grip,axis){const ua=bj['ua'+n],fa=bj['fa'+n],L1=.38,L2=.385;bS.copy(ua.position);bd.subVectors(grip,bS);let d=bd.length();const D=Math.min(d,L1+L2-.012);bd.normalize();const a=Math.acos(clamp((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1));bv.set(s*.75,-.75,-.35);bv.addScaledVector(bd,-bv.dot(bd)).normalize();bE.copy(bS).addScaledVector(bd,cos(a)*L1).addScaledVector(bv,sin(a)*L1);
 const face=(g,from,to,ref)=>{bz_.subVectors(from,to).normalize();bXx.copy(ref).addScaledVector(bz_,-ref.dot(bz_)).normalize();const y=bz_.clone(),z=new T.Vector3().crossVectors(bXx,y);bm4.makeBasis(bXx,y,z);g.quaternion.setFromRotationMatrix(bm4)};
 face(ua,bS,bE,new T.Vector3(1,0,0).addScaledVector(bv,.0));fa.position.copy(bE);face(fa,bE,grip,axis)}
const bAx=new T.Vector3(),bEd=new T.Vector3(),bNm=new T.Vector3(),bG2=new T.Vector3(),bRf=new T.Vector3();
function bossPose(ph,run){const P=bPo,c=cos(ph),s=sin(ph),H=bj.hips;{const lx=P.lT+s*.72*run,rx=P.rT-s*.72*run,ls=P.lS+Math.max(0,-c)*run,rs=P.rS+Math.max(0,c)*run,q=cos(P.zT),f=(t,k)=>(.46*cos(t+P.hb)+.53*cos(t+k+P.hb))*q;H.position.set(0,.045+Math.max(f(lx,ls),f(rx,rs))+(P.kn||0),P.hz)}H.rotation.set(P.hb,P.ty+s*.14*run,s*.05*run);bj.chest.rotation.set(P.bend+sin(U.t.value*2.1)*.018*(1-run),P.twist-s*.22*run,0);bj.head.rotation.set(P.hd,-P.twist*.75-P.ty*.6,0);bj.tails.rotation.set(-.15-run*.9+sin(U.t.value*3)*.08,0,sin(U.t.value*2.2)*.08);
 bj.thL.rotation.set(P.lT+s*.72*run,0,P.zT);bj.thR.rotation.set(P.rT-s*.72*run,0,-P.zT);bj.shL.rotation.x=P.lS+Math.max(0,-c)*1.0*run;bj.shR.rotation.x=P.rS+Math.max(0,c)*1.0*run;
 // 자루 방향과 날 방향
 const a=P.th,b=P.yw;bAx.set(sin(a)*sin(b),cos(a),sin(a)*cos(b));bEd.set(cos(a)*sin(b),-sin(a),cos(a)*cos(b));bNm.crossVectors(bAx,bEd);bEd.applyAxisAngle(bAx,P.ro);bNm.crossVectors(bEd,bAx);bm4.makeBasis(bEd,bAx,bNm);const A=bj.axe;A.quaternion.setFromRotationMatrix(bm4);bG.set(...P.W);A.position.copy(bG).addScaledVector(bAx,.18);
 bG2.copy(bG).addScaledVector(bAx,P.gp);bRf.copy(bAx);if(bRf.x<0)bRf.negate();bArm('R',-1,bG,bRf);bArm('L',1,bG2,bRf);cw_.run.value=run}
