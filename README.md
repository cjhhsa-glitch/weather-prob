# 날씨 확률 예보

ECMWF·GFS·ICON·GEM 앙상블 예보(약 140개 시나리오)를 모아 비·눈·강풍 확률을 계산해 보여주는 페이지입니다.

- 단독 페이지: https://cjhhsa-glitch.github.io/weather-prob/
- 데이터: [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0)

## 파일
- `index.html` — 원본 페이지 (여기를 수정)
- `build_blogger.py` — `index.html`에서 아래 파일들을 생성
- `wx.js` — 블로그 로더가 불러가는 위젯 번들
- `blogger-snippet.html` — Blogger 글 HTML 보기에 넣는 짧은 로더
- `blogger-embed.html` — 스크립트를 직접 넣는 대체 버전

수정 후: `python build_blogger.py` → 커밋 & 푸시하면 블로그 글에 자동 반영됩니다.
