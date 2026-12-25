'use strict';
/* ═════════ 정답 문: 바퀴 달린 기와 누각 문 + 빛의 장막 ═════════ */
// 모서리는 각지게, 둥근 면은 매끈하게 이어 주는 모양 만들기. 부품 7번째 값은 움직이는 부위 번호
function sculpt(parts,o=.012,crease=.62){const p=[],nn=[],c=[],q=[],qn=[],pt=[],pq=[];for(const[s,col,pos=[0,0,0],rot=[0,0,0],sc=[1,1,1],ow=o,id=0]of parts){MM.compose(new T.Vector3(...pos),new T.Quaternion().setFromEuler(EU.set(...rot)),new T.Vector3(...sc));const flip=sc[0]*sc[1]*sc[2]<0,W=s.P.map(a=>V.set(...a).applyMatrix4(MM).toArray()),K=W.map(a=>a.map(v=>Math.round(v*3000)).join()),N={},C=new T.Color(col),F=[];
  for(const t0 of s.I){const t=flip?[t0[0],t0[2],t0[1]]:t0,[a,b,d]=t.map(i=>W[i]),e1=b.map((v,i)=>v-a[i]),e2=d.map((v,i)=>v-a[i]),n=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]],l=Math.hypot(...n);if(l<1e-9)continue;const u=n.map(x=>x/l);F.push([t,u]);for(const i of t)(N[K[i]]||(N[K[i]]=[])).push([u,l])}
  for(const[t,u]of F)for(const i of t){const L=N[K[i]],n=[0,0,0],h=[0,0,0],D=[];for(const[m,l]of L){const d=m[0]*u[0]+m[1]*u[1]+m[2]*u[2];if(d>crease)for(let k=0;k<3;k++)n[k]+=m[k]*l;if(!D.some(g=>g[0]*m[0]+g[1]*m[1]+g[2]*m[2]>.97)){D.push(m);for(let k=0;k<3;k++)h[k]+=m[k]}}const v=W[i],nl=Math.hypot(...n)||1;p.push(...v);nn.push(...n.map(x=>x/nl));c.push(C.r,C.g,C.b);pt.push(id);if(ow){const l=Math.hypot(...h)||1,k=ow*Math.min(1.6,D.length/l);q.push(...v.map((x,j)=>x+h[j]/l*k));pq.push(id)}}}
 const G=(a,n,c,t)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));if(n)g.setAttribute('normal',new T.Float32BufferAttribute(n,3));if(c)g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('pt',new T.Float32BufferAttribute(t,1));return g};return[G(p,nn,c,pt),G(q,null,null,pq)]}
