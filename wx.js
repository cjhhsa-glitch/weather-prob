/* 날씨 확률 예보 위젯 - build_blogger.py 로 index.html 에서 생성됨. 직접 수정하지 마세요. */
(function(){
if (window.__wxInit) return;
var host = document.getElementById('wx-app');
if (!host) return;
window.__wxInit = 1;
var st = document.createElement('style'); st.textContent = "\n\n.wx-root{\n  color-scheme:light;\n  --bg:#eef2f7; --surface:#ffffff; --surface-2:#f4f6f9; --border:#e4e8ee;\n  --text:#1a1d23; --text-2:#6b7280; --grid:#e9ecf1;\n  --rain:#257de0; --rain-soft:#e3effd; --temp:#f47230; --temp-band:rgba(244,114,48,.18);\n  --snow:#6a4ce2; --wind:#00a888;\n  --seq-0:#f2f7fe; --seq-1:#cce3fd; --seq-2:#9dc8f7; --seq-3:#6aabf1; --seq-4:#338ced; --seq-5:#2370cd; --seq-6:#0f4a96;\n  --shadow:0 1px 2px rgba(16,24,40,.04),0 4px 16px rgba(16,24,40,.06);\n  font-family:-apple-system,BlinkMacSystemFont,\"Apple SD Gothic Neo\",\"Pretendard\",\"Malgun Gothic\",\"Noto Sans KR\",sans-serif;\n  color:var(--text); background:var(--bg); line-height:1.5;\n  max-width:820px; margin:0 auto; padding:16px; box-sizing:border-box; border-radius:24px;\n  -webkit-font-smoothing:antialiased;\n}\n\n.wx-root *{box-sizing:border-box}\n.wx-root button,.wx-root input{font:inherit;color:inherit}\n\n\n.wx-top{display:flex;align-items:center;gap:12px;margin-bottom:12px}\n.wx-brand{font-weight:700;font-size:15px;white-space:nowrap}\n.wx-search{flex:1;display:flex;gap:6px;position:relative}\n.wx-search input{flex:1;min-width:0;padding:10px 14px;border:1px solid var(--border);border-radius:999px;background:var(--surface);outline:none}\n.wx-search input:focus{border-color:var(--rain)}\n.wx-search .ibtn{flex:none;width:42px;height:42px;border:1px solid var(--border);border-radius:50%;background:var(--surface);cursor:pointer;display:grid;place-items:center;font-size:17px;padding:0}\n.wx-search .ibtn:hover{border-color:var(--rain)}\n.wx-results{position:absolute;top:48px;left:0;right:0;z-index:20;background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,.14);overflow:hidden;display:none}\n.wx-results button{display:block;width:100%;text-align:left;border:0;border-radius:0;background:none;padding:10px 14px;cursor:pointer}\n.wx-results button:hover,.wx-results button:focus{background:var(--surface-2)}\n\n\n.hero{border-radius:20px;padding:22px 22px 16px;color:#fff;position:relative;overflow:hidden;\n  background:linear-gradient(160deg,#4a8fe7,#79c0f8);transition:background .4s}\n.hero.sky-clear-day{background:linear-gradient(160deg,#3d86e6 0%,#6cb8f7 60%,#a5d8ff 100%)}\n.hero.sky-partly-day{background:linear-gradient(160deg,#4f86c6 0%,#83b2e0 70%,#b6d2ee 100%)}\n.hero.sky-clear-night,.hero.sky-partly-night{background:linear-gradient(160deg,#141e3c 0%,#2b3d6b 70%,#45588a 100%)}\n.hero.sky-cloudy,.hero.sky-fog{background:linear-gradient(160deg,#5b6b82 0%,#8597ad 100%)}\n.hero.sky-rain{background:linear-gradient(160deg,#36475d 0%,#5d7390 100%)}\n.hero.sky-snow{background:linear-gradient(160deg,#5f789c 0%,#94aac8 100%)}\n.hero.sky-storm{background:linear-gradient(160deg,#2b2e45 0%,#4e5272 100%)}\n.hero-loc{font-size:18px;font-weight:700;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}\n.hero-loc small{font-size:13px;font-weight:500;opacity:.85}\n.hero-main{display:flex;align-items:center;gap:12px;margin-top:4px}\n.hero-temp{font-size:76px;font-weight:300;line-height:1;letter-spacing:-3px;font-variant-numeric:tabular-nums}\n.hero-ic{font-size:56px;line-height:1;filter:drop-shadow(0 4px 10px rgba(0,0,0,.15))}\n.hero-cond{font-size:18px;font-weight:600;margin-top:6px}\n.hero-hl{font-size:14px;opacity:.92;margin-top:2px}\n.hero-radar{font-size:12px;margin-top:10px;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,.16);display:inline-block}\n.hero-radar:empty{display:none}\n.hero-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:18px}\n.hstat{background:rgba(255,255,255,.16);border-radius:14px;padding:10px 12px;backdrop-filter:blur(4px)}\n.hstat .l{font-size:12px;opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.hstat .v{font-size:22px;font-weight:700;line-height:1.25;font-variant-numeric:tabular-nums;white-space:nowrap}\n.hstat .v small{font-size:13px;font-weight:600;opacity:.9;margin-left:2px}\n\n\n.card{background:var(--surface);border-radius:20px;padding:16px 18px;margin-top:12px;box-shadow:var(--shadow)}\n.card h2,.card summary{font-size:13px;font-weight:600;color:var(--text-2);margin:0 0 10px;letter-spacing:.2px}\n.card .sub{color:var(--text-2);font-size:12px;margin:-4px 0 10px}\ndetails.card summary{cursor:pointer;list-style:none;margin:0;display:flex;justify-content:space-between;align-items:center}\ndetails.card summary::-webkit-details-marker{display:none}\ndetails.card summary::after{content:\"›\";font-size:20px;line-height:1;transform:rotate(90deg);transition:transform .2s}\ndetails.card[open] summary{margin-bottom:10px}\ndetails.card[open] summary::after{transform:rotate(-90deg)}\n.wx-status{color:var(--text-2);font-size:14px;padding:28px 4px;text-align:center}\n.wx-status.err{color:#ec4647}\n\n\n.rmap{position:relative;height:300px;border-radius:14px;overflow:hidden;background:#e8ecf1}\n.rmap canvas{width:100%;height:100%;display:block;touch-action:none;cursor:grab}\n.rmap canvas:active{cursor:grabbing}\n.rm-time{position:absolute;left:10px;top:10px;background:rgba(255,255,255,.94);padding:4px 10px;border-radius:999px;font-size:13px;font-weight:700;color:#1a1d23;box-shadow:0 1px 4px rgba(0,0,0,.12)}\n.rm-time.fc{background:#fff1dc;color:#b45309}\n.rm-zoom{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:4px}\n.wx-root .rm-zoom button#rm-cloud[aria-pressed=\"false\"]{opacity:.45}\n.wx-root .rm-zoom button.rm-mode{font-size:12px;font-weight:700;margin-bottom:4px}\n.wx-root .rm-zoom button[hidden]{display:none}\n.rmap.sat .rm-attr{background:rgba(0,0,0,.55);color:#ddd}\n.wx-root .rm-zoom button{width:32px;height:32px;border-radius:8px;border:0;background:rgba(255,255,255,.94);font-size:18px;line-height:1;cursor:pointer;color:#1a1d23;padding:0;box-shadow:0 1px 4px rgba(0,0,0,.12)}\n.rm-attr{position:absolute;right:6px;bottom:4px;font-size:9px;color:#555;background:rgba(255,255,255,.75);padding:0 4px;border-radius:4px}\n.rm-attr a{color:inherit}\n.rm-ctrl{display:flex;align-items:center;gap:10px;margin-top:10px}\n.wx-root .rm-ctrl button{width:36px;height:36px;border-radius:50%;border:1px solid var(--border);background:var(--surface);cursor:pointer;font-size:13px;padding:0;flex:none;color:var(--text)}\n.rm-ctrl input[type=range]{flex:1;accent-color:var(--rain);margin:0}\n.rm-legend{display:flex;gap:10px;flex-wrap:wrap;font-size:11px;color:var(--text-2);margin-top:8px}\n.rm-legend i{display:inline-block;width:14px;height:8px;border-radius:2px;margin-right:4px;vertical-align:middle}\n@media (max-width:600px){.rmap{height:260px}}\n\n\n.hstrip{display:flex;gap:4px;overflow-x:auto;padding-bottom:6px;scrollbar-width:thin;-webkit-overflow-scrolling:touch}\n.hcell{flex:none;width:56px;text-align:center;padding:8px 0;border-radius:14px;cursor:pointer;border:2px solid transparent;outline:none;-webkit-tap-highlight-color:transparent;transition:background .15s}\n.hcell:hover,.hcell:focus-visible{background:var(--surface-2)}\n.hcell.now{background:var(--surface-2)}\n.hcell[aria-pressed=\"true\"]{border-color:var(--rain);background:var(--rain-soft)}\n.hdetail{margin-top:8px;background:var(--surface-2);border-radius:16px;padding:12px 14px;animation:wxIn .18s ease-out}\n.dpanel .hdetail{background:var(--surface)}\n@keyframes wxIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}\n.hd-head{display:flex;align-items:center;gap:10px;margin-bottom:10px}\n.hd-head b{display:block;font-size:15px}\n.hd-head small{font-size:12px;color:var(--text-2)}\n.hd-ic{font-size:30px;line-height:1}\n.hd-head .hd-x{margin-left:auto!important;width:28px;height:28px;border-radius:50%;border:0;background:var(--grid);color:var(--text-2);cursor:pointer;font-size:12px;padding:0}\n.hd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}\n@media (max-width:600px){.hd-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hd-m{grid-template-columns:84px 1fr 34px}}\n.hd-item{background:var(--surface);border-radius:12px;padding:8px 10px}\n.dpanel .hd-item{background:var(--surface-2)}\n.hd-item .k{font-size:11px;color:var(--text-2)}\n.hd-item .v{font-size:18px;font-weight:700;font-variant-numeric:tabular-nums}\n.hd-item .s{font-size:11px;color:var(--text-2)}\n.hd-mt{font-size:11px;color:var(--text-2);margin:10px 0 4px}\n.hd-m{display:grid;grid-template-columns:92px 1fr 36px;align-items:center;gap:8px;font-size:12px;padding:2px 0}\n.hd-m i{height:6px;border-radius:3px;background:var(--grid);position:relative;overflow:hidden;display:block}\n.hd-m i em{position:absolute;left:0;top:0;bottom:0;background:var(--rain);border-radius:3px;display:block}\n.hd-m b{text-align:right;font-variant-numeric:tabular-nums}\n.hcell .t{font-size:12px;color:var(--text-2);white-space:nowrap}\n.hcell.now .t,.hcell.day0 .t{color:var(--text);font-weight:700}\n.hcell .i{font-size:24px;line-height:1.5}\n.hcell .p{font-size:11px;color:var(--rain);font-weight:700;height:16px}\n.hcell .c{font-size:16px;font-weight:600;font-variant-numeric:tabular-nums}\n\n\n.drow{display:grid;grid-template-columns:64px 34px 46px 34px 1fr 34px 14px;align-items:center;gap:8px;padding:10px 6px;margin:0 -6px;border-top:1px solid var(--border);cursor:pointer;border-radius:12px;outline:none;-webkit-tap-highlight-color:transparent}\n.drow:first-child{border-top:0}\n.drow:hover,.drow:focus-visible{background:var(--surface-2)}\n.drow .chev{color:var(--text-2);font-size:18px;line-height:1;transition:transform .2s;text-align:center}\n.drow[aria-expanded=\"true\"]{background:var(--surface-2);border-radius:12px 12px 0 0}\n.drow[aria-expanded=\"true\"] .chev{transform:rotate(90deg)}\n.dpanel{background:var(--surface-2);margin:0 -6px;padding:4px 8px 10px;border-radius:0 0 12px 12px}\n.dpanel .dnote{font-size:12px;color:var(--text-2);padding:4px 4px 8px}\n.dpanel .hcell.now{background:var(--surface)}\n.drow .dn b{display:block;font-size:15px}\n.drow .dn small{font-size:11px;color:var(--text-2)}\n.drow .di{font-size:24px;text-align:center}\n.drow .dp{font-size:13px;font-weight:700;color:var(--rain);font-variant-numeric:tabular-nums}\n.drow .dp.low{color:var(--text-2);font-weight:500}\n.drow .lo,.drow .hi{font-size:15px;font-variant-numeric:tabular-nums;text-align:right}\n.drow .lo{color:var(--text-2)}\n.drow .hi{font-weight:700;text-align:left}\n.tbar{height:6px;border-radius:3px;background:var(--grid);position:relative}\n.tbar i{position:absolute;top:0;bottom:0;border-radius:3px;background:linear-gradient(90deg,#5aa9f5,#f6c343,#f47230)}\n.drow .meta{grid-column:2 / -1;display:flex;gap:6px;flex-wrap:wrap;margin-top:-2px}\n.chip{font-size:11px;padding:2px 8px;border-radius:999px;background:var(--surface-2);color:var(--text-2);white-space:nowrap}\n.chip.rain{background:var(--rain-soft);color:var(--rain)}\n\n\n.chart{position:relative}\n.chart svg{display:block;width:100%;height:auto;overflow:visible}\n.chart text{fill:var(--text-2);font-size:11px}\n.chart .gl{stroke:var(--grid);stroke-width:1}\n.chart .gd{stroke:var(--border);stroke-width:1;stroke-dasharray:2 3}\n.tip{position:absolute;pointer-events:none;background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:8px 10px;font-size:12px;box-shadow:0 4px 14px rgba(0,0,0,.14);white-space:nowrap;display:none;z-index:10}\n.tip b{display:block;margin-bottom:2px}\n.tip .sw{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px;vertical-align:middle}\n.legend{display:flex;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--text-2);margin-top:6px}\n.legend .sw{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-2px}\n\n\n.scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}\n.heat{border-collapse:separate;border-spacing:3px;font-size:12px}\n.heat th{font-weight:500;color:var(--text-2);padding:4px 6px;white-space:nowrap}\n.heat th.m{text-align:left;color:var(--text)}\n.heat td{width:40px;min-width:40px;height:32px;text-align:center;border-radius:6px;font-variant-numeric:tabular-nums;font-weight:600}\n.cmp{border-collapse:collapse;font-size:13px;width:100%}\n.cmp th,.cmp td{padding:7px 8px;border-bottom:1px solid var(--border);text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums}\n.cmp th{font-weight:500;color:var(--text-2);font-size:12px}\n.cmp td.m{text-align:left;font-weight:600}\n.cmp td.m small{display:block;font-size:11px;font-weight:500;color:var(--text-2)}\n.cmp tr.hr td{background:var(--rain-soft)}\n.cmp tr.hr td.m small{color:var(--rain);font-weight:700}\n.cmp .hi{color:var(--temp)} .cmp .pr{color:var(--rain);font-size:12px}\n.cmp .na{color:var(--text-2)}\n\n.wx-foot{margin-top:16px;padding:0 6px;font-size:12px;color:var(--text-2)}\n.wx-foot a{color:inherit}\n.wx-foot ul{padding-left:18px;margin:6px 0}\n\n@media (max-width:600px){\n  .wx-root{padding:12px;border-radius:18px}\n  .wx-brand{display:none}\n  .hero{padding:18px 16px 14px}\n  .hero-temp{font-size:64px}\n  .hero-ic{font-size:46px}\n  .hero-stats{grid-template-columns:repeat(2,1fr)}\n  .card{padding:14px}\n  .drow{grid-template-columns:50px 28px 38px 28px 1fr 28px 10px;gap:6px}\n}\n\n\n.wx-root{text-align:left;font-size:15px;margin:0 auto!important;border:0}\n.wx-root table,.wx-root tr,.wx-root th,.wx-root td{border-left:0;border-right:0;border-top:0;background-color:transparent;box-shadow:none;margin:0}\n.wx-root table{width:auto;max-width:none}\n.wx-root .wx-days,.wx-root .cmp{width:100%}\n.wx-root h1,.wx-root h2{font-family:inherit;text-transform:none;letter-spacing:normal;padding:0;border:0;background:none}\n.wx-root p,.wx-root ul{margin-top:0}\n.wx-root button{text-transform:none;letter-spacing:normal;box-shadow:none;line-height:1.4;height:auto;margin:0}\n.wx-root input{height:auto;margin:0;box-shadow:none}\n.wx-root .heat td{padding:0}\n.wx-root .heat th{background:none}\n.wx-root svg{max-width:100%}\n.wx-root svg line,.wx-root svg path,.wx-root svg polygon,.wx-root svg polyline{vector-effect:non-scaling-stroke}\n";
document.head.appendChild(st);
host.innerHTML = "<div class=\"wx-root\" id=\"wx\">\n  <div class=\"wx-top\">\n    <div class=\"wx-brand\">☂️ 날씨 확률</div>\n    <div class=\"wx-search\">\n      <input id=\"wx-q\" type=\"search\" placeholder=\"도시 검색 (예: 부산, 제주, Tokyo)\" autocomplete=\"off\" aria-label=\"도시 검색\">\n      <button id=\"wx-go\" class=\"ibtn\" type=\"button\" title=\"검색\" aria-label=\"검색\">🔍</button>\n      <button id=\"wx-geo\" class=\"ibtn\" type=\"button\" title=\"현재 위치\" aria-label=\"현재 위치\">📍</button>\n      <div class=\"wx-results\" id=\"wx-results\" role=\"listbox\"></div>\n    </div>\n  </div>\n\n  <section class=\"hero\" id=\"wx-hero\">\n    <div class=\"hero-loc\" id=\"wx-place\">위치 확인 중…</div>\n    <div class=\"hero-main\"><div class=\"hero-temp\" id=\"wx-temp\">--°</div><div class=\"hero-ic\" id=\"wx-ic\"></div></div>\n    <div class=\"hero-cond\" id=\"wx-cond\">&nbsp;</div>\n    <div class=\"hero-hl\" id=\"wx-hl\">&nbsp;</div>\n    <div class=\"hero-radar\" id=\"wx-radar\"></div>\n    <div class=\"hero-stats\" id=\"wx-tiles\"></div>\n  </section>\n\n  <div id=\"wx-status\" class=\"wx-status\">불러오는 중…</div>\n  <div id=\"wx-body\" hidden>\n    <section class=\"card\">\n      <h2>📡 실시간 레이더</h2>\n      <div class=\"rmap\" id=\"rm\">\n        <canvas aria-label=\"현재 위치 주변 강수 레이더 지도\"></canvas>\n        <div class=\"rm-time\" id=\"rm-time\">레이더 불러오는 중…</div>\n        <div class=\"rm-zoom\"><button type=\"button\" id=\"rm-mode\" class=\"rm-mode\" aria-label=\"위성 사진으로 보기\" aria-pressed=\"false\">위성</button><button type=\"button\" id=\"rm-in\" aria-label=\"확대\">+</button><button type=\"button\" id=\"rm-out\" aria-label=\"축소\">−</button><button type=\"button\" id=\"rm-cloud\" aria-label=\"구름 표시\" aria-pressed=\"true\" title=\"위성 구름 켜기/끄기\">☁️</button></div>\n        <div class=\"rm-attr\">© <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener\">OpenStreetMap</a> · RainViewer · NASA GIBS/JMA</div>\n      </div>\n      <div class=\"rm-ctrl\"><button type=\"button\" id=\"rm-play\" aria-label=\"재생\">▶</button><input type=\"range\" id=\"rm-slider\" min=\"0\" max=\"0\" value=\"0\" aria-label=\"레이더 시각\"></div>\n      <div class=\"rm-legend\" id=\"rm-legend\"></div>\n      <p class=\"sub\" id=\"rm-note\" style=\"margin:6px 0 0\"></p>\n    </section>\n    <section class=\"card\">\n      <h2>🕒 시간별 예보</h2>\n      <div class=\"hstrip\" id=\"wx-hours\"></div><div class=\"hdetail\" hidden></div>\n    </section>\n\n    <section class=\"card\">\n      <h2>📅 16일 예보</h2>\n      <p class=\"sub\"><b style=\"color:var(--rain)\">파란 숫자</b> = 하루 1mm 이상 비·눈이 올 확률 (오늘은 남은 시간 기준)</p>\n      <div id=\"wx-days\"></div>\n    </section>\n\n    <section class=\"card\">\n      <h2>☔ 시간별 강수 확률 · 72시간</h2>\n      <p class=\"sub\">해당 1시간 동안 0.1mm 이상 비·눈이 내리는 시나리오의 비율</p>\n      <div class=\"chart\" id=\"ch-rain\"></div>\n    </section>\n\n    <section class=\"card\">\n      <h2>🌡️ 시간별 기온 · 72시간</h2>\n      <p class=\"sub\">음영이 넓을수록 예보가 불확실합니다.</p>\n      <div class=\"chart\" id=\"ch-temp\"></div>\n      <div class=\"legend\"><span><i class=\"sw\" style=\"background:var(--temp)\"></i>중앙값</span><span><i class=\"sw\" style=\"background:var(--temp-band)\"></i>시나리오 80% 범위</span></div>\n    </section>\n\n    <details class=\"card\">\n      <summary>🌐 기관별 비 올 확률</summary>\n      <p class=\"sub\">기관끼리 의견이 갈리면 예보 신뢰도가 낮다는 뜻입니다.</p>\n      <div class=\"scroll\"><table class=\"heat\" id=\"wx-heat\"></table></div>\n    </details>\n\n    <details class=\"card\">\n      <summary>📊 모델별 예보 비교 (7일)</summary>\n      <p class=\"sub\">각국 기상 모델의 단일 예보값. 최저/최고 기온(°C)과 강수량(mm). 격자가 촘촘할수록(★) 동네 단위 차이를 더 잘 반영합니다. 고해상도 모델은 예보 기간이 2~3일로 짧고, “—”는 예보 기간 밖입니다.</p>\n      <div class=\"scroll\"><table class=\"cmp\" id=\"wx-cmp\"></table></div>\n    </details>\n  </div>\n\n  <div class=\"wx-foot\">\n    <details>\n      <summary style=\"cursor:pointer\"><b>확률은 어떻게 계산하나요?</b></summary>\n      <ul>\n        <li>기상기관은 초기 조건을 조금씩 바꿔 같은 예보를 수십 번 돌립니다(앙상블). ECMWF(유럽), GFS(미국), ICON(독일), GEM(캐나다)의 앙상블 시나리오를 모두 모아, 조건을 만족하는 시나리오의 비율을 확률로 표시합니다.</li>\n        <li>비: 하루 1mm 이상 · 눈: 적설 0.5cm 이상 · 강풍: 풍속 10m/s 이상 · 오늘은 지금부터 남은 시간 기준.</li>\n        <li>기상청 공식 강수확률과 정의가 달라 수치가 다를 수 있습니다. 중요한 일정은 <a href=\"https://www.weather.go.kr\" target=\"_blank\" rel=\"noopener\">기상청</a> 예보도 함께 확인하세요.</li>\n      </ul>\n    </details>\n    날씨 데이터: <a href=\"https://open-meteo.com/\" target=\"_blank\" rel=\"noopener\">Open-Meteo.com</a> (CC BY 4.0) · 지역명: <a href=\"https://www.bigdatacloud.com/\" target=\"_blank\" rel=\"noopener\">BigDataCloud</a> · 레이더: <a href=\"https://www.rainviewer.com/\" target=\"_blank\" rel=\"noopener\">RainViewer</a> · 업데이트 <span id=\"wx-upd\">-</span>\n  </div>\n</div>\n";
(function(){
"use strict";
const $ = id => document.getElementById(id);
const DOW = ["일","월","화","수","목","금","토"];
const ENS_MODELS = "ecmwf_ifs025,gfs025,icon_seamless,gem_global";
// [모델 키, 이름, 격자 해상도, 고해상도 강조 여부]
const DET_MODELS = [
  ["jma_msm","JMA 고해상도 (일본)","5km",true],["kma_seamless","기상청 KMA (한국)","1.5–12km",true],
  ["ecmwf_ifs","ECMWF (유럽)","9km"],["gfs_seamless","GFS (미국)","13–25km"],
  ["icon_seamless","ICON (독일)","13km"],["ukmo_seamless","UKMO (영국)","10km"],
  ["meteofrance_seamless","Météo-France","25km"],["gem_seamless","GEM (캐나다)","15km"]
];
const ENS_NAME = k => k.includes("ecmwf") ? "ECMWF (유럽)" : k.includes("gefs")||k.includes("gfs") ? "GFS (미국)"
  : k.includes("icon") ? "ICON (독일)" : k.includes("gem") ? "GEM (캐나다)" : k;
// 현재 날씨 합의에 쓰는 결정론 모델
const CONS_MODELS = ["jma_msm","ecmwf_ifs","gfs_seamless","icon_seamless","ukmo_seamless","gem_seamless"];
const VARS = ["precipitation","temperature_2m","snowfall","wind_speed_10m","cloud_cover"];
const TH = {rainDay:1.0, rainHour:0.1, snowDay:0.5, wind:10, cloud:70};

let loc = null;

/* ---------- 위치 ---------- */
function initLocation(){
  const p = new URLSearchParams(location.search);
  if (p.get("lat") && p.get("lon")) return {lat:+p.get("lat"), lon:+p.get("lon"), name:p.get("name")||"", admin:"", auto:!p.get("name")};
  try { const s = JSON.parse(localStorage.getItem("wx-loc")); if (s && isFinite(s.lat)) { if (!s.name || s.name === "현재 위치") s.auto = true; return s; } } catch(e){}
  return {lat:37.5665, lon:126.978, name:"서울", admin:"대한민국"};
}
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function showPlace(){
  const l = loc;
  const name = l.name || (l.auto ? "현재 위치 확인 중…" : "선택한 위치");
  $("wx-place").innerHTML = `${l.auto ? "📍 " : ""}${esc(name)}` + (l.admin ? `<small>${esc(l.admin)}</small>` : "");
}
function saveLoc(){ try { const {lat,lon,name,admin,auto} = loc; localStorage.setItem("wx-loc", JSON.stringify({lat,lon,name,admin,auto})); } catch(e){} }

// 좌표 → 지역 이름 (예: 청주시 서원구 · 충청북도)
async function reverseName(l){
  try{
    const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${l.lat}&longitude=${l.lon}&localityLanguage=ko`);
    const d = await r.json();
    const adm = (d.localityInfo && d.localityInfo.administrative || []).filter(a => a.name);
    const lv = n => (adm.find(a => a.adminLevel === n) || {}).name;
    const city = d.city || lv(6) || d.locality;
    const gu = lv(7);
    const name = [city, gu && gu !== city ? gu : ""].filter(Boolean).join(" ") || d.principalSubdivision || "현재 위치";
    const sub = [d.principalSubdivision && d.principalSubdivision !== city ? d.principalSubdivision : "",
                 d.locality && d.locality !== city && d.locality !== gu ? d.locality : ""].filter(Boolean).join(" · ");
    if (loc !== l) return;
    l.name = name; l.admin = sub || d.countryName || "";
  }catch(e){
    if (loc !== l) return;
    l.name = "현재 위치"; l.admin = `${l.lat.toFixed(2)}, ${l.lon.toFixed(2)}`;
  }
  showPlace(); saveLoc();
}

function setLocation(l){
  loc = l;
  showPlace(); saveLoc();
  if (l.auto) reverseName(l);
  load();
}

async function search(){
  const q = $("wx-q").value.trim(); if (!q) return;
  const box = $("wx-results");
  box.style.display = "block"; box.innerHTML = `<button disabled>검색 중…</button>`;
  try{
    const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=8&language=ko&format=json`);
    const d = await r.json();
    if (!d.results || !d.results.length){ box.innerHTML = `<button disabled>“${esc(q)}” 결과가 없습니다</button>`; return; }
    box.innerHTML = "";
    d.results.forEach(x => {
      const b = document.createElement("button");
      b.type = "button";
      const admin = [x.admin1, x.country].filter(Boolean).join(" · ");
      b.innerHTML = `<b>${esc(x.name)}</b> <span style="color:var(--text-2);font-size:12px">${esc(admin)}</span>`;
      b.onclick = () => { box.style.display="none"; $("wx-q").value=""; setLocation({lat:x.latitude, lon:x.longitude, name:x.name, admin}); };
      box.appendChild(b);
    });
  }catch(e){ box.innerHTML = `<button disabled>검색 실패: 네트워크를 확인하세요</button>`; }
}
$("wx-go").onclick = search;
$("wx-q").addEventListener("keydown", e => { if (e.key === "Enter") search(); if (e.key === "Escape") $("wx-results").style.display="none"; });
document.addEventListener("click", e => { if (!e.target.closest(".wx-search")) $("wx-results").style.display="none"; });
$("wx-geo").onclick = () => {
  if (!navigator.geolocation) return alert("이 브라우저는 위치 기능을 지원하지 않습니다.");
  $("wx-geo").textContent = "⏳";
  navigator.geolocation.getCurrentPosition(p => {
    $("wx-geo").textContent = "📍";
    setLocation({lat:+p.coords.latitude.toFixed(4), lon:+p.coords.longitude.toFixed(4), name:"", admin:"", auto:true});
  }, () => { $("wx-geo").textContent = "📍"; alert("위치 권한이 거부되었거나 위치를 찾을 수 없습니다."); }, {timeout:10000});
};

/* ---------- 통계 ---------- */
const pct = (arr, p) => { if (!arr.length) return NaN; const a = [...arr].sort((x,y)=>x-y); const i=(a.length-1)*p, lo=Math.floor(i), hi=Math.ceil(i); return a[lo]+(a[hi]-a[lo])*(i-lo); };
const sum = a => a.reduce((s,v)=>s+v,0);

function parseMembers(hourly){
  // 키 예: precipitation_member07_ecmwf_ifs025_ensemble / precipitation_ncep_gefs025(control)
  const members = {};
  for (const k in hourly){
    const v = VARS.find(v => k.startsWith(v + "_"));
    if (!v) continue;
    const suffix = k.slice(v.length + 1);
    const model = suffix.replace(/^member\d+_?/, "");
    (members[suffix] ||= {model, data:{}}).data[v] = hourly[k];
  }
  return Object.values(members).filter(m => m.data.precipitation);
}

function analyze(ens){
  const t = ens.hourly.time;
  const members = parseMembers(ens.hourly);
  const dates = [], byDate = {};
  t.forEach((s,i) => { const d = s.slice(0,10); if (!byDate[d]){ byDate[d]=[]; dates.push(d); } byDate[d].push(i); });

  const models = [...new Set(members.map(m=>m.model))];
  const nowLocal = new Date(Date.now() + ens.utc_offset_seconds*1000).toISOString().slice(0,13);
  const days = dates.map(date => {
    // 오늘은 이미 지난 시간을 빼고 '남은 시간' 기준으로 비·눈·바람 확률 계산 (기온은 하루 전체)
    const all = byDate[date];
    const rest = all.filter(i => t[i].slice(0,13) >= nowLocal);
    const idx = date === nowLocal.slice(0,10) && rest.length ? rest : all;
    const res = {date, partial: idx !== all, n:0, rain:0, snow:0, wind:0, cloud:0, tmax:[], tmin:[], psum:[], byModel:{}};
    models.forEach(m => res.byModel[m] = {n:0, rain:0});
    members.forEach(m => {
      const P = idx.map(i => m.data.precipitation[i]).filter(v => v != null);
      if (P.length < idx.length * 0.8) return;
      const T = all.map(i => m.data.temperature_2m?.[i]).filter(v => v != null);
      const S = idx.map(i => m.data.snowfall?.[i]).filter(v => v != null);
      const W = idx.map(i => m.data.wind_speed_10m?.[i]).filter(v => v != null);
      const C = idx.map(i => m.data.cloud_cover?.[i]).filter(v => v != null);
      const ps = sum(P), rained = ps >= TH.rainDay;
      res.n++; res.psum.push(ps);
      if (rained) res.rain++;
      if (S.length && sum(S) >= TH.snowDay) res.snow++;
      if (W.length && Math.max(...W) >= TH.wind) res.wind++;
      if (C.length && sum(C)/C.length >= TH.cloud) res.cloud++;
      if (T.length){ res.tmax.push(Math.max(...T)); res.tmin.push(Math.min(...T)); }
      const bm = res.byModel[m.model]; bm.n++; if (rained) bm.rain++;
    });
    return res;
  }).filter(d => d.n >= 10);

  // i번째 시각의 시나리오 통계
  const hourStat = i => {
    const P = [], T = [], C = [], Wd = [], S = [], bm = {};
    members.forEach(m => {
      const d = m.data, p = d.precipitation[i], tt = d.temperature_2m?.[i], c = d.cloud_cover?.[i], w = d.wind_speed_10m?.[i], sn = d.snowfall?.[i];
      if (p != null){ P.push(p); const b = bm[m.model] ||= [0,0]; b[0]++; if (p >= TH.rainHour) b[1]++; }
      if (tt != null) T.push(tt); if (c != null) C.push(c); if (w != null) Wd.push(w); if (sn != null) S.push(sn);
    });
    if (!P.length || !T.length) return null;
    return {time:t[i], prob: P.filter(v => v >= TH.rainHour).length / P.length, pmed:pct(P,.5), p90:pct(P,.9),
      t10:pct(T,.1), t50:pct(T,.5), t90:pct(T,.9), c50:C.length ? pct(C,.5) : 0, n:P.length,
      w50:Wd.length ? pct(Wd,.5) : NaN, w90:Wd.length ? pct(Wd,.9) : NaN,
      snow:S.length ? S.filter(v => v > 0).length / S.length : 0, byModel:bm};
  };
  // 특정 날짜의 시간별 통계 (오늘은 지금부터)
  const hoursOfDay = date => (byDate[date] || []).filter(i => t[i].slice(0,13) >= nowLocal).map(hourStat).filter(Boolean);

  // 시간별 (현재 시각부터 72시간)
  let start = t.findIndex(s => s.slice(0,13) >= nowLocal); if (start < 0) start = 0;
  const hours = [];
  for (let i = start; i < Math.min(t.length, start + 72); i++){ const h = hourStat(i); if (h) hours.push(h); }
  return {days, hours, hoursOfDay, models, memberCount: members.length, offset: ens.utc_offset_seconds};
}

/* ---------- 아이콘·문구 ---------- */
const fmtP = x => Math.round(x*100) + "%";
const dayLabel = (date, i0) => {
  const d = new Date(date + "T12:00:00");
  const rel = i0 === 0 ? "오늘" : i0 === 1 ? "내일" : i0 === 2 ? "모레" : DOW[d.getDay()] + "요일";
  return {rel, md:`${d.getMonth()+1}/${d.getDate()}`, dow:DOW[d.getDay()]};
};
function icon(d){
  const r = d.rain/d.n, s = d.snow/d.n, c = d.cloud/d.n;
  if (s >= .5) return ["❄️","눈"];
  if (r >= .6) return ["🌧️","비"];
  if (r >= .3) return ["🌦️","비 가능성"];
  if (c >= .6) return ["☁️","흐림"];
  if (c >= .3) return ["⛅","구름 조금"];
  return ["☀️","맑음"];
}
// WMO 날씨 코드 → [설명, 그룹]
const WMO = c => c === 0 ? ["맑음","clear"] : c === 1 ? ["대체로 맑음","clear"] : c === 2 ? ["구름 조금","partly"]
  : c === 3 ? ["흐림","cloudy"] : c <= 48 ? ["안개","fog"] : c <= 57 ? ["이슬비","rain"] : c <= 67 ? ["비","rain"]
  : c <= 77 ? ["눈","snow"] : c <= 82 ? ["소나기","rain"] : c <= 86 ? ["눈 소나기","snow"] : ["뇌우","storm"];
const GROUP_ICON = {clear:["☀️","🌙"], partly:["⛅","☁️"], cloudy:["☁️","☁️"], fog:["🌫️","🌫️"], rain:["🌧️","🌧️"], snow:["❄️","❄️"], storm:["⛈️","⛈️"]};
function hourIcon(h, night){
  if (h.prob >= .5) return h.t50 <= 0.5 ? "❄️" : "🌧️";
  if (h.prob >= .25) return night ? "🌧️" : "🌦️";
  if (h.c50 >= 75) return "☁️";
  if (h.c50 >= 35) return night ? "☁️" : "⛅";
  return night ? "🌙" : "☀️";
}
const seqColor = p => { const s = ["--seq-0","--seq-1","--seq-2","--seq-3","--seq-4","--seq-5","--seq-6"]; return `var(${s[Math.min(6, Math.round(p*6))]})`; };
const isDark = () => false;

/* ---------- 화면 ---------- */
function render(a, det, cur, cons, radar, todayStr){
  const {days, hours} = a;
  const todayIdx = days.findIndex(d => d.date === todayStr);
  const view = days.slice(todayIdx < 0 ? 0 : todayIdx);
  const t0 = view[0], t1 = view[1];

  // 낮/밤 판별 (일출·일몰)
  const sun = {};
  if (cur && cur.daily) cur.daily.time.forEach((d,i) => sun[d] = [cur.daily.sunrise[i], cur.daily.sunset[i]]);
  const isNight = s => { const z = sun[s.slice(0,10)]; if (!z) { const h = +s.slice(11,13); return h < 7 || h >= 18; } return s < z[0] || s >= z[1]; };

  // 히어로
  const c = cur && cur.current;
  const nowT = c ? c.temperature_2m : hours[0].t50;
  const day = c ? !!c.is_day : !isNight(hours[0].time);
  // 현재 날씨 = 여러 모델의 합의 + 실시간 레이더 (모델 하나만 믿지 않음)
  let cond, group;
  const ch = cons && cons.hourly, votes = [], clouds = [];
  const ci = ch ? ch.time.findIndex(s => s.slice(0,13) === hours[0].time.slice(0,13)) : -1;
  if (ci >= 0) CONS_MODELS.forEach(m => {
    const code = ch[`weather_code_${m}`]?.[ci], cl = ch[`cloud_cover_${m}`]?.[ci], pr = ch[`precipitation_${m}`]?.[ci];
    if (code == null && cl == null) return;
    if (cl != null) clouds.push(cl);
    votes.push((pr != null && pr > 0) || (code != null && code >= 51));
  });
  const wetShare = votes.length ? votes.filter(Boolean).length / votes.length : 0;
  const cloudMed = clouds.length ? pct(clouds,.5) : hours[0].c50;
  const cold = nowT <= 1;
  let rl = null, nc = null;
  // 레이더 예측: 해당 시간(중간 시점)이 레이더 영상 시각부터 몇 분 뒤인지 계산
  const leadOf = h => (Date.parse(h.time + ":00Z") / 1000 - a.offset - nc.frameTime) / 60 + 30;
  const ncAt = h => {
    if (!nc || h.time.slice(0,13) === hours[0].time.slice(0,13)) return null;
    const lead = leadOf(h); if (lead <= 0 || lead > 150) return null;
    const f = nc.at(lead); return f ? {...f, lead: Math.round(lead)} : null;
  };
  const ncSummary = () => {
    if (!nc) return "";
    for (let L = 10; L <= 120; L += 10){
      const f = nc.at(L); if (!f) return "";
      if (rl && !f.wet) return ` · 레이더 예측: <b>약 ${L}분 뒤 그칠 듯</b>`;
      if (!rl && f.wet) return ` · 레이더 예측: <b>약 ${L}분 뒤 ${f.level.name} 시작 가능</b>`;
    }
    return rl ? " · 레이더 예측: 2시간 안에는 계속될 듯" : " · 레이더 예측: 2시간 안에 다가오는 비구름 없음";
  };
  // 현재 날씨 카드 그리기 (레이더가 갱신되면 이것만 다시 호출)
  const paintNow = () => {
  rl = radar && radar.wet ? (radar.level || precipLevel(10, cold)) : null;
  const age = radar ? Math.max(0, Math.round((Date.now() / 1000 - radar.frameTime) / 60)) : 0;
  if (rl){ group = rl.snow ? "snow" : (rl.name === "강한 비" || rl.name === "폭우") ? "storm" : "rain"; cond = rl.name; }
  else if (wetShare >= .5){ group = cold ? "snow" : "rain"; cond = cold ? "약한 눈 가능" : "약한 비 가능"; }
  else if (cloudMed >= 75){ group = "cloudy"; cond = "흐림"; }
  else if (cloudMed >= 35){ group = "partly"; cond = "구름 조금"; }
  else if (c){ [cond, group] = WMO(c.weather_code); if (group !== "fog" && group !== "clear") { group = "clear"; cond = "맑음"; } }
  else { group = "clear"; cond = "맑음"; }
  const nModels = votes.length;
  $("wx-radar").innerHTML = radar
    ? (rl ? `📡 실시간 레이더(${age}분 전): <b>현재 위치에 ${rl.name}</b> (${rl.rate})` : `📡 실시간 레이더(${age}분 전): 근처에 비구름 없음`)
      + ncSummary() + (nModels ? ` · 모델 ${nModels}개 중 ${votes.filter(Boolean).length}개가 비 예상` : "")
    : (nModels ? `모델 ${nModels}개 중 ${votes.filter(Boolean).length}개가 지금 비 예상 · 구름 ${Math.round(cloudMed)}%` : "");
  const hero = $("wx-hero");
  hero.className = "hero sky-" + group + (group === "clear" || group === "partly" ? (day ? "-day" : "-night") : "");
  $("wx-temp").textContent = Math.round(nowT) + "°";
  $("wx-ic").textContent = rl ? rl.icon : GROUP_ICON[group][day ? 0 : 1];
  $("wx-cond").textContent = cond;
  };
  paintNow();
  $("wx-hl").innerHTML = `최고 ${Math.round(pct(t0.tmax,.5))}° · 최저 ${Math.round(pct(t0.tmin,.5))}°` +
    (c ? ` · 체감 ${Math.round(c.apparent_temperature)}°<br>습도 ${c.relative_humidity_2m}% · 바람 ${c.wind_speed_10m.toFixed(1)}m/s` : "");

  const week = view.slice(0,7);
  const peak = week.reduce((b,d) => d.rain/d.n > b.rain/b.n ? d : b, week[0]);
  const pk = dayLabel(peak.date, view.indexOf(peak));
  const next6 = Math.max(0, ...hours.slice(0,6).map(h=>h.prob));
  const stat = (l, v) => `<div class="hstat"><div class="l">${l}</div><div class="v">${v}</div></div>`;
  $("wx-tiles").innerHTML =
    stat(t0.partial ? "☔ 오늘 남은 시간" : "☔ 오늘 비", fmtP(t0.rain/t0.n)) +
    stat("☔ 내일 비", t1 ? fmtP(t1.rain/t1.n) : "–") +
    stat("⏱️ 6시간 내 비", fmtP(next6)) +
    stat("📅 주간 비 최고", `${fmtP(peak.rain/peak.n)}<small>${pk.rel.replace("요일","")}</small>`);

  const hourByTime = {};
  const nowKey = hours[0].time.slice(0,13);
  const radarAt = h => rl && h.time.slice(0,13) === nowKey ? rl : null;
  const cell = (h, lab, cls) => { hourByTime[h.time] = h; const f = ncAt(h), r = radarAt(h) || (f && f.wet ? {...f.level, name: "📡" + f.level.name} : null); return `<div class="hcell${cls}" data-time="${h.time}" role="button" tabindex="0" aria-pressed="false" title="눌러서 자세히 보기">
      <div class="t">${lab}</div><div class="i">${r ? r.icon : hourIcon(h, isNight(h.time))}</div>
      <div class="p">${r ? r.name : h.prob >= .1 ? fmtP(h.prob) : ""}</div><div class="c">${Math.round(h.t50)}°</div></div>`; };
  const ICON_TEXT = {"☀️":"맑음","🌙":"맑음","⛅":"구름 조금","☁️":"흐림","🌦️":"비 올 수도 있음","🌧️":"비","❄️":"눈"};
  // 시간 상세 패널 내용
  const hourDetail = h => {
    const r = radarAt(h), f = ncAt(h), hr = +h.time.slice(11,13);
    const ic = r ? r.icon : f && f.wet ? f.level.icon : hourIcon(h, isNight(h.time));
    const snowy = h.t50 <= 1;
    const condText = r ? `지금 ${r.name} 관측 중 (레이더)`
      : f && f.wet ? `레이더 예측: ${f.level.name} 가능`
      : h.prob >= .25 ? `${amountName(Math.max(h.pmed, h.p90 / 2), snowy)} 가능`
      : ICON_TEXT[ic] || "";
    const L = dayLabel(h.time.slice(0,10), Math.round((new Date(h.time.slice(0,10)) - new Date(todayStr)) / 864e5));
    const item = (k, v, sub) => `<div class="hd-item"><div class="k">${k}</div><div class="v">${v}</div>${sub ? `<div class="s">${sub}</div>` : ""}</div>`;
    const items = [
      ...(f ? [item("📡 레이더 예측", f.wet ? f.level.name : "비구름 없음",
        `${nc.still ? "주변에 비구름이 적어 이동 계산 생략" : `비구름 ${nc.dir} 시속 ${Math.round(nc.speed)}km`} · 정확도 ${f.lead <= 60 ? "보통" : "낮음"}`)] : []),
      ...(r ? [item("📡 레이더 관측", r.name, `${r.rate} · ${Math.max(0, Math.round((Date.now() / 1000 - radar.frameTime) / 60))}분 전`)] : []),
      item("🌡️ 기온", `${h.t50.toFixed(1)}°`, `80% 범위 ${h.t10.toFixed(1)}° ~ ${h.t90.toFixed(1)}°`),
      item("☔ 비·눈 확률", fmtP(h.prob), `${h.n}개 시나리오 중 ${Math.round(h.prob*h.n)}개`),
      item("💧 예상 강수량", h.p90 < 0.05 ? "없음" : h.pmed < 0.05 ? "거의 없음" : `${h.pmed.toFixed(1)}mm`, h.p90 < 0.05 ? "" : `많으면 ${h.p90.toFixed(1)}mm`),
      item("💨 바람", isNaN(h.w50) ? "–" : `${h.w50.toFixed(1)}m/s`, isNaN(h.w90) ? "" : `강하면 ${h.w90.toFixed(1)}m/s`),
      item("☁️ 구름", `${Math.round(h.c50)}%`, h.c50 >= 75 ? "흐림" : h.c50 >= 35 ? "구름 조금" : "맑음"),
    ];
    if (h.snow >= .05 || h.t50 <= 2) items.push(item("❄️ 눈 확률", fmtP(h.snow), "적설이 생기는 시나리오 비율"));
    const models = Object.entries(h.byModel).map(([m,[n,r]]) =>
      `<div class="hd-m"><span>${ENS_NAME(m)}</span><i><em style="width:${n ? r/n*100 : 0}%"></em></i><b>${n ? fmtP(r/n) : "–"}</b></div>`).join("");
    return `<div class="hd-head"><span class="hd-ic">${ic}</span><div><b>${L.rel === "오늘" || L.rel === "내일" || L.rel === "모레" ? L.rel : L.md + " (" + L.dow + ")"} ${hr}시</b><small>${condText}</small></div>
      <button type="button" class="hd-x" aria-label="닫기">✕</button></div>
      <div class="hd-grid">${items.join("")}</div>
      <div class="hd-mt">기관별 비·눈 확률</div><div class="hd-models">${models}</div>`;
  };
  // 시간 칸 클릭 → 해당 줄 바로 아래 상세 패널 열기/닫기
  const toggleHour = c => {
    const strip = c.closest(".hstrip"), box = strip.nextElementSibling;
    const was = c.getAttribute("aria-pressed") === "true";
    strip.querySelectorAll('.hcell[aria-pressed="true"]').forEach(x => x.setAttribute("aria-pressed","false"));
    if (was){ box.hidden = true; return; }
    c.setAttribute("aria-pressed","true");
    box.innerHTML = hourDetail(hourByTime[c.dataset.time]); box.hidden = false;
  };
  const onHourEvent = e => {
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return false;
    const x = e.target.closest(".hd-x");
    if (x){ const box = x.closest(".hdetail"); box.hidden = true; box.previousElementSibling.querySelectorAll('.hcell[aria-pressed="true"]').forEach(c => c.setAttribute("aria-pressed","false")); return true; }
    const c = e.target.closest(".hcell[data-time]");
    if (!c) return false;
    if (e.type === "keydown") e.preventDefault();
    toggleHour(c); return true;
  };
  const isNow = h => h.time.slice(0,13) === hours[0].time.slice(0,13);

  // 레이더만 다시 읽어 현재 날씨 카드와 '지금' 칸 갱신
  nowRefresher = async () => {
    const my = reqId, [r, n] = await Promise.all([radarNow(loc.lat, loc.lon), radarNowcast(loc.lat, loc.lon)]);
    if (my !== reqId) return;
    if (r) radar = r;
    nc = n; paintNow();
    RadarMap.update(loc.lat, loc.lon, a.offset, n);
    const until = hours[Math.min(3, hours.length - 1)].time;
    document.querySelectorAll("#wx .hcell[data-time]").forEach(el => {
      if (el.dataset.time.slice(0,13) < nowKey || el.dataset.time > until) return;
      const pressed = el.getAttribute("aria-pressed") === "true";
      const cls = el.className.replace(/^hcell/, "");
      const tmp = document.createElement("div");
      tmp.innerHTML = cell(hourByTime[el.dataset.time], el.querySelector(".t").textContent, cls);
      const nu = tmp.firstElementChild; el.replaceWith(nu);
      if (pressed){ nu.setAttribute("aria-pressed","true"); const box = nu.closest(".hstrip").nextElementSibling; box.innerHTML = hourDetail(hourByTime[nu.dataset.time]); }
    });
  };

  // 시간별 스트립 (24시간)
  $("wx-hours").innerHTML = hours.slice(0,25).map((h,i) => {
    const hr = +h.time.slice(11,13);
    const lab = i === 0 ? "지금" : hr === 0 ? dayLabel(h.time.slice(0,10), 1).md : `${hr}시`;
    return cell(h, lab, (i===0?" now":"") + (hr===0&&i?" day0":""));
  }).join("");

  // 일별 리스트
  const los = view.map(d => pct(d.tmin,.5)), his = view.map(d => pct(d.tmax,.5));
  const gMin = Math.min(...los), gMax = Math.max(...his), span = Math.max(1, gMax - gMin);
  $("wx-days").innerHTML = view.map((d,i) => {
    const L = dayLabel(d.date, i), [ic, txt] = icon(d), r = d.rain/d.n;
    const lo = los[i], hi = his[i], pm = pct(d.psum,.5), p9 = pct(d.psum,.9);
    const chips = [];
    if (pm >= 0.1) chips.push(`<span class="chip rain">☔ 예상 ${pm.toFixed(1)}mm · 많으면 ${p9.toFixed(1)}mm</span>`);
    else if (p9 >= 1) chips.push(`<span class="chip rain">☔ 많으면 ${p9.toFixed(1)}mm</span>`);
    if (d.snow/d.n >= .05) chips.push(`<span class="chip">❄️ 눈 ${fmtP(d.snow/d.n)}</span>`);
    if (d.wind/d.n >= .05) chips.push(`<span class="chip">💨 강풍 ${fmtP(d.wind/d.n)}</span>`);
    return `<div class="drow" data-date="${d.date}" role="button" tabindex="0" aria-expanded="false" title="눌러서 시간별 예보 보기">
      <div class="dn"><b>${L.rel}</b><small>${L.md} (${L.dow})</small></div>
      <div class="di" title="${txt}" aria-label="${txt}">${ic}</div>
      <div class="dp${r < .1 ? " low" : ""}" title="비 올 확률">${fmtP(r)}</div>
      <div class="lo">${Math.round(lo)}°</div>
      <div class="tbar" title="80% 범위 ${Math.round(pct(d.tmin,.1))}° ~ ${Math.round(pct(d.tmax,.9))}°"><i style="left:${(lo-gMin)/span*100}%;width:${Math.max(4,(hi-lo)/span*100)}%"></i></div>
      <div class="hi">${Math.round(hi)}°</div>
      <div class="chev" aria-hidden="true">›</div>
      ${chips.length ? `<div class="meta">${chips.join("")}</div>` : ""}
    </div><div class="dpanel" hidden></div>`;
  }).join("");

  // 날짜를 누르면 그날의 시간별 예보 펼치기 (한 번에 하나만)
  const toggleDay = row => {
    const panel = row.nextElementSibling, open = row.getAttribute("aria-expanded") === "true";
    $("wx-days").querySelectorAll('.drow[aria-expanded="true"]').forEach(r => { r.setAttribute("aria-expanded","false"); r.nextElementSibling.hidden = true; });
    if (open) return;
    if (!panel.innerHTML){
      const list = a.hoursOfDay(row.dataset.date);
      const rain = list.filter(h => h.prob >= .3);
      const note = rain.length
        ? `☔ 비 가능성 높은 시간: <b>${+rain[0].time.slice(11,13)}시 ~ ${+rain[rain.length-1].time.slice(11,13)}시</b> (최고 ${fmtP(Math.max(...rain.map(h=>h.prob)))})`
        : "☀️ 비 가능성이 낮은 하루예요.";
      panel.innerHTML = list.length
        ? `<div class="dnote">${note}</div><div class="hstrip">${list.map(h => cell(h, isNow(h) ? "지금" : `${+h.time.slice(11,13)}시`, isNow(h) ? " now" : "")).join("")}</div><div class="hdetail" hidden></div>`
        : `<div class="dnote">이 날짜의 시간별 데이터가 없습니다.</div>`;
    }
    row.setAttribute("aria-expanded","true"); panel.hidden = false;
  };
  $("wx-days").onclick = e => { if (onHourEvent(e)) return; const row = e.target.closest(".drow"); if (row) toggleDay(row); };
  $("wx-hours").parentNode.onclick = $("wx-hours").parentNode.onkeydown = onHourEvent;
  $("wx-days").onkeydown = e => { if (onHourEvent(e)) return; const row = e.target.closest(".drow"); if (row && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggleDay(row); } };

  // 차트
  rainChart($("ch-rain"), hours);
  tempChart($("ch-temp"), hours);

  // 기관별 히트맵
  let hm = `<tr><th></th>${view.map((d,i)=>{const L=dayLabel(d.date,i);return `<th>${i<3?L.rel:L.md}<br><span style="font-size:11px">${L.dow}</span></th>`;}).join("")}</tr>`;
  a.models.forEach(m => {
    hm += `<tr><th class="m">${ENS_NAME(m)}</th>` + view.map(d => {
      const b = d.byModel[m];
      if (!b || b.n === 0) return `<td style="color:var(--text-2)">—</td>`;
      const p = b.rain / b.n, idx = Math.round(p*6);
      const fg = isDark() ? (idx >= 5 ? "#111" : "#efefef") : (idx >= 4 ? "#fff" : "#191919");
      return `<td style="background:${seqColor(p)};color:${fg}" title="${ENS_NAME(m)} · ${b.n}개 시나리오 중 ${b.rain}개">${fmtP(p)}</td>`;
    }).join("") + `</tr>`;
  });
  $("wx-heat").innerHTML = hm;

  // 모델 비교
  if (det){
    const dd = det.hourly.time, byD = {};
    dd.forEach((s,i)=>{ (byD[s.slice(0,10)] ||= []).push(i); });
    const dates = Object.keys(byD).filter(x => x >= todayStr).slice(0,7);
    let cm = `<thead><tr><th style="text-align:left">모델</th>${dates.map((d,i)=>{const L=dayLabel(d,i);return `<th>${i<3?L.rel:L.md} (${L.dow})</th>`;}).join("")}</tr></thead><tbody>`;
    DET_MODELS.forEach(([key,name,res,hiRes]) => {
      const T = det.hourly[`temperature_2m_${key}`], P = det.hourly[`precipitation_${key}`];
      if (!T) return;
      const cells = dates.map(d => {
        const tv = byD[d].map(i=>T[i]).filter(v=>v!=null), pv = byD[d].map(i=>P?.[i]).filter(v=>v!=null);
        const full = tv.length >= byD[d].length*0.8;
        // 고해상도 모델은 예보가 하루 중간에 끝나도 6시간 이상이면 표시
        if (!full && !(hiRes && tv.length >= 6)) return `<td class="na">—</td>`;
        const ps = sum(pv);
        const until = full ? "" : `<br><span class="na" style="font-size:11px">~${+dd[byD[d].filter(i=>T[i]!=null).pop()].slice(11,13)}시까지</span>`;
        return `<td>${Math.round(Math.min(...tv))}° / <span class="hi">${Math.round(Math.max(...tv))}°</span><br><span class="pr">${ps>=0.1?ps.toFixed(1)+"mm":"&nbsp;"}</span>${until}</td>`;
      });
      if (cells.every(x => x.includes('class="na"'))) return;
      cm += `<tr${hiRes ? ' class="hr"' : ""}><td class="m">${name}<small>${hiRes ? "★ " : ""}격자 ${res}</small></td>${cells.join("")}</tr>`;
    });
    $("wx-cmp").innerHTML = cm + "</tbody>";
  } else {
    $("wx-cmp").innerHTML = `<tr><td class="na">모델 비교 데이터를 불러오지 못했습니다.</td></tr>`;
  }
}

/* ---------- SVG 차트 ---------- */
const W = 900, PADL = 40, PADR = 10, PADT = 10;
function axisX(hours, x0, bw, H, PADB){
  let s = "";
  hours.forEach((h,i) => {
    const hr = +h.time.slice(11,13), x = x0 + i*bw;
    if (hr === 0 && i > 0) s += `<line class="gd" x1="${x}" x2="${x}" y1="${PADT}" y2="${H-PADB}"/>`;
    if (hr % 6 === 0){
      const d = new Date(h.time.slice(0,10)+"T12:00:00");
      const lab = hr === 0 ? `${d.getMonth()+1}/${d.getDate()}(${DOW[d.getDay()]})` : `${hr}시`;
      s += `<text x="${x + bw/2}" y="${H-PADB+16}" text-anchor="middle"${hr===0?' style="font-weight:600;fill:var(--text)"':""}>${lab}</text>`;
    }
  });
  return s;
}
function hover(el, svg, hours, bw, html){
  const tip = document.createElement("div"); tip.className = "tip"; el.appendChild(tip);
  const guide = svg.querySelector(".hv");
  const move = e => {
    const r = svg.getBoundingClientRect(), sx = (e.clientX - r.left) * (W / r.width);
    const i = Math.floor((sx - PADL) / bw);
    if (i < 0 || i >= hours.length){ out(); return; }
    guide.setAttribute("x", PADL + i*bw); guide.style.display = "";
    tip.innerHTML = html(hours[i]); tip.style.display = "block";
    const px = e.clientX - el.getBoundingClientRect().left;
    const left = px + 14 + tip.offsetWidth > el.clientWidth ? px - tip.offsetWidth - 14 : px + 14;
    tip.style.left = Math.max(0,left) + "px"; tip.style.top = "8px";
  };
  const out = () => { tip.style.display = "none"; guide.style.display = "none"; };
  svg.addEventListener("pointermove", move); svg.addEventListener("pointerleave", out);
}
const timeLabel = s => { const d = new Date(s.slice(0,10)+"T12:00:00"); return `${d.getMonth()+1}/${d.getDate()}(${DOW[d.getDay()]}) ${+s.slice(11,13)}시`; };

function rainChart(el, hours){
  const H = 200, PADB = 24, bw = (W-PADL-PADR)/hours.length, y = p => PADT + (1-p)*(H-PADT-PADB);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="시간별 강수 확률 막대 차트">`;
  [0,.25,.5,.75,1].forEach(p => s += `<line class="gl" x1="${PADL}" x2="${W-PADR}" y1="${y(p)}" y2="${y(p)}"/><text x="${PADL-6}" y="${y(p)+4}" text-anchor="end">${p*100}%</text>`);
  s += axisX(hours, PADL, bw, H, PADB);
  s += `<rect class="hv" y="${PADT}" width="${bw}" height="${H-PADT-PADB}" fill="var(--grid)" opacity=".6" style="display:none"/>`;
  hours.forEach((h,i) => {
    if (h.prob <= 0) return;
    const x = PADL + i*bw + 1, w = Math.max(1, bw-2), top = y(h.prob), base = y(0), ht = base-top, r = Math.min(2, w/2, ht);
    s += `<path d="M${x},${base}V${top+r}Q${x},${top} ${x+r},${top}H${x+w-r}Q${x+w},${top} ${x+w},${top+r}V${base}Z" fill="var(--rain)"/>`;
  });
  s += `<rect x="${PADL}" y="0" width="${W-PADL-PADR}" height="${H}" fill="transparent"/></svg>`;
  el.innerHTML = s;
  hover(el, el.querySelector("svg"), hours, bw, h =>
    `<b>${timeLabel(h.time)}</b><span class="sw" style="background:var(--rain)"></span>강수 확률 <b style="display:inline">${fmtP(h.prob)}</b><br>` +
    `예상 강수량 ${h.pmed.toFixed(1)}mm (많으면 ${h.p90.toFixed(1)}mm)<br><span style="color:var(--text-2)">${h.n}개 시나리오</span>`);
}

function tempChart(el, hours){
  const H = 220, PADB = 24, bw = (W-PADL-PADR)/hours.length;
  let lo = Math.floor(Math.min(...hours.map(h=>h.t10))) - 1, hi = Math.ceil(Math.max(...hours.map(h=>h.t90))) + 1;
  const step = hi - lo > 20 ? 5 : hi - lo > 8 ? 2 : 1;
  lo = Math.floor(lo/step)*step; hi = Math.ceil(hi/step)*step;
  const y = v => PADT + (hi - v)/(hi - lo)*(H-PADT-PADB), cx = i => PADL + i*bw + bw/2;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="시간별 기온 중앙값과 불확실성 범위">`;
  for (let v = lo; v <= hi; v += step) s += `<line class="gl" x1="${PADL}" x2="${W-PADR}" y1="${y(v)}" y2="${y(v)}"/><text x="${PADL-6}" y="${y(v)+4}" text-anchor="end">${v}°</text>`;
  if (lo < 0 && hi > 0) s += `<line x1="${PADL}" x2="${W-PADR}" y1="${y(0)}" y2="${y(0)}" stroke="var(--text-2)" stroke-width="1"/>`;
  s += axisX(hours, PADL, bw, H, PADB);
  s += `<rect class="hv" y="${PADT}" width="${bw}" height="${H-PADT-PADB}" fill="var(--grid)" opacity=".6" style="display:none"/>`;
  const up = hours.map((h,i)=>`${cx(i)},${y(h.t90)}`), dn = hours.map((h,i)=>`${cx(i)},${y(h.t10)}`).reverse();
  s += `<polygon points="${up.concat(dn).join(" ")}" fill="var(--temp-band)"/>`;
  s += `<polyline points="${hours.map((h,i)=>`${cx(i)},${y(h.t50)}`).join(" ")}" fill="none" stroke="var(--temp)" stroke-width="2" stroke-linejoin="round"/>`;
  const iMax = hours.reduce((b,h,i)=>h.t50>hours[b].t50?i:b,0), iMin = hours.reduce((b,h,i)=>h.t50<hours[b].t50?i:b,0);
  [[iMax,-8],[iMin,16]].forEach(([i,dy]) => s += `<circle cx="${cx(i)}" cy="${y(hours[i].t50)}" r="4" fill="var(--temp)" stroke="var(--surface)" stroke-width="2"/><text x="${cx(i)}" y="${y(hours[i].t50)+dy}" text-anchor="middle" style="fill:var(--text);font-weight:600">${hours[i].t50.toFixed(1)}°</text>`);
  s += `<rect x="${PADL}" y="0" width="${W-PADL-PADR}" height="${H}" fill="transparent"/></svg>`;
  el.innerHTML = s;
  hover(el, el.querySelector("svg"), hours, bw, h =>
    `<b>${timeLabel(h.time)}</b><span class="sw" style="background:var(--temp)"></span>기온 <b style="display:inline">${h.t50.toFixed(1)}°</b><br>` +
    `80% 범위 ${h.t10.toFixed(1)}° ~ ${h.t90.toFixed(1)}°`);
}

/* ---------- 실시간 레이더 (RainViewer) ---------- */
// RainViewer 'Universal Blue' 색상 → 반사도(dBZ). 출처: rainviewer.com/files/rainviewer_api_colors_table.csv
const RV_RAIN="63615914:-10,66635a19:-9,69665c1e:-8,6c685d24:-7,6f6b5f29:-6,726e612e:-5,75706234:-4,78736439:-3,7c75653e:-2,7f786744:-1,827b6949:0,857d6a4e:1,88806c54:2,8b826d59:3,8e856f5e:4,92887164:5,9e93756e:6,aa9e7978:7,b6a97e82:8,c2b4828c:9,cec08796:10,d2c48ba0:11,d6c88faa:12,dacc93b4:13,ded097be:14,88ddeeff:15,6cd1ebff:16,51c5e8ff:17,36bae5ff:18,1baee2ff:19,00a3e0ff:20,009ad5ff:21,0091caff:22,0088bfff:23,007fb4ff:24,0077aaff:25,0070a3ff:26,00699cff:27,006295ff:28,005b8eff:29,005588ff:30,005180ff:31,004e78ff:32,004a70ff:33,004768ff:34,ffee00ff:35,ffe000ff:36,ffd200ff:37,ffc500ff:38,ffb700ff:39,ffaa00ff:40,ff9f00ff:41,ff9500ff:42,ff8b00ff:43,ff8100ff:44,ff4400ff:45,f23600ff:46,e62800ff:47,d91b00ff:48,cd0d00ff:49,c10000ff:50,a80000ff:51,8f0000ff:52,760000ff:53,5d0000ff:54,ffaaffff:55,ff9fffff:56,ff95ffff:57,ff8bffff:58,ff81ffff:59,ff77ffff:60,ff6cffff:61,ff62ffff:62,ff58ffff:63,ff4effff:64,ffffffff:65,ffffffff:66,ffffffff:67,ffffffff:68,ffffffff:69,ffffffff:70,ffffffff:71,ffffffff:72,ffffffff:73,ffffffff:74,00ff00ff:75,00ff00ff:76,00ff00ff:77,00ff00ff:78,00ff00ff:79,00ff00ff:80,00ff00ff:81,00ff00ff:82,00ff00ff:83,00ff00ff:84,00ff00ff:85,00ff00ff:86,00ff00ff:87,00ff00ff:88,00ff00ff:89,00ff00ff:90,00ff00ff:91,00ff00ff:92,00ff00ff:93,00ff00ff:94,00ff00ff:95";
const RV_SNOW="ceffff0c:-9,cdffff19:-8,ccffff26:-7,cbffff33:-6,cbffff3f:-5,caffff4c:-4,c9ffff59:-3,c8ffff66:-2,c7ffff72:-1,c7ffff7f:0,c6ffff8c:1,c5ffff99:2,c4ffffa5:3,c3ffffb2:4,c3ffffbf:5,c2ffffcc:6,c1ffffd8:7,c0ffffe5:8,bffffff2:9,bfffffff:10,b8f8ffff:11,b2f2ffff:12,abebffff:13,a5e5ffff:14,9fdfffff:15,98d8ffff:16,92d2ffff:17,8bcbffff:18,85c5ffff:19,7fbfffff:20,78b8ffff:21,72b2ffff:22,6babffff:23,65a5ffff:24,5f9fffff:25,5b9bffff:26,5898ffff:27,5595ffff:28,5292ffff:29,4f8fffff:30,4b8bffff:31,4888ffff:32,4585ffff:33,4282ffff:34,3f7fffff:35,3b7bffff:36,3878ffff:37,3575ffff:38,3272ffff:39,2f6fffff:40,2b6bffff:41,2868ffff:42,2565ffff:43,2262ffff:44,1f5fffff:45,1b5bffff:46,1858ffff:47,1555ffff:48,1252ffff:49,0f4fffff:50,0c4bffff:51,0948ffff:52,0645ffff:53,0242ffff:54,003fffff:55,003bffff:56,0038ffff:57,0035ffff:58,0032ffff:59,002fffff:60,002bffff:61,0028ffff:62,0025ffff:63,0022ffff:64,001fffff:65,001bffff:66,0018ffff:67,0015ffff:68,0012ffff:69,000fffff:70,000cffff:71,0009ffff:72,0006ffff:73,0002ffff:74,0000ffff:75,0000ffff:76,0000ffff:77,0000ffff:78,0000ffff:79,0000ffff:80,0000ffff:81,0000ffff:82,0000ffff:83,0000ffff:84,0000ffff:85,0000ffff:86,0000ffff:87,0000ffff:88,0000ffff:89,0000ffff:90,0000ffff:91,0000ffff:92,0000ffff:93,0000ffff:94,0000ffff:95";
const RV = new Map();
[[RV_RAIN,false],[RV_SNOW,true]].forEach(([str, snow]) => str.split(",").forEach(p => { const [k,v] = p.split(":"); RV.set(k, {dbz:+v, snow}); }));
// 반사도 → 강수 세기 단계 (시간당 강수량은 Marshall-Palmer 공식 Z=200R^1.6)
function precipLevel(dbz, snow){
  const mmh = Math.pow(Math.pow(10, dbz / 10) / 200, 1 / 1.6);
  const steps = snow
    ? [[15,"약한 눈"],[25,"눈"],[35,"많은 눈"],[Infinity,"폭설"]]
    : [[15,"이슬비"],[25,"약한 비"],[35,"비"],[45,"강한 비"],[Infinity,"폭우"]];
  const name = steps.find(([lim]) => dbz < lim)[1];
  const rate = mmh < 0.1 ? "시간당 0.1mm 미만" : `시간당 약 ${mmh < 1 ? mmh.toFixed(1) : Math.round(mmh)}mm`;
  return {name, rate, mmh, snow, icon: snow ? "❄️" : dbz >= 45 ? "⛈️" : "🌧️"};
}
// 예보 강수량(mm/h) → 단계 이름
const amountName = (mm, snow) => snow
  ? (mm < 0.5 ? "약한 눈" : mm < 3 ? "눈" : mm < 10 ? "많은 눈" : "폭설")
  : (mm < 0.5 ? "이슬비" : mm < 3 ? "약한 비" : mm < 10 ? "비" : mm < 30 ? "강한 비" : "폭우");
// 현재 위치 주변 약 7km 범위의 레이더 픽셀을 읽어 비구름 유무를 판단
async function radarNow(lat, lon){
  try{
    const d = await fetch("https://api.rainviewer.com/public/weather-maps.json").then(r => r.json());
    const fr = d.radar && d.radar.past && d.radar.past[d.radar.past.length - 1];
    if (!fr) return null;
    const z = 7, n = 2 ** z, xt = (lon + 180) / 360 * n;
    const yt = (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * n;
    const x = Math.floor(xt), y = Math.floor(yt), px = Math.floor((xt - x) * 256), py = Math.floor((yt - y) * 256);
    const img = new Image(); img.crossOrigin = "anonymous";
    await new Promise((res, rej) => {
      img.onload = res; img.onerror = rej; setTimeout(rej, 8000);
      img.src = `${d.host}${fr.path}/256/${z}/${x}/${y}/2/0_0.png`;
    });
    const cv = document.createElement("canvas"); cv.width = cv.height = 256;
    const g = cv.getContext("2d", {willReadFrequently:true}); g.drawImage(img, 0, 0);
    const R = 3, x0 = Math.max(0, px - R), y0 = Math.max(0, py - R);
    const px_ = g.getImageData(x0, y0, Math.min(256, px + R + 1) - x0, Math.min(256, py + R + 1) - y0).data;
    let hit = 0, tot = 0, nSnow = 0; const dbz = [];
    for (let i = 0; i < px_.length; i += 4){
      tot++;
      if (px_[i+3] === 0) continue;
      hit++;
      const k = [px_[i],px_[i+1],px_[i+2],px_[i+3]].map(v => v.toString(16).padStart(2,"0")).join("");
      const e = RV.get(k); if (e){ dbz.push(e.dbz); if (e.snow) nSnow++; }
    }
    const wet = hit / tot >= .3;
    // 대표 세기 = 감지된 픽셀 반사도의 상위 25% 값
    const level = wet && dbz.length ? precipLevel(pct(dbz, .75), nSnow > dbz.length / 2) : null;
    return {wet, level, share: hit / tot, frameTime: fr.time};
  }catch(e){ return null; }
}

// 숫자 키 버전 (빠른 조회용)
const RVN = new Map([...RV].map(([k, v]) => [parseInt(k, 16) >>> 0, v]));

/* ---------- 레이더 초단기 예측 (비구름 이동 외삽) ---------- */
// z=6 타일 3×3(768px, 1px≈2km)을 이어 붙여 반사도 격자로 변환
async function radarGrid(host, path, z, tx, ty){
  const cv = document.createElement("canvas"); cv.width = cv.height = 768;
  const g = cv.getContext("2d", {willReadFrequently:true}), n = 2 ** z;
  await Promise.all([...Array(9)].map((_, k) => {
    const ix = k % 3 - 1, iy = Math.floor(k / 3) - 1, x = ((tx + ix) % n + n) % n, y = ty + iy;
    if (y < 0 || y >= n) return null;
    return new Promise(res => {
      const im = new Image(); im.crossOrigin = "anonymous";
      im.onload = () => { g.drawImage(im, (ix + 1) * 256, (iy + 1) * 256); res(); };
      im.onerror = res; setTimeout(res, 8000);
      im.src = `${host}${path}/256/${z}/${x}/${y}/2/0_0.png`;
    });
  }));
  const d = g.getImageData(0, 0, 768, 768).data;
  const dbz = new Float32Array(768 * 768).fill(-99), snow = new Uint8Array(768 * 768);
  for (let p = 0, i = 0; p < dbz.length; p++, i += 4){
    if (!d[i+3]) continue;
    const e = RVN.get(((d[i] << 24) | (d[i+1] << 16) | (d[i+2] << 8) | d[i+3]) >>> 0);
    if (e){ dbz[p] = e.dbz; snow[p] = e.snow ? 1 : 0; } else dbz[p] = 0;
  }
  return {dbz, snow};
}
// 이전 영상(a)이 나중 영상(b)에서 얼마나 이동했는지 블록 매칭으로 찾기
function radarMotion(a, b, cx, cy, S){
  const H = 80, step = 2, pts = [];
  for (let y = cy - H; y <= cy + H; y += step) for (let x = cx - H; x <= cx + H; x += step) pts.push(y * 768 + x);
  let echo = 0; for (const p of pts) if (a[p] > -99 || b[p] > -99) echo++;
  if (echo < 30) return null;   // 주변에 비구름이 거의 없으면 이동 계산 불가
  const val = v => v > -99 ? v + 15 : 0;
  let best = null;
  for (let sy = -S; sy <= S; sy++) for (let sx = -S; sx <= S; sx++){
    const off = sy * 768 + sx; let c = 0, n = 0;
    for (const p of pts){ const va = val(a[p]), vb = val(b[p + off]); if (va || vb){ c += Math.abs(va - vb); n++; } }
    if (!n) continue;
    const cost = c / n + 0.02 * (sx * sx + sy * sy);   // 같은 값이면 작은 이동을 선호
    if (!best || cost < best.cost) best = {sx, sy, cost};
  }
  return best;
}
async function radarNowcast(lat, lon){
  try{
    const d = await fetch("https://api.rainviewer.com/public/weather-maps.json").then(r => r.json());
    const past = d.radar && d.radar.past; if (!past || past.length < 2) return null;
    const fb = past[past.length - 1];
    const fa = past.find(f => f.time === fb.time - 1800) || past[Math.max(0, past.length - 4)];
    const dt = (fb.time - fa.time) / 60; if (dt <= 0) return null;
    const z = 6, n = 2 ** z, xt = (lon + 180) / 360 * n;
    const yt = (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * n;
    const tx = Math.floor(xt), ty = Math.floor(yt);
    const cx = 256 + Math.floor((xt - tx) * 256), cy = 256 + Math.floor((yt - ty) * 256);
    const [A, B] = await Promise.all([radarGrid(d.host, fa.path, z, tx, ty), radarGrid(d.host, fb.path, z, tx, ty)]);
    const kmPx = 40075 * Math.cos(lat * Math.PI / 180) / (256 * n);
    const S = Math.min(30, Math.ceil(120 / 60 * dt / kmPx));   // 최대 시속 120km까지 탐색
    const m = radarMotion(A.dbz, B.dbz, cx, cy, S) || {sx:0, sy:0, none:true};
    const vx = m.sx / dt, vy = m.sy / dt;                        // 분당 픽셀
    const speed = Math.hypot(vx, vy) * kmPx * 60;
    const dirs = ["동","북동","북","북서","서","남서","남","남동"];
    const dir = speed < 3 ? "거의 정지" : dirs[Math.round(((Math.atan2(-vy, vx) * 180 / Math.PI) + 360) % 360 / 45) % 8] + "쪽으로";
    // lead분 뒤 현재 위치: 지금 위치에서 이동 반대 방향(상류)의 비구름이 도착
    const at = lead => {
      const x = Math.round(cx - vx * lead), y = Math.round(cy - vy * lead), R = 2;
      if (x - R < 0 || y - R < 0 || x + R >= 768 || y + R >= 768) return null;
      const vals = []; let tot = 0, nSnow = 0;
      for (let yy = y - R; yy <= y + R; yy++) for (let xx = x - R; xx <= x + R; xx++){
        tot++; const p = yy * 768 + xx; if (B.dbz[p] > -99){ vals.push(B.dbz[p]); nSnow += B.snow[p]; }
      }
      const wet = vals.length / tot >= .3;
      return {wet, level: wet ? precipLevel(pct(vals, .75), nSnow > vals.length / 2) : null};
    };
    return {frameTime: fb.time, at, speed, dir, vx, vy, still: !!m.none};
  }catch(e){ return null; }
}

/* ---------- 레이더 지도 (배경: CARTO, 레이더: RainViewer) ---------- */
const RadarMap = (() => {
  const el = $("rm"), cv = el.querySelector("canvas"), ctx = cv.getContext("2d");
  const tLabel = $("rm-time"), slider = $("rm-slider"), playBtn = $("rm-play");
  const imgs = new Map();
  let st = null, z = 7, idx = 0, timer = null, visible = !("IntersectionObserver" in window), pending = false;
  const img = (url, plain) => {
    let im = imgs.get(url);
    if (!im){ im = new Image(); if (!plain) im.crossOrigin = "anonymous"; im.onload = draw; im.src = url; imgs.set(url, im); }
    return im;
  };
  // 레이더·구름 타일을 내려받아 색을 다시 칠한 캔버스로 보관
  const procs = new Map(), fails = new Map(), dead = new Set();
  const RAIN_PAL = [[15,[110,185,255,150]],[25,[40,135,255,200]],[35,[15,80,215,225]],[45,[255,170,0,235]],[Infinity,[225,30,40,245]]];
  const SNOW_RGBA = [175,110,255,210];
  const recolor = {
    radar(d){
      for (let i = 0; i < d.length; i += 4){
        if (!d[i+3]) continue;
        const e = RVN.get(((d[i] << 24) | (d[i+1] << 16) | (d[i+2] << 8) | d[i+3]) >>> 0);
        const c = !e ? null : e.snow ? SNOW_RGBA : RAIN_PAL.find(([lim]) => e.dbz < lim)[1];
        if (!c){ d[i+3] = 0; continue; }
        d[i] = c[0]; d[i+1] = c[1]; d[i+2] = c[2]; d[i+3] = c[3];
      }
    },
    // 위성 사진 모드: 가시광선은 해 높이로 밝기만 보정, 적외선은 그대로
    visRaw(d){
      for (let i = 0; i < d.length; i += 4){ const v = Math.min(255, d[i] * visGain * 1.05); d[i] = d[i+1] = d[i+2] = v; d[i+3] = 255; }
    },
    irRaw(){},
    coast(d){
      for (let i = 0; i < d.length; i += 4){ if (d[i+3]){ d[i] = 255; d[i+1] = 214; d[i+2] = 90; d[i+3] = Math.min(255, d[i+3] * 1.6); } }
    },
    // 가시광선 영상(낮): 햇빛을 반사하는 구름이 밝음 → 낮은 구름·안개까지 보임
    vis(d){
      for (let i = 0; i < d.length; i += 4){
        const a = Math.max(0, Math.min(1, (d[i] * visGain - 75) / 95)) * .9 * (d[i+3] / 255);
        d[i] = d[i+1] = d[i+2] = 255; d[i+3] = Math.round(a * 255);
      }
    },
    // 적외선 영상: 차가울수록(밝을수록) 높은 구름 → 흰색 반투명으로
    cloud(d){
      for (let i = 0; i < d.length; i += 4){
        const r = d[i], g = d[i+1], b = d[i+2], sat = Math.max(r, g, b) - Math.min(r, g, b), lum = (r + g + b) / 3;
        const a = sat >= 20 ? .92 : Math.max(0, Math.min(1, (lum - 128) / 55)) * .85;
        d[i] = d[i+1] = d[i+2] = 255; d[i+3] = Math.round(a * 255);
      }
    }
  };
  const proc = (url, kind) => {
    const key = url + kind;
    if (procs.has(key)) return procs.get(key);
    procs.set(key, null);
    const im = new Image(); im.crossOrigin = "anonymous";
    im.onload = () => {
      const c = document.createElement("canvas"); c.width = c.height = 256;
      const g = c.getContext("2d", {willReadFrequently:true}); g.drawImage(im, 0, 0);
      try { const id = g.getImageData(0, 0, 256, 256); recolor[kind](id.data); g.putImageData(id, 0, 0); procs.set(key, c); draw(); } catch(e){}
    };
    // 실패한 타일은 잠시 뒤 다시 받기 (최대 3번)
    const tries = (fails.get(key) || 0) + 1; fails.set(key, tries);
    im.onerror = () => { if (tries < 2) setTimeout(() => { procs.delete(key); draw(); }, 1500); else { dead.add(url); draw(); } };
    im.src = url;
    return null;
  };
  let showCloud = true, panX = 0, panY = 0, visGain = 1, mode = "map", satLabel = "";
  // 위성 모드에서 표시할 도시 (1: 항상, 2: 확대했을 때)
  const CITIES = [["서울",37.57,126.98,1],["부산",35.18,129.08,1],["대구",35.87,128.6,1],["광주",35.16,126.85,1],["대전",36.35,127.38,1],["제주",33.5,126.53,1],["강릉",37.75,128.88,1],
    ["인천",37.46,126.71,2],["울산",35.54,129.31,2],["전주",35.82,127.15,2],["청주",36.64,127.49,2],["춘천",37.88,127.73,2],["포항",36.02,129.34,2],["목포",34.81,126.39,2],["여수",34.76,127.66,2],["안동",36.57,128.73,2],["원주",37.34,127.92,2],
    ["평양",39.03,125.75,1],["도쿄",35.68,139.69,1],["오사카",34.69,135.5,1],["후쿠오카",33.59,130.4,1],["베이징",39.9,116.4,1],["상하이",31.23,121.47,1],["블라디보스토크",43.12,131.89,1]];
  const wx = (lon, zz) => (lon + 180) / 360 * 256 * 2 ** zz;
  const wy = (lat, zz) => (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * 256 * 2 ** zz;
  const hhmm = t => new Date((t + st.offset) * 1000).toISOString().slice(11, 16);
  function draw(){
    if (pending) return; pending = true;
    requestAnimationFrame(() => {
      pending = false;
      if (!st || !visible) return;
      const W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
      if (!W || !H) return;
      if (cv.width !== W * dpr || cv.height !== H * dpr){ cv.width = W * dpr; cv.height = H * dpr; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const n = 2 ** z, x0 = wx(st.lon, z) + panX * n - W / 2, y0 = wy(st.lat, z) + panY * n - H / 2;
      const each = (size, zz, fn) => {
        const nn = 2 ** zz, sc = size;
        for (let ty = Math.floor(y0 / sc); ty <= Math.floor((y0 + H) / sc); ty++){
          if (ty < 0 || ty >= nn) continue;
          for (let tx = Math.floor(x0 / sc); tx <= Math.floor((x0 + W) / sc); tx++) fn(((tx % nn) + nn) % nn, ty, tx * sc - x0, ty * sc - y0, sc);
        }
      };
      const sat = mode === "sat";
      if (sat){ ctx.fillStyle = "#0b0f16"; ctx.fillRect(0, 0, W, H); }
      else {
        // 배경 지도 (OpenStreetMap, 채도를 낮춰 레이더가 잘 보이게)
        ctx.filter = "grayscale(.75) brightness(1.06) contrast(.92)";
        each(256, z, (x, y, dx, dy, sc) => {
          const im = img(`https://tile.openstreetmap.org/${z}/${x}/${y}.png`, true);
          if (im.complete && im.naturalWidth) ctx.drawImage(im, dx, dy, sc, sc);
        });
        ctx.filter = "none";
      }
      // 위성 구름: 프레임 시각에 맞는 위성 영상, 위성이 아직 없는 최근·예측 시각은 최신 영상을 이동 방향으로 밀어서
      if ((showCloud || sat) && st.sat){
        const S = st.sat, kind = sat ? (S.kind === "vis" ? "visRaw" : "irRaw") : S.kind, cz = Math.min(z, S.maxZ), sc = 256 * 2 ** (z - cz), nn = 2 ** cz;
        const satAt = ft => {
          const latest = Date.parse(S.time) / 1000, t = Math.min(Math.floor(ft / 600) * 600, latest);
          const mins = sat ? 0 : Math.max(0, (ft - latest) / 60), fm = sat ? 0 : (ft - latest) / 60;
          return {iso: new Date(t * 1000).toISOString().slice(0, 19) + "Z", latestIso: S.time, sx: st.vx * mins * 2 ** (z - 6), sy: st.vy * mins * 2 ** (z - 6), fx: st.vx * fm * 2 ** (z - 6), fy: st.vy * fm * 2 ** (z - 6), t};
        };
        const url = (iso, tx, ty, zz = cz) => { const m = 2 ** zz; return `${GIBS}${S.layer}/default/${iso}/GoogleMapsCompatible_Level${S.maxZ}/${zz}/${ty}/${((tx % m) + m) % m}.png`; };
        const back = (iso, k) => new Date(Date.parse(iso) - k * 600000).toISOString().slice(0, 19) + "Z";
        // 위성 서버에 빠진 조각이 있으면 10~30분 전 영상으로, 불러오는 중이면 한 단계 낮은 해상도로 채움
        const drawTile = (iso, tx, ty, dx, dy) => {
          for (let k = 0; k < 4; k++){
            const u = url(back(iso, k), tx, ty);
            if (dead.has(u)) continue;
            const t = proc(u, kind);
            if (t){ ctx.drawImage(t, tx * sc - x0 + dx, ty * sc - y0 + dy, sc, sc); return true; }
            break;
          }
          if (cz > 0){
            const p = procs.get(url(iso, tx >> 1, ty >> 1, cz - 1) + kind) || procs.get(url(S.time, tx >> 1, ty >> 1, cz - 1) + kind);
            if (p){ ctx.drawImage(p, (tx & 1) * 128, (ty & 1) * 128, 128, 128, tx * sc - x0 + dx, ty * sc - y0 + dy, sc, sc); return true; }
          }
          return false;
        };
        const tiles = (sh, fn) => {
          for (let ty = Math.floor((y0 - sh.y) / sc); ty <= Math.floor((y0 - sh.y + H) / sc); ty++){
            if (ty < 0 || ty >= nn) continue;
            for (let tx = Math.floor((x0 - sh.x) / sc); tx <= Math.floor((x0 - sh.x + W) / sc); tx++) fn(tx, ty);
          }
        };
        const cur = st.frames[idx];
        if (cur){
          const a = satAt(cur.time);
          tiles({x: a.sx, y: a.sy}, (tx, ty) => {
            // 아직 못 받은 시각이면 최신 영상을 이동시켜 대신 그림 (깜빡임 방지)
            if (!drawTile(a.iso, tx, ty, a.sx, a.sy) && a.iso !== a.latestIso) drawTile(a.latestIso, tx, ty, a.fx, a.fy);
          });
          // 다음 프레임 영상 미리 받기
          const nx = st.frames[idx + 1] || (timer && st.frames[0]);
          if (nx){ const b = satAt(nx.time); tiles({x: b.sx, y: b.sy}, (tx, ty) => proc(url(b.iso, tx, ty), kind)); }
          if (sat) satLabel = hhmm(a.t);
        }
      }
      // 위성 모드: 해안선(NASA)
      if (sat){
        const kz = Math.min(z, 9), sc = 256 * 2 ** (z - kz), nn = 2 ** kz;
        for (let ty = Math.floor(y0 / sc); ty <= Math.floor((y0 + H) / sc); ty++){
          if (ty < 0 || ty >= nn) continue;
          for (let tx = Math.floor(x0 / sc); tx <= Math.floor((x0 + W) / sc); tx++){
            const t = proc(`${GIBS}Coastlines_15m/default/GoogleMapsCompatible_Level13/${kz}/${ty}/${((tx % nn) + nn) % nn}.png`, "coast");
            if (t) ctx.drawImage(t, tx * sc - x0, ty * sc - y0, sc, sc);
          }
        }
      }
      // 레이더 (최대 확대 7단계, 더 확대하면 늘려서 그림)
      const f = st.frames[idx];
      if (f){
        const rz = Math.min(z, 7), sc = 256 * 2 ** (z - rz);
        const sh = f.lead ? {x: st.vx * f.lead * 2 ** (z - 6), y: st.vy * f.lead * 2 ** (z - 6)} : {x:0, y:0};
        ctx.globalAlpha = f.lead ? .75 : 1;
        const nn = 2 ** rz;
        for (let ty = Math.floor((y0 - sh.y) / sc); ty <= Math.floor((y0 - sh.y + H) / sc); ty++){
          if (ty < 0 || ty >= nn) continue;
          for (let tx = Math.floor((x0 - sh.x) / sc); tx <= Math.floor((x0 - sh.x + W) / sc); tx++){
            const t = proc(`${st.host}${f.path}/256/${rz}/${((tx % nn) + nn) % nn}/${ty}/2/0_0.png`, "radar");
            if (t) ctx.drawImage(t, tx * sc - x0 + sh.x, ty * sc - y0 + sh.y, sc, sc);
          }
        }
        ctx.globalAlpha = 1;
        tLabel.textContent = `${hhmm(f.time)} ${f.lead ? `예측 (+${f.lead}분)` : f === st.frames[st.lastObs] ? "최신 관측" : "관측"}`;
        tLabel.classList.toggle("fc", !!f.lead);
        if (sat && satLabel) tLabel.textContent += ` · 위성 ${satLabel}`;
      }
      // 이동 방향 화살표
      const cx = W / 2 - panX * n, cy = H / 2 - panY * n;
      if (st.speed >= 3){
        const len = 46, ang = Math.atan2(st.vy, st.vx), ex = cx + Math.cos(ang) * len, ey = cy + Math.sin(ang) * len;
        const ink = sat ? "rgba(255,255,255,.9)" : "rgba(26,29,35,.75)", halo = sat ? "rgba(0,0,0,.75)" : "rgba(255,255,255,.9)";
        ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(ex, ey); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ex, ey);
        ctx.lineTo(ex - 10 * Math.cos(ang - .45), ey - 10 * Math.sin(ang - .45));
        ctx.lineTo(ex - 10 * Math.cos(ang + .45), ey - 10 * Math.sin(ang + .45)); ctx.fill();
        ctx.font = "600 11px sans-serif"; ctx.textAlign = "center";
        const lx = cx + Math.cos(ang) * (len + 18), ly = cy + Math.sin(ang) * (len + 18) + 4;
        ctx.lineWidth = 3; ctx.strokeStyle = halo; ctx.strokeText(`시속 ${Math.round(st.speed)}km`, lx, ly);
        ctx.fillText(`시속 ${Math.round(st.speed)}km`, lx, ly);
      }
      // 위성 모드: 도시 이름
      if (sat){
        ctx.font = "600 12px sans-serif"; ctx.textAlign = "center"; ctx.lineWidth = 3;
        for (const [name, la, lo, rank] of CITIES){
          if (rank > 1 && z < 7) continue;
          const px = wx(lo, z) - x0, py = wy(la, z) - y0;
          if (px < -40 || py < -20 || px > W + 40 || py > H + 20) continue;
          if (Math.hypot(px - (W / 2 - panX * n), py - (H / 2 - panY * n)) < 22) continue; // 내 위치 핀과 겹치면 생략
          ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "rgba(0,0,0,.75)"; ctx.strokeText(name, px, py - 6); ctx.fillText(name, px, py - 6);
        }
      }
      // 내 위치 핀
      ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fillStyle = "#ec4647"; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = "#fff"; ctx.stroke();
    });
  }
  const show = i => { idx = Math.max(0, Math.min(st.frames.length - 1, i)); slider.value = idx; draw(); };
  const stop = () => { clearInterval(timer); timer = null; playBtn.textContent = "▶"; playBtn.setAttribute("aria-label", "재생"); };
  const play = () => {
    if (!st) return; stop();
    if (idx >= st.frames.length - 1) idx = -1;
    playBtn.textContent = "⏸"; playBtn.setAttribute("aria-label", "일시정지");
    timer = setInterval(() => { if (idx >= st.frames.length - 1){ stop(); return; } show(idx + 1); }, 800);
    show(idx + 1);
  };
  playBtn.onclick = () => timer ? stop() : play();
  slider.oninput = () => { stop(); show(+slider.value); };
  $("rm-in").onclick = () => { z = Math.min(10, z + 1); draw(); };
  $("rm-out").onclick = () => { z = Math.max(4, z - 1); draw(); };
  // 끌어서 이동 (두 번 누르면 내 위치로)
  let drag = null;
  cv.addEventListener("pointerdown", e => { drag = {x: e.clientX, y: e.clientY}; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", e => {
    if (!drag) return;
    panX -= (e.clientX - drag.x) / 2 ** z; panY -= (e.clientY - drag.y) / 2 ** z;
    drag = {x: e.clientX, y: e.clientY}; draw();
  });
  const endDrag = () => { drag = null; };
  cv.addEventListener("pointerup", endDrag); cv.addEventListener("pointercancel", endDrag);
  cv.addEventListener("dblclick", () => { panX = panY = 0; draw(); });
  window.addEventListener("resize", draw);
  if (!visible){
    new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)){ visible = true; draw(); } }).observe(el);
  }
  // 범례 (RainViewer 색상표에서 단계별 색을 가져옴)
  const sw = c => `<i style="background:rgba(${c[0]},${c[1]},${c[2]},${c[3] / 255})"></i>`;
  $("rm-legend").innerHTML = ["이슬비","약한 비","비","강한 비","폭우"].map((name, i) => `<span>${sw(RAIN_PAL[i][1])}${name}</span>`).join("")
    + `<span>${sw(SNOW_RGBA)}눈</span><span><i style="background:#fff;outline:1px solid #c5ccd6"></i>구름(위성)</span>`;
  $("rm-mode").onclick = () => {
    mode = mode === "map" ? "sat" : "map";
    const b = $("rm-mode"); b.setAttribute("aria-pressed", mode === "sat"); b.textContent = mode === "sat" ? "지도" : "위성";
    b.setAttribute("aria-label", mode === "sat" ? "지도로 보기" : "위성 사진으로 보기");
    $("rm-cloud").hidden = mode === "sat"; el.classList.toggle("sat", mode === "sat"); draw();
  };
  $("rm-cloud").onclick = () => { showCloud = !showCloud; $("rm-cloud").setAttribute("aria-pressed", showCloud); draw(); };

  // NASA GIBS에서 가장 최근 위성 영상 시각 찾기 (응답 헤더 layer-time-actual)
  const GIBS = "https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/";
  const SAT = {
    vis: {layer: "Himawari_AHI_Band3_Red_Visible_1km", maxZ: 7, kind: "vis", name: "가시광선"},
    ir:  {layer: "Himawari_AHI_Band13_Clean_Infrared", maxZ: 6, kind: "cloud", name: "적외선"}
  };
  // 태양 고도(도) — 낮이면 가시광선 영상을 씀
  const sunElev = (lat, lon, ms) => {
    const d = ms / 864e5 - 10957.5, g = (357.529 + .98560028 * d) * Math.PI / 180;
    const q = 280.459 + .98564736 * d, L = (q + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * Math.PI / 180;
    const e = (23.439 - 3.6e-7 * d) * Math.PI / 180, dec = Math.asin(Math.sin(e) * Math.sin(L));
    const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
    const gmst = (18.697374558 + 24.06570982441908 * d) % 24;
    const ha = (gmst * 15 + lon) * Math.PI / 180 - ra, la = lat * Math.PI / 180;
    return Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha)) * 180 / Math.PI;
  };
  const satCache = {};
  async function findSatTime(S){
    const c = satCache[S.layer];
    if (c && Date.now() - c.at < 10 * 60 * 1000) return c.t;
    let t = Math.floor((Date.now() / 1000 - 40 * 60) / 600) * 600;
    for (let k = 0; k < 8; k++, t -= 600){
      const iso = new Date(t * 1000).toISOString().slice(0, 19) + "Z";
      try{
        const r = await fetch(`${GIBS}${S.layer}/default/${iso}/GoogleMapsCompatible_Level${S.maxZ}/2/1/3.png`);
        const act = r.headers.get("layer-time-actual");
        if (r.ok && act){ satCache[S.layer] = {t: act, at: Date.now()}; return act; }
      }catch(e){ return null; }
    }
    return null;
  }

  return {
    async update(lat, lon, offset, nc){
      try{
        const d = await fetch("https://api.rainviewer.com/public/weather-maps.json").then(r => r.json());
        const past = d.radar.past || []; if (!past.length) return;
        const last = past[past.length - 1];
        let sat = null;
        for (const S of sunElev(lat, lon, Date.now() - 60 * 60 * 1000) > 12 && sunElev(lat, lon, Date.now()) > 12 ? [SAT.vis, SAT.ir] : [SAT.ir]){
          const t = await findSatTime(S);
          if (t){
            sat = {...S, time: t};
            // 해가 낮으면 영상이 어두우므로 태양 고도로 밝기 보정
            if (S.kind === "vis") visGain = 1 / Math.max(.22, Math.sin(sunElev(lat, lon, Date.parse(t)) * Math.PI / 180));
            break;
          }
        }
        const frames = past.filter(f => (last.time - f.time) % 1200 === 0).map(f => ({time:f.time, path:f.path}));
        const lastObs = frames.length - 1;
        if (nc && !nc.still) [30, 60, 90].forEach(L => frames.push({time: last.time + L * 60, path: last.path, lead: L}));
        const keepIdx = st && st.lat === lat && st.lon === lon ? idx === st.frames.length - 1 || idx === st.lastObs ? null : idx : null;
        st = {lat, lon, offset, host: d.host, frames, lastObs, sat, vx: nc ? nc.vx : 0, vy: nc ? nc.vy : 0, speed: nc && !nc.still ? nc.speed : 0};
        slider.max = frames.length - 1;
        $("rm-note").textContent = (nc && !nc.still
          ? `비구름이 ${nc.dir} 시속 ${Math.round(nc.speed)}km로 이동 중 · 주황색 시각은 이동을 연장한 예측`
          : "주변에 비구름이 적어 이동 예측은 표시하지 않아요")
          + (sat ? ` · 구름은 히마와리 위성 ${sat.name} 영상(최신 ${hhmm(Date.parse(sat.time) / 1000)}, 약 1시간 늦게 나와서 그 뒤는 이동 방향으로 연장)${sat.kind === "cloud" ? ", 밤에는 낮은 구름이 덜 보여요" : ""}` : "");
        if (!timer) show(keepIdx ?? lastObs);
      }catch(e){}
    }
  };
})();

/* ---------- 불러오기 ---------- */
let reqId = 0, nowRefresher = null, lastRadar = 0, lastFull = 0;
const RADAR_EVERY = 10 * 60 * 1000, FULL_EVERY = 60 * 60 * 1000;
// 10분마다 레이더 갱신, 1시간마다 예보 전체 다시 불러오기 (탭이 보일 때만)
function tick(){
  if (document.hidden || !loc) return;
  const now = Date.now();
  if (lastFull && now - lastFull >= FULL_EVERY) { load(); return; }
  if (nowRefresher && lastRadar && now - lastRadar >= RADAR_EVERY){ lastRadar = now; nowRefresher(); }
}
setInterval(tick, 30 * 1000);
document.addEventListener("visibilitychange", tick);
async function load(){
  const my = ++reqId;
  $("wx-status").hidden = false; $("wx-status").className = "wx-status"; $("wx-status").textContent = "약 140개 예보 시나리오를 불러오는 중…";
  const q = `latitude=${loc.lat}&longitude=${loc.lon}&timezone=auto`;
  const ensUrl = `https://ensemble-api.open-meteo.com/v1/ensemble?${q}&hourly=${VARS.join(",")}&models=${ENS_MODELS}&wind_speed_unit=ms&forecast_days=16`;
  const detUrl = `https://api.open-meteo.com/v1/forecast?${q}&hourly=temperature_2m,precipitation&models=${DET_MODELS.map(m=>m[0]).join(",")}&forecast_days=8`;
  const curUrl = `https://api.open-meteo.com/v1/forecast?${q}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=sunrise,sunset&wind_speed_unit=ms&forecast_days=16`;
  const consUrl = `https://api.open-meteo.com/v1/forecast?${q}&hourly=weather_code,cloud_cover,precipitation&models=${CONS_MODELS.join(",")}&forecast_days=2`;
  const getJson = u => fetch(u).then(r => r.json()).then(d => d.error ? null : d).catch(() => null);
  try{
    const [ens, det, cur, cons, radar] = await Promise.all([fetch(ensUrl).then(r => r.json()), getJson(detUrl), getJson(curUrl), getJson(consUrl), radarNow(loc.lat, loc.lon)]);
    if (my !== reqId) return;
    if (ens.error) throw new Error(ens.reason || "API 오류");
    const a = analyze(ens);
    if (!a.days.length || !a.hours.length) throw new Error("이 위치의 앙상블 데이터가 없습니다.");
    const todayStr = new Date(Date.now() + ens.utc_offset_seconds*1000).toISOString().slice(0,10);
    render(a, det, cur, cons, radar, todayStr);
    lastRadar = lastFull = Date.now();
    if (nowRefresher) nowRefresher();   // 레이더 예측은 화면을 먼저 보여준 뒤 계산
    $("wx-status").hidden = true; $("wx-body").hidden = false;
    $("wx-upd").textContent = new Date().toLocaleString("ko-KR", {month:"numeric", day:"numeric", hour:"2-digit", minute:"2-digit"}) + ` · 시나리오 ${a.memberCount}개`;
  }catch(e){
    if (my !== reqId) return;
    $("wx-status").className = "wx-status err";
    $("wx-status").textContent = "데이터를 불러오지 못했습니다: " + e.message;
    $("wx-body").hidden = true;
  }
}

setLocation(initLocation());
})();
})();
