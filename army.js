'use strict';
/* ═════════ 병사들: 한 몸에 관절 번호를 새겨 그래픽 칩이 팔다리를 움직임 ═════════
   0 몸통 1·2 왼다리 3·4 오른다리 5 오른팔(무기) 6 왼팔 7 머리 8 옷자락 9 목도리·술
   궁수만: 5 오른 위팔 11 오른 아래팔 6 활 든 팔 12 활 13 시위 10 화살 */
const ANIM=`attribute float pt;attribute vec4 an;varying float vFl;varying vec3 vRaw;
vec3 aX(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
vec3 aY(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);}
void limb(inout vec3 p,inout vec3 n,vec3 o,float a){p=aX(p-o,a)+o;n=aX(n,a);}
vec3 rv(vec3 x,vec3 a,vec3 d){vec3 v=cross(a,d);float c=dot(a,d);return x*c+cross(v,x)+v*dot(v,x)/(1.02+c);}
/* 활쏘기 한 바퀴 q: 0 시위에 걸고 겨눔 → 1 끝까지 당김 → (놓음) 2 팔이 뒤로 튕김 → 3 등 뒤 화살통에서 화살을 뽑음 → 4 다시 시위에 검 */
void bowman(inout vec3 p,inout vec3 n,int k,float q){
 q=clamp(q,0.,3.999);float g=floor(q),t=q-g,e=g==1.?1.-pow(1.-t,4.):smoothstep(0.,1.,t);
 vec4 K=g==0.?vec4(1.-e,e,0.,0.):g==1.?vec4(0.,1.-e,e,0.):g==2.?vec4(0.,0.,1.-e,e):vec4(e,0.,0.,1.-e);
 float up=g==0.?sin(3.1416*min(1.,t*1.15)):0.;
 float tw=dot(K,vec4(.38,-.85,-.50,.25)),A=dot(K,vec4(.30,-.06,.16,.95))-.62*up,le=dot(K,vec4(.08,-.20,.10,.10));
 float at=g==0.?1.:g==3.?smoothstep(.75,1.,t):0.,b=g==0.?mix(.15,1.,e):.15*at;
 vec3 SL=vec3(.25,1.40,0.),SR=vec3(-.24,1.40,0.),sl=aY(SL,tw),sr=aY(SR,tw);
 vec3 gr=aX(vec3(.27,1.41,.60)-SL,A)+sl,nk=aX(vec3(.27,1.41,.53)-SL,A)+sl;
 vec3 h=K.x*(nk+vec3(-.02,0.,-.10))+K.y*vec3(-.07,1.52,.02)+K.z*(sr+vec3(-.46,.16,-.30))+K.w*vec3(-.24,1.84,-.24);h.y+=up*.20;
 vec3 v=h-sr;float L=clamp(length(v),.12,.655);v=normalize(v);h=sr+v*L;
 vec3 P=normalize(K.x*vec3(-1.,-.25,-.35)+K.y*vec3(-1.,.12,-.75)+K.z*vec3(-.4,.2,-1.)+K.w*vec3(-1.,.35,.2)+vec3(0.,.35,0.)*up),pp=normalize(P-v*dot(P,v)),el=sr+v*L*.5+pp*sqrt(max(0.,.109-L*L*.25));
 vec3 dn=vec3(0.,-1.,0.);
 if(k==5){vec3 d=normalize(el-sr);p=rv(p-SR,dn,d)+sr;n=rv(n,dn,d);}
 else if(k==14){vec3 d=normalize(mix(dn,normalize(el-sr),.5)+vec3(-.12,0.,0.));p=rv(p-SR,dn,d)+sr;n=rv(n,dn,d);}
 else if(k==11){vec3 d=normalize(h-el);p=rv(p-vec3(-.24,1.07,0.),dn,d)+el;n=rv(n,dn,d);}
 else if(k==6||k==12||k==13){float y=(p.y-1.41)/.74,w=1.-min(1.,abs(y));if(k!=6){p.z-=b*.20*y*y;p.y-=b*.10*y*abs(y);vec2 u=p.xy-vec2(.27,1.41);float ca=.88,sa=.475;p.xy=vec2(.27,1.41)+vec2(ca*u.x+sa*u.y,ca*u.y-sa*u.x);n.xy=vec2(ca*n.x+sa*n.y,ca*n.y-sa*n.x);}
  p=aX(p-SL,A)+sl;n=aX(n,A);if(k==13){p+=(h-nk)*w*at;if(g==1.)p+=vec3(1.,0.,.6)*sin(t*70.)*.07*w*(1.-t);}}
 else if(k==10){vec3 z=vec3(0.,0.,1.),d=normalize(gr-h);if(g==3.)d=normalize(mix(vec3(.45,-.8,.15),d,smoothstep(.15,.85,t)));float on=g==0.||g==3.?1.:0.;p=rv(p*on,z,d)+h;n=rv(n,z,d);}
 else{float a=k==7||(k==9&&p.y>1.62)?tw*.30:k==8?tw*.35:tw;p=aY(p,a);n=aY(n,a);}
 if(k!=8){vec3 o=vec3(0.,.95,0.);p=aX(p-o,le)+o;n=aX(n,le);}
}
void act(inout vec3 p,inout vec3 n,float mode){int k=int(pt+.5);float ph=an.x,r=an.y,q=an.z,s=sin(ph);vFl=an.w;
 if(k>=1&&k<=4){float d=k<=2?1.:-1.;if(mode>.5)limb(p,n,vec3(d*.11,.90,0.),(-.30*d+.02)*(1.-r));float sw=s*d,cb=cos(ph)*d;vec3 hip=vec3(d*.11,.90,0.);if(k==2||k==4)limb(p,n,vec3(d*.125,.49,.0),(.18+1.25*max(0.,-cb))*r);limb(p,n,hip,sw*.82*r-.12*r);}
 else{
  if(mode>.5)bowman(p,n,k,q);
  if(k==5&&mode<.5)limb(p,n,vec3(-.25,1.40,0.),-q*1.1+sin(ph)*.10*r);
  if(k==6&&mode<.5)limb(p,n,vec3(.25,1.40,0.),-s*.75*r);
  if(k==7){vec3 o=vec3(0.,1.50,0.);p=aX(p-o,-.16*r)+o;n=aX(n,-.16*r);p=aY(p,-s*.14*r);}
  if(k==8){float d=clamp((1.02-p.y)*2.2,0.,1.);float fw=max(0.,(p.x>0.?-s:s));p.z+=d*r*(p.z>0.?fw*.34-.03:-.12-.05*sin(ph*2.+p.x*7.));p.y+=d*r*(p.z>0.?fw*.10:0.);p.x*=1.+d*.05*sin(ph*2.);p.z+=d*.012*sin(uT*2.+p.x*6.+an.x);}
  if(k==9){float d=clamp((1.0-abs(p.y-1.0)),0.,1.);float e=clamp(-p.z*2.2-.25,0.,1.6);p.y+=e*(.10+.20*r)+sin(uT*7.+an.x+p.z*9.)*.045*e;p.x+=sin(uT*5.+an.x*1.3+p.z*7.)*.05*e;}
  if(k!=8){vec3 o=vec3(0.,.95,0.);p=aY(p,s*.16*r);n=aY(n,s*.16*r);p=aX(p-o,.20*r)+o;n=aX(n,.20*r);}}
 p.y+=abs(cos(ph))*.07*r-.03*r-(mode>.5?.035*(1.-r):0.);}
`;
const animate=(m,mode,kind)=>{m.onBeforeCompile=q=>{q.uniforms.uT=U.t;q.vertexShader='uniform float uT;\n'+ANIM+q.vertexShader;if(kind=='toon'){q.uniforms.tb=TU.tb;q.uniforms.tb2=TU.tb2;q.fragmentShader=q.fragmentShader.replace('#include <color_fragment>','#if defined(USE_COLOR)||defined(USE_INSTANCING_COLOR)\nvec3 vc=vRaw;if(vc.b<.05&&vc.r>.5&&vc.g>.2)diffuseColor.rgb=(vc.g>.4?tb:tb2);else diffuseColor.rgb*=vColor;\n#endif');q.vertexShader=q.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\nvRaw=color;');q.vertexShader=q.vertexShader.replace('#include <beginnormal_vertex>',`vec3 aP=position,objectNormal=normal;act(aP,objectNormal,${mode.toFixed(1)});`).replace('#include <begin_vertex>','vec3 transformed=aP;');q.fragmentShader='varying float vFl;varying vec3 vRaw;uniform vec3 tb,tb2;\n'+q.fragmentShader;rimF(q);q.fragmentShader=q.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,outgoingLight*.35+vec3(1.,.90,.66),clamp(vFl,0.,1.));\n#include <opaque_fragment>')}else q.vertexShader=q.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position,aN=vec3(0.,1.,0.);act(transformed,aN,${mode.toFixed(1)});`)};m.customProgramCacheKey=()=>'army'+kind+mode;return m};
function troopMesh(parts,n,{mode=0,o=.013,shadow=true}={}){const[a,b]=sculpt(parts,o),an=new T.InstancedBufferAttribute(new Float32Array(n*4),4);an.setUsage(T.DynamicDrawUsage);a.setAttribute('an',an);b.setAttribute('an',an);
 const m=new T.InstancedMesh(a,animate(new T.MeshToonMaterial({vertexColors:true,gradientMap:grad}),mode,'toon'),n),q=new T.InstancedMesh(b,animate(new T.MeshBasicMaterial({color:INK,side:T.BackSide}),mode,'ink'),n);q.instanceMatrix=m.instanceMatrix;m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.customDepthMaterial=animate(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}),mode,'dep');m.castShadow=shadow;m.receiveShadow=true;for(const k of[m,q]){k.frustumCulled=false;k.count=0;scene.add(k)}
 return{m,N:n,tint(i,c){m.setColorAt(i,c)},set(i,M,ph=0,r=0,act=0,fl=0){m.setMatrixAt(i,M);an.setXYZW(i,ph,r,act,fl)},set n(v){m.count=q.count=v;m.instanceMatrix.needsUpdate=true;an.needsUpdate=true}}}
function kit(){
/* ── 몸 부품 ── */
const prt=(k,ps)=>ps.map(p=>{const a=[p[0],p[1],p[2]||[0,0,0],p[3]||[0,0,0],p[4]||[1,1,1],p[5]===undefined?.013:p[5],k];return a});
const tube=(a,b,r0,r1,c,ow,n=10)=>{n=Math.min(n,SEGN);const d=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=d.length(),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0),d.normalize()));return[loft([[0,ell(r0,r0,r0,0,0,n)],[-l*.45,ell(mixn(r0,r1,.3)*1.04,mixn(r0,r1,.3)*1.04,mixn(r0,r1,.3)*1.04,0,0,n)],[-l,ell(r1,r1,r1,0,0,n)]]),c,a,[e.x,e.y,e.z],,ow]};
const fist=(p,c)=>[loft([[.055,e12(.03,.035)],[.03,e12(.046,.052)],[-.035,e12(.046,.05)],[-.055,e12(.03,.035)]]),c,p];
const skins=['#e0a075','#d08d62','#c47f56'];
function head(c,{beard,brow='#1d1416',hair='#241a1c',mean=0}={}){const f=(P)=>P;return[[loft([[1.57,e12(.070,.070)],[1.44,e12(.085,.085)]]),c,,,,0],
  [loft([[1.86,e12(.075,.080,.095,0,-.01)],[1.80,e12(.112,.118,.135,0,-.005)],[1.71,e12(.122,.132,.140)],[1.64,e12(.112,.130,.110,0,.005)],[1.575,e12(.080,.115,.060,0,.012)],[1.545,e12(.042,.085,.03,0,.02)]]),c],
  [loft([[1.84,e12(.120,.02,.145,0,-.02)],[1.70,e12(.135,.0,.155,0,-.02)],[1.60,e12(.105,-.02,.135,0,-.02)]]),hair,,,,.006],
  ...[-1,1].flatMap(s=>[[plate([[-.036,-.012],[.030,.006],[.034,.022],[-.034,.008]].map(([x,y])=>[x*s,y*(1+mean)]).sort(()=>0),.02,.002),brow,[s*.048,1.735,.118],[0,s*.35,s*mean*.25],,0],[loft([[.014,e12(.021,.012)],[-.014,e12(.021,.012)]]),'#fff8ea',[s*.047,1.703,.117],[0,s*.35,0],,0],[loft([[.013,e12(.010,.013)],[-.013,e12(.010,.013)]]),'#160f10',[s*.045,1.703,.120],[0,s*.35,0],,0],[loft([[.03,e12(.012,.022)],[-.03,e12(.010,.018)]]),c,[s*.128,1.69,-.005],,,.005]]),
  [plate([[-.018,-.028],[.018,-.028],[.009,.035],[-.009,.035]],.045,.006),c,[0,1.675,.135],[-.18,0,0],,0],[plate([[-.030,.004],[.030,.004],[.022,-.008],[-.022,-.008]],.02,.001),'#7a3427',[0,1.612,.124],,,0],
  ...(beard?[[loft([[1.625,e12(.098,.128,-.02,0,.012)],[1.575,e12(.088,.138,-.01,0,.012)],[1.51,e12(.052,.118,-.03,0,.03)],[1.43,e12(.012,.075,-.04,0,.03)]]),beard,,,,.006],[plate([[-.062,-.012],[0,.010],[.062,-.012],[.040,-.022],[0,-.006],[-.040,-.022]],.03,.004),beard,[0,1.632,.125],,,0]]:[])]}