const rimF=q=>{q.fragmentShader=q.fragmentShader.replace('#include <opaque_fragment>','float rm=smoothstep(.60,.70,1.-max(0.,dot(normal,normalize(vViewPosition))))*max(0.,normal.y*.55+.5);outgoingLight+=(diffuseColor.rgb*.55+.08)*rm;\n#include <opaque_fragment>')};
const smoothM=new T.MeshToonMaterial({vertexColors:true,gradientMap:grad});smoothM.onBeforeCompile=rimF;
const statue=(parts,o)=>{const[a,b]=sculpt(parts,o),g=new T.Group(),m=new T.Mesh(a,smoothM);m.castShadow=m.receiveShadow=true;g.add(m,new T.Mesh(b,OUT));return g};
let SEGN=12;const e12=(a,b=a,c=b,x=0,z=0)=>ell(a,b,c,x,z,SEGN);
const FRAME={};
for(const n of[2,3])for(const gold of[0,1,2]){const low=gold==2;const w=n==2?2.3:1.62,pit=w+.12,W=pit*n,P=[],R1=gold==1?'#a8481a':'#a92a1e',R2=gold==1?'#c9662a':'#c93a2a',B1=gold==1?'#8a5a12':'#1d6b63',B2=gold==1?'#e0a52a':'#2f9c86',GG='#f0bf4a';
 for(let i=0;i<=n;i++){const x=(i-n/2)*pit,r=.105;P.push([loft([[2.30,e12(r*.94)],[.42,e12(r)],[.34,e12(r*1.05)]]),R2,[x,0,0]],
   ...[[2.16,.16],[1.86,.03],[.62,.03],[.46,.10]].map(([y,h])=>[loft([[y+h/2,e12(r*1.13)],[y-h/2,e12(r*1.13)]]),GG,[x,0,0],,,.006]),[loft([[2.02,e12(r*1.08)],[1.92,e12(r*1.08)]]),B2,[x,0,0],,,0],
   // 북 모양 받침돌
   [loft([[.38,e12(.13)],[.33,e12(.19)],[.22,e12(.21)],[.12,e12(.19)],[.08,e12(.16)]]),'#d3c7b0',[x,.06,0]],
   // 처마 받침(공포)
   ...(low?[]:[0,1,2]).map(k=>[plate([[-.12-k*.07,.045],[.12+k*.07,.045],[.07+k*.07,-.045],[-.07-k*.07,-.045]],.16+k*.13,.008),k%2?B2:GG,[x,2.60+k*.085,0],,,.006]))}
 // 수레 바닥과 바퀴
 P.push([loft([[.13,oct(W/2+.20,.30,.30,0,0,.97)],[.03,oct(W/2+.20,.30,.30,0,0,.97)]]),'#7a4d2d',[0,.05,0]],[plate([[-W/2-.18,.03],[W/2+.18,.03],[W/2+.18,-.03],[-W/2-.18,-.03]],.64,.006),GG,[0,.20,0],,,.004]);
 for(const s of[-1,1])for(const z of[.24,-.24])P.push([loft([[.05,e12(.25)],[-.05,e12(.25)]]),'#5b3a25',[s*(W/2+.20),.25,z],[0,0,PI/2]],[loft([[.065,e12(.17)],[-.065,e12(.17)]]),'#9a6a3f',[s*(W/2+.20),.25,z],[0,0,PI/2],,0],[loft([[.08,e12(.07)],[-.08,e12(.05)]]),GG,[s*(W/2+.20),.25,z],[0,0,PI/2],,.005]);
 // 단청 들보
 P.push([plate([[-W/2-.16,.10],[W/2+.16,.10],[W/2+.16,-.10],[-W/2-.16,-.10]],.17,.01),B1,[0,2.42,0]]);const m=n*6;for(let i=0;i<m;i++){const x=(i+.5-m/2)*W/m;for(const z of[1])P.push([plate([[0,.072],[.085,0],[0,-.072],[-.085,0]],.20,.004),i%2?GG:R2,[x,2.42,0],,,0],[plate([[0,.034],[.04,0],[0,-.034],[-.04,0]],.214,.002),i%2?R1:'#fff1c9',[x,2.42,0],,,0])}
 // 문살 난간
 for(let i=0;i<n;i++){const x=(i+.5-n/2)*pit;P.push([plate([[-w/2+.06,.035],[w/2-.06,.035],[w/2-.06,-.035],[-w/2+.06,-.035]],.08,.006),GG,[x,2.19,0],,,.006]);for(const s of[-1,1])P.push([plate([[0,0],[.30,0],[.24,-.07],[.12,-.09],[.09,-.20],[0,-.26]].map(([a,b])=>[a*s,b]).sort((a,b)=>0),.07,.006),B2,[x-s*(w/2-.07),2.16,0],s<0?[0,0,0]:[0,0,0],,.006])}
 if(!low){const ro=roof(W+1.0,1.55,.62,{m:n*10,md:6,k:4,rw:W*.36,lift:.22,c1:gold==1?'#6b4a22':'#2e4d5a',c2:gold==1?'#8a6430':'#3f6875'});P.push(...at(ro,0,2.90,0).map(a=>(a[5]=a[5]===0?0:.014,a)));
 // 지붕 꼭대기 구슬
 P.push([loft([[.30,e12(.01)],[.22,e12(.075)],[.12,e12(.105)],[.03,e12(.075)],[0,e12(.11)]]),GG,[0,3.55,0]]);}else for(let i=0;i<=n;i++)P.push([loft([[.34,e12(.01)],[.24,e12(.07)],[.13,e12(.10)],[.03,e12(.06)],[0,e12(.12)]]),GG,[(i-n/2)*pit,2.62,0]]);
 // 등롱
 for(const s of[-1,1])P.push([loft([[.40,e12(.012)],[.18,e12(.012)]]),'#3a2a20',[s*(W/2+.36),2.46,.35],,,.004],[loft([[.17,e12(.07)],[.13,e12(.13)],[0,e12(.165)],[-.13,e12(.13)],[-.17,e12(.07)]]),'#ff5136',[s*(W/2+.36),2.46,.35]],...[.17,-.17].map(y=>[loft([[y+.022,e12(.08)],[y-.022,e12(.08)]]),GG,[s*(W/2+.36),2.46,.35],,,.004]),[loft([[-.19,e12(.022)],[-.42,e12(.04)]]),'#ffcf4a',[s*(W/2+.36),2.46,.35],,,.004]);
 FRAME[n+'_'+gold]=statue(P,.013)}
