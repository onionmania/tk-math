// 앱 설치 버튼. 웹 주소(https)로 열었고 아직 설치 전일 때만 보입니다.
(()=>{const btn=document.getElementById('inst');
if(!('serviceWorker' in navigator)||!(location.hostname.endsWith('.github.io')||location.hostname==='localhost'))return;
navigator.serviceWorker.register('sw.js').catch(()=>{});
// 저장 기능이 켜지기 전에 받은 글꼴도 저장해 둡니다
navigator.serviceWorker.ready.then(()=>document.fonts.ready).then(async()=>{const c=await caches.open('semsam-v1');
  for(const r of performance.getEntriesByType('resource'))if(r.name.startsWith('https://fonts.gstatic.com/')&&!await c.match(r.name))c.add(r.name).catch(()=>{})}).catch(()=>{});
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
let ev=null;btn.hidden=false;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;btn.hidden=false});
addEventListener('appinstalled',()=>{ev=null;btn.hidden=true;help.remove()});
const help=document.createElement('div');help.id='insthelp';
help.innerHTML='<div><h2>앱 설치 방법</h2><p><b>크롬</b><br>오른쪽 위 <b>⋮</b> → <b>홈 화면에 추가</b> → <b>설치</b></p><p><b>삼성 인터넷</b><br>아래 <b>≡</b> → <b>현재 페이지 추가</b> → <b>홈 화면</b></p><p class="sm">이미 설치했다면 홈 화면의 관우 아이콘을 눌러 주세요.</p><button class="big">알겠어요</button></div>';
help.querySelector('button').onclick=()=>help.remove();
btn.onclick=async()=>{if(!ev){document.getElementById('g').append(help);return}const e=ev;ev=null;e.prompt();const r=await e.userChoice.catch(()=>({}));if(r.outcome==='accepted')btn.hidden=true};
})();