const leg=(s,{c,c2=c,boot,wrap,toe=boot,guard})=>[...prt(s>0?1:3,[[loft([[.93,e12(.105,.118,.125,s*.10)],[.72,e12(.108,.118,.112,s*.118)],[.47,e12(.082,.090,.085,s*.125)]]),c]]),...prt(s>0?2:4,[[loft([[.52,e12(.082,.088,.090,s*.125,.004)],[.36,e12(.084,.082,.100,s*.127,-.008)],[.17,e12(.058,.062,.064,s*.13,-.002)]]),c2],...(wrap?[.33,.26,.19].map(y=>[loft([[y+.026,e12(.078,.080,.090,s*.128,-.006)],[y-.022,e12(.070,.074,.080,s*.129,-.004)]]),wrap,,,,.005]):[]),[loft([[wrap?.17:.36,e12(wrap?.064:.095,wrap?.068:.098,wrap?.07:.105,s*.129,-.004)],[.12,e12(.066,.075,.07,s*.13)],[.075,e12(.070,.150,.075,s*.132,.01)],[.0,e12(.074,.170,.080,s*.134,.012)]]),boot],[loft([[.022,e12(.079,.178,.085,s*.134,.012)],[-.004,e12(.079,.178,.085,s*.134,.012)]]),toe,,,,0],...(guard?[[loft([[.50,e12(.090,.116,-.02,s*.126)],[.34,e12(.103,.126,-.01,s*.128)],[.16,e12(.080,.100,-.01,s*.13)]]),guard,,,,.007],[loft([[.55,e12(.03,.03,.01,s*.126,.10)],[.50,e12(.060,.045,.01,s*.126,.085)],[.45,e12(.03,.03,.01,s*.126,.10)]]),'#e6b64c',,,,.006]]:[])])];
const lap=(c,w=.05)=>[[plate([[-.155,1.455],[-.155+w*1.5,1.47],[.10+w*.5,1.10],[.055,1.07]],.05,.006),c,[0,0,.150],[-.05,0,0],,.005],[plate([[.155,1.455],[.155-w*1.5,1.47],[.0,1.255],[.035,1.215]].reverse(),.04,.006),c,[0,0,.142],[-.05,0,0],,.004]];
// 비늘갑옷: 살짝 벌어진 띠를 층층이
const scales=(y0,y1,k,r,c,c2,x=0)=>Array.from({length:k},(_,i)=>{const h=(y0-y1)/k,y=y0-h*i,q=r(1-i/k),q2=r(1-(i+1)/k);return[[loft([[y,e12(q[0],q[1],q[2],x)],[y-h*1.02,e12(q2[0]+.016,q2[1]+.016,q2[2]+.016,x)]]),i%2?c:c2,,,,.005]]}).flat();
const plume=(y,z,c,c2,l=1)=>prt(9,[0,1,2].map(i=>[loft([[0,ell(.020,.020,.020,0,0,8)],[-.09*l,ell(.034,.032,.032,0,0,8)],[-.24*l,ell(.026,.024,.024,0,0,8)],[-.40*l,ell(.004,.004,.004,0,0,8)]]),i==1?c2:c,[(i-1)*.014,y,z],[.95-.14*Math.abs(i-1),0,(i-1)*.13],,.006]));
const scarf=(c,c2)=>[...prt(0,[[loft([[1.53,e12(.105,.115,.115,0,0)],[1.50,e12(.150,.155,.150)],[1.44,e12(.165,.170,.160)],[1.41,e12(.125,.13,.12)]]),c]]),...prt(9,[-1,1].map((s,i)=>[plate([[-.045,0],[.045,0],[.065,-.26],[.075,-.52],[.015,-.44],[-.055,-.54],[-.06,-.26]],.014,.004),i?c:c2,[s*.05,1.48,-.13],[1.25,0,s*.22],,.007]))];
/* ── 황건적 ── */
const YE='#f2bd22',YE2='#c98a10',COT='#c2873f',COT2='#99602a',LEA='#5d3b26',IRON='#aab4ba',IRON2='#828d95';
const rag=(c,c2)=>prt(8,[[loft([[1.03,e12(.178,.140)],[.90,e12(.225,.180)],[.74,e12(.262,.215)],[.62,e12(.285,.240)]]),c],...Array.from({length:10},(_,i)=>{const a=i/10*2*PI;return[plate([[-.085,.06],[.085,.06],[.06,-.03-(i%3)*.03],[0,-.07-(i%2)*.045],[-.06,-.02]],.014,.004),i%2?c:c2,[sin(a)*.278,.62,cos(a)*.234],[0,a,0],,.006]})]);
const turbn=(c,c2)=>[...prt(7,[[loft([[1.905,e12(.050,.055,.065,0,-.01)],[1.885,e12(.105,.112,.128,0,-.01)],[1.83,e12(.142,.152,.166,0,-.008)],[1.775,e12(.146,.160,.168,0,-.008)],[1.752,e12(.135,.148,.156,0,-.008)]]),c],[loft([[.030,e12(.156,.170,.176)],[-.030,e12(.156,.170,.176)]]),c2,[0,1.79,-.006],[.10,0,.07],,.005],[loft([[.022,e12(.153,.166,.172)],[-.022,e12(.153,.166,.172)]]),c,[0,1.835,-.006],[-.06,0,-.10],,.005],[loft([[.05,e12(.02,.02)],[0,e12(.045,.04)],[-.05,e12(.02,.02)]]),c2,[.05,1.80,-.175],,,.006]]),...prt(9,[-1,1].map((s,i)=>[plate([[-.028,0],[.028,0],[.052,-.24],[.045,-.44],[0,-.36],[-.045,-.46],[-.045,-.22]],.012,.004),i?c:c2,[.05+s*.02,1.80,-.18],[1.0,0,s*.25],,.006]))];
const strap=(c,w=.024,k=1)=>{const f=[[-.235,1.45,.02],[-.17,1.43,.165],[-.06,1.32,.205*k],[.07,1.20,.200*k],[.17,1.10,.140],[.215,1.06,.0]],b=[[-.235,1.45,.02],[-.17,1.43,-.150],[-.06,1.32,-.195*k],[.07,1.20,-.190*k],[.17,1.10,-.130],[.215,1.06,.0]];return[f,b].flatMap(P=>P.slice(1).map((p,i)=>tube(P[i],p,w,w,c,.005,6)))};
const foeBody=(c,c2,v)=>[...prt(0,[[loft([[1.52,e12(.105,.10)],[1.475,e12(.205,.125)],[1.42,e12(.262,.150)],[1.30,e12(.250,.170,.155)],[1.14,e12(.205,.148)],[1.0,e12(.185,.145)]]),c2],...lap('#ead9b4',.035),...strap(LEA,.026,.93),[loft([[1.065,e12(.205,.165)],[.985,e12(.210,.170)]]),v||YE,,,,.007],[loft([[.045,e12(.03,.03)],[0,e12(.055,.05)],[-.045,e12(.03,.03)]]),YE2,[.06,1.025,.170],,,.006]]),...prt(8,[[plate([[-.030,0],[.030,0],[.045,-.30],[0,-.24],[-.035,-.31]],.012,.004),v||YE,[.075,1.02,.180],[-.10,0,.08],,.006],[plate([[-.026,0],[.026,0],[.040,-.22],[0,-.18],[-.03,-.23]],.012,.004),YE2,[.045,1.02,.185],[-.10,0,-.12],,.006]])];
const pads=(c,s)=>prt(s>0?6:5,[[loft([[1.50,e12(.050,.075,.075,s*.215)],[1.465,e12(.095,.110,.110,s*.265)],[1.40,e12(.112,.122,.122,s*.290)],[1.35,e12(.108,.118,.118,s*.300)]]),c,,,,.008],[loft([[1.362,e12(.114,.124,.124,s*.300)],[1.340,e12(.113,.123,.123,s*.302)]]),'#c9a24a',,,,.004]]);
const wraps=(a,b,c)=>[.35,.55,.75].map(t=>{const p=a.map((v,i)=>mixn(v,b[i],t)),q=a.map((v,i)=>mixn(v,b[i],t+.13));return tube(p,q,.054,.052,c,.004)});
const spearW=(o,dir,l0,l1,tip,c=IRON)=>{const d=new T.Vector3(...dir).normalize(),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d)),r=[e.x,e.y,e.z],P=t=>o.map((v,i)=>v+d.getComponent(i)*t);return[[loft([[l1,e12(.016)],[-l0,e12(.018)]]),'#7a4a2a',o,r,,.008],[plate([[0,.34],[.050,.12],[.056,.05],[.018,0],[-.018,0],[-.056,.05],[-.050,.12]],.016,.010),c,P(l1-.02),r,,.009],[loft([[.05,e12(.028)],[-.03,e12(.030)]]),YE2,P(l1-.02),r,,.005],...[0,1,2,3].map(i=>[loft([[0,e12(.012)],[-.07,e12(.026,.022)],[-.16,e12(.003)]]),tip,P(l1-.05).map((v,k)=>v+[cos(i*1.57)*.026,0,sin(i*1.57)*.026][k]),[r[0]+.2,r[1],r[2]],,.005])]};
const saber=(o,r)=>[[loft([[.09,e12(.018)],[-.09,e12(.020)]]),'#5b2c1f',o,r,,.006],[loft([[.108,e12(.055,.035)],[.088,e12(.055,.035)]]),YE2,o,r,,.005],[plate([[-.026,.10],[.030,.10],[.042,.40],[.075,.66],[.060,.84],[-.035,.66],[-.030,.36]],.012,.008),'#c6d0d6',o,r,,.009],[plate([[-.030,.36],[-.035,.66],[.060,.84],[-.005,.62],[-.006,.36]],.030,.002),'#f4f9fb',o,r,,0],[loft([[-.09,e12(.030)],[-.14,e12(.022)]]),YE2,o,r,,.005],...[-1,1].map(s=>[plate([[-.018,0],[.018,0],[.030,-.20],[0,-.16],[-.028,-.21]],.008,.003),'#d8382b',[o[0]+s*.012,o[1]-.02,o[2]],[r[0],r[1],r[2]+s*.3],,.004])];
const PFOE=[...leg(1,{c:'#6a5a48',boot:'#4a3223',wrap:'#d9c69e'}),...leg(-1,{c:'#6a5a48',boot:'#4a3223',wrap:'#d9c69e'}),...rag(COT,COT2)];
const spearman=[...PFOE,...foeBody(COT,'#d09a4e'),...turbn(YE,YE2),...prt(7,head(skins[1],{beard:'#241a1c',mean:1})),...pads('#7a5232',-1),...pads('#7a5232',1).map(p=>(p[6]=5,p)),
 ...prt(5,[tube([-.27,1.40,0],[-.40,1.16,-.02],.080,.066,'#d09a4e'),tube([-.40,1.16,-.02],[-.26,1.06,.20],.060,.046,skins[1]),...wraps([-.40,1.16,-.02],[-.26,1.06,.20],'#d9c69e'),fist([-.25,1.05,.22],skins[1]),tube([.27,1.40,0],[.34,1.18,.14],.080,.064,'#d09a4e'),tube([.34,1.18,.14],[.08,1.20,.44],.058,.045,skins[1]),...wraps([.34,1.18,.14],[.08,1.20,.44],'#d9c69e'),fist([.05,1.21,.46],skins[1]),...spearW([-.25,1.05,.22],[.30,.42,.62],.55,1.25,'#d8382b')])];
