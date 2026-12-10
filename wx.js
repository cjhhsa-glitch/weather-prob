/* 날씨 확률 예보 위젯 - build_blogger.py 로 index.html 에서 생성됨. 직접 수정하지 마세요. */
(function(){
if (window.__wxInit) return;
var host = document.getElementById('wx-app');
if (!host) return;
window.__wxInit = 1;
var st = document.createElement('style'); st.textContent = "\n\n.wx-root{\n  color-scheme:light;\n  --surface:#ffffff; --surface-2:#f5f6f8; --border:#e3e5e9;\n  --text:#191919; --text-2:#666666; --grid:#e8e8e8;\n  --rain:#257de0; --rain-soft:#cce3fd; --temp:#f47230; --temp-band:rgba(244,114,48,.18);\n  --snow:#6a4ce2; --wind:#00a888; --cloud:#8a94a6;\n  --seq-0:#f2f7fe; --seq-1:#cce3fd; --seq-2:#9dc8f7; --seq-3:#6aabf1; --seq-4:#338ced; --seq-5:#2370cd; --seq-6:#0f4a96;\n  font-family:-apple-system,BlinkMacSystemFont,\"Apple SD Gothic Neo\",\"Malgun Gothic\",\"Noto Sans KR\",sans-serif;\n  color:var(--text); background:var(--surface); line-height:1.5;\n  max-width:960px; margin:0 auto; padding:20px 16px 32px; box-sizing:border-box;\n}\n\n.wx-root *{box-sizing:border-box}\n.wx-root h1{font-size:24px;margin:0 0 4px;font-weight:700}\n.wx-root h2{font-size:17px;margin:32px 0 4px;font-weight:700}\n.wx-root .sub{color:var(--text-2);font-size:13px;margin:0 0 12px}\n.wx-root button,.wx-root input{font:inherit;color:inherit}\n.wx-search{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0 8px;position:relative}\n.wx-search input{flex:1;min-width:180px;padding:9px 12px;border:1px solid var(--border);border-radius:8px;background:var(--surface)}\n.wx-search button{padding:9px 14px;border:1px solid var(--border);border-radius:8px;background:var(--surface-2);cursor:pointer;white-space:nowrap}\n.wx-search button:hover{border-color:var(--rain)}\n.wx-results{position:absolute;top:44px;left:0;right:0;z-index:20;background:var(--surface);border:1px solid var(--border);border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.12);overflow:hidden;display:none}\n.wx-results button{display:block;width:100%;text-align:left;border:0;border-radius:0;background:none;padding:9px 12px}\n.wx-results button:hover,.wx-results button:focus{background:var(--surface-2)}\n.wx-place{font-size:15px;font-weight:600;margin:8px 0 0}\n.wx-place small{color:var(--text-2);font-weight:400;margin-left:6px}\n.wx-status{color:var(--text-2);font-size:14px;padding:24px 0}\n.wx-status.err{color:#ec4647}\n.wx-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-top:16px}\n.wx-tile{background:var(--surface-2);border-radius:12px;padding:14px 16px}\n.wx-tile .lbl{font-size:13px;color:var(--text-2)}\n.wx-tile .big{font-size:34px;font-weight:700;line-height:1.15;font-variant-numeric:tabular-nums}\n.wx-tile .big span{font-size:18px;font-weight:600}\n.wx-tile .note{font-size:12px;color:var(--text-2)}\n.wx-days{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}\n.wx-days th{font-size:12px;color:var(--text-2);font-weight:500;text-align:left;padding:6px 8px;border-bottom:1px solid var(--border)}\n.wx-days td{padding:8px;border-bottom:1px solid var(--border);vertical-align:middle;font-variant-numeric:tabular-nums}\n.wx-days .d{white-space:nowrap}\n.wx-days .d b{display:block}\n.wx-days .d small{color:var(--text-2)}\n.wx-days .ic{font-size:22px;width:36px;text-align:center}\n.pbar{display:flex;align-items:center;gap:8px;min-width:120px}\n.pbar i{flex:1;height:8px;border-radius:4px;background:var(--grid);position:relative;overflow:hidden;display:block}\n.pbar i em{position:absolute;left:0;top:0;bottom:0;border-radius:4px;display:block}\n.pbar span{width:38px;text-align:right;font-weight:600}\n.wx-days .muted{color:var(--text-2);font-size:12px}\n.wx-days .tr{white-space:nowrap}\n.wx-days .tr small{color:var(--text-2)}\n.chart{position:relative;margin-top:8px}\n.chart svg{display:block;width:100%;height:auto;overflow:visible}\n.chart text{fill:var(--text-2);font-size:11px}\n.chart .gl{stroke:var(--grid);stroke-width:1}\n.chart .gd{stroke:var(--border);stroke-width:1;stroke-dasharray:2 3}\n.tip{position:absolute;pointer-events:none;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:8px 10px;font-size:12px;box-shadow:0 4px 14px rgba(0,0,0,.14);white-space:nowrap;display:none;z-index:10}\n.tip b{display:block;margin-bottom:2px}\n.tip .sw{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:6px;vertical-align:middle}\n.legend{display:flex;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--text-2);margin-top:4px}\n.legend .sw{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-2px}\n.scroll{overflow-x:auto;-webkit-overflow-scrolling:touch}\n.heat{border-collapse:separate;border-spacing:2px;font-size:12px;margin-top:8px}\n.heat th{font-weight:500;color:var(--text-2);padding:4px 6px;white-space:nowrap}\n.heat th.m{text-align:left;color:var(--text)}\n.heat td{width:40px;min-width:40px;height:32px;text-align:center;border-radius:4px;font-variant-numeric:tabular-nums;font-weight:600}\n.cmp{border-collapse:collapse;font-size:13px;margin-top:8px;width:100%}\n.cmp th,.cmp td{padding:7px 8px;border-bottom:1px solid var(--border);text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums}\n.cmp th{font-weight:500;color:var(--text-2);font-size:12px}\n.cmp td.m{text-align:left;font-weight:600}\n.cmp .hi{color:var(--temp)} .cmp .pr{color:var(--rain);font-size:12px}\n.cmp .na{color:var(--text-2)}\n.wx-foot{margin-top:36px;font-size:12px;color:var(--text-2);border-top:1px solid var(--border);padding-top:12px}\n.wx-foot a{color:inherit}\n.wx-foot ul{padding-left:18px;margin:6px 0}\n@media (max-width:600px){\n  .wx-days .hide-s{display:none}\n  .wx-tile .big{font-size:26px}\n  .wx-tile{padding:12px}\n  .wx-days td{padding:8px 4px}\n  .pbar{min-width:90px}\n  .pbar span{width:34px}\n}\n\n\n.wx-root{text-align:left;font-size:15px;margin:0 auto!important;border:0}\n.wx-root table,.wx-root tr,.wx-root th,.wx-root td{border-left:0;border-right:0;border-top:0;background-color:transparent;box-shadow:none;margin:0}\n.wx-root table{width:auto;max-width:none}\n.wx-root .wx-days,.wx-root .cmp{width:100%}\n.wx-root h1,.wx-root h2{font-family:inherit;color:var(--text);text-transform:none;letter-spacing:normal;padding:0;border:0;background:none}\n.wx-root p,.wx-root ul{margin-top:0}\n.wx-root button{text-transform:none;letter-spacing:normal;box-shadow:none;line-height:1.4;height:auto;margin:0}\n.wx-root input{height:auto;margin:0;box-shadow:none}\n.wx-root .heat td{padding:0}\n.wx-root .heat th{background:none}\n.wx-root svg{max-width:100%}\n.wx-root svg line,.wx-root svg path,.wx-root svg polygon,.wx-root svg polyline{vector-effect:non-scaling-stroke}\n";
document.head.appendChild(st);
host.innerHTML = "<div class=\"wx-root\" id=\"wx\">\n  <h1>날씨 확률 예보</h1>\n  <p class=\"sub\">전 세계 4개 기상기관의 앙상블 예보(시나리오 약 140개)를 모아 “비가 올 확률”을 직접 계산합니다.</p>\n\n  <div class=\"wx-search\">\n    <input id=\"wx-q\" type=\"search\" placeholder=\"도시 이름 검색 (예: 부산, 제주, Tokyo)\" autocomplete=\"off\" aria-label=\"도시 검색\">\n    <button id=\"wx-go\" type=\"button\">검색</button>\n    <button id=\"wx-geo\" type=\"button\">📍 현재 위치</button>\n    <div class=\"wx-results\" id=\"wx-results\" role=\"listbox\"></div>\n  </div>\n  <div class=\"wx-place\" id=\"wx-place\"></div>\n\n  <div id=\"wx-status\" class=\"wx-status\">불러오는 중…</div>\n  <div id=\"wx-body\" hidden>\n    <div class=\"wx-tiles\" id=\"wx-tiles\"></div>\n\n    <h2>일별 확률 (최대 16일)</h2>\n    <p class=\"sub\">비: 하루 강수량 1mm 이상 · 눈: 적설 0.5cm 이상 · 강풍: 풍속 10m/s 이상 · 기온은 시나리오 중앙값(괄호는 80% 범위)</p>\n    <div class=\"scroll\"><table class=\"wx-days\" id=\"wx-days\"></table></div>\n\n    <h2>시간별 강수 확률 (72시간)</h2>\n    <p class=\"sub\">해당 1시간 동안 0.1mm 이상 비·눈이 내리는 시나리오의 비율</p>\n    <div class=\"chart\" id=\"ch-rain\"></div>\n\n    <h2>시간별 기온 (72시간)</h2>\n    <p class=\"sub\">선은 중앙값, 음영은 시나리오 80%가 들어오는 범위입니다. 음영이 넓을수록 예보가 불확실합니다.</p>\n    <div class=\"chart\" id=\"ch-temp\"></div>\n    <div class=\"legend\"><span><i class=\"sw\" style=\"background:var(--temp)\"></i>중앙값</span><span><i class=\"sw\" style=\"background:var(--temp-band)\"></i>10–90% 범위</span></div>\n\n    <h2>기관별 비 올 확률</h2>\n    <p class=\"sub\">각 기관의 앙상블만 따로 계산한 일별 비 확률. 기관끼리 의견이 갈리면 예보 신뢰도가 낮다는 뜻입니다.</p>\n    <div class=\"scroll\"><table class=\"heat\" id=\"wx-heat\"></table></div>\n\n    <h2>모델별 예보 비교 (7일)</h2>\n    <p class=\"sub\">각국 기상 모델의 단일 예보값. 최고/최저 기온(°C)과 강수량(mm). “—”는 해당 모델의 예보 기간 밖입니다.</p>\n    <div class=\"scroll\"><table class=\"cmp\" id=\"wx-cmp\"></table></div>\n  </div>\n\n  <div class=\"wx-foot\">\n    <b>확률은 어떻게 계산하나요?</b>\n    <ul>\n      <li>기상기관은 초기 조건을 조금씩 바꿔 같은 예보를 수십 번 돌립니다(앙상블). 이 페이지는 ECMWF(유럽), GFS(미국), ICON(독일), GEM(캐나다)의 앙상블 멤버를 모두 모아, 조건을 만족하는 시나리오의 비율을 확률로 표시합니다.</li>\n      <li>기상청 공식 강수확률과 정의가 달라 수치가 다를 수 있습니다. 중요한 일정은 <a href=\"https://www.weather.go.kr\" target=\"_blank\" rel=\"noopener\">기상청</a> 예보도 함께 확인하세요.</li>\n    </ul>\n    날씨 데이터: <a href=\"https://open-meteo.com/\" target=\"_blank\" rel=\"noopener\">Open-Meteo.com</a> (CC BY 4.0) · 업데이트 <span id=\"wx-upd\">-</span>\n  </div>\n</div>\n";
(function(){
"use strict";
const $ = id => document.getElementById(id);
const DOW = ["일","월","화","수","목","금","토"];
const ENS_MODELS = "ecmwf_ifs025,gfs025,icon_seamless,gem_global";
const DET_MODELS = [
  ["kma_seamless","기상청 KMA (한국)"],["ecmwf_ifs025","ECMWF (유럽)"],["gfs_seamless","GFS (미국)"],
  ["icon_seamless","ICON (독일)"],["jma_seamless","JMA (일본)"],["ukmo_seamless","UKMO (영국)"],
  ["meteofrance_seamless","Météo-France"],["gem_seamless","GEM (캐나다)"]
];
const ENS_NAME = k => k.includes("ecmwf") ? "ECMWF (유럽)" : k.includes("gefs")||k.includes("gfs") ? "GFS (미국)"
  : k.includes("icon") ? "ICON (독일)" : k.includes("gem") ? "GEM (캐나다)" : k;
const VARS = ["precipitation","temperature_2m","snowfall","wind_speed_10m","cloud_cover"];
const TH = {rainDay:1.0, rainHour:0.1, snowDay:0.5, wind:10, cloud:70};

let loc = null;

/* ---------- 위치 ---------- */
function initLocation(){
  const p = new URLSearchParams(location.search);
  if (p.get("lat") && p.get("lon")) return {lat:+p.get("lat"), lon:+p.get("lon"), name:p.get("name")||"선택한 위치", admin:""};
  try { const s = JSON.parse(localStorage.getItem("wx-loc")); if (s && isFinite(s.lat)) return s; } catch(e){}
  return {lat:37.5665, lon:126.978, name:"서울", admin:"대한민국"};
}
function setLocation(l){
  loc = l;
  try { localStorage.setItem("wx-loc", JSON.stringify(l)); } catch(e){}
  $("wx-place").innerHTML = esc(l.name) + (l.admin ? `<small>${esc(l.admin)}</small>` : "") +
    `<small>${l.lat.toFixed(2)}, ${l.lon.toFixed(2)}</small>`;
  load();
}
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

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
      const admin = [x.admin1, x.country].filter(Boolean).join(", ");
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
  $("wx-geo").textContent = "📍 찾는 중…";
  navigator.geolocation.getCurrentPosition(p => {
    $("wx-geo").textContent = "📍 현재 위치";
    setLocation({lat:p.coords.latitude, lon:p.coords.longitude, name:"현재 위치", admin:""});
  }, () => { $("wx-geo").textContent = "📍 현재 위치"; alert("위치 권한이 거부되었거나 위치를 찾을 수 없습니다."); }, {timeout:10000});
};

/* ---------- 통계 ---------- */
const pct = (arr, p) => { if (!arr.length) return NaN; const a = [...arr].sort((x,y)=>x-y); const i=(a.length-1)*p, lo=Math.floor(i), hi=Math.ceil(i); return a[lo]+(a[hi]-a[lo])*(i-lo); };
const sum = a => a.reduce((s,v)=>s+v,0);

function parseMembers(hourly){
  // 키 예: precipitation_member07_ecmwf_ifs025_ensemble / precipitation_ncep_gefs025(control)
  const members = {};
  for (const k in hourly){
    const v = VARS.find(v => k.startsWith(v + "_") && !VARS.some(w => w !== v && w.startsWith(v) && k.startsWith(w)));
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

  // 시간별 (현재 시각부터 72시간)
  let start = t.findIndex(s => s.slice(0,13) >= nowLocal); if (start < 0) start = 0;
  const hours = [];
  for (let i = start; i < Math.min(t.length, start + 72); i++){
    const P = [], T = [];
    members.forEach(m => { const p = m.data.precipitation[i], tt = m.data.temperature_2m?.[i]; if (p != null) P.push(p); if (tt != null) T.push(tt); });
    if (!P.length) continue;
    hours.push({time:t[i], prob: P.filter(v => v >= TH.rainHour).length / P.length, pmed:pct(P,.5), p90:pct(P,.9),
      t10:pct(T,.1), t50:pct(T,.5), t90:pct(T,.9), n:P.length});
  }
  return {days, hours, models, memberCount: members.length};
}

/* ---------- 표시 ---------- */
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
const seqColor = p => { const s = ["--seq-0","--seq-1","--seq-2","--seq-3","--seq-4","--seq-5","--seq-6"]; return `var(${s[Math.min(6, Math.round(p*6))]})`; };
const isDark = () => false;

function render(a, det, todayStr){
  const {days, hours} = a;
  const todayIdx = days.findIndex(d => d.date === todayStr);
  const offset = todayIdx < 0 ? 0 : todayIdx;
  const view = days.slice(offset);

  // 요약 타일
  const t0 = view[0], t1 = view[1];
  const week = view.slice(0,7);
  const peak = week.reduce((b,d) => d.rain/d.n > b.rain/b.n ? d : b, week[0]);
  const pk = dayLabel(peak.date, view.indexOf(peak));
  const next = hours.slice(0,6);
  const next6 = next.length ? Math.max(...next.map(h=>h.prob)) : 0;
  $("wx-tiles").innerHTML = [
    [t0.partial ? "오늘 남은 시간 비 올 확률" : "오늘 비 올 확률", fmtP(t0.rain/t0.n), `기온 ${Math.round(pct(t0.tmin,.5))}° / ${Math.round(pct(t0.tmax,.5))}°`],
    ["내일 비 올 확률", t1 ? fmtP(t1.rain/t1.n) : "–", t1 ? `기온 ${Math.round(pct(t1.tmin,.5))}° / ${Math.round(pct(t1.tmax,.5))}°` : ""],
    ["앞으로 6시간 강수 확률", fmtP(next6), "시간당 최고값 기준"],
    ["이번 주 비 가능성 최고", `${pk.rel}<span> ${fmtP(peak.rain/peak.n)}</span>`, `${pk.md} (${pk.dow})`]
  ].map(([l,b,n]) => `<div class="wx-tile"><div class="lbl">${l}</div><div class="big">${b}</div><div class="note">${n}</div></div>`).join("");

  // 일별 표
  const bar = (p, color) => `<div class="pbar"><i><em style="width:${Math.round(p*100)}%;background:${color}"></em></i><span>${fmtP(p)}</span></div>`;
  let h = `<thead><tr><th>날짜</th><th></th><th>비 확률</th><th class="hide-s">눈</th><th class="hide-s">강풍</th><th>기온 (최저 / 최고)</th><th class="hide-s">예상 강수량</th></tr></thead><tbody>`;
  view.forEach((d,i) => {
    const L = dayLabel(d.date, i), [ic, txt] = icon(d);
    const lo = pct(d.tmin,.5), hi = pct(d.tmax,.5);
    const pm = pct(d.psum,.5), p9 = pct(d.psum,.9);
    h += `<tr><td class="d"><b>${L.rel}</b><small>${L.md} (${L.dow})${d.partial ? " · 지금부터" : ""}</small></td>
      <td class="ic" title="${txt}" aria-label="${txt}">${ic}</td>
      <td>${bar(d.rain/d.n, "var(--rain)")}</td>
      <td class="hide-s">${d.snow ? fmtP(d.snow/d.n) : '<span class="muted">0%</span>'}</td>
      <td class="hide-s">${d.wind ? fmtP(d.wind/d.n) : '<span class="muted">0%</span>'}</td>
      <td class="tr">${Math.round(lo)}° / <b>${Math.round(hi)}°</b> <small>(${Math.round(pct(d.tmin,.1))}~${Math.round(pct(d.tmax,.9))})</small></td>
      <td class="hide-s">${p9 < 0.1 ? '<span class="muted">없음</span>' : `${pm.toFixed(1)}mm <span class="muted">· 많으면 ${p9.toFixed(1)}</span>`}</td></tr>`;
  });
  $("wx-days").innerHTML = h + `</tbody><caption style="caption-side:bottom;text-align:left;font-size:12px;color:var(--text-2);padding-top:6px">하루 사용 시나리오 수: ${view[0].n}개 (먼 날짜일수록 예보 기간이 짧은 모델이 빠져 줄어듭니다)</caption>`;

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

  // 결정론 모델 비교
  if (det){
    const dd = det.hourly.time, byD = {};
    dd.forEach((s,i)=>{ (byD[s.slice(0,10)] ||= []).push(i); });
    const dates = Object.keys(byD).filter(x => x >= todayStr).slice(0,7);
    let c = `<thead><tr><th style="text-align:left">모델</th>${dates.map((d,i)=>{const L=dayLabel(d,i);return `<th>${i<3?L.rel:L.md} (${L.dow})</th>`;}).join("")}</tr></thead><tbody>`;
    DET_MODELS.forEach(([key,name]) => {
      const T = det.hourly[`temperature_2m_${key}`], P = det.hourly[`precipitation_${key}`];
      if (!T) return;
      const cells = dates.map(d => {
        const tv = byD[d].map(i=>T[i]).filter(v=>v!=null), pv = byD[d].map(i=>P?.[i]).filter(v=>v!=null);
        if (tv.length < byD[d].length*0.8) return `<td class="na">—</td>`;
        const ps = sum(pv);
        return `<td>${Math.round(Math.min(...tv))}° / <span class="hi">${Math.round(Math.max(...tv))}°</span><br><span class="pr">${ps>=0.1?ps.toFixed(1)+"mm":"&nbsp;"}</span></td>`;
      });
      if (cells.every(x => x.includes('class="na"'))) return;
      c += `<tr><td class="m">${name}</td>${cells.join("")}</tr>`;
    });
    $("wx-cmp").innerHTML = c + "</tbody>";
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
  // 최고/최저 지점만 직접 라벨
  const iMax = hours.reduce((b,h,i)=>h.t50>hours[b].t50?i:b,0), iMin = hours.reduce((b,h,i)=>h.t50<hours[b].t50?i:b,0);
  [[iMax,-8],[iMin,16]].forEach(([i,dy]) => s += `<circle cx="${cx(i)}" cy="${y(hours[i].t50)}" r="4" fill="var(--temp)" stroke="var(--surface)" stroke-width="2"/><text x="${cx(i)}" y="${y(hours[i].t50)+dy}" text-anchor="middle" style="fill:var(--text);font-weight:600">${hours[i].t50.toFixed(1)}°</text>`);
  s += `<rect x="${PADL}" y="0" width="${W-PADL-PADR}" height="${H}" fill="transparent"/></svg>`;
  el.innerHTML = s;
  hover(el, el.querySelector("svg"), hours, bw, h =>
    `<b>${timeLabel(h.time)}</b><span class="sw" style="background:var(--temp)"></span>기온 <b style="display:inline">${h.t50.toFixed(1)}°</b><br>` +
    `80% 범위 ${h.t10.toFixed(1)}° ~ ${h.t90.toFixed(1)}°`);
}

/* ---------- 불러오기 ---------- */
let reqId = 0;
async function load(){
  const my = ++reqId;
  $("wx-status").hidden = false; $("wx-status").className = "wx-status"; $("wx-status").textContent = "약 140개 예보 시나리오를 불러오는 중…";
  const q = `latitude=${loc.lat}&longitude=${loc.lon}&timezone=auto`;
  const ensUrl = `https://ensemble-api.open-meteo.com/v1/ensemble?${q}&hourly=${VARS.join(",")}&models=${ENS_MODELS}&wind_speed_unit=ms&forecast_days=16`;
  const detUrl = `https://api.open-meteo.com/v1/forecast?${q}&hourly=temperature_2m,precipitation&models=${DET_MODELS.map(m=>m[0]).join(",")}&forecast_days=8`;
  try{
    const [ens, det] = await Promise.all([
      fetch(ensUrl).then(r => r.json()),
      fetch(detUrl).then(r => r.json()).catch(() => null)
    ]);
    if (my !== reqId) return;
    if (ens.error) throw new Error(ens.reason || "API 오류");
    const a = analyze(ens);
    if (!a.days.length || !a.hours.length) throw new Error("이 위치의 앙상블 데이터가 없습니다.");
    const todayStr = new Date(Date.now() + ens.utc_offset_seconds*1000).toISOString().slice(0,10);
    render(a, det && !det.error ? det : null, todayStr);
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
