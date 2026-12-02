/* JRT 시연용 홈페이지 공통 머리글·바닥글 (공식 사이트 아님) */
(function(){
  // NAS 시뮬레이터 주소: NAS 주소가 바뀌면 이 한 줄만 고친다
  window.JRT_SIM_URL = 'https://jsho1109.synology.me/jrt-demo/simulator/';
  var page = document.body.getAttribute('data-page') || '';
  function on(p){ return page === p ? ' class="on"' : ''; }
  var hdr =
    '<div class="demo-bar">시안 · 시연용 화면이며 주강로보테크 공식 사이트가 아닙니다</div>' +
    '<header class="hdr"><div class="wrap">' +
      '<a class="logo" href="index.html" aria-label="주강로보테크 홈"><img src="logo.svg" alt="주강로보테크"></a>' +
      '<nav class="nav" aria-label="주 메뉴">' +
        '<a href="about.html"' + on('about') + '>회사소개</a>' +
        '<a href="gripper.html"' + on('product') + '>제품 정보</a>' +
        '<a href="#" title="시연 범위 밖">영업망</a>' +
        '<a href="#" title="시연 범위 밖">PR</a>' +
        '<a href="#" title="시연 범위 밖">지원</a>' +
        '<a href="#" title="시연 범위 밖">인재채용</a>' +
        '<button type="button" class="tech" id="techBtn" aria-expanded="false" aria-controls="mega">기술자료 <i></i></button>' +
      '</nav>' +
      '<div class="hdr-r"><span class="lang mono">KR · EN · CN</span><a class="btn btn-ink" href="simulator.html">제품 추천 검토</a></div>' +
    '</div>' +
    '<div class="mega" id="mega"><div class="wrap">' +
      '<div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">TECHNICAL DATA</span><span style="font-size:26px;font-weight:700;letter-spacing:-0.03em">기술자료</span><span class="note" style="font-size:14px">설계에 바로 쓰는 도면과 선정 도구</span><a href="tech.html" style="font-size:14px;font-weight:600">전체 보기 →</a></div>' +
      '<a class="tile" href="af46.html"><span class="k">01</span><b>도면 다운로드 센터</b><span>주문 코드를 고르면 그 품번 이름으로 2D · 3D · PDF</span><span class="go">열기 →</span></a>' +
      '<a class="tile dark" href="simulator.html"><span class="k">02 · NEW</span><b>제품 추천 검토</b><span>조건만 넣으면 직교 + 그리퍼 조합 추천, 3D 동작, 배치도</span><span class="go">시작 →</span></a>' +
      '<div class="tile" style="gap:12px"><span class="k">03</span><a href="#" style="text-decoration:none;color:var(--ink)">PDF 카탈로그</a><a href="#" style="text-decoration:none;color:var(--ink)">그리퍼 선정 <span class="tag">준비 중</span></a><a href="#" style="text-decoration:none;color:var(--ink)">실린더 선정 <span class="tag">준비 중</span></a></div>' +
    '</div></div></header>';
  var ftr =
    '<footer class="ftr"><div class="wrap">' +
      '<img src="footer_logo.svg" alt="주강로보테크">' +
      '<p>시연용 화면 · 검색 노출 차단 · 문의 양식은 동작하지 않습니다<br>도면과 추천 결과는 레이아웃 검토용이며 승인도가 아닙니다</p>' +
    '</div></footer>';
  var h = document.getElementById('site-header'); if (h) h.outerHTML = hdr;
  var f = document.getElementById('site-footer'); if (f) f.outerHTML = ftr;
  var b = document.getElementById('techBtn'), m = document.getElementById('mega');
  if (b && m) {
    b.addEventListener('click', function(e){ e.stopPropagation(); var o = m.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
    document.addEventListener('click', function(e){ if (!m.contains(e.target)) { m.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') { m.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
  }
})();
