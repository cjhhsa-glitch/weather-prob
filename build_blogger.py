"""index.html 에서 Blogger 글/페이지에 붙여넣을 조각(blogger-embed.html)을 만든다.

index.html 을 수정한 뒤에는 `python build_blogger.py` 를 다시 실행하면 된다.
- <html>/<head>/<body> 를 빼고 <style> + 본문 + <script> 만 남김
- 블로그 테마(대부분 밝은 배경)와 어울리도록 다크 모드를 끔
- Blogger 테마 CSS(표 테두리, 버튼, 이미지 규칙 등)가 끼어들지 않도록 초기화 규칙 추가
"""
import re
from pathlib import Path

root = Path(__file__).parent
src = (root / "index.html").read_text(encoding="utf-8")

style = re.search(r"<style>(.*?)</style>", src, re.S).group(1)
# 다크 모드 블록 제거 (중괄호 짝을 세어 @media 블록 전체를 잘라냄)
start = style.index("@media (prefers-color-scheme: dark)")
depth, i = 0, style.index("{", start)
while True:
    if style[i] == "{":
        depth += 1
    elif style[i] == "}":
        depth -= 1
        if depth == 0:
            break
    i += 1
style = style[:start] + style[i + 1:]

reset = """
/* Blogger 테마 CSS 초기화 */
.wx-root{text-align:left;font-size:15px;margin:0 auto!important;border:0}
.wx-root table,.wx-root tr,.wx-root th,.wx-root td{border-left:0;border-right:0;border-top:0;background-color:transparent;box-shadow:none;margin:0}
.wx-root table{width:auto;max-width:none}
.wx-root .wx-days,.wx-root .cmp{width:100%}
.wx-root h1,.wx-root h2{font-family:inherit;color:var(--text);text-transform:none;letter-spacing:normal;padding:0;border:0;background:none}
.wx-root p,.wx-root ul{margin-top:0}
.wx-root button{text-transform:none;letter-spacing:normal;box-shadow:none;line-height:1.4;height:auto;margin:0}
.wx-root input{height:auto;margin:0;box-shadow:none}
.wx-root .heat td{padding:0}
.wx-root .heat th{background:none}
.wx-root svg{max-width:100%}
.wx-root svg line,.wx-root svg path,.wx-root svg polygon,.wx-root svg polyline{vector-effect:non-scaling-stroke}
"""

body = re.search(r'(<div class="wx-root".*?)\n<script>', src, re.S).group(1)
script = re.search(r"<script>(.*?)</script>", src, re.S).group(1)
script = script.replace(
    'const isDark = () => matchMedia("(prefers-color-scheme: dark)").matches && document.documentElement.dataset.theme !== "light";',
    "const isDark = () => false;",
)
assert "const isDark = () => false;" in script

# 블로그 첫 화면의 글 요약(미리보기)은 글 맨 앞의 텍스트를 잘라 쓰므로,
# CSS 코드가 요약에 노출되지 않도록 소개 문단을 가장 앞에 둔다.
intro = (
    '<p class="wx-intro" style="max-width:960px;margin:0 auto 8px;padding:0 16px;line-height:1.7">'
    "오늘 우산을 챙겨야 할까요? 이 페이지는 유럽(ECMWF), 미국(GFS), 독일(ICON), 캐나다(GEM) 기상기관이 "
    "돌린 140여 개의 예보 시나리오를 한데 모아, 우리 동네에 비·눈·강풍이 올 확률을 직접 계산해 보여줍니다. "
    "도시를 검색하거나 현재 위치 버튼을 눌러 앞으로 16일간의 날씨 확률과 시간별 강수 확률, "
    "기관별 예보 차이까지 한눈에 확인해 보세요."
    "</p>\n"
)
style = re.sub(r"/\*.*?\*/", "", style + reset, flags=re.S)
out = f"{intro}<style>{style}</style>\n{body}\n<script>{script}</script>\n"
(root / "blogger-embed.html").write_text(out, encoding="utf-8")
print("blogger-embed.html", len(out.encode("utf-8")), "bytes")

# --- 로더 방식: 위젯 전체를 wx.js 하나로 묶고, 블로그 글에는 짧은 로더만 넣는다 ---
import json

REPO = "cjhhsa-glitch/weather-prob"
wx_js = (
    "/* 날씨 확률 예보 위젯 - build_blogger.py 로 index.html 에서 생성됨. 직접 수정하지 마세요. */\n"
    "(function(){\n"
    "if (window.__wxInit) return;\n"
    "var host = document.getElementById('wx-app');\n"
    "if (!host) return;\n"
    "window.__wxInit = 1;\n"
    f"var st = document.createElement('style'); st.textContent = {json.dumps(style, ensure_ascii=False)};\n"
    "document.head.appendChild(st);\n"
    f"host.innerHTML = {json.dumps(body, ensure_ascii=False)};\n"
    f"{script.strip()}\n"
    "})();\n"
)
(root / "wx.js").write_text(wx_js, encoding="utf-8")
print("wx.js", len(wx_js.encode("utf-8")), "bytes")

pages = f"https://{REPO.split('/')[0]}.github.io/{REPO.split('/')[1]}/wx.js"
onerror = (
    "if(!window.wxLoaded){window.wxLoaded=1;"
    "var L=function(u){var s=document.createElement('script');s.src=u;document.body.appendChild(s);};"
    f"fetch('https://api.github.com/repos/{REPO}/commits/main?t='+Date.now(),{{cache:'no-store'}})"
    ".then(function(r){return r.json();})"
    f".then(function(j){{L(j.sha?'https://cdn.jsdelivr.net/gh/{REPO}@'+j.sha+'/wx.js':'{pages}');}},"
    f"function(){{L('{pages}');}});}}"
)
snippet = (
    intro.replace(' style="max-width:960px;margin:0 auto 8px;padding:0 16px;line-height:1.7"', "")
    + '<div id="wx-app"></div>\n'
    + f'<img alt="" onerror="{onerror}" src="data:image/gif;base64," style="display: none;" />\n'
)
(root / "blogger-snippet.html").write_text(snippet, encoding="utf-8")
print("blogger-snippet.html", len(snippet.encode("utf-8")), "bytes")
