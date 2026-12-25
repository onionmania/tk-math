'use strict';
/* ───────── 숫자 조절은 여기서 ───────── */
const THINK={slow:1,mid:.8,fast:.62},HP=5,HALF=2.15,MAXA=30;
const SIZE={hero:.80,arch:.57,foe:.76,shd:.80};      // 크기
const LOSS={foe:3,shd:6,boss:8};                      // 적과 부딪힐 때 쓰러지는 궁수 수
// 창 단계별: 공격력, 칼바람 너비, 몇 명 뚫는지 / 색: 바깥 c, 가운데 k, 짙은 색 t, 불티 수 s
const SPEAR=[{d:2.5,w:.92,p:11,c:'#fff0c4',k:'#ffffff',t:'#8a6428',s:0},{d:3.2,w:.98,p:11,c:'#48c4ff',k:'#f2fcff',t:'#1476d6',s:0},{d:4.4,w:1.02,p:12,c:'#ff7a14',k:'#ffe36b',t:'#d8260c',s:1},{d:6.4,w:1.16,p:14,c:'#a94dff',k:'#ffd9ff',t:'#5a16c9',s:1},{d:9.5,w:1.40,p:20,c:'#12e070',k:'#ffd83d',t:'#00864a',s:2}];
const wear=l=>{setW(l);const W=SPEAR[l],u=trail.material.uniforms;for(const[n,v]of[['c0',W.k],['c1',W.c],['c2',W.t]])u[n].value.set(v).convertLinearToSRGB();streak.material.color.set(W.c);ring.material.color.set(W.k)};
const FLOW={shield:.035,edge:2.3},NFOE=130;
// 정답률이 승패를 가르는 숫자: rng 공격이 닿는 거리, pw 창에 맞춰 적이 튼튼해지는 정도, hero·arrow 두목에게 주는 피해, all 총공격, heal 두목전에서 틀리면 두목이 회복,
// kiW·kiP 연속 정답 5개일 때 칼바람이 커지는 비율과 더 꿰뚫는 수, wH·wR 틀린 비율만큼 두목 체력과 적의 수가 늘어남
const BAL={rng:14.5,pw:.97,hero:.4,arrow:1,all:.09,heal:.06,wH1:1.1,wH2:4,wR1:.3,wR2:1.4,bossRate:.46,kiW:.9,kiP:10};
