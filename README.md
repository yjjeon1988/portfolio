# 전영재 — AX 포트폴리오

People Ops 실무자로 일하면서 반복되는 운영 업무를 직접 제품으로 만든 과정을 정리한 개인 포트폴리오입니다.
GitHub Pages로 호스팅되는 완전 정적 사이트예요.

## 🔗 사이트
https://yjjeon1988.github.io/portfolio/

## 🛠 구조
제품이 13개로 늘면서 한 페이지에 다 몰아넣기엔 스크롤이 너무 길어져서, 메뉴(목록) + 제품별 상세 페이지로 나눴어요. 직접 짠 빌드 스크립트가 `index.html`과 `products/*.html`을 생성해요.
```
scripts/data.mjs        # 제품 데이터 + 화면 생성 함수 — 수정은 여기서만 해요
scripts/templates.mjs   # 페이지 템플릿 (헤더·사이드바·메뉴 카드·이전/다음 등)
scripts/build.mjs       # 빌드 스크립트 — 위 둘을 조합해 index.html / products/*.html을 생성
assets/style.css        # 디자인 (모든 페이지 공용)
shots/                  # 실제 화면 캡처 이미지
index.html              # 빌드 결과물 — 직접 수정하지 마세요
products/*.html         # 빌드 결과물 — 직접 수정하지 마세요
```
`index.html`/`products/*.html`은 `npm run build`가 매번 새로 덮어써요. 로컬에서 미리 보려면 빌드 후 `index.html`을 브라우저로 열면 돼요.

## ✍️ 제품 추가/수정 방법
`scripts/data.mjs`의 `registry` 배열에 제품 하나당 객체 하나가 들어 있어요. 항목을 복사해서 `id / name / title / sub / stack / howto`를 수정하면 돼요.
- `kind: "shots"` — 실제 화면 스크린샷을 갤러리로 보여줘요 (`shots/` 폴더에 이미지 추가 필요, `atsShots` 배열도 같이 수정)
- `kind: "shot1"` — 스크린샷 한 장만 보여줘요 (`src` / `cap` 필드)
- `kind: "html"` — 가짜 대시보드 화면을 코드로 그려요 (`screenXxx()` 함수 참고)
- `kind: "slack"` — 실제 사내 Slack 알림 포맷을 재현해요 (`slackReal()` 참고)

수정 후:
```bash
npm run build
git add .
git commit -m "feat: 설명"
git push
```
몇 분 뒤 사이트에 자동 반영돼요.

## ⚠️ 주의
- 공개 웹사이트입니다. 회사 내부 데이터(실제 급여·직원 정보·내부 스크린샷 등)는 넣지 마세요.
- 모든 이름·수치는 가상 데이터예요.