const ax_=(o,r)=>saber(o,r);
const swordsman=[...leg(1,{c:'#54483c',boot:'#3f2a1e',wrap:'#c9b48a'}),...leg(-1,{c:'#54483c',boot:'#3f2a1e',wrap:'#c9b48a'}),...rag('#96683a','#75492a'),...foeBody('#96683a','#a87340','#b8472a'),...turbn('#ffd23a','#d89a16'),...prt(7,head(skins[2],{beard:'#3a2620',mean:1.2})),
 ...prt(0,[...scales(1.36,1.08,4,t=>[mixn(.205,.262,t),mixn(.165,.185,t),mixn(.160,.172,t)],'#6e4a30','#7f5838')]),...pads('#5f656b',-1),
 ...prt(5,[tube([-.27,1.40,0],[-.44,1.50,.10],.082,.068,'#a87340'),tube([-.44,1.50,.10],[-.40,1.76,.16],.062,.046,skins[2]),...wraps([-.44,1.50,.10],[-.40,1.76,.16],'#5d3b26'),fist([-.395,1.80,.17],skins[2]),...saber([-.395,1.81,.17],[.35,0,.45])]),
 ...prt(6,[tube([.27,1.40,0],[.40,1.17,.02],.082,.066,'#a87340'),tube([.40,1.17,.02],[.36,1.06,.24],.062,.046,skins[2]),...wraps([.40,1.17,.02],[.36,1.06,.24],'#5d3b26'),fist([.355,1.055,.265],skins[2])])];
