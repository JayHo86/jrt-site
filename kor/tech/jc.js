// H130 다운로드 센터. 제품은 data/jrt_catalog.json, 문구와 켜고 끄는 값은 data/jrt_site.json에서만 읽는다. 이 파일은 제품 이름을 모른다
// 구역: C1 모델 찾기, C2 선정 입구, C3 제품 분류, C4 제품 목록 / H1 첫 화면 선정 입구 / P1 팝업. 주소에 ?area=1을 붙이면 구역 번호가 보인다
(function(){
var S=document.currentScript,T=S.src.replace(/[^/]*$/,''),box=document.getElementById('jc'),doors=document.getElementById('jcDoors');
var E=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});},U=function(s){return /^(https?:\/\/|\/|#|[\w.-]+\.html)/i.test(s||'')?s:'';};
var LB=[['pdf','PDF'],['2d','2D'],['3d','3D'],['file','파일']],N=function(s){return s.toUpperCase().replace(/[\s,()-]/g,'');};
function get(f){return fetch(T+'data/'+f,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json();});}
if(/[?&]area=1/.test(location.search))document.body.classList.add('jcar');
var C,X,FM=[];   // FM = 도면 대장(NAS dl.php?list=1)에 등록된 계열. 등록만 하면 같은 이름의 제품에 품번별 받기가 열린다
var API=window.JRT_CAD_URL;
function fam(i){return !i.pn&&FM.filter(function(f){return f.id===i.m;})[0];}
function hitPn(v){v=v.trim().toUpperCase();return FM.some(function(f){try{return new RegExp(f.pattern).test(v);}catch(e){return false;}})?v:'';}
function f(p){return /^https?:/.test(p)?p:C.base+p;}      // 받는 파일
function im(p){return /^img\//.test(p)?T+p:f(p);}               // 그림: img/로 시작하면 이 폴더, 아니면 홈페이지
function item(i){var d=i.page||C.base+'kor/product/detail.html?s_uid='+encodeURIComponent(i.uid),h=LB.filter(function(l){return i.f[l[0]];}).map(function(l){return '<a href="'+E(f(i.f[l[0]]))+'" target="_blank" rel="noopener" aria-label="'+E(i.m)+' '+l[1]+' 다운로드">'+l[1]+'</a>';}).join('');
 return '<div class="it" data-m="'+E(i.m)+'"><a href="'+E(d)+'" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img loading="lazy" src="'+E(im(i.img))+'" alt=""></a><div><b><a href="'+E(d)+'" target="_blank" rel="noopener">'+E(i.m)+'</a></b>'+(i.d&&i.d[0]?'<p class="d">'+E(i.d[0])+'</p>':'')+'<div class="fl">'+(i.pn?'<a class="m" href="simulator.html#product='+encodeURIComponent(i.pn)+'">'+E(X.pn)+'</a>':fam(i)?'<a class="m" href="cad.html?f='+encodeURIComponent(i.m)+'">'+E(X.pn)+'</a>':'')+(h||'<span>'+E(X.prep)+'</span>')+'</div></div></div>';}
var tool=function(k,h,src){return '<a class="tool" href="'+h+'"><img src="img/'+src+'" alt=""><div><h2>'+E(X[k][0])+'</h2><p>'+E(X[k][1])+'</p><span class="go">바로가기</span></div></a>';};
function home(){box.innerHTML='<h1>'+E(X.center)+'</h1><div class="find" data-area="C1 모델 찾기"><input type="search" id="jcq" autocomplete="off" placeholder="'+E(X.find)+'" aria-label="'+E(X.find)+'"><div class="res" id="jcr" hidden></div></div><div class="tools" data-area="C2 선정 입구">'+tool('grip','simulator.html#grip','sel_grip.jpg?v=4')+tool('axis','simulator.html','sel_axis.jpg?v=4')+'</div><h2 class="s">'+E(X.cats)+'</h2><div class="cats" data-area="C3 제품 분류">'+C.cats.map(function(c){return '<a href="#c='+c.id+'"><img loading="lazy" src="'+E(im(c.img))+'" alt=""><b>'+E(c.name)+'<i>'+C.items.filter(function(i){return i.c===c.id;}).length+'</i></b></a>';}).join('')+'</div>';
 var q=document.getElementById('jcq'),r=document.getElementById('jcr');q.addEventListener('input',function(){var k=N(q.value);r.hidden=!k;if(!k)return;var nm={};C.cats.forEach(function(c){nm[c.id]=c.name;});var h=C.items.filter(function(i){return N(i.m).indexOf(k)>=0||N(nm[i.c]).indexOf(k)>=0||N((i.d||[]).join(' ')).indexOf(k)>=0;}).sort(function(a,b){return (N(b.m)===k)-(N(a.m)===k)||(N(b.m).indexOf(k)===0)-(N(a.m).indexOf(k)===0);});
  // 품번을 통째로 넣어도 시리즈를 찾는다 (AF46A-40-CP → AF46)
  if(!h.length)h=C.items.filter(function(i){return i.m.split(',').some(function(m){return N(m).length>3&&k.indexOf(N(m))===0;});}).sort(function(a,b){return b.m.length-a.m.length;});
  var pn=hitPn(q.value);
  r.innerHTML=(pn?'<a href="cad.html?pn='+encodeURIComponent(pn)+'"><b>'+E(pn)+'</b>품번 도면 다운로드</a>':'')+h.slice(0,12).map(function(i){return '<a href="#c='+i.c+'&m='+encodeURIComponent(i.m)+'"><img src="'+E(im(i.img))+'" alt=""><b>'+E(i.m)+'</b>'+E(nm[i.c])+'</a>';}).join('')||(pn?'':'<p>'+E(X.none)+'</p>');});
 q.addEventListener('keydown',function(e){var a=r.querySelector('a');if(e.key==='Enter'&&a&&!r.hidden)a.click();});}
function list(id,m){var c=C.cats.filter(function(x){return x.id===id;})[0];if(!c)return home();
 box.innerHTML='<h1>'+E(c.name)+'</h1><div class="tabs"><a href="#">'+E(X.center)+'</a>'+C.cats.map(function(x){return '<a href="#c='+x.id+'"'+(x===c?' class="on" aria-current="true"':'')+'>'+E(x.name)+'</a>';}).join('')+'</div><div class="grid" data-area="C4 제품 목록">'+C.items.filter(function(i){return i.c===id;}).map(item).join('')+'</div>';
 var on=box.querySelector('.tabs .on'),tb=on.parentNode;tb.scrollLeft=on.offsetLeft-tb.offsetLeft-20;
 var t=m&&[].filter.call(box.querySelectorAll('.it'),function(e){return e.dataset.m===m;})[0];if(t){t.classList.add('hit');t.scrollIntoView({block:'center'});}}
function go(first){var h=location.hash,q=/^#c=([\w-]+)(?:&m=(.*))?$/.exec(h);if(q){var m='';try{m=decodeURIComponent(q[2]||'');}catch(e){}list(q[1],m);if(!m&&!first)window.scrollTo(0,Math.max(0,box.getBoundingClientRect().top+scrollY-130));}else home();}
function pop(p){if(!p||!p.on||!p.title)return;var d=new Date(),t=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2),k='jrt_pop_'+p.id;if((p.from&&t<p.from)||(p.to&&t>p.to))return;try{if(localStorage.getItem(k)===t)return;}catch(e){}
 var e=document.createElement('div');e.className='jc jcpop';e.setAttribute('role','dialog');e.setAttribute('aria-label',p.title);e.dataset.area='P1 팝업';e.innerHTML='<h2>'+E(p.title)+'</h2><p>'+E(p.text)+'</p>'+(U(p.link)?'<a class="go" href="'+E(p.link)+'">자세히 보기</a>':'')+'<div class="r"><button type="button" data-d>오늘 그만 보기</button><button type="button">닫기</button></div>';
 e.addEventListener('click',function(v){var b=v.target.closest('button');if(!b)return;if('d' in b.dataset)try{localStorage.setItem(k,t);}catch(x){}e.remove();});if(getComputedStyle(document.body).display)document.body.appendChild(e);if(document.body.classList.contains('jcar'))e.style.position='fixed';}
get('jrt_site.json').then(function(s){X=s.text;
 if(doors){doors.innerHTML=[['center','index.html','../../../'],['grip','simulator.html#grip'],['axis','simulator.html']].map(function(d,n){var c=d[0]==='center',a=c?[X.center,X.centerDs||'제품별 2D 도면, 3D 모델, 카탈로그']:X[d[0]];return '<a href="'+T+d[1]+'"><div><h2>'+E(a[0])+'</h2><p>'+E(a[1])+'</p><span class="go">'+"바로가기"+'</span></div><img src="'+T+'img/'+['sel_cad.jpg?v=4','sel_grip.jpg?v=4','sel_axis.jpg?v=4'][n]+'" alt=""></a>';}).join('');}
 pop(s.set.popup);
 if(box)return get('jrt_catalog.json').then(function(c){C=c;go(1);fetch(API+'?list=1').then(function(r){return r.json();}).then(function(j){if(j&&j.fmt==='JRTCAD'){FM=j.families;if(/^#c=/.test(location.hash))go(1);}}).catch(function(){});window.addEventListener('hashchange',function(){go();});});
}).catch(function(){if(box)box.innerHTML='<h1>다운로드 센터</h1><p>제품 자료를 불러오지 못했습니다. 잠시 후 다시 시도해 주십시오. <a style="text-decoration:underline" href="simulator.html#grip">그리퍼 선정</a>, <a style="text-decoration:underline" href="simulator.html">직교 선정</a>은 바로 쓸 수 있습니다.</p>';});
})();
