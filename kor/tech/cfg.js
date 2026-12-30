// 시뮬레이터와 도면 서버 주소는 이 파일 한 곳에서만 정한다.
// GitHub 시연 페이지에서 열면 시연용 NAS, 그 밖(회사 NAS)에서는 같은 서버의 옆 폴더(simulator, cad)를 쓴다.
// 폴더 모양: jrt/simulator, jrt/cad, jrt/tech/kor/tech/cfg.js
(function(){
var demo='https://jsho1109.synology.me/jrt-demo/',here=document.currentScript.src;
var base=/\.github\.io$/.test(location.hostname)?demo:new URL('../../../',here).href;
// 직교 선정을 보일지: true = 보임, false = 숨김(메뉴, 바로가기, 그리퍼 화면의 직교 버튼). 자료는 지우지 않는다
window.JRT_ORTHO=true;
if(!window.JRT_ORTHO)document.head.insertAdjacentHTML('beforeend','<style>li:has(>a[href$="simulator.html"]),a[href$="simulator.html"],#simOther[href="#"]{display:none!important}</style>');
// 그림은 모두 jrt/media/제품ID/ 한 곳에서 읽는다(원본은 이 폴더 하나). 화면 코드에는 AF46/photo.jpg 처럼 이름만 적는다
window.JRT_IMG=function(p){return base+'media/get.php?f='+p.replace(/^media\//,'');};
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('img[data-media]').forEach(function(i){i.src=JRT_IMG(i.dataset.media);});});
window.JRT_BASE=base;window.JRT_SIM_URL=base+'simulator/view.php';window.JRT_CAD_URL=base+'cad/dl.php';window.JRT_ORIGIN=new URL(base).origin;
})();
