import { esc, chrome, atsShots, registry } from './data.mjs';

export function pageShell({ title, description, base, bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="${esc(description)}">
<title>${esc(title)}</title>
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link rel="stylesheet" as="style" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css">
<link rel="stylesheet" href="${base}assets/style.css">
</head>
<body>
${bodyHtml}
<script src="${base}assets/interactive.js" defer></script>
<script src="${base}assets/demo.js" defer></script>
<script src="${base}assets/reveal.js" defer></script>
</body>
</html>
`;
}

export function siteHeader(base) {
  return `<header class="site">
  <div class="wrap">
    <a class="brand" href="${base}index.html">전영재<span class="dim">· AX 아카이브</span></a>
    <nav class="toc">
      <a href="${base}index.html#menu">제품</a>
      <a href="${base}index.html#contact">Contact</a>
    </nav>
  </div>
</header>`;
}

export function sideNav(activeId, base) {
  const links = registry.map((f) =>
    `<a href="${base}products/${f.id}.html" data-id="p${f.id}"${f.id === activeId ? ' class="active"' : ''}><span class="mono">${f.id}</span>${esc(f.name)}</a>`
  ).join('');
  return `<nav class="side-nav" aria-label="제품 목록">${links}</nav>`;
}

export function siteFooter() {
  return `<footer class="site" id="contact">
    <div class="link-cards">
      <a class="link-card" href="https://recruit-yjcompany.vercel.app/login" target="_blank" rel="noopener">
        <span class="lc-domain">recruit-yjcompany.vercel.app</span>
        <span class="lc-title">업무 허브 데모 ↗</span>
        <span class="lc-desc">지원자 관리부터 AI 서류검토까지, 실제 운영 중인 채용 업무 허브예요.</span>
      </a>
      <a class="link-card" href="https://yjjeon1988.github.io/library" target="_blank" rel="noopener">
        <span class="lc-domain">yjjeon1988.github.io</span>
        <span class="lc-title">나의 서재 ↗</span>
        <span class="lc-desc">읽은 만큼 넓어지고, 사유한 만큼 깊어진다 — 개인 독서 기록이에요.</span>
      </a>
      <a class="link-card" href="https://github.com/yjjeon1988" target="_blank" rel="noopener">
        <span class="lc-domain">github.com</span>
        <span class="lc-title">yjjeon1988 ↗</span>
        <span class="lc-desc">포트폴리오·업무 허브 소스코드가 있는 GitHub예요.</span>
      </a>
    </div>
    <div class="row">
      <a class="mono" style="font-size:0.86rem; color:var(--ink);" href="mailto:keikenchi@naver.com">keikenchi@naver.com</a>
      <div class="mono" style="font-size:0.82rem; color:var(--ink-muted);">전영재 · People Operations</div>
    </div>
  </footer>`;
}

export function renderDetailBody(f, base) {
  let body = '';
  if (f.kind === 'shots') {
    body = '<div class="shots">' + atsShots.map((s) =>
      `<div><div class="shot-frame"><img src="${esc(base + s.src)}" alt="${esc(s.cap.replace(/<[^>]+>/g, ''))}" loading="lazy"></div><div class="shot-cap">${s.cap}</div></div>`
    ).join('') + '</div>';
  } else if (f.kind === 'shot1') {
    body = `<div class="shot-frame"><img src="${esc(base + f.src)}" alt="${esc(f.cap)}" loading="lazy"></div><div class="shot-cap">${esc(f.cap)}</div>`;
  } else if (f.kind === 'html') {
    body = '<div class="live-demo-label">라이브 데모 미리보기 (예시 구조)</div>' +
      '<div class="shot-frame">' + chrome('app.company.internal/' + f.id) + f.build() + '</div>';
  } else if (f.kind === 'slack') {
    body = '<div class="live-demo-label">라이브 데모 미리보기 (예시 구조)</div>' +
      '<div style="max-width:480px;">' + f.slack() + '</div>';
  }
  if (f.liveDemo) {
    body = '<div class="live-demo-label">라이브 데모 미리보기 (예시 구조)</div>' +
      '<div class="shot-frame">' + chrome('app.company.internal/' + f.id) + f.liveDemo() + '</div>' +
      body;
  }
  return `<div class="feature" id="p${f.id}">` +
    `<div class="f-eyebrow"><span class="mono">${f.id} · ${esc(f.name)}</span>` +
    (f.group ? `<span class="grp">${esc(f.group)}</span>` : '') +
    (f.real ? '<span class="real">실제 화면/실제 포맷</span>' : '') +
    (f.ai ? '<span class="ai">CLAUDE API</span>' : '') +
    '</div>' +
    `<h3 class="f-title">${esc(f.title)}</h3>` +
    `<p class="f-sub">${esc(f.sub)}</p>` +
    `<div class="stack-tags">${f.stack.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` +
    body +
    `<div class="howto"><div class="howto-label">사용 방법</div><ol>${f.howto.map((h, i) => `<li><span class="num">${i + 1}</span>${h}</li>`).join('')}</ol></div>` +
    '</div>';
}

export function pager(index, { linkBase = '', allHref = '../index.html#menu' } = {}) {
  const prev = registry[index - 1];
  const next = registry[index + 1];
  return `<div class="pager">` +
    (prev ? `<a class="pager-link prev" data-id="${prev.id}" href="${linkBase}${prev.id}.html">← ${prev.id} · ${esc(prev.name)}</a>` : '<span></span>') +
    `<a class="pager-link all" data-action="close" href="${allHref}">전체 목록</a>` +
    (next ? `<a class="pager-link next" data-id="${next.id}" href="${linkBase}${next.id}.html">${next.id} · ${esc(next.name)} →</a>` : '<span></span>') +
    `</div>`;
}

export function renderMenuItem(f) {
  return `<a class="menu-item" data-id="${f.id}" href="products/${f.id}.html">
    <div class="f-eyebrow"><span class="mono">${f.id} · ${esc(f.name)}</span>` +
    (f.group ? `<span class="grp">${esc(f.group)}</span>` : '') +
    (f.real ? '<span class="real">실제 화면/실제 포맷</span>' : '') +
    (f.ai ? '<span class="ai">CLAUDE API</span>' : '') +
    `</div>
    <h3 class="menu-item-title">${esc(f.title)}</h3>
    <p class="menu-item-sub">${esc(f.sub)}</p>
    <span class="menu-item-arrow">자세히 보기 →</span>
  </a>`;
}

export function drawerShell() {
  return `<div class="drawer-backdrop" id="drawer-backdrop"></div>
<aside class="drawer" id="drawer" aria-hidden="true" aria-label="제품 상세">
  <button class="drawer-close" id="drawer-close" type="button" aria-label="닫기">✕</button>
  <div class="drawer-body" id="drawer-body"></div>
</aside>`;
}
