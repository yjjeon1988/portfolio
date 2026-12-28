import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { registry } from './data.mjs';
import { pageShell, siteHeader, sideNav, siteFooter, renderDetailBody, renderMenuItem, pager, drawerShell } from './templates.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]$/, '');
const DESC = 'People Ops 실무자로 일하면서 반복되는 운영 업무를 직접 제품으로 만든 전영재의 HR x AI 아카이브 — 사내 배포 13개 제품.';

function write(path, content) {
  writeFileSync(path, content, 'utf8');
  console.log('wrote', path);
}

// ---- index.html (전체 메뉴) ----
const indexBody = `${siteHeader('')}
<main class="wrap">
  <section class="hero">
    <div class="eyebrow">사내 배포 · 13개 제품 운영 중</div>
    <h1 class="lede"><span class="accent">HR x AI 아카이브</span></h1>
    <p class="sub">People Ops 실무자로 일하면서 반복되는 운영 업무를 직접 제품으로 만들었어요. (이름·수치는 가상데이터)</p>
    <div class="stat-row">
      <div class="stat"><span class="n mono">13</span><span class="l">운영 중 제품</span></div>
      <div class="stat"><span class="n mono">8</span><span class="l">Claude API 내장</span></div>
      <div class="stat"><span class="n mono">1</span><span class="l">기획·개발·운영 담당자</span></div>
      <div class="stat"><span class="n mono">0</span><span class="l">외주 개발 인력</span></div>
    </div>
  </section>

  <section id="menu">
    <div class="section-head"><h2 class="section-title">제품 목록</h2><span class="section-count mono">01 – 13</span></div>
    <p class="section-note">실제 화면이 있는 제품은 그 화면을 그대로, Slack 전용 제품은 실제 사내 알림 포맷 표준(제목·색 바·스레드 규칙)을 그대로 재현했어요. 제품을 클릭하면 상세 화면으로 이동해요.</p>
    <div class="menu-list">
${registry.map(renderMenuItem).join('\n')}
    </div>
  </section>

  ${siteFooter()}
</main>
${drawerShell()}
<script src="assets/drawer.js" defer></script>
`;

write(`${ROOT}/index.html`, pageShell({ title: '전영재 아카이브', description: DESC, base: '', bodyHtml: indexBody }));

// ---- products/{id}.html (독립 상세 페이지 — 직접 링크·공유·JS 없을 때 대비) ----
mkdirSync(`${ROOT}/products`, { recursive: true });

registry.forEach((f, i) => {
  const body = `${siteHeader('../')}
${sideNav(f.id, '../')}
<main class="wrap">
  <a class="back-link" href="../index.html">← 전체 목록</a>
  ${renderDetailBody(f, '../')}
  ${pager(i)}
  ${siteFooter()}
</main>
`;
  write(`${ROOT}/products/${f.id}.html`, pageShell({
    title: `${f.name} — 전영재 아카이브`,
    description: f.sub,
    base: '../',
    bodyHtml: body,
  }));
});

// ---- fragments/{id}.html (index.html의 우측 드로우가 fetch해서 끼워넣는 조각) ----
mkdirSync(`${ROOT}/fragments`, { recursive: true });

registry.forEach((f, i) => {
  const fragment = renderDetailBody(f, '') + pager(i, { linkBase: 'products/', allHref: 'index.html#menu' });
  write(`${ROOT}/fragments/${f.id}.html`, fragment);
});

console.log(`\n총 ${registry.length}개 제품 페이지(+fragment) + index.html 생성 완료`);
