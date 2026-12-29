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
    var filterBar = '<div class="rs-filterbar"><div class="rs-seg" style="--acc:#4f46e5"><span class="on" data-tabgroup="perf-view" data-tab="checkin">체크인별 보기</span><span data-tabgroup="perf-view" data-tab="goal">목표별 보기</span></div><span class="rs-pill-btn">사이클 선택 ▾</span><span class="rs-note">⚙ 관리자 화면 열기</span></div>';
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
    var checkinPanel = '<div data-tabgroup="perf-view" data-panel="checkin">' + c1 + c2 + c3 + '</div>';

    function goalCard(name, pct, color, bg, status) {
      return '<div class="perf-checkin" style="border-color:' + color + '33;"><div class="ph"><span>' + name + '</span><span class="due-badge" style="background:' + bg + ';color:' + color + ';">' + status + '</span></div>' +
        bar('진행률', pct, color) + '</div>';
    }
    var goalPanel = '<div data-tabgroup="perf-view" data-panel="goal" hidden>' +
      goalCard('O1 · 신규 ATS 고도화', 90, '#0d9488', '#f0fdfa', '순항중') +
      goalCard('O2 · 성과관리 모듈 출시', 70, '#d97706', '#fffbeb', '진행중') +
      goalCard('O3 · 온보딩 자동화', 20, '#9ca3af', '#f3f4f6', '시작 전') +
      '</div>';
    var body = '<div class="rs-body" style="--acc:#4f46e5">' + checkinPanel + goalPanel + '</div>';
    return header + filterBar + body;
  }

  /* ========== 03 HRIS (real-derived) ========== */
  export function screenHRIS() {
    var tabs = [
      ["comp", "인원 구성"], ["info", "인사 정보"], ["trend", "인력 추이"], ["hire", "채용·이탈"],
      ["org-in", "조직도(내부)"], ["org-out", "조직도(외부)"], ["org-sec", "조직도(정보보호)"], ["ir", "IR·공시"],
    ];
    var deptBars = [["개발",72,"#4285F4"],["마케팅",54,"#EA4335"],["세일즈",46,"#FBBC04"],["디자인",33,"#34A853"],["운영",28,"#7B61FF"]];
    var donutGrad = "conic-gradient(#4285F4 0 54%, #EA4335 54% 100%)";
    var acc = "#1a237e";

    var tabsHtml = '<div class="rs-tabs">' + tabs.map(function (t, i) {
      return '<span class="' + (i === 0 ? 'on' : '') + '" data-tabgroup="hris" data-tab="' + t[0] + '">' + esc(t[1]) + '</span>';
    }).join('') + '</div>';

    var compPanel = '<div data-tabgroup="hris" data-panel="comp">' +
      '<div class="rs-stats">' +
        '<div class="rs-stat accent"><b>128</b><span>재직 인원</span></div>' +
        '<div class="rs-stat"><b>6</b><span>퇴직 인원(누적)</span></div>' +
        '<div class="rs-stat"><b>2.4년</b><span>평균 근속</span></div>' +
        '<div class="rs-stat"><b>34.1세</b><span>평균 연령</span></div>' +
        '<div class="rs-stat"><b>41%</b><span>여성 비율</span></div>' +
      '</div>' +
      '<div class="rs-grid2">' +
        '<div class="rs-card"><div class="ch">직군별 인원<span style="color:#9ca3af;font-weight:400;">총 128명 · 전체 기준</span></div>' + deptBars.map(function(d){return bar(d[0],d[1],d[2]);}).join('') + '</div>' +
        '<div class="rs-card"><div class="ch">성별 비율</div><div style="display:flex;gap:16px;align-items:center;"><div class="rs-donut" style="background:' + donutGrad + '"></div><div class="rs-legend"><div><span class="dot" style="background:#4285F4"></span>남 54%</div><div><span class="dot" style="background:#EA4335"></span>여 46%</div></div></div></div>' +
      '</div></div>';

    var people = [
      ["EMP-0231","한소율","정규직","개발","2023-03-02"],
      ["EMP-0198","오지안","정규직","마케팅","2022-11-14"],
      ["EMP-0260","김민재","계약직","디자인","2025-06-01"],
      ["EMP-0144","박지후","정규직","운영","2021-07-19"],
      ["EMP-0277","백승호","정규직","세일즈","2026-01-06"],
      ["EMP-0282","윤소희","계약직","개발","2026-04-21"],
    ];
    var infoPanel = '<div data-tabgroup="hris" data-panel="info" hidden>' +
      '<div class="rs-card"><div class="ch">구성원 목록<div class="rs-seg" style="--acc:' + acc + '"><span class="on" data-filtergroup="emp-type" data-filter="all">전체</span><span data-filtergroup="emp-type" data-filter="정규직">정규직</span><span data-filtergroup="emp-type" data-filter="계약직">계약직</span></div></div>' +
      '<table class="rs-t"><thead><tr><th>사원번호</th><th>성명</th><th>고용유형</th><th>직군</th><th>입사일</th></tr></thead><tbody>' +
        people.map(function(p){return '<tr data-filterrow="emp-type" data-filterval="'+p[2]+'"><td class="mono">'+p[0]+'</td><td>'+p[1]+'</td><td>'+p[2]+'</td><td>'+p[3]+'</td><td>'+p[4]+'</td></tr>';}).join('') +
        '<tr class="rs-empty-row" data-filterempty="emp-type" hidden><td colspan="5">해당하는 구성원이 없어요</td></tr>' +
      '</tbody></table></div></div>';

    var trendMonths = [["7월",121,"#c7d2fe"],["8월",122,"#c7d2fe"],["9월",124,"#c7d2fe"],["10월",126,"#a5b4fc"],["11월",125,"#a5b4fc"],["12월",128,"#4285F4"]];
    var trendPanel = '<div data-tabgroup="hris" data-panel="trend" hidden>' +
      '<div class="rs-card"><div class="ch">월별 재직 인원 추이<span style="color:#9ca3af;font-weight:400;">최근 6개월</span></div>' +
      trendMonths.map(function(m){return bar(m[0], Math.round(m[1]/128*100), m[2]) ;}).join('') +
      '<div style="font-size:0.7rem;color:#9ca3af;margin-top:6px;">막대 길이는 현재 인원(128명) 대비 비율이에요</div></div>' +
      '<div class="rs-card"><div class="ch">입퇴사 순증감</div><table class="rs-t"><thead><tr><th>월</th><th>입사</th><th>퇴사</th><th>순증감</th></tr></thead><tbody>' +
        ['7월|3|1|+2','8월|2|1|+1','9월|3|1|+2','10월|3|1|+2','11월|2|3|-1','12월|4|1|+3'].map(function(r){var c=r.split('|');return '<tr><td>'+c[0]+'</td><td class="mono">'+c[1]+'</td><td class="mono">'+c[2]+'</td><td class="mono">'+c[3]+'</td></tr>';}).join('') +
      '</tbody></table></div></div>';

    var hirePanel = '<div data-tabgroup="hris" data-panel="hire" hidden>' +
      '<div class="rs-card" style="padding:0;"><table class="rs-t"><thead><tr><th>일자</th><th>구분</th><th>성명</th><th>직군</th></tr></thead><tbody>' +
        ['2026-12-15|입사|윤소희|개발','2026-12-01|입사|백승호|세일즈','2026-11-20|퇴사|정민호|마케팅','2026-11-04|입사|-|운영','2026-10-12|입사|김민재|디자인'].map(function(r){
          var c = r.split('|');
          var tagColor = c[1] === '입사' ? '#065f46' : '#9a3412';
          var tagBg = c[1] === '입사' ? '#d1fae5' : '#fed7aa';
          return '<tr><td class="mono">'+c[0]+'</td><td><span class="rs-pill" style="background:'+tagBg+';color:'+tagColor+'">'+c[1]+'</span></td><td>'+c[2]+'</td><td>'+c[3]+'</td></tr>';
        }).join('') +
      '</tbody></table></div></div>';

    function orgNode(name, title) { return '<div class="org-node"><b>' + esc(name) + '</b><span>' + esc(title) + '</span></div>'; }
    var orgInPanel = '<div data-tabgroup="hris" data-panel="org-in" hidden>' +
      '<div class="rs-card"><div class="ch">내부 조직도<span style="color:#9ca3af;font-weight:400;">임직원 전용 · 실명 표기</span></div>' +
      '<div class="org-chart">' + orgNode('백승호','대표이사') + '<div class="org-link"></div>' +
      '<div class="org-row">' + orgNode('한소율','개발팀장') + orgNode('오지안','마케팅팀장') + orgNode('박지후','운영팀장') + '</div>' +
      '<div class="org-row">' + orgNode('김민재 외 5명','개발팀') + orgNode('윤소희 외 4명','마케팅팀') + orgNode('정민호 외 3명','운영팀') + '</div>' +
      '</div></div></div>';

    var orgOutPanel = '<div data-tabgroup="hris" data-panel="org-out" hidden>' +
      '<div class="rs-card"><div class="ch">외부 공유용 조직도<span style="color:#9ca3af;font-weight:400;">개인 식별 정보 제거</span></div>' +
      '<div class="org-chart">' + orgNode('경영진','1명') + '<div class="org-link"></div>' +
      '<div class="org-row">' + orgNode('개발팀','6명') + orgNode('마케팅팀','5명') + orgNode('운영팀','4명') + orgNode('세일즈팀','3명') + '</div>' +
      '</div><div style="font-size:0.7rem;color:#9ca3af;margin-top:10px;">협력사·투자사 공유 시 이 화면을 사용해요 — 이름 대신 인원수만 노출돼요</div></div></div>';

    var orgSecPanel = '<div data-tabgroup="hris" data-panel="org-sec" hidden>' +
      '<div class="rs-card"><div class="ch">정보보호 조직도<span style="color:#9ca3af;font-weight:400;">개인정보보호 담당자 전용</span></div>' +
      '<div style="font-size:0.78rem;color:#6b7280;margin-bottom:10px;">🔒 이 탭은 접근 권한이 있는 담당자에게만 보여요. 개인정보 처리 담당 조직과 책임자만 표기해요.</div>' +
      '<table class="rs-t"><thead><tr><th>역할</th><th>담당자</th><th>최근 접근일</th></tr></thead><tbody>' +
        ['개인정보보호책임자(CPO)|백승호|2026-12-20','개인정보보호담당자|오지안|2026-12-24','정보보안담당자|박지후|2026-12-22'].map(function(r){var c=r.split('|');return '<tr><td>'+c[0]+'</td><td>'+c[1]+'</td><td class="mono">'+c[2]+'</td></tr>';}).join('') +
      '</tbody></table></div></div>';

    var irPanel = '<div data-tabgroup="hris" data-panel="ir" hidden>' +
      '<div class="rs-stats">' +
        '<div class="rs-stat accent"><b>128명</b><span>총 헤드카운트</span></div>' +
        '<div class="rs-stat"><b>+18%</b><span>전년 대비 증가</span></div>' +
        '<div class="rs-stat"><b>4.2%</b><span>연간 이직률</span></div>' +
        '<div class="rs-stat"><b>2.4년</b><span>평균 근속연수</span></div>' +
      '</div>' +
      '<div class="rs-card"><div class="ch">인력 투자 요약 <span style="color:#9ca3af;font-weight:400;">투자사·이사회 보고용</span></div>' +
      '<div style="font-size:0.78rem;color:#4b5563;line-height:1.7;">지난 12개월간 핵심 엔지니어링 조직을 <b>72명</b> 규모로 확대했고, 자발적 이직률은 업계 평균 대비 낮은 <b>4.2%</b>를 유지하고 있어요. 전체 인력의 <b>41%</b>가 여성이에요.</div></div></div>';

    return '<div class="rs"><div class="rs-head" style="background:linear-gradient(-45deg,#4c1d95,#7c3aed,#ec4899,#06b6d4);"><h4><span class="pulse"></span>📊 인사 대시보드</h4><div class="sub">기준: 2026-12-24 · Asia/Seoul</div></div>' +
      tabsHtml +
      '<div class="rs-filterbar"><span class="rs-pill-btn">기준일 2026-12-24</span><span class="rs-note">PNG 저장 · PDF 저장</span></div>' +
      '<div class="rs-body" style="--acc:' + acc + '">' +
      compPanel + infoPanel + trendPanel + hirePanel + orgInPanel + orgOutPanel + orgSecPanel + irPanel +
      '</div></div>';
  }

  /* ========== 04 근태봇 ========== */
  export function screenAttendance() {
    var rows = [["한소율","O","O","8h 42m","-","-"],["오지안","O","O","9h 10m","-","🏠 재택"],["김민재","O","X","-","-","-"],["박지후","O","O","8h 05m","12분","-"]];
    function dot(ok) { return ok === 'O' ? '<span class="rs-status-dot" style="background:#10a871">O</span>' : '<span class="rs-status-dot" style="background:#e0414f">X</span>'; }

    var dailyPanel = '<div data-tabgroup="att" data-panel="daily">' +
      '<div class="rs-stats">' +
        '<div class="rs-stat"><b>128</b><span>재직</span></div>' +
        '<div class="rs-stat"><b>9</b><span>제외</span></div>' +
        '<div class="rs-stat"><b>119</b><span>근무</span></div>' +
        '<div class="rs-stat" style="background:#f0fbf4"><b style="color:#10a871">114</b><span>지문 O</span></div>' +
        '<div class="rs-stat" style="background:#fef2f2"><b style="color:#e0414f">5</b><span>지문 X</span></div>' +
      '</div>' +
      '<div class="rs-card"><div class="ch">출퇴근 기록</div><table class="rs-t"><thead><tr><th>이름</th><th>출근</th><th>퇴근</th><th>체류시간</th><th>지각</th><th>비고</th></tr></thead><tbody>' +
        rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+dot(r[1])+'</td><td>'+dot(r[2])+'</td><td>'+r[3]+'</td><td>'+r[4]+'</td><td>'+r[5]+'</td></tr>';}).join('') +
      '</tbody></table></div></div>';

    var monthlyRows = [["한소율","21","0","6시간 20분"],["오지안","20","1","3시간 10분"],["김민재","19","2","0분"],["박지후","21","0","8시간 40분"]];
    var monthlyPanel = '<div data-tabgroup="att" data-panel="monthly" hidden>' +
      '<div class="rs-card"><div class="ch">12월 월간 요약</div><table class="rs-t"><thead><tr><th>이름</th><th>근무일수</th><th>지각 횟수</th><th>초과근무 합계</th></tr></thead><tbody>' +
        monthlyRows.map(function(r){return '<tr><td>'+r[0]+'</td><td class="mono">'+r[1]+'일</td><td class="mono">'+r[2]+'회</td><td class="mono">'+r[3]+'</td></tr>';}).join('') +
      '</tbody></table></div></div>';

    var personalDays = [["12/22(월)","09:58","19:04","9h 06m"],["12/23(화)","09:51","18:47","8h 56m"],["12/24(수)","09:55","18:50","8h 55m"],["12/25(목)","휴일","-","-"],["12/26(금)","09:49","18:40","8h 51m"]];
    var personalPanel = '<div data-tabgroup="att" data-panel="personal" hidden>' +
      '<div class="rs-card"><div class="ch">개인 기록 <span style="color:#9ca3af;font-weight:400;">한소율 · 이번 주</span></div><table class="rs-t"><thead><tr><th>일자</th><th>출근</th><th>퇴근</th><th>체류시간</th></tr></thead><tbody>' +
        personalDays.map(function(r){return '<tr><td>'+r[0]+'</td><td class="mono">'+r[1]+'</td><td class="mono">'+r[2]+'</td><td class="mono">'+r[3]+'</td></tr>';}).join('') +
      '</tbody></table></div></div>';

    return '<div class="rs"><div class="rs-head" style="background:linear-gradient(-45deg,#0f172a,#1e1b4b,#312e81);"><h4><span class="pulse"></span>🕘 근태 대시보드</h4><div class="sub">2026년 12월 24일 · 일간 기록</div></div>' +
      '<div class="rs-tabs" style="--acc:#2F7A7A">' +
        '<span class="on" data-tabgroup="att" data-tab="daily">일간 기록</span>' +
        '<span data-tabgroup="att" data-tab="monthly">월간 기록</span>' +
        '<span data-tabgroup="att" data-tab="personal">개인 기록</span>' +
      '</div>' +
      '<div class="rs-filterbar"><button class="rs-pill-btn">🔄 필터 초기화</button><button class="rs-pill-btn">⏳ 소명 검토</button><button class="rs-pill-btn">📨 슬랙 알림 발송</button></div>' +
      '<div class="rs-body" style="--acc:#2F7A7A">' + dailyPanel + monthlyPanel + personalPanel + '</div></div>';
  }

  /* ========== 06 계약봇 ========== */
  export function screenContract() {
    var rows = [
      ["㈜러닝랩 자문계약","자문","MOU","2026-02-04","D-12","만료임박","#fed7aa","#9a3412"],
      ["오피스 임대차계약","임대차","MSA","2026-11-30","상시","진행중","#d1fae5","#065f46"],
      ["㈜그레인웍스 용역계약","용역","MOU","2027-01-10","D-78","자동연장","#dbeafe","#1e40af"],
      ["클라우드 이용계약","구독","NDA","2026-01-03","종료예정","해지검토","#fef3c7","#92400e"],
    ];
    var reviewPanel = '<div data-tabgroup="contract" data-panel="review">' +
      '<div class="rs-stats">' +
        ['전체 487','진행중 402','해지검토 6','만료임박 9','자동연장 58','만료 12'].map(function(s){var p=s.split(' ');return '<div class="rs-stat"><b>'+p[1]+'</b><span>'+p[0]+'</span></div>';}).join('') +
      '</div>' +
      '<div class="rs-card" style="padding:0;"><table class="rs-t"><thead><tr><th>거래처</th><th>구분</th><th>유형</th><th>종료일</th><th>남은일</th><th>상태</th></tr></thead><tbody>' +
        rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td class="mono">'+r[2]+'</td><td class="mono">'+r[3]+'</td><td class="mono">'+r[4]+'</td><td><span class="rs-pill" style="background:'+r[6]+';color:'+r[7]+'">'+r[5]+'</span></td></tr>';}).join('') +
      '</tbody></table></div></div>';

    var partners = [["㈜러닝랩","3건","자문"],["㈜그레인웍스","5건","용역"],["클라우드코퍼레이션","2건","구독"],["㈜브라이트오피스","1건","임대차"]];
    var partnerPanel = '<div data-tabgroup="contract" data-panel="partner" hidden>' +
      '<div class="rs-card" style="padding:0;"><table class="rs-t"><thead><tr><th>거래처명</th><th>계약 건수</th><th>주요 유형</th></tr></thead><tbody>' +
        partners.map(function(p){return '<tr><td>'+p[0]+'</td><td class="mono">'+p[1]+'</td><td>'+p[2]+'</td></tr>';}).join('') +
      '</tbody></table></div></div>';

    var templates = [["MOU","업무협약","112건 사용"],["MSA","마스터서비스계약","34건 사용"],["NDA","비밀유지계약","208건 사용"],["자문계약서","고문·자문","19건 사용"]];
    var templatePanel = '<div data-tabgroup="contract" data-panel="template" hidden><div class="rs-grid2">' +
      templates.map(function(t){return '<div class="rs-card"><div class="ch">'+t[0]+'<span style="color:#9ca3af;font-weight:400;">'+t[2]+'</span></div><div style="font-size:0.8rem;color:#6b7280;">'+t[1]+'</div></div>';}).join('') +
      '</div></div>';

    var notifPanel = '<div data-tabgroup="contract" data-panel="notif" hidden>' +
      '<div class="rs-card"><div class="ch">만료 알림 설정</div>' +
      '<label class="rs-toggle"><input type="checkbox" checked><span class="rs-toggle-track" style="--acc:#2563eb"></span>D-30 알림 (담당자)</label>' +
      '<label class="rs-toggle"><input type="checkbox" checked><span class="rs-toggle-track" style="--acc:#2563eb"></span>D-7 알림 (담당자 + 조직장)</label>' +
      '<label class="rs-toggle"><input type="checkbox"><span class="rs-toggle-track" style="--acc:#2563eb"></span>자동연장 발생 시 알림<span class="rs-toggle-sub">선택</span></label>' +
      '<label class="rs-toggle"><input type="checkbox" checked><span class="rs-toggle-track" style="--acc:#2563eb"></span>해지검토 상태 전환 시 알림</label>' +
      '</div></div>';

    return '<div class="rs"><div class="rs-head" style="background:linear-gradient(120deg,#0a0e27,#14213d,#1d3557);"><h4><span class="pulse" style="background:#fbbf24"></span>📋 계약 대시보드</h4><div class="sub">마지막 업데이트 방금 전</div></div>' +
      '<div class="rs-filterbar">' +
        '<span class="rs-pill-btn on" data-tabgroup="contract" data-tab="review">🔍 검수</span>' +
        '<span class="rs-pill-btn" data-tabgroup="contract" data-tab="partner">🏢 거래처</span>' +
        '<span class="rs-pill-btn" data-tabgroup="contract" data-tab="template">📄 템플릿</span>' +
        '<span class="rs-pill-btn" data-tabgroup="contract" data-tab="notif">🔔 알림 설정</span>' +
        '<span class="rs-note">거래처·계약내용·태그 검색...</span>' +
      '</div>' +
      '<div class="rs-body" style="--acc:#2563eb">' + reviewPanel + partnerPanel + templatePanel + notifPanel + '</div></div>';
  }

  /* ========== 07 인감봇 ========== */
  export function screenSeal() {
    var docs = [
      ["법인","#fdeceb","#c0392b","2026-수임-014","오지안 · 자문계약서"],
      ["사용","#eaf1fd","#2d6cdf","2026-사용-088","박지후 · 임대차계약서"],
      ["법인","#fdeceb","#c0392b","2025-법인-212","한소율 · 위임장"],
    ];
    return '<div class="rs"><div class="rs-head" style="background:#2d2d44;"><h4>🔖 인감 대시보드</h4><div class="sub">PDF 도장 찍기 · 문서는 이 컴퓨터 밖으로 나가지 않아요</div></div>' +
      '<div class="rs-body" style="--acc:#4a4ae0"><div style="display:flex;gap:16px;">' +
      '<div style="width:220px;flex-shrink:0;" class="rs-card"><div class="ch">1. 문서번호 선택</div>' +
        '<div style="display:flex;gap:4px;margin-bottom:8px;">' +
          '<span class="rs-pill on" style="background:#eef0ff;color:#4a4ae0;" data-filtergroup="seal-doc" data-filter="all">전체</span>' +
          '<span class="rs-pill" style="background:#fdeceb;color:#c0392b;" data-filtergroup="seal-doc" data-filter="법인">법인</span>' +
          '<span class="rs-pill" style="background:#eaf1fd;color:#2d6cdf;" data-filtergroup="seal-doc" data-filter="사용">사용</span>' +
        '</div>' +
        '<div style="font-size:0.76rem;display:grid;gap:6px;">' +
          docs.map(function (d) {
            return '<div class="rs-card" style="padding:7px 9px;margin:0;" data-filterrow="seal-doc" data-filterval="' + d[0] + '"><span class="rs-pill" style="background:' + d[1] + ';color:' + d[2] + ';">' + d[0] + '</span> ' + d[3] + '<div style="color:#9ca3af;">' + d[4] + '</div></div>';
          }).join('') +
        '</div>' +
        '<button class="rs-pill-btn" style="width:100%;margin-top:10px;background:#4a4ae0;color:#fff;border:none;padding:8px;">날인 + 기록</button>' +
      '</div>' +
      '<div style="flex:1;"><div class="rs-card"><div class="ch">2. 인감 위치 확인</div><div class="seal-stage"><div class="seal-page"><div class="ln" style="width:60%"></div><div class="ln" style="width:85%"></div><div class="ln" style="width:70%"></div><div class="ln" style="width:40%"></div><div class="seal-stamp"></div></div></div></div></div>' +
      '</div></div></div>';
  }

  /* ========== 08 자산봇 ========== */
  export function screenAsset() {
    var rows = [
      ["AS-2241","박지후","개발","MacBook Pro 14","32GB / 1TB","18개월","사용중","#d1fae5","#059669","사용중"],
      ["AS-2198","오지안","마케팅","MacBook Air 13","16GB / 512GB","9개월","사용중","#d1fae5","#059669","사용중"],
      ["AS-2050","-","운영","ThinkPad X1","16GB / 512GB","41개월","여분","#ecfdf5","#10b981","여분 노후"],
      ["AS-1988","-","-","MacBook Pro 13","8GB / 256GB","52개월","매각·폐기","#fee2e2","#dc2626","매각·폐기 노후"],
    ];
    var stats = [["186","전체 PC","all",false],["142","사용 중","사용중",false],["21","여분","여분",false],["23","매각/폐기","매각·폐기",false],["14","36개월+ 노후","노후",true]];
    return '<div class="rs"><div class="rs-head" style="background:linear-gradient(-45deg,#0f172a,#1e293b,#0f4c4a,#134e4a);"><h4><span class="pulse"></span>📦 자산 대시보드</h4><div class="sub">기준: 2026-12-24 · Asia/Seoul</div></div>' +
      '<div class="rs-filterbar"><div class="rs-search" data-search="asset"><span>⌕</span><input type="text" placeholder="자산번호, 모델, 사용자, 코멘트로 검색..."><span class="mono" style="background:#f3f4f6;padding:1px 5px;border-radius:3px;">Ctrl K</span></div><span class="rs-pill-btn" style="margin-left:auto;">CSV 내보내기</span></div>' +
      '<div class="rs-body" style="--acc:#10b981">' +
      '<div class="rs-stats">' +
        stats.map(function (s, i) {
          var cls = 'rs-stat' + (i === 0 ? ' accent on' : '') + (s[3] ? '' : '');
          var style = s[3] ? ' style="background:#fff7ed"' : '';
          var bStyle = s[3] ? ' style="color:#d97706"' : '';
          return '<div class="' + cls + '"' + style + ' data-filtergroup="asset-status" data-filter="' + s[2] + '"><b' + bStyle + '>' + s[0] + '</b><span>' + s[1] + '</span></div>';
        }).join('') +
      '</div>' +
      '<div class="rs-card" style="padding:0;"><table class="rs-t"><thead><tr><th>자산번호</th><th>사용자</th><th>구분</th><th>모델</th><th>사양</th><th>사용기간</th><th>상태</th></tr></thead><tbody>' +
        rows.map(function(r){return '<tr data-searchrow="asset" data-filterrow="asset-status" data-filterval="'+r[9]+'"><td class="mono">'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td><td>'+r[4]+'</td><td>'+r[5]+'</td><td><span class="rs-pill" style="background:'+r[7]+';color:'+r[8]+'">'+r[6]+'</span></td></tr>';}).join('') +
        '<tr class="rs-empty-row" data-searchempty="asset" data-filterempty="asset-status" hidden><td colspan="7">조건에 맞는 자산이 없어요</td></tr>' +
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
      '<div class="rs-card" style="margin-top:14px;">' +
        '<div class="ch disc-toggle" data-disclosure="secretary-history">지나간 이력<span class="arrow">▸</span></div>' +
        '<div class="disc-panel" id="secretary-history" hidden>' +
          '<div class="disc-row"><span>12/15(월) 도시락</span><span>오지안 · 김민재 · 박지후</span></div>' +
          '<div class="disc-row"><span>12/15(월) 라운지</span><span>7F 한소율 · 9F 박지후</span></div>' +
          '<div class="disc-row"><span>12/08(월) 도시락</span><span>한소율 · 박지후 · 윤소희</span></div>' +
          '<div class="disc-row"><span>12/08(월) 라운지</span><span>7F 오지안 · 9F 김민재</span></div>' +
        '</div>' +
      '</div>' +
      '</div></div>';
  }

  /* ========== 12 주식 대시보드 (real-derived) ========== */
  export function screenStock() {
    var tabs = [
      ["shareholders","주주명부"], ["capital","자본금"], ["funding","투자유치"], ["options","스톡옵션"],
      ["governance","거버넌스"], ["ledger","원장"], ["trades","거래"], ["simulator","시뮬레이터"], ["legal","법무 Q&A"],
    ];
    var acc = "#3730a3";
    var tabsHtml = '<div class="rs-tabs">' + tabs.map(function (t, i) {
      return '<span class="' + (i === 8 ? 'on' : '') + '" data-tabgroup="stock" data-tab="' + t[0] + '">' + esc(t[1]) + '</span>';
    }).join('') + '</div>';

    var statsHtml = '<div class="rs-stats">' +
      '<div class="rs-stat accent"><b>412,800주</b><span>발행주식총수</span></div>' +
      '<div class="rs-stat"><b>461,200주</b><span>FD 완전희석</span></div>' +
      '<div class="rs-stat"><b>27명</b><span>주주 수</span></div>' +
      '<div class="rs-stat"><b>3건</b><span>진행 중 투자라운드</span></div>' +
      '<div class="rs-stat" style="background:#fff7ed"><b style="color:#d97706">D-18</b><span>스톡옵션 행사 마감</span></div>' +
    '</div>';

    var shareholders = [
      ["백승호","창업자·대표이사","180,000주","43.6%"],
      ["가온벤처파트너스","투자자 (시리즈B 리드)","95,000주","23.0%"],
      ["한빛인베스트먼트","투자자 (시리즈A 리드)","62,000주","15.0%"],
      ["엔젤클럽 유니온","투자자 (시드)","33,800주","8.2%"],
      ["한소율","임직원","24,000주","5.8%"],
      ["오지안","임직원","18,000주","4.4%"],
    ];
    var shareholdersPanel = '<div data-tabgroup="stock" data-panel="shareholders" hidden>' +
      '<div class="rs-card" style="padding:0;"><table class="rs-t"><thead><tr><th>성명/법인명</th><th>구분</th><th>보유주식수</th><th>지분율</th></tr></thead><tbody>' +
        shareholders.map(function (s) { return '<tr><td>' + s[0] + '</td><td>' + s[1] + '</td><td class="mono">' + s[2] + '</td><td class="mono">' + s[3] + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';

    var capitalHistory = [
      ["2026-09-20","3.3억원 → 4.1억원","시리즈B 유상증자"],
      ["2024-11-10","1.9억원 → 3.3억원","시리즈A 유상증자"],
      ["2022-05-25","1.5억원 → 1.9억원","시드 유상증자"],
      ["2021-08-01","0원 → 1.0억원","설립 자본금"],
    ];
    var capitalPanel = '<div data-tabgroup="stock" data-panel="capital" hidden>' +
      '<div class="rs-stats"><div class="rs-stat accent"><b>412,800,000원</b><span>현재 자본금</span></div><div class="rs-stat"><b>1,000원</b><span>액면가</span></div></div>' +
      '<div class="rs-card"><div class="ch">자본금 변동 연혁</div><table class="rs-t"><thead><tr><th>등기일자</th><th>변동 내역</th><th>사유</th></tr></thead><tbody>' +
        capitalHistory.map(function (c) { return '<tr><td class="mono">' + c[0] + '</td><td class="mono">' + c[1] + '</td><td>' + c[2] + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';

    var rounds = [
      ["시리즈B","2026-09-15","142억원","34,500원","가온벤처파트너스"],
      ["시리즈A","2024-11-02","58억원","21,200원","한빛인베스트먼트"],
      ["시드","2022-05-20","12억원","8,400원","엔젤클럽 유니온"],
    ];
    var fundingPanel = '<div data-tabgroup="stock" data-panel="funding" hidden>' +
      '<div class="rs-stats"><div class="rs-stat accent"><b>212억원</b><span>누적 투자유치금액</span></div><div class="rs-stat"><b>3건</b><span>투자 라운드</span></div></div>' +
      '<div class="rs-card"><div class="ch">투자 라운드 이력</div><table class="rs-t"><thead><tr><th>라운드</th><th>종료일</th><th>Post-money</th><th>주당 발행가</th><th>리드투자자</th></tr></thead><tbody>' +
        rounds.map(function (r) { return '<tr><td>' + r[0] + '</td><td class="mono">' + r[1] + '</td><td class="mono">' + r[2] + '</td><td class="mono">' + r[3] + '</td><td>' + r[4] + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';

    var optionRows = [
      ["1회차","2022-06-01","8,400원","15,000주","2024-06-01~","3,200주"],
      ["2회차","2024-01-15","21,200원","12,000주","2026-01-15~","9,500주"],
      ["3회차","2025-03-01","28,000원","10,000주","2027-03-01~","10,000주"],
    ];
    var optionsPanel = '<div data-tabgroup="stock" data-panel="options" hidden>' +
      '<div class="rs-stats"><div class="rs-stat accent"><b>37,000주</b><span>누적 부여수량</span></div><div class="rs-stat"><b>22,700주</b><span>잔여수량</span></div><div class="rs-stat" style="background:#fff7ed"><b style="color:#d97706">D-18</b><span>2회차 행사 마감</span></div></div>' +
      '<div class="rs-card" style="padding:0;"><table class="rs-t"><thead><tr><th>회차</th><th>부여일</th><th>행사가</th><th>부여수량</th><th>행사가능일</th><th>잔여수량</th></tr></thead><tbody>' +
        optionRows.map(function (o) { return '<tr><td>' + o[0] + '</td><td class="mono">' + o[1] + '</td><td class="mono">' + o[2] + '</td><td class="mono">' + o[3] + '</td><td class="mono">' + o[4] + '</td><td class="mono">' + o[5] + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';

    var governancePanel = '<div data-tabgroup="stock" data-panel="governance" hidden>' +
      '<div class="rs-card"><div class="ch">이사·감사 현황</div><table class="rs-t"><thead><tr><th>성명</th><th>직위</th><th>임기</th></tr></thead><tbody>' +
        ['백승호|대표이사|2022-05 ~ 2028-05','한소율|사내이사|2024-11 ~ 2027-11','정민호|사외이사 (가온벤처 지명)|2026-09 ~ 2028-09','오지안|비상근감사|2024-11 ~ 2027-11'].map(function (r) { var c = r.split('|'); return '<tr><td>' + c[0] + '</td><td>' + c[1] + '</td><td class="mono">' + c[2] + '</td></tr>'; }).join('') +
      '</tbody></table></div>' +
      '<div class="rs-card"><div class="ch">이사회 개최 이력</div><table class="rs-t"><thead><tr><th>일자</th><th>안건</th></tr></thead><tbody>' +
        ['2026-09-10|시리즈B 유상증자 승인','2026-03-15|정기 이사회 (경영현황 보고)','2025-11-02|스톡옵션 3회차 부여 승인'].map(function (r) { var c = r.split('|'); return '<tr><td class="mono">' + c[0] + '</td><td>' + c[1] + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';

    var ledgerEvents = [
      ["2026-12-24","행사","#0d9488","#f0fdfa","2회차 스톡옵션 1,200주 행사","한소율"],
      ["2026-10-02","양수도","#6d28d9","#f5f3ff","세컨더리 지분 양수도 2,000주","정민호 → 가온벤처파트너스"],
      ["2026-09-20","유상증자","#1d4ed8","#eff6ff","시리즈B 68,300주 신주 발행","가온벤처파트너스"],
      ["2026-09-10","이사선임","#b45309","#fffbeb","사외이사 선임","정민호"],
      ["2025-03-01","옵션부여","#0d9488","#f0fdfa","스톡옵션 3회차 10,000주 부여","전 직원 대상"],
      ["2024-11-10","유상증자","#1d4ed8","#eff6ff","시리즈A 81,600주 신주 발행","한빛인베스트먼트"],
      ["2022-05-25","유상증자","#1d4ed8","#eff6ff","시드 45,200주 신주 발행","엔젤클럽 유니온"],
      ["2021-08-01","설립","#374151","#f3f4f6","자본금 1억원, 100,000주 발행","백승호"],
    ];
    var ledgerPanel = '<div data-tabgroup="stock" data-panel="ledger" hidden>' +
      '<div class="rs-card"><div class="ch">이벤트 원장 <span style="color:#9ca3af;font-weight:400;">최신순 · 모든 변동사항이 자동으로 재계산돼요</span></div>' +
        ledgerEvents.map(function (e, idx) {
          var doc = idx === 0 ?
            '<button class="rs-pill-btn" data-reveal="stock-ledger-doc" style="margin-top:6px;font-size:0.68rem;padding:3px 8px;">📎 관련 문서 보기</button>' +
            '<div data-revealitem="stock-ledger-doc" hidden style="margin-top:6px;font-size:0.72rem;color:#6b7280;">행사신청서_한소율_2026-12-24.pdf · 이사회 승인 2026-09-10</div>' : '';
          return '<div class="ledger-item"><div class="ld">' + e[0] + '</div><div class="lc"><span class="ledger-tag" style="background:' + e[3] + ';color:' + e[2] + '">' + e[1] + '</span><b>' + e[4] + '</b><div style="color:#9ca3af;">' + e[5] + '</div>' + doc + '</div></div>';
        }).join('') +
      '</div></div>';

    var tradesPanel = '<div data-tabgroup="stock" data-panel="trades" hidden>' +
      '<div class="rs-card" style="padding:0;"><table class="rs-t"><thead><tr><th>양도인</th><th>양수인</th><th>수량</th><th>가격</th><th>일자</th></tr></thead><tbody>' +
        ['정민호|가온벤처파트너스|2,000주|34,500원|2026-10-02','김민재 (퇴사)|백승호|1,500주|8,400원|2026-02-14'].map(function (r) { var c = r.split('|'); return '<tr><td>' + c[0] + '</td><td>' + c[1] + '</td><td class="mono">' + c[2] + '</td><td class="mono">' + c[3] + '</td><td class="mono">' + c[4] + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';

    var simulatorPanel = '<div data-tabgroup="stock" data-panel="simulator" hidden>' +
      '<div class="rs-card"><div class="ch">지분 희석 시뮬레이터 <span style="color:#9ca3af;font-weight:400;">숫자를 바꾸면 바로 계산돼요</span></div>' +
      '<div class="sim-box">' +
        '<div>' +
          '<div class="sim-field"><label>신규 투자금액</label><div class="sim-input-row"><input type="number" value="50" min="0" data-sim="dilution" data-sim-field="invest"><span class="unit">억원</span></div></div>' +
          '<div class="sim-field"><label>Pre-money 기업가치</label><div class="sim-input-row"><input type="number" value="200" min="1" data-sim="dilution" data-sim-field="premoney"><span class="unit">억원</span></div></div>' +
        '</div>' +
        '<div class="sim-result" style="--acc:' + acc + '">' +
          '<div class="sr"><span>예상 주당 발행가</span><b data-sim-out="price">48,450원</b></div>' +
          '<div class="sr"><span>신규 발행주식수</span><b data-sim-out="newshares">103,200주</b></div>' +
          '<div class="sr"><span>Post-money</span><b data-sim-out="postmoney">250억원</b></div>' +
          '<div class="sr"><span>기존 주주 지분 희석률</span><b data-sim-out="dilution">20.0%</b></div>' +
        '</div>' +
      '</div></div></div>';

    var qaPairs = {
      drag: { q: '이번 시리즈B 투자계약에 동반매도권(Drag-Along) 조항이 있나요?', a: '네, 있어요. <b>주주간계약서 제14조(동반매도청구권)</b>에 따라 리드투자자가 지분 50% 이상 보유한 주주들의 동의를 얻으면 나머지 주주에게도 동일 조건으로 매도를 요청할 수 있어요.', src: '2025 시리즈B 주주간계약서.pdf · 14조' },
      preemptive: { q: '스톡옵션 행사 시 회사가 우선매수할 수 있나요?', a: '네. <b>주주간계약서 제9조(우선매수권)</b>에 따라 임직원이 행사 후 2년 내 지분을 양도하려 할 경우, 회사와 기존 주주가 동일 조건으로 우선 매수할 권리를 가져요.', src: '2025 시리즈B 주주간계약서.pdf · 9조' },
      board: { q: '다음 이사회는 언제 열리나요?', a: '<b>정관 제15조</b>에 따라 이사회는 분기별 1회 이상 개최해야 하고, 다음 정기 이사회는 <b>2027-03-15</b>로 예정되어 있어요.', src: '정관.pdf · 15조' },
    };
    var qaKeys = ['drag', 'preemptive', 'board'];
    var qaChips = '<div class="rs-seg" style="--acc:' + acc + '">' + qaKeys.map(function (k, i) {
      return '<span class="' + (i === 0 ? 'on' : '') + '" data-tabgroup="stock-qa" data-tab="' + k + '">' + (i === 0 ? '동반매도권' : i === 1 ? '우선매수권' : '이사회 일정') + '</span>';
    }).join('') + '</div>';
    var qaPanels = qaKeys.map(function (k, i) {
      var pair = qaPairs[k];
      return '<div data-tabgroup="stock-qa" data-panel="' + k + '"' + (i === 0 ? '' : ' hidden') + '>' +
        '<div class="perf-lane" style="border-color:#8b5cf6;background:#f5f3ff;"><b>Q.</b> ' + pair.q + '</div>' +
        '<div class="perf-lane" style="border-color:#0d9488;background:#f0fdfa;"><b>A.</b> ' + pair.a +
        '<div style="margin-top:6px;font-size:0.72rem;color:#6b7280;">📎 출처: ' + pair.src + ' (Drive 원본 문서 연결)</div></div></div>';
    }).join('');
    var legalPanel = '<div data-tabgroup="stock" data-panel="legal">' +
      '<div class="rs-card"><div class="ch">법무 Q&A <span style="color:#9ca3af;font-weight:400;">Claude가 사내 문서함에서 근거를 찾아 답해요</span></div>' +
      qaChips + qaPanels + '</div></div>';

    return '<div class="rs"><div class="rs-head" style="background:linear-gradient(120deg,#1e1b4b,#3730a3,#0f766e);"><h4><span class="pulse"></span>📜 주식 대시보드</h4><div class="sub">기준: 2026-12-24 · FD 완전희석 기준</div></div>' +
      tabsHtml +
      '<div class="rs-filterbar"><span class="rs-note" style="margin-left:0;">💬 정관·계약서에 바로 물어보면, Claude가 원본 문서를 찾아 출처와 함께 답해요</span></div>' +
      '<div class="rs-body" style="--acc:' + acc + '">' +
      statsHtml +
      shareholdersPanel + capitalPanel + fundingPanel + optionsPanel + governancePanel + ledgerPanel + tradesPanel + simulatorPanel + legalPanel +
      '</div></div>';
  }

  /* ========== 01 채용 ATS 라이브 데모 미리보기 (위 스크린샷은 실제 화면, 아래는 탭 동작 재현) ========== */
  export function screenATSDemo() {
    var acc = "#4f46e5";
    var tabs = [["funnel", "채용 퍼널"], ["overview", "전체 현황"], ["analysis", "채용 분석"]];
    var tabsHtml = '<div class="rs-tabs">' + tabs.map(function (t, i) {
      return '<span class="' + (i === 0 ? 'on' : '') + '" data-tabgroup="ats-demo" data-tab="' + t[0] + '">' + t[1] + '</span>';
    }).join('') + '</div>';

    function card(name, exp, tag, tagColor, extra) {
      return '<div class="rs-card" style="padding:10px 12px;margin:0 0 8px;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;"><b style="font-size:0.82rem;">' + name + '</b>' +
        (tag ? '<span class="rs-pill" style="background:' + tagColor + '1a;color:' + tagColor + ';">' + tag + '</span>' : '') + '</div>' +
        '<div style="font-size:0.74rem;color:#9ca3af;">' + exp + '</div>' + (extra || '') +
        '</div>';
    }

    var funnelPanel = '<div data-tabgroup="ats-demo" data-panel="funnel">' +
      '<div style="display:flex;gap:10px;overflow-x:auto;">' +
      ['서류접수', '서류검토', '1차면접', '2차면접', '처우협의'].map(function (col, i) {
        var cards = '';
        if (i === 0) cards = card('한지민', '경력 3년', null, '');
        if (i === 1) cards = card('오재현', '경력 6년', '검토중', '#2563eb',
          '<button class="rs-pill-btn" data-reveal="ats-ai" style="margin-top:6px;font-size:0.68rem;padding:3px 8px;">🤖 AI 서류검토 보기</button>' +
          '<div data-revealitem="ats-ai" hidden style="margin-top:6px;font-size:0.7rem;color:#059669;background:#ecfdf5;border-radius:6px;padding:6px 8px;">✅ 추천 3/4 · B2B SaaS 0→1 경험, Next.js·Postgres 인프라 전반</div>');
        if (i === 2) cards = card('윤소희', '경력 5년', '추천', '#059669') + card('백승호', '경력 4년', '추천', '#059669');
        return '<div style="flex:1;min-width:150px;"><div style="font-size:0.72rem;font-weight:700;color:#6b7280;margin-bottom:6px;">' + col + '</div>' + (cards || '<div style="font-size:0.7rem;color:#d1d5db;">—</div>') + '</div>';
      }).join('') +
      '</div></div>';

    var overviewPanel = '<div data-tabgroup="ats-demo" data-panel="overview" hidden>' +
      '<div class="rs-stats">' +
        '<div class="rs-stat accent"><b>14</b><span>전체 지원자</span></div>' +
        '<div class="rs-stat"><b>1</b><span>최종합격</span></div>' +
      '</div>' +
      '<div class="rs-card">' + bar('지원→검토', 79, '#4f46e5') + bar('검토→면접', 64, '#059669') + bar('면접→합격', 50, '#d97706') + '</div>' +
      '</div>';

    var analysisPanel = '<div data-tabgroup="ats-demo" data-panel="analysis" hidden>' +
      '<div class="rs-stats">' +
        '<div class="rs-stat accent"><b>5</b><span>전체 지원</span></div>' +
        '<div class="rs-stat"><b>80%</b><span>서류검토 진입</span></div>' +
        '<div class="rs-stat"><b>60%</b><span>면접 진입</span></div>' +
        '<div class="rs-stat"><b>20%</b><span>최종합격</span></div>' +
      '</div></div>';

    return '<div class="rs" style="--acc:' + acc + '">' +
      '<div class="rs-head" style="background:linear-gradient(120deg,#312e81,#4f46e5);"><h4><span class="pulse"></span>채용 ATS</h4><div class="sub">Founding Engineer · 실시간 반영</div></div>' +
      tabsHtml + '<div class="rs-body">' + funnelPanel + overviewPanel + analysisPanel + '</div></div>';
  }

  export function slackMsg(who, avatarBg, avatarText, time, bodyHtml) {
    return '<div class="slk-msg"><div class="slk-av" style="background:' + avatarBg + '">' + esc(avatarText) + '</div><div class="slk-msg-body"><div class="slk-who">' + esc(who) + '<span class="slk-time">' + esc(time) + '</span></div><div class="slk-text">' + bodyHtml + '</div></div></div>';
  }

  /* ========== 13 교육 대시보드 (real-derived) ========== */
  export function screenEduDemo() {
    var acc = "#7c3aed";
    var tabs = [["mine", "내 교육"], ["status", "이수 현황"], ["notif", "알림"], ["evidence", "증빙 자료"]];
    var tabsHtml = '<div class="rs-tabs">' + tabs.map(function (t, i) {
      return '<span class="' + (i === 0 ? 'on' : '') + '" data-tabgroup="edu" data-tab="' + t[0] + '">' + t[1] + '</span>';
    }).join('') + '</div>';

    function eduCard(name, tagType, pct, color, note, extra) {
      return '<div class="rs-card" style="margin-bottom:8px;"><div class="ch">' + name +
        '<span style="color:#9ca3af;font-weight:400;">' + tagType + '</span></div>' +
        bar(note, pct, color) + (extra || '') + '</div>';
    }

    var minePanel = '<div data-tabgroup="edu" data-panel="mine">' +
      '<div class="rs-stats">' +
        '<div class="rs-stat accent"><b>1/3</b><span>필수교육 이수</span></div>' +
        '<div class="rs-stat"><b>72<small>%</small></b><span>우리 팀 이수율</span></div>' +
      '</div>' +
      eduCard('정보보호 교육', '법정의무 · 이수 완료', 100, '#059669', '진행률') +
      eduCard('성희롱 예방교육', '법정의무 · 진행중', 60, '#d97706', '진행률',
        '<button class="rs-pill-btn" data-reveal="edu-steps" style="margin-top:8px;font-size:0.7rem;padding:4px 9px;">4단계 보기</button>' +
        '<div data-revealitem="edu-steps" hidden style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;font-size:0.68rem;">' +
          '<span class="rs-pill" style="background:#ecfdf5;color:#059669;">✓ 영상 시청</span>' +
          '<span class="rs-pill" style="background:#ecfdf5;color:#059669;">✓ 퀴즈</span>' +
          '<span class="rs-pill" style="background:#fffbeb;color:#d97706;">설문 진행중</span>' +
          '<span class="rs-pill" style="background:#f3f4f6;color:#9ca3af;">이수증</span>' +
        '</div>') +
      eduCard('장애인 인식개선 교육', '법정의무 · 시작 전', 0, '#9ca3af', '진행률') +
      eduCard('블록체인 보안 실무', '자유학습 · Claude AI 튜터 Q&A', 0, '#7c3aed', '마감 없음') +
      '</div>';

    var statusRows = [
      ["한소율", "개발", "이수", "100%", "2026-12-02"],
      ["오지안", "마케팅", "이수", "100%", "2026-12-05"],
      ["김민재", "디자인", "진행중", "60%", "-"],
      ["박지후", "운영", "미이수", "0%", "-"],
      ["백승호", "세일즈", "이수", "100%", "2026-12-10"],
      ["윤소희", "개발", "진행중", "25%", "-"],
    ];
    var statusPanel = '<div data-tabgroup="edu" data-panel="status" hidden>' +
      '<div class="rs-stats">' +
        '<div class="rs-stat accent"><b>86<small>%</small></b><span>전체 이수율</span></div>' +
        '<div class="rs-stat" style="background:#fff7ed"><b style="color:#d97706">18<small>건</small></b><span>미이수 (3개 교육)</span></div>' +
        '<div class="rs-stat"><b>4</b><span>진행 교육</span></div>' +
        '<div class="rs-stat" style="background:#fff7ed"><b style="color:#d97706">D-9</b><span>이수 마감 2026-01-07</span></div>' +
      '</div>' +
      '<div class="rs-filterbar"><div class="rs-seg" style="--acc:' + acc + '">' +
        '<span class="on" data-filtergroup="edu-status" data-filter="all">전체</span>' +
        '<span data-filtergroup="edu-status" data-filter="이수">이수</span>' +
        '<span data-filtergroup="edu-status" data-filter="미이수">미이수</span>' +
      '</div></div>' +
      '<div class="rs-card" style="padding:0;"><table class="rs-t"><thead><tr><th>이름</th><th>소속</th><th>상태</th><th>진행률</th><th>이수일</th></tr></thead><tbody>' +
      statusRows.map(function (r) {
        var filterVal = r[2] === '이수' ? '이수' : '미이수';
        return '<tr data-filterrow="edu-status" data-filterval="' + filterVal + '"><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td class="mono">' + r[3] + '</td><td class="mono">' + r[4] + '</td></tr>';
      }).join('') +
      '</tbody></table></div></div>';

    var notifPanel = '<div data-tabgroup="edu" data-panel="notif" hidden>' +
      '<div class="rs-card"><div class="ch">자동 독려 설정</div>' +
        '<label class="rs-toggle"><input type="checkbox" checked><span class="rs-toggle-track" style="--acc:' + acc + '"></span>미이수자에게 D-7 자동 안내 DM</label>' +
        '<label class="rs-toggle"><input type="checkbox"><span class="rs-toggle-track" style="--acc:' + acc + '"></span>이수 마감 D-1, 관리자에게 요약 전달<span class="rs-toggle-sub">선택</span></label>' +
      '</div></div>';

    var evidencePanel = '<div data-tabgroup="edu" data-panel="evidence" hidden>' +
      '<div class="rs-grid2">' +
        '<div class="rs-card"><div class="ch">명단 내려받기</div><div style="font-size:0.8rem;color:#6b7280;">엑셀에서 바로 열리는 CSV로 저장돼요.</div></div>' +
        '<div class="rs-card"><div class="ch">이수증 일괄 다운로드</div><div style="font-size:0.8rem;color:#6b7280;">발급된 이수증 PDF를 압축파일로 한 번에 받아요.</div></div>' +
      '</div>' +
      '<div class="rs-card" style="margin-top:14px;"><div class="ch">감사 대응 문서</div>' +
        '<button class="rs-pill-btn" data-reveal="edu-audit" style="margin-top:6px;">📄 감사 대응 문서 생성</button>' +
        '<div data-revealitem="edu-audit" hidden style="margin-top:8px;font-size:0.76rem;color:#059669;background:#ecfdf5;border-radius:6px;padding:8px 10px;">✅ 2026년 법정의무교육 이수현황 보고서.pdf 생성 완료 · 대상 128명 · 이수율 86%</div>' +
      '</div></div>';

    return '<div class="rs" style="--acc:' + acc + '">' +
      '<div class="rs-head" style="background:linear-gradient(120deg,#4c1d95,#7c3aed);"><h4><span class="pulse"></span>🎓 교육 대시보드</h4><div class="sub">법정의무교육 · 2026년</div></div>' +
      tabsHtml + '<div class="rs-body">' + minePanel + statusPanel + notifPanel + evidencePanel + '</div></div>';
  }

  export var registry = [
    {
      id: "01", name: "채용 ATS (피컬허브)", real: true, ai: true, group: "피컬허브",
      title: "채용 데이터를, 엑셀에서 꺼내 제품으로 만들었어요",
      sub: "채용 전 과정을 하나의 도구로 묶었고, 지금은 입퇴사·성과·콘텐츠까지 아우르는 '피컬허브'로 커졌어요.",
      stack: ["Next.js","Claude API","Google Calendar","Vercel"],
      howto: ["포지션을 열면 <b>칸반 보드</b>로 지원자 단계가 바로 보여요","서류가 들어오면 <b>AI 서류검토</b>가 직무 기준으로 먼저 걸러줘요","합격 통보까지 전부 <b>이메일 템플릿</b>으로 한 번에 발송해요"],
      kind: "shots",
      liveDemo: screenATSDemo,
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
        var botAv = "#4A154B";

        function flow(groupId, ask, replyText, draftLabel, draftLines, nextApprover) {
          var step1 = slackMsg("결재봇", botAv, "봇", "오후 2:14", ask) +
            slackMsg("오지안", "#2f6ad6", "오", "오후 2:15", replyText) +
            slackMsg("결재봇", botAv, "봇", "오후 2:15",
              '<div class="slk-real-bar" style="border-color:#2F7A7A;margin-top:4px;">' +
                '<div class="slk-real-sec">📝 ' + draftLabel + ' 초안 완성</div>' +
                draftLines.map(function (l) { return '<div class="slk-real-ctx">' + l + '</div>'; }).join('') +
              '</div>' +
              '<button class="slk-action-btn" data-reveal="' + groupId + '" data-reveal-done="✅ 상신 완료">상신하기</button>');
          var step2 = slackMsg("결재봇", botAv, "봇", "오후 2:16", "✅ 결재 라인으로 전달했어요 — 다음 결재자 <b>" + nextApprover + "</b>" +
              '<div class="slk-real-react"><span>👀 1</span></div>');
          return '<div data-revealitem="' + groupId + '" hidden>' + step1 + '</div>' +
                 '<div data-revealitem="' + groupId + '" hidden>' + step2 + '</div>';
        }

        var expense = flow("appr05-exp", "지출결의서요! 거래처와 금액을 알려주세요",
          "㈜러닝랩, 480,000원, 교육훈련비", "지출결의",
          ["거래처 <b>㈜러닝랩</b> · <b>480,000원</b>", "계정과목 <b>교육훈련비</b> · 첨부 1건"], "박지후");
        var trip = flow("appr05-trip", "출장신청서요! 출장지·기간·예상 경비를 알려주세요",
          "부산, 2박3일, 고객사 미팅, 850,000원", "출장신청",
          ["출장지 <b>부산</b> · 2박3일", "목적 <b>고객사 미팅</b> · 예상 경비 <b>850,000원</b>"], "박지후");
        var purchase = flow("appr05-purchase", "구매품의서요! 품목과 예상 금액을 알려주세요",
          "모니터 2대, 디자인팀 비품, 840,000원", "구매품의",
          ["품목 <b>모니터 2대</b> · <b>840,000원</b>", "신청부서 <b>디자인팀</b> · 첨부 1건"], "박지후");

        var thread = slackMsg("오지안", "#2f6ad6", "오", "오후 2:14", "<b>@결재봇</b> 결재 문서 만들어줘") +
          slackMsg("결재봇", botAv, "봇", "오후 2:14", "어떤 문서를 만들까요?" +
            '<div class="slk-choices">' +
              '<button class="slk-choice-btn" data-reveal="appr05-exp">지출결의서</button>' +
              '<button class="slk-choice-btn" data-reveal="appr05-trip">출장신청서</button>' +
              '<button class="slk-choice-btn" data-reveal="appr05-purchase">구매품의서</button>' +
            '</div>') +
          expense + trip + purchase;
        return '<div class="slk-card-real"><div class="slk-real-top">💬 #결재봇</div><div class="slk-thread">' + thread + '</div></div>';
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
        var thread = slackMsg("박지후", "#10a871", "박", "오후 12:31", "📎 영수증 사진.jpg 업로드함") +
          '<div class="slk-reveal-row"><button class="slk-reveal-btn" data-reveal="recpt11" data-reveal-done="✔ 분석 완료">→ 분석 결과 보기</button></div>' +
          '<div data-revealitem="recpt11" hidden>' +
            slackMsg("전표봇", "#2F7A7A", "봇",  "오후 12:31",
              '<div class="slk-real-bar" style="border-color:#2F7A7A;margin-top:4px;">' +
                '<div class="slk-real-sec">🧾 12/24(목) 스타모카 역삼점 법인카드 매출전표 도착</div>' +
                '<div class="slk-real-ctx">금액 <b>32,000원</b> · 카테고리 <b>식비</b></div>' +
                '<div class="slk-real-ctx">시트 기록 완료 · 12월 탭</div>' +
              '</div>' +
              '<div class="slk-real-react"><span>👀 1</span><span>✅ 입력 완료</span></div>') +
          '</div>';
        return '<div class="slk-card-real"><div class="slk-real-top">💬 #전표봇</div><div class="slk-thread">' + thread + '</div></div>';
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
      id: "13", name: "교육 대시보드", real: true, ai: true,
      title: "법정의무교육, 누가 안 들었는지 한눈에 보여요",
      sub: "영상·퀴즈·설문 4단계로 이수를 관리하고, 미이수자에게는 자동으로 안내 DM을 보내요.",
      stack: ["Google Apps Script","Claude API","Slack"],
      howto: ["교육이 열리면 영상 시청 → 퀴즈 → 설문 → 이수증 발급 순서로 진행돼요","관리자 화면에서 이수율과 미이수자를 실시간으로 확인해요","미이수자에게는 마감 전 자동으로 안내 DM이 가요"],
      kind: "html", build: screenEduDemo,
    },
    {
      id: "14", name: "관제봇", real: true, ai: false,
      title: "봇이 13개가 되니, 감시하는 봇도 필요했어요",
      sub: "전체 시스템 상태를 매일 점검하고, 문제가 생기면 사람보다 먼저 알아채요.",
      stack: ["Google Apps Script","Slack API"],
      howto: ["매일 아침 전체 봇 상태를 자동으로 점검해요","이상이 생기면 즉시 경고 알림이 가요","복구되면 같은 스레드에 정상화 알림이 달려요"],
      kind: "slack",
      slack: function () {
        var daily = slackMsg("관제봇", "#2F7A7A", "봇", "오전 9:00",
          '<div class="slk-real-bar" style="border-color:#2F7A7A;margin-top:4px;">' +
            '<div class="slk-real-sec">📅 12/24(목) 봇 상태 점검</div>' +
            '<div class="slk-real-ctx">👥 점검 대상 <b>13개 봇</b></div>' +
            '<div class="slk-real-sec">🟢 전체 정상</div>' +
            '<div class="slk-real-ctx">채용ATS·성과관리·HRIS·근태·결재·계약·인감·자산·주식·전표·도서·비서·교육</div>' +
          '</div>' +
          '<div class="slk-real-react"><span>✅ 점검 완료</span></div>');
        var incident = '<div data-revealitem="mon13" hidden>' +
          slackMsg("관제봇", "#b91c1c", "봇", "오후 2:02",
            '<div class="slk-real-bar" style="border-color:#dc2626;margin-top:4px;background:#fef2f2;">' +
              '<div class="slk-real-sec" style="color:#b91c1c;">🔴 결재봇 응답 없음</div>' +
              '<div class="slk-real-ctx">3회 재시도 실패 · 담당자에게 즉시 알림 전송</div>' +
            '</div>') +
          slackMsg("관제봇", "#15803d", "봇", "오후 2:06",
            '<div class="slk-real-bar" style="border-color:#16a34a;margin-top:4px;background:#f0fdf4;">' +
              '<div class="slk-real-sec" style="color:#15803d;">🟢 결재봇 정상화 확인</div>' +
              '<div class="slk-real-ctx">자동 재시작 성공 · 같은 스레드에 이어서 기록돼요</div>' +
            '</div>') +
        '</div>';
        var thread = daily +
          '<div class="slk-reveal-row"><button class="slk-reveal-btn" data-reveal="mon13" data-reveal-done="시나리오 확인 완료 ✓">⚠ 만약 장애가 발생하면? →</button></div>' +
          incident;
        return '<div class="slk-card-real"><div class="slk-real-top">💬 #관제봇</div><div class="slk-thread">' + thread + '</div></div>';
      },
    },
  ];