/* 빛의 장막 */
const veilG={2:new T.PlaneGeometry(2.3-.16,1.96),3:new T.PlaneGeometry(1.62-.16,1.96)};
const veilM=(gold,n)=>new T.ShaderMaterial({uniforms:{uT:U.t,on:{value:0},ok:{value:0},A:{value:(n==2?2.14:1.46)/1.96},c1:{value:new T.Color(gold?'#c46a00':'#0a49c9').convertLinearToSRGB()},c2:{value:new T.Color(gold?'#ffb320':'#2f9dff').convertLinearToSRGB()},c3:{value:new T.Color(gold?'#fff0a8':'#c4f1ff').convertLinearToSRGB()}},transparent:true,side:2,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform float uT,on,ok,A;uniform vec3 c1,c2,c3;varying vec2 u;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 p=(u-.5)*vec2(A,1.)*2.;float r=length(p),a=atan(p.y,p.x);
 float sw=n(vec2(a*1.6+r*3.-uT*.8,r*4.-uT*1.1))*.6+n(p*3.+vec2(uT*.3,-uT*.9))*.4;float band=smoothstep(.50,.54,sw)*.5+smoothstep(.66,.70,sw)*.5;
 vec3 k1=mix(c1,vec3(.02,.42,.12),ok),k2=mix(c2,vec3(.15,.82,.32),ok),k3=mix(c3,vec3(.82,1.,.75),ok);
 vec3 c=mix(k1,k2,.35+.45*u.y+band*.45);float al=.50+.22*band;
 // 가운데 둥근 문양
 float R0=min(A,1.)*.80;float ring=1.-smoothstep(.0,.018,abs(r-R0)-.012);float ring2=1.-smoothstep(.0,.012,abs(r-R0*.88)-.004);float tick=step(.55,fract((a+uT*.35)*5.0930))*(1.-smoothstep(.0,.01,abs(r-R0*1.10)-.022));
 float disc=1.-smoothstep(R0*.86,R0*.88,r);c=mix(c,k1*.55,disc*.55);al=mix(al,.72,disc);
 c=mix(c,k3,clamp(ring+ring2*.7+tick*.8,0.,1.));al=max(al,clamp(ring+ring2*.7+tick*.8,0.,1.)*.95);
 // 가장자리 빛과 떠오르는 빛가루
 vec2 e=min(u,1.-u)*vec2(A,1.);float ed=1.-smoothstep(0.,.07,min(e.x,e.y));c=mix(c,k3,ed*.85);al=max(al,ed*.9);
 vec2 g=vec2(u.x*9.*A,u.y*9.-uT*1.4),gi=floor(g),gf=fract(g)-.5;float s=h(gi);float sp=(1.-smoothstep(.05,.13,length(gf-vec2(s-.5,fract(s*7.)-.5)*.6)))*step(.80,s);c=mix(c,vec3(1.),sp);al=max(al,sp);
 c=mix(c*.82,c*1.18+.06,on);al=mix(al*.80,min(1.,al*1.18),on);gl_FragColor=vec4(c,al);}`});
GLYPH['.']=['M9 68h20v20h-20z',38];GLYPH['-']=['M7 45h32v15h-32z',46];
// 최근에 쓴 숫자 40개만 남기고 오래된 그림은 지움(메모리가 쌓이지 않게)
const numTex=new Map(),numT=n=>{let q=numTex.get(n);if(q)numTex.delete(n);else q=numDraw(n);numTex.set(n,q);if(numTex.size>40){const k=numTex.keys().next().value;numTex.get(k).dispose();numTex.delete(k)}return q},numDraw=n=>cvs(384,384,x=>{const line=(s,cy,big)=>{const W=[...s].reduce((a,c)=>a+GLYPH[c][1],0)/100,sz=Math.min(big,318/W),wd=W*sz,each=(f)=>{let X=192-wd/2;for(const c of s){const w=GLYPH[c][1]*sz/100;f(c,X+w/2);X+=w}},k=sz/290;x.lineJoin='round';x.save();if(s.length>3){x.translate(0,cy);x.scale(1,1.38);x.translate(0,-cy)} // 네 자리 수는 위아래로 늘여 멀리서도 보이게
  x.strokeStyle='rgba(10,8,20,.35)';each((c,X)=>gly(x,c,X,cy+14*k,sz,18+38*k));x.strokeStyle='#160f14';each((c,X)=>gly(x,c,X,cy+2,sz,14+30*k));x.strokeStyle='#f3b52e';each((c,X)=>gly(x,c,X,cy,sz,6+14*k));const g=x.createLinearGradient(0,cy-sz*.42,0,cy+sz*.42);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#fffbe6');g.addColorStop(1,'#ffe28a');x.fillStyle=g;each((c,X)=>gly(x,c,X,cy,sz));x.restore()};
 const s=String(n);if(s.includes('/')){const[a,b]=s.split('/');x.lineCap='round';for(const[c,w]of[['#160f14',40],['#f3b52e',22],['#ffffff',11]]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(84,192);x.lineTo(300,192);x.stroke()}line(a,98,168);line(b,286,168)}else line(s,192,290)});
// 현판: 무엇을 얻는지
const signT={},sign=(txt,gold)=>signT[txt]||(signT[txt]=cvs(512,160,(x,W,H)=>{x.fillStyle='#1a1012';x.beginPath();x.roundRect(4,4,W-8,H-8,26);x.fill();const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,gold?'#ffd75e':'#f6c64a');g.addColorStop(1,'#b9771a');x.fillStyle=g;x.beginPath();x.roundRect(12,12,W-24,H-24,20);x.fill();const k=x.createLinearGradient(0,20,0,H-20);k.addColorStop(0,gold?'#8f3b0c':'#154a8f');k.addColorStop(1,gold?'#5c2206':'#0b2a5c');x.fillStyle=k;x.beginPath();x.roundRect(26,26,W-52,H-52,12);x.fill();x.font='82px "Black Han Sans",Jua,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=12;x.strokeStyle='#160f14';x.strokeText(txt,W/2,H/2+6);x.fillStyle='#fff6d2';x.fillText(txt,W/2,H/2+6)}));
const signG=new T.PlaneGeometry(1.75,.547),glowT=cvs(128,128,(x)=>{const g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.4,'rgba(255,255,255,.4)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
const GATES={};
function gateSet(vals,gold,txt,low){const n=vals.length,w=n==2?2.3:1.62,pit=w+.12,key=n+'_'+(low?2:gold?1:0);let root=GATES[key];
 if(!root){root=GATES[key]=new T.Group();root.add(FRAME[key]);const sg=new T.Mesh(signG,new T.MeshBasicMaterial({map:sign(txt,gold),transparent:true,fog:false}));sg.position.set(0,low?2.62:2.98,low?.20:.86);sg.rotation.x=-.16;sg.renderOrder=5;root.add(sg);
  const L=vals.map((v,i)=>{const g=new T.Group(),pn=new T.Mesh(veilG[n],veilM(gold,n));pn.position.set(0,1.20,0);const gl=new T.Mesh(new T.PlaneGeometry(w,1.7).rotateX(-PI/2),new T.MeshBasicMaterial({map:glowT,color:gold?'#ffcf4a':'#6fc4ff',transparent:true,opacity:0,depthWrite:false,fog:false}));gl.position.set(0,.03,.75);const sp=new T.Sprite(new T.SpriteMaterial({map:numT(v),depthTest:false,fog:false}));sp.renderOrder=6;sp.position.set(0,1.22,.12);g.add(pn,gl,sp);g.position.x=(i-(n-1)/2)*pit;Object.assign(g,{pn,sp,gl,w});root.add(g);return g});root.userData={L,n,sg}}
 root.position.set(0,0,0);root.rotation.set(0,0,0);root.userData.sg.material.map=sign(txt,gold);root.userData.L.forEach((g,i)=>{g.v=vals[i];g.hl=0;g.visible=true;g.sp.material.map=numT(vals[i])});scene.add(root);return root}

/* ── 길가 화로: 청동 솥, 장작, 여러 갈래로 갈라지는 불길 ── */
{const BZ='#6f5a3a',BZ2='#8a7146',DK='#3a2e27',GD_='#d9a441',P=[];
 P.push([loft([[.13,oct(.36,.36,.36,0,0,.62)],[.10,oct(.40,.40,.40,0,0,.62)],[-.12,oct(.42,.42,.42,0,0,.62)]]),'#b5a994'],[loft([[.20,oct(.27,.27,.27,0,0,.62)],[.13,oct(.31,.31,.31,0,0,.62)]]),'#c7bca6']);
 // 굽은 세 다리
 for(const a of[.52,2.62,4.71]){const c=cos(a),n=sin(a),L=[[.20,.60,.062],[.275,.46,.058],[.235,.32,.044],[.265,.20,.056]];for(let k=0;k<3;k++){const[p,q]=[L[k],L[k+1]],A=[c*p[0],p[1],n*p[0]],B=[c*q[0],q[1],n*q[0]],d=new T.Vector3(B[0]-A[0],B[1]-A[1],B[2]-A[2]),l=d.length(),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),d.normalize()));P.push([loft([[.01,ell(p[2],p[2],p[2],0,0,8)],[-l-.01,ell(q[2],q[2],q[2],0,0,8)]]),k==1?BZ2:BZ,A,[e.x,e.y,e.z],,.007])}P.push([loft([[.05,ell(.03,.03,.03,0,0,8)],[0,ell(.055,.055,.055,0,0,8)],[-.05,ell(.03,.03,.03,0,0,8)]]),GD_,[c*.29,.47,n*.29],,,.005])}
 // 배가 부른 솥
 P.push([loft([[.98,e12(.335)],[.93,e12(.315)],[.84,e12(.345)],[.72,e12(.335)],[.60,e12(.255)],[.54,e12(.15)]]),BZ],[loft([[1.015,e12(.365)],[.965,e12(.375)]]),GD_,,,,.008],[loft([[.80,e12(.356)],[.755,e12(.352)]]),GD_,,,,.004],[loft([[.99,e12(.325)],[.985,e12(.325)]]),'#2a1b16',[0,.032,0],,,0]);
 for(let k=0;k<8;k++){const a=k*PI/4+.2;P.push([plate([[0,.045],[.042,0],[0,-.045],[-.042,0]],.02,.006),k%2?GD_:BZ2,[sin(a)*.348,.878,cos(a)*.348],[0,a,0],,.004])}
 for(const s of[-1,1])for(let k=0;k<8;k++){const a=k/8*2*PI,b=(k+1)/8*2*PI,f=t=>[s*(.395+.02*cos(t)),.80+sin(t)*.075,cos(t)*.075],A=f(a),B=f(b),d=new T.Vector3(B[0]-A[0],B[1]-A[1],B[2]-A[2]),l=d.length(),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),d.normalize()));P.push([loft([[.005,ell(.016,.016,.016,0,0,6)],[-l-.005,ell(.016,.016,.016,0,0,6)]]),GD_,A,[e.x,e.y,e.z],,.005])}
 // 장작과 숯불
 for(let k=0;k<5;k++){const a=k*1.2566+.3;P.push([loft([[.24,ell(.040,.040,.040,0,0,7)],[-.20,ell(.046,.046,.046,0,0,7)]]),k%2?'#5a3a28':'#46291d',[sin(a)*.12,1.055,cos(a)*.12],[-cos(a)*.95,0,sin(a)*.95],,.007],[loft([[.250,ell(.034,.034,.034,0,0,7)],[.235,ell(.034,.034,.034,0,0,7)]]),'#ff9a35',[sin(a)*.12,1.055,cos(a)*.12],[-cos(a)*.95,0,sin(a)*.95],,0])}
 for(let k=0;k<9;k++){const a=k*2.4,r=.07+.20*(k/9);P.push([loft([[.045,oct(.03,.03)],[0,oct(.055,.05)],[-.04,oct(.03,.03)]]),['#ff7a22','#ffb443','#c93a14'][k%3],[sin(a)*r,1.03,cos(a)*r],[k,k*2,0],,0])}
 const BL=side(8,-4,-50,(s,z)=>[s*3.80,z,1,s*.2]);put(statue(P,.012),BL);
 const top=1.02,mk=(w,h,y,fs,add)=>{const g=new T.PlaneGeometry(w,h).translate(0,y,0),m=new T.ShaderMaterial({uniforms:{uT:U.t},transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,vertexShader:'varying vec2 u;varying float s;void main(){u=uv;s=instanceMatrix[3].z*1.7+instanceMatrix[3].x;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,position.y,0.,1.);p.x+=position.x;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float uT;varying vec2 u;varying float s;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}'+fs}),q=new T.InstancedMesh(g,m,BL.length);BL.forEach(([x,z],i)=>q.setMatrixAt(i,MM.makeTranslation(x,top+hill(x,z),z)));q.frustumCulled=false;scene.add(q);return q};
 // 은은한 불빛
 mk(2.3,2.3,.30,'void main(){float r=length(u-.5)*2.,f=.88+.12*n(vec2(uT*6.,s));float a=pow(max(0.,1.-r),2.2)*.42*f;gl_FragColor=vec4(vec3(1.,.55,.18)*a,1.);}',true).renderOrder=1;
 // 불길
 mk(1.12,1.10,.46,`void main(){float t=uT*1.15+s*3.,y=u.y,x=(u.x-.5)*2.;x+=(n(vec2(s,y*2.0-t*1.7))-.5)*.75*y+(n(vec2(s+5.,y*4.6-t*3.1))-.5)*.30*y;
 float w=.62*pow(max(0.,1.-y),.50)*smoothstep(-.10,.16,y)+.0001;float lick=n(vec2(x*3.4+s,y*2.6-t*2.5))*.72+n(vec2(x*7.5,y*5.2-t*4.2))*.28;float v=1.-abs(x)/w-lick*(.12+1.05*y);float sx=abs(x)-.34-.06*sin(t*2.+s),sh=.42+.16*n(vec2(t*1.3,s+sign(x)*4.));v=max(v,1.-abs(sx)/(.20*max(.001,1.-y/sh))-lick*.35-step(sh,y)*9.);
 float aa=.05,a=smoothstep(0.,aa,v)*smoothstep(0.,.05,y);vec3 c=vec3(.86,.20,.05);c=mix(c,vec3(1.,.46,.08),smoothstep(.10,.10+aa*2.,v));c=mix(c,vec3(1.,.74,.20),smoothstep(.30,.30+aa*2.,v));c=mix(c,vec3(1.,.95,.62),smoothstep(.52,.52+aa*2.,v));a*=mix(.80,1.,smoothstep(.05,.3,v));
 // 불티
 vec2 q=vec2(u.x*7.,u.y*7.-uT*1.6),i=floor(q),f=fract(q)-.5;float k=h(i+s);vec2 o=vec2(sin(uT*3.+k*20.)*.2,k-.5)*.6;float e=(1.-smoothstep(.05,.11,length(f-o)))*step(.80,k)*(1.-u.y)*smoothstep(.35,.55,u.y)*step(abs(u.x-.5),.34);c=mix(c,vec3(1.,.72,.25),step(a,e));a=max(a,e);if(a<.02)discard;gl_FragColor=vec4(c,a);}`).renderOrder=2}
