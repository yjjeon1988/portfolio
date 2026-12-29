import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { registry } from './data.mjs';
import { pageShell, siteHeader, sideNav, siteFooter, renderDetailBody, renderMenuItem, pager, drawerShell } from './templates.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]$/, '');
const DESC = 'People Ops 실무자로 일하면서 반복되는 운영 업무를 직접 제품으로 만든 전영재의 AX 아카이브 — 사내 배포 14개 제품.';

function write(path, content) {
  writeFileSync(path, content, 'utf8');
  console.log('wrote', path);
}

// ---- index.html (전체 메뉴) ----
const indexBody = `${siteHeader('')}
<main class="wrap">
  <section class="hero">
    <div class="hero-bg" aria-hidden="true"></div>
    <div class="eyebrow">사내 배포 · 14개 제품 운영 중</div>
    <h1 class="lede"><span class="accent">AX 아카이브</span></h1>
    <p class="sub">People Ops 실무자로 일하면서 반복되는 운영 업무를 직접 제품으로 만들었어요. (이름·수치는 가상데이터)</p>
  </section>

  <section class="reveal-block">
    <p class="reveal-text">
      <span class="rv-line">반복되는 업무는 시스템에 맡기고,</span>
      <span class="rv-line">저는 판단이 필요한 곳에 집중해요.</span>
      <span class="rv-line">HR의 AX를, 실제로 돌아가는 시스템으로 보여드릴게요.</span>
    </p>
  </section>

  <section id="menu">
    <div class="section-head"><h2 class="section-title">제품 목록</h2><span class="section-count mono">01 – 14</span></div>
    <div class="menu-list">
${registry.map(renderMenuItem).join('\n')}
    </div>
  </section>

  ${siteFooter()}
</main>
${drawerShell()}
<script src="assets/drawer.js" defer></script>
`;

write(`${ROOT}/index.html`, pageShell({ title: '전영재 AX 아카이브', description: DESC, base: '', bodyHtml: indexBody }));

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
    title: `${f.name} — 전영재 AX 아카이브`,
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