const shieldman=[...leg(1,{c:'#4b4a4a',boot:'#33261f',guard:IRON2}),...leg(-1,{c:'#4b4a4a',boot:'#33261f',guard:IRON2}),...rag('#7a4a2c','#5c3520'),...foeBody('#7a4a2c','#8a5a38','#c2912a'),
 ...prt(0,[...scales(1.46,1.06,6,t=>[mixn(.208,.270,Math.min(1,t*1.2))-(t>.9?.05:0),mixn(.165,.190,t),mixn(.160,.176,t)],IRON2,IRON)]),...pads(IRON,-1),...pads(IRON,1).map(p=>(p[6]=6,p)),
 ...prt(7,[...head(skins[1],{beard:'#241a1c',mean:1.2}),[loft([[1.96,e12(.02)],[1.93,e12(.075,.08,.085,0,-.01)],[1.86,e12(.130,.140,.150,0,-.01)],[1.77,e12(.150,.162,.172,0,-.01)]]),IRON],[loft([[1.785,e12(.158,.172,.182,0,-.01)],[1.750,e12(.160,.174,.184,0,-.01)]]),YE,,,,.006],[loft([[1.76,e12(.150,-.02,.172,0,-.02)],[1.55,e12(.172,-.03,.190,0,-.02)]]),IRON2,,,,.007]]),...plume(1.97,-.02,YE,YE2,.8),
 ...prt(5,[tube([-.27,1.40,0],[-.42,1.20,-.06],.085,.070,'#8a5a38'),tube([-.42,1.20,-.06],[-.42,1.10,.20],.066,.052,LEA),fist([-.42,1.10,.225],skins[1]),...saber([-.42,1.12,.225],[.55,0,.25])]),...prt(6,[tube([.27,1.40,0],[.36,1.17,.10],.085,.070,'#8a5a38'),tube([.36,1.17,.10],[.14,1.12,.28],.066,.052,LEA)])];
