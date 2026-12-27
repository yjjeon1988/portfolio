  export function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  export function chrome(url) { return '<div class="rs-chrome"><span class="tl"><span></span><span></span><span></span></span><div class="url">' + esc(url) + '</div></div>'; }
  export function bar(label, val, color) { return '<div class="rs-bar-row"><span class="lbl">' + esc(label) + '</span><div class="track"><div class="fill" style="width:' + val + '%;background:' + color + '"></div></div><span class="val">' + val + '%</span></div>'; }

  export var atsShots = [
    { src: "shots/ats-1.png", cap: "<b>채용 퍼널 — 칸반 보드.</b> 서류접수→서류검토→면접→처우협의→최종합격 단계를 드래그로 관리해요." },
    { src: "shots/ats-2.png", cap: "<b>전체 현황.</b> 전체 지원자·최종합격 수, 단계별 전환율·체류일, 오퍼 수락률을 한 화면에 모았어요." },
    { src: "shots/ats-3.png", cap: "<b>채용 분석.</b> 채널별 전환율과 플랫폼별 합격률을 비교해요." },
    { src: "shots/ats-4.png", cap: "<b>지원자 상세 + AI 서류검토.</b> Claude가 직무 기준으로 서류를 평가하고 추천 여부·핵심 경력을 요약해줘요." },
    { src: "shots/ats-5.png", cap: "<b>지원자 상세 — 인터뷰 탭.</b> 면접관별 평가·역량 점수·추천 여부를 한 지원자 화면 안에서 같이 봐요." },
    { src: "shots/ats-6.png", cap: "<b>포지션 관리.</b> 포지션별 진행률·목표·상태를 한곳에서 관리해요." },
    { src: "shots/ats-7.png", cap: "<b>참여자 현황.</b> 어드민·리더·하이어링매니저 등 역할 기반 권한(RBAC), 드래그로 역할을 바로 바꿔요." },
    { src: "shots/ats-8.png", cap: "<b>오프보딩.</b> 퇴사 처리를 직원용·관리자용 체크리스트와 5단계 파이프라인으로 관리해요 — 입퇴사 영역까지 커진 모습이에요." },
  ];

  /* ========== 02 성과 관리 (real-derived, from 피컬허브) ========== */
  export function screenPerformance() {
    var header = '<div class="rs-head" style="background:linear-gradient(120deg,#312e81,#4f46e5);"><h4><span class="pulse" style="background:#a5b4fc"></span>🎯 나의 성과</h4><div class="sub">2026년 하반기 정기 리뷰 · 2026-07-01 ~ 2026-12-31</div></div>';
    var bar = '<div class="rs-filterbar"><div class="rs-seg"><span class="on" style="background:#4f46e5;">체크인별 보기</span><span>목표별 보기</span></div><span class="rs-pill-btn">사이클 선택 ▾</span><span class="rs-note">⚙ 관리자 화면 열기</span></div>';
    function lane(label, color, bg, who, state) {
      return '<div class="perf-lane" style="border-color:' + color + ';background:' + bg + '"><div class="lh"><span>' + label + '</span><span class="lb" style="background:' + color + ';color:#fff;">' + state + '</span></div><div style="color:#4b5563;">' + who + '</div></div>';
    }
    var c1 = '<div class="perf-checkin"><div class="ph"><span>1차 체크인 · 완료</span><span class="due-badge gray">종료</span></div>' +
      '<div style="font-size:0.8rem;color:#4b5563;margin-bottom:6px;">🎯 목표 3개 · O1 신규 ATS 고도화 · O2 성과관리 모듈 출시 · O3 온보딩 자동화</div>' +
      lane('📝 회고 (본인)', '#d97706', '#fffbeb', '작성 완료', '완료') +
      lane('💬 피드백 (리뷰어 2명)', '#0d9488', '#f0fdfa', '한소율 · 오지안 — 모두 작성 완료', '완료') +
      lane('🗒 코멘트 (조직장)', '#6d28d9', '#f5f3ff', '작성 완료', '완료') + '</div>';
    var c2 = '<div class="perf-checkin soon"><div class="ph"><span>2차 체크인 · 진행 중</span><span class="due-badge amber">D-3</span></div>' +
      '<div style="font-size:0.8rem;color:#4b5563;margin-bottom:6px;">🎯 목표 3개 (1차와 동일, 진행률 갱신)</div>' +
      lane('📝 회고 (본인)', '#d97706', '#fffbeb', '작성 중', '작성중') +
      lane('💬 피드백 (리뷰어 2명)', '#0d9488', '#f0fdfa', '한소율 작성완료 · 오지안 미작성', '1/2') +
      '</div>';
    var c3 = '<div class="perf-checkin upcoming"><div class="ph"><span>3차 체크인 · 예정</span><span class="due-badge gray">예정</span></div>' +
      '<div style="font-size:0.8rem;color:#9ca3af;">시작 전 — 1·2차 완료 후 열려요</div></div>';
    var body = '<div class="rs-body" style="--acc:#4f46e5">' + c1 + c2 + c3 + '</div>';
    return header + bar + body;
  }

  /* ========== 03 HRIS (real-derived) ========== */
  export function screenHRIS() {
    var tabs = ["인원 구성","인사 정보","인력 추이","채용·이탈","조직도(내부)","조직도(외부)","조직도(정보보호)","IR·공시"];
    var deptBars = [["개발",72,"#4285F4"],["마케팅",54,"#EA4335"],["세일즈",46,"#FBBC04"],["디자인",33,"#34A853"],["운영",28,"#7B61FF"]];
    var donutGrad = "conic-gradient(#4285F4 0 54%, #EA4335 54% 100%)";
    return '<div class="rs"><div class="rs-head" style="background:linear-gradient(-45deg,#4c1d95,#7c3aed,#ec4899,#06b6d4);"><h4><span class="pulse"></span>📊 인사 대시보드</h4><div class="sub">기준: 2026-12-24 · Asia/Seoul</div></div>' +
      '<div class="rs-tabs">' + tabs.map(function(t,i){return '<span class="'+(i===0?'on':'')+'">'+esc(t)+'</span>';}).join('') + '</div>' +
      '<div class="rs-filterbar"><div class="rs-seg"><span class="on">전체</span><span>정규직</span><span>계약직</span></div><span class="rs-pill-btn">기준일 2026-12-24</span><span class="rs-note">PNG 저장 · PDF 저장</span></div>' +
      '<div class="rs-body" style="--acc:#1a237e">' +
      '<div class="rs-stats">' +
        '<div class="rs-stat accent"><b>128</b><span>재직 인원</span></div>' +
        '<div class="rs-stat"><b>6</b><span>퇴직 인원(누적)</span></div>' +
        '<div class="rs-stat"><b>2.4년</b><span>평균 근속</span></div>' +
        '<div class="rs-stat"><b>34.1세</b><span>평균 연령</span></div>' +
        '<div class="rs-stat"><b>41%</b><span>여성 비율</span></div>' +
      '</div>' +
      '<div class="rs-grid2">' +
        '<div class="rs-card"><div class="ch">직군별 인원<span style="color:#9ca3af;font-weight:400;">총 128명</span></div>' + deptBars.map(function(d){return bar(d[0],d[1],d[2]);}).join('') + '</div>' +
        '<div class="rs-card"><div class="ch">성별 비율</div><div style="display:flex;gap:16px;align-items:center;"><div class="rs-donut" style="background:' + donutGrad + '"></div><div class="rs-legend"><div><span class="dot" style="background:#4285F4"></span>남 54%</div><div><span class="dot" style="background:#EA4335"></span>여 46%</div></div></div></div>' +
      '</div>' +
      '<div class="rs-card"><div class="ch">인사 정보 — 구성원 목록 (일부)</div><table class="rs-t"><thead><tr><th>사원번호</th><th>성명</th><th>고용유형</th><th>직군</th><th>입사일</th></tr></thead><tbody>' +
        ['EMP-0231|한소율|정규직|개발|2023-03-02','EMP-0198|오지안|정규직|마케팅|2022-11-14','EMP-0260|김민재|계약직|디자인|2025-06-01'].map(function(r){var c=r.split('|');return '<tr><td class="mono">'+c[0]+'</td><td>'+c[1]+'</td><td>'+c[2]+'</td><td>'+c[3]+'</td><td>'+c[4]+'</td></tr>';}).join('') +
      '</tbody></table></div>' +
      '</div></div>';
  }

  /* ========== 04 근태봇 ========== */
  export function screenAttendance() {
    var rows = [["한소율","O","O","8h 42m","-","-"],["오지안","O","O","9h 10m","-","🏠 재택"],["김민재","O","X","-","-","-"],["박지후","O","O","8h 05m","12분","-"]];
    return '<div class="rs"><div class="rs-head" style="background:linear-gradient(-45deg,#0f172a,#1e1b4b,#312e81);"><h4><span class="pulse"></span>🕘 근태 대시보드</h4><div class="sub">2026년 12월 24일 · 일간 기록</div></div>' +
      '<div class="rs-tabs" style="--acc:#2F7A7A"><span class="on" style="color:#2F7A7A;border-color:#2F7A7A;">일간 기록</span><span>월간 기록</span><span>개인 기록</span></div>' +
      '<div class="rs-filterbar"><button class="rs-pill-btn">🔄 필터 초기화</button><button class="rs-pill-btn">⏳ 소명 검토</button><button class="rs-pill-btn">📨 슬랙 알림 발송</button></div>' +
      '<div class="rs-body" style="--acc:#2F7A7A">' +
      '<div class="rs-stats">' +
        '<div class="rs-stat"><b>128</b><span>재직</span></div>' +
        '<div class="rs-stat"><b>9</b><span>제외</span></div>' +
        '<div class="rs-stat"><b>119</b><span>근무</span></div>' +
        '<div class="rs-stat" style="background:#f0fbf4"><b style="color:#10a871">114</b><span>지문 O</span></div>' +
        '<div class="rs-stat" style="background:#fef2f2"><b style="color:#e0414f">5</b><span>지문 X</span></div>' +
      '</div>' +
      '<div class="rs-card"><div class="ch">출퇴근 기록</div><table class="rs-t"><thead><tr><th>이름</th><th>출근</th><th>퇴근</th><th>체류시간</th><th>지각</th><th>비고</th></tr></thead><tbody>' +
        rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+(r[1]==='O'?'<span class="rs-status-dot" style="background:#10a871">O</span>':'<span class="rs-status-dot" style="background:#e0414f">X</span>')+'</td><td>'+(r[2]==='O'?'<span class="rs-status-dot" style="background:#10a871">O</span>':'<span class="rs-status-dot" style="background:#e0414f">X</span>')+'</td><td>'+r[3]+'</td><td>'+r[4]+'</td><td>'+r[5]+'</td></tr>';}).join('') +
      '</tbody></table></div>' +
      '</div></div>';
  }

  /* ========== 06 계약봇 ========== */
  export function screenContract() {
    var rows = [
      ["㈜러닝랩 자문계약","자문","MOU","2026-02-04","D-12","만료임박","#fed7aa","#9a3412"],
      ["오피스 임대차계약","임대차","MSA","2026-11-30","상시","진행중","#d1fae5","#065f46"],
      ["㈜그레인웍스 용역계약","용역","MOU","2027-01-10","D-78","자동연장","#dbeafe","#1e40af"],
      ["클라우드 이용계약","구독","NDA","2026-01-03","종료예정","해지검토","#fef3c7","#92400e"],
    ];
    return '<div class="rs"><div class="rs-head" style="background:linear-gradient(120deg,#0a0e27,#14213d,#1d3557);"><h4><span class="pulse" style="background:#fbbf24"></span>📋 계약 대시보드</h4><div class="sub">마지막 업데이트 방금 전</div></div>' +
      '<div class="rs-filterbar"><span class="rs-pill-btn">🔍 검수</span><span class="rs-pill-btn">🏢 거래처</span><span class="rs-pill-btn">📄 템플릿</span><span class="rs-pill-btn">🔔 알림 설정</span><span class="rs-note">거래처·계약내용·태그 검색...</span></div>' +
      '<div class="rs-body" style="--acc:#2563eb">' +
      '<div class="rs-stats">' +
        ['전체 487','진행중 402','해지검토 6','만료임박 9','자동연장 58','만료 12'].map(function(s){var p=s.split(' ');return '<div class="rs-stat"><b>'+p[1]+'</b><span>'+p[0]+'</span></div>';}).join('') +
      '</div>' +
      '<div class="rs-card" style="padding:0;"><table class="rs-t"><thead><tr><th>거래처</th><th>구분</th><th>유형</th><th>종료일</th><th>남은일</th><th>상태</th></tr></thead><tbody>' +
        rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td class="mono">'+r[2]+'</td><td class="mono">'+r[3]+'</td><td class="mono">'+r[4]+'</td><td><span class="rs-pill" style="background:'+r[6]+';color:'+r[7]+'">'+r[5]+'</span></td></tr>';}).join('') +
      '</tbody></table></div>' +
      '</div></div>';
  }

  /* ========== 07 인감봇 ========== */
  export function screenSeal() {
    return '<div class="rs"><div class="rs-head" style="background:#2d2d44;"><h4>🔖 인감 대시보드</h4><div class="sub">PDF 도장 찍기 · 문서는 이 컴퓨터 밖으로 나가지 않아요</div></div>' +
      '<div class="rs-body" style="--acc:#4a4ae0"><div style="display:flex;gap:16px;">' +
      '<div style="width:220px;flex-shrink:0;" class="rs-card"><div class="ch">1. 문서번호 선택</div>' +
        '<div style="display:flex;gap:4px;margin-bottom:8px;"><span class="rs-pill" style="background:#eef0ff;color:#4a4ae0;">전체</span><span class="rs-pill" style="background:#fdeceb;color:#c0392b;">법인</span><span class="rs-pill" style="background:#eaf1fd;color:#2d6cdf;">사용</span></div>' +
        '<div style="font-size:0.76rem;display:grid;gap:6px;">' +
          '<div class="rs-card" style="padding:7px 9px;margin:0;"><span class="rs-pill" style="background:#fdeceb;color:#c0392b;">법인</span> 2026-수임-014 <div style="color:#9ca3af;">오지안 · 자문계약서</div></div>' +
          '<div class="rs-card" style="padding:7px 9px;margin:0;"><span class="rs-pill" style="background:#eaf1fd;color:#2d6cdf;">사용</span> 2026-사용-088 <div style="color:#9ca3af;">박지후 · 임대차계약서</div></div>' +
        '</div>' +
        '<button class="rs-pill-btn" style="width:100%;margin-top:10px;background:#4a4ae0;color:#fff;border:none;padding:8px;">날인 + 기록</button>' +
      '</div>' +
      '<div style="flex:1;"><div class="rs-card"><div class="ch">2. 인감 위치 확인</div><div class="seal-stage"><div class="seal-page"><div class="ln" style="width:60%"></div><div class="ln" style="width:85%"></div><div class="ln" style="width:70%"></div><div class="ln" style="width:40%"></div><div class="seal-stamp"></div></div></div></div></div>' +
      '</div></div></div>';
  }

  /* ========== 08 자산봇 ========== */
  export function screenAsset() {
    var rows = [["AS-2241","박지후","개발","MacBook Pro 14","32GB / 1TB","18개월","사용중","#d1fae5","#059669"],["AS-2198","오지안","마케팅","MacBook Air 13","16GB / 512GB","9개월","사용중","#d1fae5","#059669"],["AS-2050","-","운영","ThinkPad X1","16GB / 512GB","41개월","여분","#ecfdf5","#10b981"],["AS-1988","-","-","MacBook Pro 13","8GB / 256GB","52개월","매각·폐기","#fee2e2","#dc2626"]];
    return '<div class="rs"><div class="rs-head" style="background:linear-gradient(-45deg,#0f172a,#1e293b,#0f4c4a,#134e4a);"><h4><span class="pulse"></span>📦 자산 대시보드</h4><div class="sub">기준: 2026-12-24 · Asia/Seoul</div></div>' +
      '<div class="rs-filterbar"><span class="rs-note" style="margin-left:0;">⌕ 자산번호, 모델, 사용자, 코멘트로 검색... <span class="mono" style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">Ctrl K</span></span><span class="rs-pill-btn" style="margin-left:auto;">CSV 내보내기</span></div>' +
      '<div class="rs-body" style="--acc:#10b981">' +
      '<div class="rs-stats">' +
        '<div class="rs-stat accent"><b>186</b><span>전체 PC</span></div>' +
        '<div class="rs-stat"><b>142</b><span>사용 중</span></div>' +
        '<div class="rs-stat"><b>21</b><span>여분</span></div>' +
        '<div class="rs-stat"><b>23</b><span>매각/폐기</span></div>' +
        '<div class="rs-stat" style="background:#fff7ed"><b style="color:#d97706">14</b><span>36개월+ 노후</span></div>' +
      '</div>' +
      '<div class="rs-card" style="padding:0;"><table class="rs-t"><thead><tr><th>자산번호</th><th>사용자</th><th>구분</th><th>모델</th><th>사양</th><th>사용기간</th><th>상태</th></tr></thead><tbody>' +
        rows.map(function(r){return '<tr><td class="mono">'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td><td>'+r[4]+'</td><td>'+r[5]+'</td><td><span class="rs-pill" style="background:'+r[7]+';color:'+r[8]+'">'+r[6]+'</span></td></tr>';}).join('') +
      '</tbody></table></div>' +
      '</div></div>';
  }

  /* ========== 10 비서봇 ========== */
  export function screenSecretary() {
    var days = ["월","화","수","목","금"];
    return '<div class="rs"><div class="rs-head" style="background:linear-gradient(120deg,#0d1526,#1a2845,#0f3960,#1a4d3f);"><h4><span class="pulse"></span>📋 당번 대시보드</h4><div class="sub">기준: 2026-12-22(월) · Asia/Seoul</div></div>' +
      '<div class="rs-body"><div class="rs-grid2">' +
        '<div class="rs-card" style="--acc:#4f86f7;background:#f0f5ff;"><div class="ch">🍱 도시락 — 이번 주</div><div class="duty-week" style="--acc:#4f86f7;">' + days.map(function(d,i){return '<div class="d'+(i===2?' today':'')+'">'+d+'</div>';}).join('') + '</div>' +
          '<div><span class="duty-chip" style="border-color:#4f86f7;color:#2f6ad6;">한소율</span><span class="duty-chip" style="border-color:#4f86f7;color:#2f6ad6;">오지안</span><span class="duty-chip" style="border-color:#4f86f7;color:#2f6ad6;">김민재</span></div></div>' +
        '<div class="rs-card" style="--acc:#3dbe8a;background:#f0fdf7;"><div class="ch">🛋️ 라운지 — 이번 주</div><div class="duty-week" style="--acc:#3dbe8a;">' + days.map(function(d,i){return '<div class="d'+(i===2?' today':'')+'">'+d+'</div>';}).join('') + '</div>' +
          '<div><b style="font-size:0.72rem;color:#9ca3af;">7F</b> <span class="duty-chip" style="border-color:#3dbe8a;color:#10a871;">박지후</span><br><b style="font-size:0.72rem;color:#9ca3af;">9F</b> <span class="duty-chip" style="border-color:#3dbe8a;color:#10a871;">한소율</span></div></div>' +
      '</div>' +
      '<div class="rs-card" style="margin-top:14px;"><div class="ch">지나간 이력 ▸</div></div>' +
      '</div></div>';
  }

  /* ========== 12 주식 대시보드 (real-derived) ========== */
  export function screenStock() {
    var tabs = ["주주명부","자본금","투자유치","스톡옵션","거버넌스","원장","거래","시뮬레이터","법무 Q&A"];
    var rounds = [
      ["시리즈B","2026-09-15","142억원","34,500원","가온벤처파트너스"],
      ["시리즈A","2024-11-02","58억원","21,200원","한빛인베스트먼트"],
      ["시드","2022-05-20","12억원","8,400원","엔젤클럽 유니온"],
    ];
    var qa = '<div class="perf-lane" style="border-color:#8b5cf6;background:#f5f3ff;"><b>Q.</b> 이번 시리즈B 투자계약에 동반매도권(Drag-Along) 조항이 있나요?</div>' +
      '<div class="perf-lane" style="border-color:#0d9488;background:#f0fdfa;"><b>A.</b> 네, 있어요. <b>주주간계약서 제14조(동반매도청구권)</b>에 따라 리드투자자가 지분 50% 이상 보유한 주주들의 동의를 얻으면 나머지 주주에게도 동일 조건으로 매도를 요청할 수 있어요.' +
      '<div style="margin-top:6px;font-size:0.72rem;color:#6b7280;">📎 출처: 2025 시리즈B 주주간계약서.pdf · 14조 (Drive 원본 문서 연결)</div></div>';
    return '<div class="rs"><div class="rs-head" style="background:linear-gradient(120deg,#1e1b4b,#3730a3,#0f766e);"><h4><span class="pulse"></span>📜 주식 대시보드</h4><div class="sub">기준: 2026-12-24 · FD 완전희석 기준</div></div>' +
      '<div class="rs-tabs">' + tabs.map(function (t, i) { return '<span class="' + (i === 8 ? 'on' : '') + '">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div class="rs-filterbar"><span class="rs-note" style="margin-left:0;">💬 정관·계약서에 바로 물어보면, Claude가 원본 문서를 찾아 출처와 함께 답해요</span></div>' +
      '<div class="rs-body" style="--acc:#3730a3">' +
      '<div class="rs-stats">' +
        '<div class="rs-stat accent"><b>412,800주</b><span>발행주식총수</span></div>' +
        '<div class="rs-stat"><b>461,200주</b><span>FD 완전희석</span></div>' +
        '<div class="rs-stat"><b>27명</b><span>주주 수</span></div>' +
        '<div class="rs-stat"><b>3건</b><span>진행 중 투자라운드</span></div>' +
        '<div class="rs-stat" style="background:#fff7ed"><b style="color:#d97706">D-18</b><span>스톡옵션 행사 마감</span></div>' +
      '</div>' +
      '<div class="rs-card"><div class="ch">법무 Q&A <span style="color:#9ca3af;font-weight:400;">Claude가 사내 문서함에서 근거를 찾아 답해요</span></div>' + qa + '</div>' +
      '<div class="rs-card"><div class="ch">투자 라운드 이력</div><table class="rs-t"><thead><tr><th>라운드</th><th>종료일</th><th>Post-money</th><th>주당 발행가</th><th>리드투자자</th></tr></thead><tbody>' +
        rounds.map(function (r) { return '<tr><td>' + r[0] + '</td><td class="mono">' + r[1] + '</td><td class="mono">' + r[2] + '</td><td class="mono">' + r[3] + '</td><td>' + r[4] + '</td></tr>'; }).join('') +
      '</tbody></table></div>' +
      '</div></div>';
  }

  export function slackReal(channel, title, barColor, lines, reactions) {
    return '<div class="slk-card-real"><div class="slk-real-top">💬 ' + esc(channel) + '</div><div class="slk-real-body">' +
      '<div class="slk-real-title">' + title + '</div>' +
      '<div class="slk-real-bar" style="border-color:' + barColor + '">' + lines + '</div>' +
      (reactions ? '<div class="slk-real-react">' + reactions.map(function(r){return '<span>'+r+'</span>';}).join('') + '</div>' : '') +
      '</div></div>';
  }

  export var registry = [
    {
      id: "01", name: "채용 ATS (피컬허브)", real: true, ai: true, group: "피컬허브",
      title: "채용 데이터를, 엑셀에서 꺼내 제품으로 만들었어요",
      sub: "채용 전 과정을 하나의 도구로 묶었고, 지금은 입퇴사·성과·콘텐츠까지 아우르는 '피컬허브'로 커졌어요.",
      stack: ["Next.js","Claude API","Google Calendar","Vercel"],
      howto: ["포지션을 열면 <b>칸반 보드</b>로 지원자 단계가 바로 보여요","서류가 들어오면 <b>AI 서류검토</b>가 직무 기준으로 먼저 걸러줘요","합격 통보까지 전부 <b>이메일 템플릿</b>으로 한 번에 발송해요"],
      kind: "shots",
    },
    {
      id: "02", name: "성과 관리 (피컬허브)", real: true, ai: false, group: "피컬허브",
      title: "분기마다 반복되던 리뷰 양식, 사이클로 만들었어요",
      sub: "목표·회고·피드백·코멘트를 체크인 단위로 묶어, 누가 뭘 안 썼는지 한눈에 보여줘요.",
      stack: ["Next.js","PostgreSQL"],
      howto: ["사이클이 열리면 '나의 성과'에서 체크인별로 목표를 적어요","1차 마감이 지나면 리뷰어 피드백이 자동으로 열려요","아직 안 쓴 사람은 D-day 배지 색이 점점 빨개져요"],
      kind: "html", build: screenPerformance,
    },
    {
      id: "03", name: "인사 대시보드 (HRIS)", real: true, ai: false,
      title: "회사의 모든 숫자를, 보고서 없이 바로 봐요",
      sub: "인원·추이·조직도·IR까지 8개 탭 — 경영진이 매번 묻던 걸 먼저 보여줘요.",
      stack: ["Google Apps Script","Google Sheets","Chart.js"],
      howto: ["탭에서 보고 싶은 정보(인원/추이/조직도/IR)를 골라요","기준일·고용유형 필터로 원하는 시점만 좁혀봐요","PNG·PDF로 내보내 그대로 보고 자료로 써요"],
      kind: "html", build: screenHRIS,
    },
    {
      id: "04", name: "근태 대시보드", real: true, ai: false,
      title: "출퇴근 확인, 더는 사람이 하지 않아요",
      sub: "지문 데이터를 자동 집계해 지각·초과·누락을 매일 정리해요.",
      stack: ["Google Apps Script","Google Sheets","Slack API"],
      howto: ["일간 탭에서 오늘 재직·근무·지문누락 현황을 봐요","소명이 필요한 사람에게 자동으로 안내가 가요","월말엔 CEO용 한 장 리포트가 자동으로 만들어져요"],
      kind: "html", build: screenAttendance,
    },
    {
      id: "05", name: "결재봇", real: true, ai: true,
      title: "품의서, 틀릴 수 없게 만들었어요",
      sub: "양식을 대신 채우는 게 아니라, 틀릴 수 없게 먼저 걸러내요.",
      stack: ["Google Apps Script","Claude API","Slack"],
      howto: ["Slack에서 결재봇을 부르고 문서 유형을 골라요","거래처·금액을 입력하면 초안이 바로 만들어져요","상신하면 결재 라인으로 자동 전달돼요"],
      kind: "slack",
      slack: function () {
        return slackReal("#결재봇", "📝 지출결의 초안 완성 (교육훈련비)", "#2F7A7A",
          '<div class="slk-real-ctx">👤 <b>오지안</b> · 방금</div>' +
          '<div class="slk-real-sec">거래처 ㈜러닝랩 · 480,000원</div>' +
          '<div class="slk-real-ctx">계정과목 <b>교육훈련비</b> · 첨부 1건</div>',
          ["👀 1","✅ 상신 완료"]);
      },
    },
    {
      id: "06", name: "계약봇", real: true, ai: true,
      title: "계약 487건, 더는 엑셀로 관리하지 않아요",
      sub: "PDF 한 장이면 조항을 읽어 등록하고, 만료 30일 전에 먼저 알려줘요.",
      stack: ["Google Apps Script","Claude API","Google Sheets"],
      howto: ["계약서 PDF를 올리면 AI가 조항을 추출해 등록해요","상태 카드로 만료임박·자동연장 건을 한눈에 봐요","D-30부터 담당자에게 Slack으로 리마인드해요"],
      kind: "html", build: screenContract,
    },
    {
      id: "07", name: "인감봇", real: true, ai: false,
      title: "인감, 어디 있는지 몰라도 돼요",
      sub: "PDF 올리고 문서번호만 고르면, 정확한 위치에 자동으로 찍혀요.",
      stack: ["Google Apps Script","Slack API"],
      howto: ["PDF를 업로드하면 날인 위치를 자동으로 찾아줘요","문서번호와 인감 종류(법인/사용/통장)를 골라요","'날인+기록'을 누르면 인감대장에 자동으로 남아요"],
      kind: "html", build: screenSeal,
    },
    {
      id: "08", name: "자산 대시보드", real: true, ai: false,
      title: "회사 PC가 몇 대 있는지, 검색 한 번이면 알아요",
      sub: "검색 한 번으로 사용자·사양·노후 여부까지 다 나와요.",
      stack: ["Google Apps Script","Google Sheets"],
      howto: ["자산번호·모델·사용자로 바로 검색해요(Ctrl K)","상태 카드를 눌러 사용중/여분/노후 장비만 필터링해요","CSV로 내보내 구매·교체 계획에 바로 활용해요"],
      kind: "html", build: screenAsset,
    },
    {
      id: "09", name: "도서봇 (아이오브러리)", real: true, ai: true,
      title: "표지 사진 한 장이면, 서지정보 등록이 끝나요",
      sub: "표지 사진만 보내면 서지정보가 자동으로 채워져요.",
      stack: ["Google Apps Script","Claude API","Slack"],
      howto: ["Slack에 책 표지 사진을 보내면 자동으로 등록돼요","대시보드에서 분류별로 장서 현황을 검색해요","'대출해줘' 한마디로 대출·반납이 끝나요"],
      kind: "shot1", src: "shots/book-1.png", cap: "실제 운영 중인 사내 도서관 대시보드예요 — 분류·대출가능 현황을 실시간으로 보여줘요.",
    },
    {
      id: "10", name: "비서봇", real: true, ai: false,
      title: "당번표 짜는 것도, 이제 사람이 안 해요",
      sub: "당번을 매주 자동 배정하고, 일정도 때맞춰 알려줘요.",
      stack: ["Google Apps Script","Slack API","Google Calendar"],
      howto: ["매주 월요일, 이번 주 당번이 자동으로 배정·공지돼요","회의실 예약 10분 전 자동 알림이 가요","지나간 이력은 접어두고 필요할 때만 펼쳐봐요"],
      kind: "html", build: screenSecretary,
    },
    {
      id: "11", name: "전표봇", real: true, ai: true,
      title: "영수증 사진 한 장이면, 전표 입력이 끝나요",
      sub: "영수증 사진 한 장이면 항목별로 자동 분류돼 시트에 기록돼요.",
      stack: ["Google Apps Script","Claude Vision","Cloud Run"],
      howto: ["Slack에 영수증 사진을 올려요","가맹점·금액·카테고리가 자동으로 인식돼요","법인카드 시트에 월별로 자동 기록돼요"],
      kind: "slack",
      slack: function () {
        return slackReal("#전표봇", "🧾 12/24(목) 스타모카 역삼점 법인카드 매출전표 도착", "#2F7A7A",
          '<div class="slk-real-ctx">금액 <b>32,000원</b> · 카테고리 <b>식비</b></div>' +
          '<div class="slk-real-ctx">시트 기록 완료 · 12월 탭</div>',
          ["👀 1","✅ 입력 완료"]);
      },
    },
    {
      id: "12", name: "주식 대시보드", real: true, ai: true,
      title: "주주명부도, 정관 조항 질문도 — 찾지 않고 물어봐요",
      sub: "자본금·투자유치·거버넌스·스톡옵션·원장까지 묶었고, 정관·계약서는 AI가 근거 문서를 찾아 인용하며 답해요.",
      stack: ["Next.js","Claude API","Google Drive API","Slack API"],
      howto: ["자본금·주주명부·스톡옵션·투자유치 이력이 탭 하나로 묶여 있어요","법무 탭에 질문하면 AI가 Drive에서 원본 문서를 찾아 출처와 함께 답해요","신규 투자 라운드를 가정하면 지분 희석을 바로 시뮬레이션해요"],
      kind: "html", build: screenStock,
    },
    {
      id: "13", name: "관제봇", real: true, ai: false,
      title: "봇이 12개가 되니, 감시하는 봇도 필요했어요",
      sub: "전체 시스템 상태를 매일 점검하고, 문제가 생기면 사람보다 먼저 알아채요.",
      stack: ["Google Apps Script","Slack API"],
      howto: ["매일 아침 전체 봇 상태를 자동으로 점검해요","이상이 생기면 즉시 경고 알림이 가요","복구되면 같은 스레드에 정상화 알림이 달려요"],
      kind: "slack",
      slack: function () {
        return slackReal("#관제봇", "📅 12/24(목) 봇 상태 점검", "#2F7A7A",
          '<div class="slk-real-ctx">👥 점검 대상 <b>12개 봇</b></div>' +
          '<div class="slk-real-sec">🟢 전체 정상</div>' +
          '<div class="slk-real-ctx">채용ATS·성과관리·HRIS·근태·결재·계약·인감·자산·주식·전표·도서·비서</div>',
          ["✅ 점검 완료"]);
      },
    },
  ];
