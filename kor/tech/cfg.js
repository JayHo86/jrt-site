// 시뮬레이터와 도면 서버 주소는 이 파일 한 곳에서만 정한다.
// GitHub 시연 페이지에서 열면 시연용 NAS, 그 밖(회사 NAS)에서는 같은 서버의 옆 폴더(simulator, cad)를 쓴다.
// 폴더 모양: jrt/simulator, jrt/cad, jrt/tech/kor/tech/cfg.js
(function(){
var demo='https://jsho1109.synology.me/jrt-demo/',here=document.currentScript.src;
var base=/\.github\.io$/.test(location.hostname)?demo:new URL('../../../',here).href;
window.JRT_BASE=base;window.JRT_SIM_URL=base+'simulator/';window.JRT_CAD_URL=base+'cad/dl.php';window.JRT_ORIGIN=new URL(base).origin;
})();