const shieldP=(()=>{const sh=k=>[[-.33*k,.55*k],[-.18*k,.64*k],[0,.60*k],[.18*k,.64*k],[.33*k,.55*k],[.36*k,.10*k],[.30*k,-.34*k],[0,-.62*k],[-.30*k,-.34*k],[-.36*k,.10*k]].reverse(),R0=[.10,0,0],o=[.03,1.02,.40],p=(g,c,z=0,ow=.012,ps=[0,0,0],r=[0,0,0])=>[g,c,[o[0]+ps[0],o[1]+ps[1],o[2]+z+ps[2]],r,,ow];
 return prt(0,[p(plate(sh(1),.055,.020),IRON2),p(plate(sh(.90),.085,.006),'#8f2a1c',0,0),p(plate(sh(.84),.092,.004),'#b23a22',0,0),...[-.21,-.07,.07,.21].map(x=>p(plate([[x-.006,.46],[x+.006,.46],[x+.006,-.40],[x-.006,-.40]],.097,0),'#8f2a1c',0,0)),
  // 가운데 쇠 징과 띠
  p(loft([[.09,e12(.05)],[.055,e12(.115)],[0,e12(.150)]]),'#8c6531',.045,.008,[0,.06,0],[PI/2,0,0]),p(loft([[.21,e12(.004)],[.10,e12(.040)],[.06,e12(.062)]]),'#c9ced1',.045,.006,[0,.06,0],[PI/2,0,0]),...[0,1.571].map(r=>p(plate([[-.03,.55],[.03,.55],[.03,.17],[-.03,.17]].reverse(),.03,.006),'#8c6531',.06,.005,[0,.06,0].map((v,i)=>v),[0,0,r+.785])).slice(0,0),
  ...[[-.27,.44],[.27,.44],[-.27,-.12],[.27,-.12],[0,-.46],[0,.50]].map(([x,y])=>p(loft([[.05,e12(.012)],[.03,e12(.026)],[0,e12(.032)]]),'#f0bf4a',.04,.005,[x,y,0],[PI/2,0,0]))])})();
