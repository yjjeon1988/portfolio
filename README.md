# 전영재 — AX 포트폴리오

People Ops 실무자로 일하면서 반복되는 운영 업무를 직접 제품으로 만든 과정을 정리한 개인 포트폴리오입니다.
GitHub Pages로 호스팅되는 완전 정적 사이트예요.

## 🔗 사이트
https://yjjeon1988.github.io/portfolio/

## 🛠 구조
```
index.html   # 페이지 전체 (헤더, 좌측 목록, 제품 13개, 스타일, 스크립트까지 한 파일 안에 있어요)
shots/       # 실제 화면 캡처 이미지 (index.html에서 상대경로로 참조)
```
빌드 과정이 없는 순수 정적 사이트예요. 로컬에서 `index.html`을 브라우저로 열면 바로 미리보기됩니다.

## ✍️ 제품 추가/수정 방법
`index.html` 안의 `var registry = [...]` 배열에 제품 하나당 객체 하나가 들어 있어요. 항목을 복사해서 `id / name / title / sub / stack / howto`를 수정하면 돼요.
- `kind: "shots"` — 실제 화면 스크린샷을 슬라이드로 보여줘요 (`shots/` 폴더에 이미지 추가 필요)
- `kind: "html"` — 가짜 대시보드 화면을 코드로 그려요 (`screenXxx()` 함수 참고)
- `kind: "slack"` — 실제 사내 Slack 알림 포맷을 재현해요 (`slackReal()` 참고)

수정 후:
```bash
git add .
git commit -m "feat: 설명"
git push
```
몇 분 뒤 사이트에 자동 반영돼요.

## ⚠️ 주의
- 공개 웹사이트입니다. 회사 내부 데이터(실제 급여·직원 정보·내부 스크린샷 등)는 넣지 마세요.
- 모든 이름·수치는 가상 데이터예요.