/* ── 우리 궁수 ── */
const GN='#1f8a50',GN2='#166b3d',GN3='#2fae68',GOL='#e8b84a';
const archer=[...leg(1,{c:'#33473c',boot:'#4a3023',toe:'#2c1c15',guard:'#7d8a90'}),...leg(-1,{c:'#33473c',boot:'#4a3023',toe:'#2c1c15',guard:'#7d8a90'}),
 ...prt(8,[[loft([[1.03,e12(.180,.142)],[.88,e12(.232,.190)],[.72,e12(.275,.232)],[.58,e12(.305,.262)]]),GN],[loft([[.615,e12(.302,.259)],[.565,e12(.311,.268)]]),GOL,,,,.004],[loft([[.645,e12(.293,.250)],[.632,e12(.297,.254)]]),GOL,,,,0],...[-1,1].map(s=>[plate([[-.09,0],[.09,0],[.105,-.30],[-.105,-.30]],.022,.006),GN2,[s*.24,.99,-.02],[0,s*1.45,s*-.0],,.006]),...[0,1,2].flatMap(i=>[-1,1].map(s=>[plate([[-.085,.0],[.085,.0],[.092,-.10],[-.092,-.10]],.018,.005),i%2?'#8b5a36':'#a06a40',[s*(.232+i*.018),.985-i*.092,-.02],[0,s*1.45,0],[1,1,1],.005])),
  // 뒷자락 갑옷
  ...[0,1,2,3].flatMap(i=>[-1,0,1].map(k=>[plate([[-.062,0],[.062,0],[.066,-.095],[0,-.112],[-.066,-.095]],.016,.005),(i+k+1)%2?'#a06a40':'#8b5a36',[k*.112,.985-i*.082,-.168-i*.022-(k?-.022:0)],[.16,PI+k*-.35,0],,.005]))]),
 ...prt(0,[[loft([[1.52,e12(.105,.10)],[1.475,e12(.205,.125)],[1.42,e12(.258,.150)],[1.30,e12(.246,.168,.158)],[1.14,e12(.203,.148)],[1.0,e12(.185,.145)]]),GN],...scales(1.455,1.06,6,t=>[mixn(.206,.268,Math.min(1,t*1.2))-(t>.9?.05:0),mixn(.162,.185,t),mixn(.160,.178,t)],'#8b5a36','#a8713f'),[loft([[1.075,e12(.214,.172)],[.995,e12(.219,.177)]]),'#4a2c1e',,,,.007],[plate([[-.05,.045],[.05,.045],[.05,-.045],[-.05,-.045]],.03,.010),GOL,[0,1.035,.180],,,.006],
  ...strap('#5b3524',.026,1.02),
  // 화살통
  [loft([[.30,e12(.082,.066)],[.24,e12(.086,.070)],[-.20,e12(.066,.054)],[-.27,e12(.052,.042)]]),'#7a3a22',[-.02,1.20,-.265],[-.10,0,.50],,.010],...[.27,.02,-.20].map((y,i)=>[loft([[y+.022,e12(.091-.014*i*.6,.075-.012*i*.6)],[y-.022,e12(.091-.014*i*.6,.075-.012*i*.6)]]),GOL,[-.02,1.20,-.265],[-.10,0,.50],,.005]),
  ...[[-.040,.02],[.0,-.025],[.042,.02],[-.012,.03],[.024,-.01]].flatMap(([a,b],i)=>{const L=.42+.05*(i%3),S=.5,pX=-.02+a*cos(S)-L*sin(S),pY=1.20+a*sin(S)+L*cos(S);return[[loft([[.02,e12(.008)],[-.20,e12(.008)]]),'#e8d3a0',[pX,pY,-.29+b],[-.10,0,.50],,.004],...[0,1.05,2.1].map(r=>[plate([[-.032,-.10],[.032,-.10],[.034,.015],[0,.045],[-.034,.015]],.004,.001),i%2?'#ffffff':'#e5402f',[pX+.03,pY-.045,-.29+b],[-.10,r,.50],,.004])]})]),
 ...scarf('#d8332a','#a8211c'),
 ...prt(7,[...head(skins[0],{}),[loft([[1.975,e12(.018)],[1.945,e12(.070,.075,.080,0,-.01)],[1.88,e12(.128,.138,.148,0,-.01)],[1.79,e12(.152,.164,.174,0,-.01)]]),'#b4c0c6'],[loft([[.115,e12(.012,.010)],[.07,e12(.040,.014)],[.0,e12(.056,.016)]]),GOL,[0,1.80,.158],[-.30,0,0],,.006],...[-1,0,1].map(k=>tube([sin(k*1.2)*.150,1.80,-cos(k*1.2)*.166-.01],[sin(k*1.2)*.05,1.955,-cos(k*1.2)*.055-.01],.011,.008,GOL,.004,6)),[loft([[1.805,e12(.162,.176,.186,0,-.01)],[1.765,e12(.164,.178,.188,0,-.01)]]),GOL,,,,.006],...[0,1,2].map(i=>[loft([[1.775-i*.072,e12(.156+i*.011,-.02,.178+i*.012,0,-.018)],[1.695-i*.072,e12(.168+i*.011,-.03,.190+i*.012,0,-.018)]]),i%2?'#8b5a36':'#a8713f',,,,.005])]),
 ...prt(7,[[loft([[.09,e12(.010)],[.04,e12(.026)],[-.02,e12(.034)]]),GOL,[0,1.985,-.01],,,.006]]),...plume(2.05,-.03,'#d8332a','#ff6248',.95),
 // 어깨 갑옷
 ...[-1,1].flatMap(s=>prt(s>0?0:14,[...[0,1,2].map(i=>[loft([[1.50-i*.055,e12(.062+i*.026,.085+i*.012,.085+i*.012,s*(.215+i*.040))],[1.435-i*.060,e12(.100+i*.010,.118+i*.006,.118+i*.006,s*(.262+i*.026))]]),i%2?GN2:GN3,,,,.006]),[loft([[1.325,e12(.122,.132,.132,s*.316)],[1.300,e12(.122,.132,.132,s*.318)]]),GOL,,,,.004]])),
 ...prt(6,[tube([.27,1.40,0],[.31,1.38,.28],.078,.064,GN),tube([.31,1.38,.28],[.27,1.41,.54],.062,.048,'#6b4028'),...[.25,.7].map(t=>tube([mixn(.31,.27,t),mixn(1.38,1.41,t),mixn(.28,.54,t)],[mixn(.31,.27,t+.09),mixn(1.38,1.41,t+.09),mixn(.28,.54,t+.09)],.070-.012*t,.069-.012*t,GOL,.004)),fist([.27,1.41,.575],skins[0])]),
 ...prt(12,[...(()=>{const P=[],N=14,f=k=>{const a=(k/N-.5)*2,s=Math.sign(a),t=Math.abs(a);return[.27,1.41+a*.74,.60+(-.34*t*t+(t>.82?(t-.82)*1.5:0))]};for(let i=0;i<N;i++){const w=.022-.012*Math.abs(i-6.5)/7;P.push(tube(f(i),f(i+1),w,w,i>5&&i<8?'#5b2c1f':i<1||i>12?GOL:i%4==1?'#d9983f':'#a8602a',.006,8))}return P})()]),
 ...prt(13,[tube([.27,2.13,.53],[.27,1.41,.53],.010,.010,'#fff6dc',.005,6),tube([.27,.69,.53],[.27,1.41,.53],.010,.010,'#fff6dc',.005,6)]),
 ...prt(5,[tube([-.24,1.40,0],[-.24,1.07,0],.080,.066,GN)]),
 ...prt(11,[tube([-.24,1.09,0],[-.24,.78,0],.066,.048,'#6b4028'),...[.98,.86].map(y=>tube([-.24,y,0],[-.24,y-.035,0],.066,.064,GOL,.004)),fist([-.24,.745,0],skins[0])]),
 ...prt(10,[tube([0,0,-.04],[0,0,.86],.013,.013,'#f0dfb2',.006,6),[loft([[.15,e12(.002)],[.03,e12(.040,.018)],[0,e12(.012)]]),'#e6f0f5',[0,0,.85],[PI/2,0,0],,.008],...[0,1.571].map(r=>[plate([[-.045,-.02],[.045,-.02],[.045,-.14],[0,-.19],[-.045,-.14]].map(([a,b])=>[a,b+.19]).reverse(),.006,.001),r?'#ffffff':'#e5402f',[0,0,.02],[PI/2,0,r],,.005])])];
return{spearman,swordsman,shieldman,shieldP,archer,prt,tube}}
const KIT=kit(),{prt,tube}=KIT;SEGN=6;const KLO=kit();SEGN=12;const lite=ps=>ps.filter(p=>p[5]!==0);
const NF=NFOE,NS=30,NA=30;
const C={foe:troopMesh(KIT.spearman,46),fo2:troopMesh(KIT.swordsman,46),foeL:troopMesh(lite(KLO.spearman),NF,{shadow:false}),fo2L:troopMesh(lite(KLO.swordsman),NF,{shadow:false}),shd:troopMesh(KIT.shieldman,NS),plk:troopMesh(KIT.shieldP,NS),arc:troopMesh(KIT.archer,NA+30,{mode:1})};
// 발밑 그림자
const blobS=(()=>{const g=new T.PlaneGeometry(1,1).rotateX(-PI/2),q=new T.InstancedMesh(g,new T.MeshBasicMaterial({map:cvs(64,64,x=>{const g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(40,26,18,.55)');g.addColorStop(.6,'rgba(40,26,18,.30)');g.addColorStop(1,'rgba(40,26,18,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}),transparent:true,depthWrite:false,fog:true}),190);q.count=0;q.frustumCulled=false;q.renderOrder=-1;scene.add(q);return q})();
