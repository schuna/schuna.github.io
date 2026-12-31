/**
 * Schuna Engineering & Project Command Center - Master Data (v4.1)
 * 20 Core Repositories (All synced in C:\Gemini\*),
 * 8 Live Web Apps Showcase, Category Ecosystem & Actionable To-Do Tracking
 */

window.SCHUNA_HUB_DATA = {
  profile: {
    username: "schuna",
    title: "Schuna Engineering & Project Hub",
    subtitle: "AI 에이전트 · MCP 서버 · 2D/3D 게임 & 시뮬레이션 엔진 · 반도체 SI · 인터랙티브 러닝 · 피트니스·식단 애널리틱스",
    bio: "멀티 에이전트 오케스트레이션 및 MCP·자동화(sqlite_code_graph_poc, sysmon-mcp, MaxStudio, GitManager, Squadron, CodexWorkFlow, ClaudeLearn, GoogleDriveManager), 2D 무협 액션 RPG 및 3D 도시·사이버펑크 경영 시뮬레이션 엔진(SwordsMan, CrimsonCore, opencity-3d, OpenSynd), 반도체 신호 무결성 시뮬레이션(DfeLearn, SemiLearn), 인메모리 실습 및 어학 스튜디오(EnglishStudio, RegexLearn, DockerLearn), 그리고 식단·웨이트·웨어러블 데이터 파이프라인(yumtrack, workout_coach, suunto-fit-analytics)까지 20개 핵심 프로젝트를 통합 관리해요.",
    githubUrl: "https://github.com/schuna",
    pagesUrl: "https://schuna.github.io/",
    lastInspected: "2027-01-01",
    localRuleNote: "로컬 개발 환경 규칙: Node.js v14.15.1 호환 유지 · 5173 포트 충돌 회피 (대체 포트: 5188 / 3200 / 8080 / 8000)"
  },

  liveWebApps: [
    {
      id: "yumtrack",
      repoName: "yumtrack",
      name: "YumTrack (식단 관리 인포그래픽 대시보드)",
      subtitle: "Google Sheets Apps Script 연동 · 칼로리·단백질 듀얼 링 게이지 · 주간 리포트 · 테이크아웃 추천",
      badge: "식단 인포그래픽",
      tech: "React 19 · TypeScript · Tailwind v4 · Recharts · Apps Script",
      url: "https://schuna.github.io/yumtrack/",
      repoUrl: "https://github.com/schuna/yumtrack",
      description: "비공개 Google Sheets의 식단 관리 데이터를 Apps Script 웹 앱으로 실시간 조회해 일간 칼로리·단백질 듀얼 링, 주간 리포트, 테이크아웃 추천을 보여주는 정적 대시보드예요.",
      keyPoints: [
        "일간 인포그래픽: 칼로리·단백질 듀얼 링 게이지, 탄·단·지(CPF) 칼로리 비율, 끼니별 에너지 플로우 및 식사 타임라인",
        "주간 리포트: 월~일 / 최근 7일 전환, 전주 대비(WoW) 증감, 주간 밸런스 등급(A+~C), 7일 기록 스트립 및 자동 코칭 인사이트",
        "프라이버시 설계 & 테이크아웃 추천: 데모 데이터만 공개 저장소에 두고 본인 배포 ID는 브라우저 localStorage에만 저장"
      ],
      accent: "emerald"
    },
    {
      id: "english-studio",
      repoName: "EnglishStudio",
      name: "EnglishStudio (미디어 & 비즈니스·실전 영어 스튜디오)",
      subtitle: "장문 독해 모드(Passages 시트) · Google Sheets 연동 · 플래시카드 홈 · AI 음성 스피킹(STT)",
      badge: "실전 영어 · 장문 독해",
      tech: "HTML5 · Google Apps Script · OKLCH Theme · Web Speech API (STT/TTS)",
      url: "https://schuna.github.io/EnglishStudio/",
      repoUrl: "https://github.com/schuna/EnglishStudio",
      description: "Google Sheets Apps Script(apps-script/Code.gs) 기반으로 Sentences·Passages 탭을 연동해 3D 플래시카드 홈, 타이핑 Diff, 음성 스피킹(STT), 장문 독해를 모두 지원하는 어학 스튜디오예요.",
      keyPoints: [
        "2026-12-12 업데이트: 장문 독해 모드, Passages 시트 연동, 4단계 Google Sheets 등록 가이드를 정식 배포",
        "3D 회전 플래시카드 기본 홈 화면, 원어민 TTS 속도 조절(0.8x~1.2x), 셔플, 북마크 및 라이트/다크 테마 지원",
        "단어별 Diff 비교 유연 채점 타이핑 연습과 Web Speech API 마이크 실시간 발음 정확도(STT) 채점"
      ],
      accent: "indigo"
    },
    {
      id: "swords-man",
      repoName: "SwordsMan",
      name: "SwordsMan (청운강호전 웹/모바일 RPG)",
      subtitle: "12챕터 장편 서사 · 세로/가로 풀 뷰포트 오토핏 · 프로시저럴 2D 도트 무협 RPG",
      badge: "무협 액션 RPG",
      tech: "TypeScript · HTML5 2D Canvas · Web Audio Synth · PWA",
      url: "https://schuna.github.io/SwordsMan/",
      repoUrl: "https://github.com/schuna/SwordsMan",
      description: "외부 이미지나 음원 파일 없이 100% 자체 생성 2D 도트 그래픽과 Web Audio 5음계 신스로 작동하는 1993년 감성 쿼터뷰 무협 액션 RPG예요.",
      keyPoints: [
        "스마트폰 세로(Portrait)·가로(Landscape) 모든 화면에서 캔버스 뷰포트 자동 맞춤(Auto-fit) 완성",
        "창작 오리지널 12챕터 시나리오, 4종 멀티 엔딩, 저스트 패링(Q)·경공(X)·5대 무공(1~5) 액션 전투",
        "TileAtlas 오프스크린 베이킹 60fps 최적화 및 모바일 터치 D-Pad·오프라인 PWA 지원"
      ],
      accent: "indigo"
    },
    {
      id: "workout-coach",
      repoName: "workout_coach",
      name: "Workout Coach",
      subtitle: "4탭 UI 단순화 · 인바디(신체 측정 기록) 양방향 연동 · AI 주간 추천 루틴 · PWA",
      badge: "피트니스 PWA",
      tech: "HTML5 · Vanilla JS · PWA · Google Sheets Apps Script",
      url: "https://schuna.github.io/workout_coach/",
      repoUrl: "https://github.com/schuna/workout_coach",
      description: "체육관 현장에서 스마트폰으로 바로 쓰는 웨이트·유산소·인바디 통합 트레이닝 PWA예요. 4탭 단순화 UI와 Google Sheets 인바디·주간 추천 루틴 양방향 연동을 지원해요.",
      keyPoints: [
        "2026-12-28 업데이트: 4탭(추천·운동·통계·설정) 단순화 및 Google Sheets 신체 측정 기록(인바디) 양방향 연동·SVG 추이 차트 추가",
        "AI 주간 추천 루틴 연동(다중 주차·요일 필터·일괄 담기·완료 배지), 2~3종목 슈퍼세트 및 유산소/러닝머신 트래킹",
        "절대시간 휴식 카운트다운 타이머, 화면 꺼짐 방지(Wake Lock), 최근 10주 잔디 히트맵 및 오프라인 캐싱"
      ],
      accent: "rose"
    },
    {
      id: "regex-learn",
      repoName: "RegexLearn",
      name: "RegexLearn (PyRegex v2.0)",
      subtitle: "Python 정규표현식 시각적 디버거 & 실습",
      badge: "정규식 트레이서",
      tech: "React 18 · Vite · AST Step Tracer",
      url: "https://schuna.github.io/RegexLearn/",
      repoUrl: "https://github.com/schuna/RegexLearn",
      description: "복잡한 Python(re 모듈) 정규표현식이 텍스트를 어떻게 탐색하고 백트래킹하는지 눈으로 보면서 익히는 인터랙티브 학습 웹앱이에요.",
      keyPoints: [
        "Step-by-Step 매칭 트레이서: 정규식 포인터와 커서 이동을 스텝별 애니메이션으로 재생",
        "Goal Diff 뷰어: 목표 매칭 영역과 내 패턴의 과다·누락 매칭을 색상으로 즉시 진단",
        "기초부터 전후방 탐색까지 5단계 스테이지 월드맵 & 실무 로그·마스킹 프리셋"
      ],
      accent: "emerald"
    },
    {
      id: "docker-learn",
      repoName: "DockerLearn",
      name: "DockerLearn (Virtual Docker v3.0)",
      subtitle: "인메모리 가상 도커 & 토폴로지 시각화 실습",
      badge: "가상 도커 엔진",
      tech: "React · TypeScript · React Flow",
      url: "https://schuna.github.io/DockerLearn/",
      repoUrl: "https://github.com/schuna/DockerLearn",
      description: "Docker 설치나 서버 없이 브라우저 메모리 상에서 docker 명령어와 Compose를 실행하고 컨테이너·볼륨·네트워크 연결 구조를 실시간 그래프로 실습해요.",
      keyPoints: [
        "100% 인메모리 가상 도커 엔진 & 최대 20단계 상태 타임머신(Undo / Redo)",
        "React Flow 캔버스: 컨테이너 기동·포트 바인딩·볼륨 트래픽 파티클 실시간 렌더링",
        "가상 터미널 + Dockerfile/Compose 에디터 + 초보·중급·고급 9개 미션 자동 채점"
      ],
      accent: "sky"
    },
    {
      id: "dfe-learn",
      repoName: "DfeLearn",
      name: "DfeLearn (DDR5 DFE v2.1)",
      subtitle: "JEDEC DDR5 고속 신호 무결성 시뮬레이터",
      badge: "DDR5 신호 무결성",
      tech: "TypeScript · HTML5 Canvas · JEDEC DB",
      url: "https://schuna.github.io/DfeLearn/",
      repoUrl: "https://github.com/schuna/DfeLearn",
      description: "6.4Gbps+ 고속 DDR5 메모리 채널의 신호 왜곡(ISI)을 보정하는 Decision Feedback Equalizer(DFE) 회로와 아이 다이어그램을 시뮬레이션해요.",
      keyPoints: [
        "채널 손실 슬라이더 및 CTLE(노이즈 증폭) vs DFE(순수 ISI 차감) 파형 A/B 비교",
        "4-Tap DFE 계수 조절, 슬라이서 연산 추적기 및 1/2/4-way 위상 구조 비교",
        "JEDEC MR111~MR255 레지스터 제어 콘솔 & 실시간 2D Eye Shmoo 마진 플롯"
      ],
      accent: "amber"
    },
    {
      id: "semi-learn",
      repoName: "SemiLearn",
      name: "SemiLearn (반도체 실험실)",
      subtitle: "반도체 소자 이론 · 원문/번역 리더 · Canvas 랩",
      badge: "반도체 물리·회로",
      tech: "Vanilla JS · Canvas · KaTeX",
      url: "https://schuna.github.io/SemiLearn/",
      repoUrl: "https://github.com/schuna/SemiLearn",
      description: "Lessons In Electric Circuits Vol. III 교재를 기반으로 반도체 소자 핵심 요약, 영어 원문·한국어 문단 병렬 번역, 인터랙티브 회로 실험실을 제공해요.",
      keyPoints: [
        "Ch 1~3 인터랙티브 랩: 증폭기 클리핑/dB 계산, 에너지 밴드갭 & P-N 접합, 브리지 정류기",
        "교재 영어 원문과 한국어 번역 문단 1:1 병렬 읽기 탭 및 전문 기술 보충 해설",
        "KaTeX 수식 실시간 렌더링 및 모바일/데스크톱 반응형 다크 모드 지원"
      ],
      accent: "violet"
    }
  ],

  categories: [
    {
      id: "all",
      name: "전체 프로젝트",
      shortName: "전체",
      icon: "layers",
      color: "indigo",
      description: "20개 핵심 레포지터리 전체 현황과 할 일 요약"
    },
    {
      id: "ai-workflow",
      name: "AI 에이전트 · MCP & 자동화",
      shortName: "AI · MCP · 자동화",
      icon: "cpu",
      color: "violet",
      description: "코드 그래프 MCP(sqlite_code_graph_poc), 폐쇄망 Go 시스템 모니터(sysmon-mcp), Windows 최적화(MaxStudio), 저장소 감사(GitManager), 멀티 에이전트 관제(Squadron, CodexWorkFlow, ClaudeLearn, GoogleDriveManager)",
      synergy: "SQLite FTS5 코드 그래프(sqlite_code_graph_poc)와 Go 단일 바이너리 모니터링(sysmon-mcp) MCP 서버를 구축하고, 멀티 에이전트 거버넌스(Squadron·CodexWorkFlow·ClaudeLearn), 저장소 감사(GitManager), PC/클라우드 자동화(MaxStudio·GoogleDriveManager)까지 연결해요."
    },
    {
      id: "game-engine",
      name: "2D/3D 게임 & 시뮬레이션 엔진",
      shortName: "게임 · 시뮬 엔진",
      icon: "gamepad",
      color: "indigo",
      description: "2D 쿼터뷰 무협 RPG(SwordsMan, CrimsonCore), Three.js 3D 도시 빌더(opencity-3d), Phase 0~1-C 수직 슬라이스를 통과한 사이버펑크 시뮬레이션(OpenSynd)",
      synergy: "결정론적 시뮬레이션 코어와 렌더링/UI 분리 원칙을 바탕으로 2D 무협 RPG(SwordsMan·CrimsonCore), Three.js 3D 도시건설(opencity-3d), 36k-tick 수직 슬라이스와 Unity 6 URP 36×36 렌더러를 완비한 OpenSynd까지 확장하고 있어요."
    },
    {
      id: "sw-learning",
      name: "SW · 인프라 & 어학 인터랙티브 학습",
      shortName: "SW · 어학 학습",
      icon: "terminal",
      color: "emerald",
      description: "Google Sheets 연동·장문 독해 모드를 지원하는 영어 스튜디오(EnglishStudio), 정규식 디버거(RegexLearn), 가상 도커(DockerLearn)",
      synergy: "Passages 시트 장문 독해와 STT/TTS를 결합한 영어 스튜디오(EnglishStudio), AST 트레이서(RegexLearn), 인메모리 가상 도커 엔진(DockerLearn) 모두 클라이언트 웹앱으로 즉시 실습할 수 있어요."
    },
    {
      id: "semiconductor",
      name: "반도체 & 고속 I/O 시뮬레이션",
      shortName: "반도체 · 하드웨어",
      icon: "zap",
      color: "amber",
      description: "기초 반도체 물성·소자 원문/번역 실험실(SemiLearn) 및 JEDEC JESD79-5 규격 DDR5 DFE 신호 무결성 시뮬레이터(DfeLearn)",
      synergy: "SemiLearn에서 P-N 접합·트랜지스터·연산증폭기 기초 물리를 다지고, DfeLearn에서 6.4Gbps+ 고속 메모리 채널의 ISI 왜곡 보정 및 2D Shmoo 마진 분석으로 심화 연결돼요."
    },
    {
      id: "fitness-analytics",
      name: "피트니스 · 식단 & 스포츠 데이터",
      shortName: "피트니스 · 식단",
      icon: "activity",
      color: "rose",
      description: "식단 인포그래픽 대시보드(yumtrack), 인바디 연동 모바일 코치(workout_coach), 레이스 예측·SNS 카드 생성기를 탑재한 Suunto 대시보드(suunto-fit-analytics)",
      synergy: "yumtrack의 일간/주간 식단·칼로리·단백질 데이터, workout_coach의 웨이트·유산소·인바디(신체 측정 기록), suunto-fit-analytics의 심박·회복·Jack Daniels 훈련 페이스를 하나로 잇는 개인 건강 파이프라인이에요."
    }
  ],

  ecosystemFlows: [
    {
      track: "AI Governance, MCP & Automation",
      badge: "AI · MCP · 환경 자동화",
      color: "violet",
      nodes: ["sqlite_code_graph_poc", "sysmon-mcp", "MaxStudio", "GitManager", "ClaudeLearn", "CodexWorkFlow", "Squadron", "GoogleDriveManager"],
      summary: "저토큰 코드 그래프 MCP(sqlite_code_graph_poc)와 Go 폐쇄망 모니터 MCP(sysmon-mcp), 멀티 에이전트 거버넌스(Squadron·CodexWorkFlow·ClaudeLearn), 저장소·클라우드·PC 환경 자동화(GitManager·GoogleDriveManager·MaxStudio)로 이어져요."
    },
    {
      track: "2D/3D Game Engines & Interactive Simulators",
      badge: "게임 엔진 & 웹 시뮬레이터 9종",
      color: "amber",
      nodes: ["OpenSynd", "opencity-3d", "SwordsMan", "CrimsonCore", "EnglishStudio", "RegexLearn", "DockerLearn", "SemiLearn", "DfeLearn"],
      summary: "Phase 1-C 수직 슬라이스를 통과한 OpenSynd, 모노레일·주야간을 지원하는 opencity-3d, 2D 무협 RPG(SwordsMan·CrimsonCore)와 장문 독해 모드를 추가한 EnglishStudio 등 5종의 학습 웹앱이 연결돼요."
    },
    {
      track: "Quantified-Self Fitness & Nutrition Track",
      badge: "피트니스 · 식단 · 웨어러블 파이프라인",
      color: "rose",
      nodes: ["yumtrack", "workout_coach", "suunto-fit-analytics"],
      summary: "식단 인포그래픽 대시보드(yumtrack), 4탭 UI·인바디·AI 주간 추천 루틴을 지원하는 PWA 코치(workout_coach), 레이스 예측·1080×1350 SNS 카드를 생성하는 Suunto 분석 대시보드가 3축으로 맞물려요."
    }
  ],

  repositories: [
    {
      id: "yumtrack",
      name: "yumtrack",
      title: "YumTrack (식단 관리 인포그래픽 대시보드)",
      subtitle: "Google Sheets Apps Script 실시간 조회 · 칼로리/단백질 듀얼 링 · 주간 리포트 · 테이크아웃 추천",
      category: "fitness-analytics",
      categoryLabel: "피트니스 · 식단",
      visibility: "public",
      language: "TypeScript",
      techStack: ["React 19", "TypeScript 5.8", "Vite 6", "Tailwind CSS v4", "Recharts", "Vitest", "Google Apps Script"],
      repoUrl: "https://github.com/schuna/yumtrack",
      liveUrl: "https://schuna.github.io/yumtrack/",
      liveStatus: "live",
      deployType: "static-webapp",
      statusBadge: "v1.0 프로덕션 배포 중 (Live)",
      statusLevel: "completed",
      progress: 96,
      lastUpdated: "2027-01-01",
      summary: "비공개 Google Sheets(식단 관리)의 데이터를 Google Apps Script 웹 앱으로 실시간 조회해 GitHub Pages에서 인포그래픽 형태로 시각화하는 정적 대시보드예요. 공개 저장소에는 가상 데모 데이터만 담아 프라이버시를 지켜요.",
      highlights: [
        "일간 인포그래픽: 칼로리·단백질 듀얼 링 게이지, 탄·단·지(CPF) 칼로리 비율 비교, 잔여 예산 코칭, 끼니별 에너지 플로우 및 식사 타임라인",
        "주간 리포트: 월~일 / 최근 7일 전환, 전주 대비(WoW) 증감, 주간 밸런스 등급(A+/A/B/C), 7일 기록 스트립 및 자동 코칭 인사이트",
        "테이크아웃 추천: 잔여 칼로리 이내 자동 필터, 단백질 밀도·고단백·저칼로리 정렬, 카테고리 필터 및 추가 시뮬레이션 트레이",
        "프라이버시 보안 설계: 개인 배포 ID(AKfycb...)를 브라우저 localStorage에만 저장하고 선택 보안 토큰(API_TOKEN) 및 #key= 원클릭 북마크 지원"
      ],
      relationNote: "workout_coach(웨이트·유산소·인바디) 및 suunto-fit-analytics(심박·회복·훈련 부하)와 함께 개인 건강 데이터 3축을 완성해요.",
      todos: [
        { id: "yt-1", text: "workout_coach 인바디 체중·기초대사량 변화와 주간 평균 섭취 칼로리 연계 목표선 검토", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\yumtrack",
        port: "Live / 5188",
        command: "cd C:\\Gemini\\yumtrack\nnpm test\nnpm run dev",
        note: "온라인 배포본 즉시 사용 가능: https://schuna.github.io/yumtrack/ (로컬: 5188 포트)"
      }
    },
    {
      id: "git-manager",
      name: "GitManager",
      title: "GitManager (AI GitHub 레포지터리 감사·통폐합 대시보드)",
      subtitle: "경량 GitHub API 스캔 · 3중 하이브리드 AI 브릿지 · Clean-Slate 통합 · git bundle 무결성 잠금 대시보드",
      category: "ai-workflow",
      categoryLabel: "AI · MCP · 자동화",
      visibility: "private",
      language: "Python",
      techStack: ["Python 3.10+", "FastAPI", "GitHub REST API / gh CLI", "Hybrid AI Bridge", "git bundle verify"],
      repoUrl: "https://github.com/schuna/GitManager",
      liveUrl: null,
      deployType: "local-server",
      statusBadge: "2027-01-01 전체 저장소 재스캔 & 동기화 완료",
      statusLevel: "completed",
      progress: 97,
      lastUpdated: "2027-01-01",
      summary: "파편화된 GitHub 원격 저장소를 경량 API 스캔으로 감사해 통합·유지·아카이브·삭제로 분류하고, 3단계 안전 백업과 git bundle verify 무결성 잠금으로 안전하게 정리하는 Python FastAPI 기반 로컬 웹 대시보드예요.",
      highlights: [
        "2027-01-01 재스캔 완료(066cd9b): 신규 저장소(yumtrack, MaxStudio, sqlite_code_graph_poc, sysmon-mcp) 포함 전체 GitHub 저장소 감사 번들 최신화",
        "1차 경량 스캐너(core/github_scanner.py): 전체 Clone 없이 REST API와 gh CLI로 메타데이터·언어 비율·파일 트리·엔트리포인트 수집",
        "하이브리드 AI 브릿지(core/ai_bridge.py): Google AI Studio API 자동 호출, Antigravity IDE 파일 브릿지, 클립보드 3가지 연동 모드 지원",
        "3단계 안전 백업 & 무결성 잠금(core/backup_manager.py): .bundle + .zip 백업 생성 및 git bundle verify 검증 통과 시에만 원격 변경 잠금 해제"
      ],
      relationNote: "schuna 계정의 모든 원격 저장소를 주기적으로 스캔·감사하고 백업 무결성을 관리하는 포트폴리오 메타 거버넌스 도구예요.",
      todos: [
        { id: "gm-1", text: "신규 레포지터리 추가 시 정기 감사 스케줄 및 아카이브 분류 기준 자동 점검", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\GitManager",
        port: "8000",
        command: "cd C:\\Gemini\\GitManager\npython main.py",
        note: "FastAPI 로컬 웹 대시보드 · http://127.0.0.1:8000 접속"
      }
    },
    {
      id: "max-studio",
      name: "MaxStudio",
      title: "MaxStudio (Windows 10 Pro 경량 최적화 & 프로세스 가드)",
      subtitle: "MacBookPro11,1 · Samsung 500R5L 최적화 스크립트 · fnm/uv/Go 툴체인 · CLI 프로세스 가드 리포터",
      category: "ai-workflow",
      categoryLabel: "AI · MCP · 자동화",
      visibility: "private",
      language: "PowerShell",
      techStack: ["PowerShell", "winget", "fnm (Node 22/14)", "uv (Python 3.10)", "Go Toolchain", "HTML/JSON Reports"],
      repoUrl: "https://github.com/schuna/MaxStudio",
      liveUrl: null,
      deployType: "local-app",
      statusBadge: "프로세스 가드 리포터 & 기종별 스크립트 완료",
      statusLevel: "completed",
      progress: 95,
      lastUpdated: "2026-12-26",
      summary: "저사양 Windows 10 Pro 노트북(MacBookPro11,1 BootCamp 및 Samsung 500R5L)을 경량 개발 환경으로 최적화하고, 레거시 도구·과부하 서비스를 정리하며 상시 프로세스를 감시·리포팅하는 PowerShell 자동화 모음이에요.",
      highlights: [
        "2026-12-26 업데이트(5e7a1f5): 규칙 기반 CLI 프로세스 가드(scripts/05-process-guard.ps1, process-rules.json) 및 HTML/JSON 최적화 리포트 추가",
        "기종별 맞춤 최적화: MacBookPro11,1(macOS 83.82GB APFS 파티션 보존) 및 Samsung 500R5L 전용 정리·서비스 토글 스크립트 제공",
        "현대적 경량 개발 툴체인: fnm(Node 22 LTS 기본 + 14.15.1 병행), uv(Python 3.10), Go 툴체인 자동 구성 및 stale PATH 정리",
        "안전 백업·유지보수: PATH/Run 레지스트리 자동 백업 및 월간 점검용 04-maintenance.ps1(-CheckOnly) 지원"
      ],
      relationNote: "로컬 개발 머신의 Node/Python/Go 툴체인과 리소스 여유를 안정적으로 유지해 모든 프로젝트 빌드 환경을 뒷받침해요.",
      todos: [
        { id: "ms-1", text: "로컬 미추적 스크립트 scripts/05-admin-upgrade-and-clean.ps1 검토 후 커밋 또는 정리 여부 결정", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\MaxStudio",
        port: "PowerShell CLI",
        command: "cd C:\\Gemini\\MaxStudio\npowershell -ExecutionPolicy Bypass -File .\\scripts\\04-maintenance.ps1 -CheckOnly",
        note: "관리자 작업 스크립트는 실행 전 관리자 PowerShell 확인 필요"
      }
    },
    {
      id: "sqlite-code-graph-poc",
      name: "sqlite_code_graph_poc",
      title: "SQLite Code Graph PoC (저토큰 코드 그래프 MCP)",
      subtitle: "SQLite FTS5 · Python AST + tree-sitter(TS/JS/C#/Go) · Gemini PR 리뷰 정제 · 멀티 프로젝트 FastMCP 서버",
      category: "ai-workflow",
      categoryLabel: "AI · MCP · 자동화",
      visibility: "private",
      language: "Python",
      techStack: ["Python 3.10+", "SQLite (FTS5)", "tree-sitter", "FastMCP", "Gemini Structured Outputs", "GitHub Actions"],
      repoUrl: "https://github.com/schuna/sqlite_code_graph_poc",
      liveUrl: null,
      deployType: "local-server",
      statusBadge: "TS/JS/C#/Go 어댑터 & 포트폴리오 롤아웃 완료",
      statusLevel: "completed",
      progress: 96,
      lastUpdated: "2026-12-25",
      summary: "별도 DB 서버 없이 SQLite(FTS5)와 Python AST, 선택적 tree-sitter 파서로 코드 심볼 그래프와 PR 리뷰 규칙을 저장해 AI 에이전트가 최소 토큰으로 탐색·수정·리뷰할 수 있게 해주는 멀티 프로젝트 FastMCP 서버예요.",
      highlights: [
        "멀티 언어가동: Python 기본 AST 인덱싱 + 선택적 tree-sitter 어댑터로 TypeScript/JS/TSX/JSX(ts_js_parser.py) 및 C#/Go(cs_go_parser.py) 지원",
        "Gemini PR 리뷰 정제(sync_github_reviews.py): GitHub PR 인라인 코멘트를 gemini-3.5-flash-lite Structured Outputs로 재사용 규칙화",
        "FastMCP 5종 툴 제공: index_project, search_symbols, get_impact_subgraph, get_review_rules, read_code_slice_tool로 서버 1개 멀티 프로젝트 전환",
        "C:\\Gemini 21/23 저장소 일괄 적용 완료 및 5종의 마일스톤 HTML 시각화 보고서(docs/) 수록"
      ],
      relationNote: "현재 워크스페이스 전반에 생성된 code_graph.db 인덱스를 구동하며, AI 에이전트의 컨텍스트 토큰 효율을 극대화하는 핵심 인프라예요.",
      todos: [
        { id: "cg-1", text: "신규 추가 저장소(yumtrack, MaxStudio 등) code_graph.db 증분 인덱싱 및 리뷰 규칙 적재 확대", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\sqlite_code_graph_poc",
        port: "MCP (stdio)",
        command: "cd C:\\Gemini\\sqlite_code_graph_poc\npython indexer.py --repo . --db code_graph.db\npython mcp_server.py",
        note: "Python은 외부 패키지 없이 인덱싱 가능 · MCP 서버 실행 시 pip install -e \".[mcp]\""
      }
    },
    {
      id: "sysmon-mcp",
      name: "sysmon-mcp",
      title: "sysmon-mcp (v0.2.0 폐쇄망 시스템 모니터링 MCP)",
      subtitle: "Go 표준 라이브러리 단일 정적 바이너리 · Streamable HTTP TLS/Bearer · 2단계 승인 액션 · CycloneDX SBOM",
      category: "ai-workflow",
      categoryLabel: "AI · MCP · 자동화",
      visibility: "private",
      language: "Go",
      techStack: ["Go (Stdlib Only)", "CGO_ENABLED=0", "Streamable HTTP", "Windows SCM / systemd", "JSONL Audit Log", "CycloneDX 1.5 SBOM"],
      repoUrl: "https://github.com/schuna/sysmon-mcp",
      liveUrl: null,
      deployType: "local-server",
      statusBadge: "v0.2.0 보안 하드닝 & 오프라인 번들 완료",
      statusLevel: "completed",
      progress: 98,
      lastUpdated: "2026-12-25",
      summary: "폐쇄망 Windows/Linux 환경을 위해 외부 의존성 0개 Go 표준 라이브러리만으로 만든 단일 정적 바이너리 시스템 모니터링 MCP 서버예요. 오프라인 크로스 컴파일과 엔터프라이즈 보안 격리에 최적화돼 있어요.",
      highlights: [
        "읽기 전용 모니터링 코어 7+1종: CPU(코어별/링버퍼), 메모리(cgroup v2), 디스크, 64비트 네트워크 델타, 프로세스(StartKey 재사용 방지), 임계치 알림, 배터리",
        "Phase 4 보안 하드닝: Streamable HTTP(POST /mcp, TLS + Bearer 강제, DNS Rebinding 차단), 2단계 승인 기반 액션(TTL 180초 1회용 토큰, TOCTOU 검증)",
        "완전한 JSONL 감사 로그 & OS 서비스 모드: 자동 회전·민감정보 마스킹([REDACTED]), Windows SCM 순수 Go 핸들러 및 Linux systemd 지원",
        "오프라인 반입 번들(dist/): win/linux(amd64/arm64) 정적 바이너리 3종, SHA256SUMS.txt, CycloneDX 1.5 SBOM 및 보안 심의 문서 완비"
      ],
      relationNote: "로컬 에이전트가 호스트 CPU·메모리·디스크·프로세스 상태를 안전하게 점검할 때 사용하는 핵심 시스템 관측 MCP 서버예요.",
      todos: [
        { id: "smcp-1", text: "사내 폐쇄망 반입 환경에서 코드 서명 인증서 적용 빌드 및 Windows SCM 실서비스 등록 점검", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\sysmon-mcp",
        port: "MCP / 8443",
        command: "cd C:\\Gemini\\sysmon-mcp\ngo test -v ./...\n.\\scripts\\build-offline.ps1",
        note: "외부 의존성 0개 Go 표준 라이브러리 · 기본 stdio 및 루프백 HTTP 8443"
      }
    },
    {
      id: "english-studio",
      name: "EnglishStudio",
      title: "EnglishStudio (미디어 & 비즈니스·실전 영어 스튜디오)",
      subtitle: "장문 독해 모드(Passages 시트) · Google Sheets 연동 · 3D 플래시카드 홈 · AI 음성 스피킹(STT)",
      category: "sw-learning",
      categoryLabel: "SW · 어학 학습",
      visibility: "public",
      language: "HTML",
      techStack: ["HTML5 / JS", "Google Apps Script", "OKLCH Adaptive Theme", "Web Speech API (STT/TTS)", "Long-Passage Reader"],
      repoUrl: "https://github.com/schuna/EnglishStudio",
      liveUrl: "https://schuna.github.io/EnglishStudio/",
      liveStatus: "live",
      deployType: "static-webapp",
      statusBadge: "장문 독해 모드 & Passages 시트 연동 · Live",
      statusLevel: "completed",
      progress: 99,
      lastUpdated: "2026-12-12",
      summary: "Google Sheets Apps Script(apps-script/Code.gs) 기반으로 문장(Sentences)과 장문(Passages) 탭을 연동해 3D 플래시카드 홈, 타이핑 Diff, 음성 스피킹(STT), 장문 독해 모드를 제공하는 어학 스튜디오예요.",
      highlights: [
        "2026-12-12 업데이트(ef097b3): 장문 독해 모드 신설, Passages 시트 API 지원, 4단계 Google Sheets 등록 가이드 및 예시 복사 기능 정식 배포",
        "Google Sheets Apps Script(Sentences·Passages 탭 GET/POST 및 API_TOKEN 선택 보호)와 시트 연결 설정 메뉴 지원",
        "기본 홈 화면을 3D 회전 플래시카드 뷰로 구성하고 원어민 발음 재생(TTS 0.8x~1.2x), 셔플, 북마크, 라이트/다크 테마 제공",
        "유연 채점 타이핑 & 음성 스피킹 뷰: 단어 단위 Diff 비교, 핵심 어휘 힌트, Web Speech API 마이크 발음 정확도(STT) 점수 산출"
      ],
      relationNote: "RegexLearn·DockerLearn과 함께 별도 서버 운영 부담 없이 브라우저와 개인 Google Sheets만으로 완결된 학습 경험을 제공해요.",
      todos: [
        { id: "en-2", text: "북마크 및 오답 문장만 모아 푸는 집중 복습 필터 고도화 검토", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\EnglishStudio",
        port: "Live / 8082",
        command: "cd C:\\Gemini\\EnglishStudio\npython -m http.server 8082",
        note: "온라인 배포본 즉시 사용 가능: https://schuna.github.io/EnglishStudio/"
      }
    },
    {
      id: "open-synd",
      name: "OpenSynd",
      title: "OpenSynd (Project Syndicate-Tycoon)",
      subtitle: "Phase 0~1-C 완료 · 36k-tick 수직 슬라이스 · Unity 6000.6 URP 36×36 렌더러 · 결정론적 C# 코어",
      category: "game-engine",
      categoryLabel: "게임 · 시뮬 엔진",
      visibility: "private",
      language: "C# / Unity 6",
      techStack: ["OpenSynd.Core (.NET Standard 2.1)", "Unity 6000.6 URP", "36k-tick Vertical Slice", "4-Agent Squad Combat", "MessagePack AOT"],
      repoUrl: "https://github.com/schuna/OpenSynd",
      liveUrl: null,
      deployType: "local-app",
      statusBadge: "Phase 0~1-C 완료 · 36k-tick 수직 슬라이스 통과",
      statusLevel: "active",
      progress: 75,
      lastUpdated: "2026-11-29",
      summary: "물류망 독점을 통한 거시적 도시 지배력(OpenTTD)과 4인 사이보그 요원 분대 전술(Syndicate)을 단일 양방향 루프로 결합한 클린룸 게임 프로젝트예요. Phase 0 기반 검증부터 Phase 1-C 36,000-tick 수직 슬라이스 게이트 및 Unity 6 URP 36×36 렌더러까지 구현을 마쳤어요.",
      highlights: [
        "Phase 0 완료(8ef1c18, b39c284): OpenSynd.Core 순수 C# 결정론적 코어, JSON 스키마·Data Pack v0.1 검증기, Unity 6000.6 URP 컷아웃 셰이더 씬 구축",
        "Phase 1-A 완료(1f6699f): 시드 기반 36×36 이중 해상도 월드 생성(Worldgen), 방향성 도로망, 정류장 베이(Station Bays) 및 교차로 예약 시스템 구현",
        "Phase 1-B 완료(bb16082): 4인 요원 분대 전술 전투, 방향성 엄폐(Directional Cover), 해킹 채널링, 반경 14m EMP 및 전술 수송차(APC) 승하차 구현",
        "Phase 1-C 완료(accff95): 36,000-tick 장기 무결성 수직 슬라이스 게이트 통과, DualGridWorldRenderer 36×36 렌더러 및 인게임 디버그 콘솔 완비"
      ],
      relationNote: "opencity-3d의 헤드리스 도시·물류 시뮬레이션 설계를 사이버펑크 기업 전쟁 및 실시간 분대 전술의 상용 엔진(Unity 6)으로 확장한 프로젝트예요.",
      todos: [
        { id: "os-1", text: "Phase 2: 3단계 자원 생산·소비 체인, Active Tactical Bubble 승격·강등 및 적대적 인수(51% 지분 + HQ 해킹) 경제 루프 구현", priority: "high", done: false },
        { id: "os-2", text: "Phase 2: Dual-Mode HUD, 공급망·평판 데이터 오버레이 렌즈 및 ko/en 현지화 String Key 탑재", priority: "medium", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\OpenSynd",
        port: ".NET / Unity 6",
        command: "cd C:\\Gemini\\OpenSynd\ndotnet test OpenSynd.sln\ndotnet run --project src/OpenSynd.Headless",
        note: "C:\\Gemini\\OpenSynd 로컬 Pull 완료 · Headless 36k-tick 검증 및 Unity 6 URP 프로젝트 수록"
      }
    },
    {
      id: "opencity-3d",
      name: "opencity-3d",
      title: "OpenCity 3D (3D 로우폴리 도시건설 시뮬레이터)",
      subtitle: "모노레일·교량·랜드마크·주야간 사이클·멀티슬롯 세이브를 갖춘 TypeScript + Three.js 3D 시티빌더",
      category: "game-engine",
      categoryLabel: "게임 · 시뮬 엔진",
      visibility: "private",
      language: "TypeScript",
      techStack: ["TypeScript", "Three.js 0.152", "Vite 2.9", "Headless Sim Core", "Web Audio BGM/SFX", "MIT License"],
      repoUrl: "https://github.com/schuna/opencity-3d",
      liveUrl: null,
      deployType: "local-server",
      statusBadge: "모노레일·랜드마크·주야간·멀티세이브 확장 완료",
      statusLevel: "completed",
      progress: 96,
      lastUpdated: "2026-11-21",
      summary: "OpenTTD에서 영감을 받아 순수 TypeScript 헤드리스 시뮬레이션 코어(src/sim/)와 Three.js 인스턴싱 3D 로우폴리 렌더러(src/render/), 한국어 웹 HUD(src/ui/)를 분리해 구축한 3D 도시건설 시뮬레이터예요.",
      highlights: [
        "2026-11-21 대규모 확장(122e8dd): 교량 건설, 모노레일·대중교통 노선, 발전소 유형 다변화, 공공 서비스(소방/경찰), 랜드마크, 주야간 조명 사이클 및 사운드 효과 추가",
        "세이브·편의성 고도화(04c697e): 렌더러/시뮬레이션 동기화 수정, 멀티 슬롯 저장, 자동 저장(Auto-save), JSON 내보내기/가져오기, 도시 이름 변경 및 실행 취소(Undo) 지원",
        "헤드리스 도시 시뮬레이션: 전력망 BFS 전파, 지가·오염도 방사 계산, RCI 수요·행복도·건물 Lv.1~3 성장, 세율(5~15%) 조절 및 월간 세수 정산",
        "지도 오버레이(기본 / 지가 / 전력 / 오염) 및 Node 헤드리스 단위 테스트(npm run test:sim) 완비"
      ],
      relationNote: "로컬 C:\\Gemini\\OpenTTD 폴더와 동기화되어 있으며, 결정론적 시뮬레이션 코어 분리 설계를 OpenSynd와 공유해요.",
      todos: [
        { id: "oc-1", text: "GitHub Pages 정적 배포(relative base './') 또는 시나리오 미션 모드 추가 검토", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\OpenTTD",
        port: "5188",
        command: "cd C:\\Gemini\\OpenTTD\nnpm run test:sim\nnpm run dev",
        note: "로컬 폴더명 C:\\Gemini\\OpenTTD · http://127.0.0.1:5188 접속"
      }
    },
    {
      id: "workout-coach",
      name: "workout_coach",
      title: "Workout Coach (웨이트 · 유산소 · 인바디 어시스턴트)",
      subtitle: "4탭 UI 단순화 · 인바디(신체 측정 기록) 양방향 연동 · AI 주간 추천 루틴 · PWA",
      category: "fitness-analytics",
      categoryLabel: "피트니스 · 식단",
      visibility: "public",
      language: "HTML",
      techStack: ["HTML5 / JS", "PWA (Service Worker)", "InBody Sheet Sync", "AI Weekly Routine", "Screen Wake Lock API", "Google Apps Script"],
      repoUrl: "https://github.com/schuna/workout_coach",
      liveUrl: "https://schuna.github.io/workout_coach/",
      liveStatus: "live",
      deployType: "static-webapp",
      statusBadge: "4탭 UI & 인바디 양방향 연동 완료 (Live)",
      statusLevel: "completed",
      progress: 99,
      lastUpdated: "2026-12-28",
      summary: "스마트폰 홈 화면에 설치해 체육관 오프라인 환경에서도 바로 쓰는 웨이트·유산소·인바디 통합 트레이닝 PWA예요. 4탭 단순화 네비게이션과 Google Sheets 신체 측정 기록·AI 주간 추천 루틴 양방향 연동을 지원해요.",
      highlights: [
        "2026-12-28 업데이트(6ae99ef): 상단 네비게이션 4탭(추천·운동·통계·설정) 단순화 및 2단 세그먼트 서브탭 정리",
        "인바디 양방향 연동: Google Sheets 신체 측정 기록 탭 동기화(wt_inbody_logs 오프라인 캐시), 최신 체성분 요약 카드, 직전·베스트 증감, 순수 SVG 추이 차트",
        "AI 주간 추천 루틴(readWeeklyRoutine): 다중 주차·요일 필터, 미등록 종목 자동 등록, 오늘의 웨이트 일괄 담기 및 완료 배지 표시",
        "운동 선택 바구니(Dock) 슈퍼세트, 유산소/러닝머신, Epley 추정 1RM, 절대시간 휴식 타이머, 최근 10주 잔디 히트맵 완비"
      ],
      relationNote: "현재 https://schuna.github.io/workout_coach/ 에서 운영 중이며, yumtrack(식단) 및 suunto-fit-analytics(심박·회복)와 상호 보완돼요.",
      todos: [
        { id: "wc-1", text: "자주 묶어 하는 슈퍼세트·유산소 마무리 루틴 프리셋 저장 기능 검토", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\workout_coach",
        port: "Live / 8081",
        command: "cd C:\\Gemini\\workout_coach\npython -m http.server 8081",
        note: "온라인 배포본 즉시 사용 가능: https://schuna.github.io/workout_coach/"
      }
    },
    {
      id: "swords-man",
      name: "SwordsMan",
      title: "SwordsMan (청운강호전 · 1993 무협 액션 RPG)",
      subtitle: "창작 12챕터 시나리오 · 세로/가로 풀 뷰포트 오토핏 · 프로시저럴 2D 도트 & 5음계 신스 웹/모바일 RPG",
      category: "game-engine",
      categoryLabel: "게임 · 시뮬 엔진",
      visibility: "public",
      language: "TypeScript",
      techStack: ["TypeScript", "HTML5 2D Canvas", "TileAtlas Baking", "Web Audio Synth", "PWA (sw.js v2)", "GitHub Actions Pages"],
      repoUrl: "https://github.com/schuna/SwordsMan",
      liveUrl: "https://schuna.github.io/SwordsMan/",
      liveStatus: "live",
      deployType: "static-webapp",
      statusBadge: "모바일 세로/가로 오토핏 완료 · Live",
      statusLevel: "completed",
      progress: 99,
      lastUpdated: "2026-11-19",
      summary: "1993년 클래식 쿼터뷰 무협 액션 RPG의 감성과 12챕터 장편 서사 구조를 계승하면서, 외부 저작권 이미지·음원 없이 100% 코드로 생성되는 2D 도트 그래픽과 Web Audio 5음계 신스로 구현한 퍼블릭 웹/모바일 액션 RPG예요.",
      highlights: [
        "CSS Grid minmax(0, 1fr) 및 캔버스 리사이즈 분리로 스마트폰 세로·가로 모드 모두 빈틈없는 뷰포트 자동 맞춤 구현",
        "Phase 5 경량 모듈 아키텍처: content / systems / engine / audio / ui 분리 및 외부 에셋 의존성 0% 달성",
        "창작 오리지널 12챕터 시나리오(청운산문 → 낙양 객잔 → 태행산 → 매화장 결전) 및 4종 멀티 엔딩(em1~3, d9)",
        "3단계 공격 프레임(WINDUP/ACTIVE/RECOVER), 저스트 패링(Q), 경공 도약(X), 5대 무공(1~5) 및 https://schuna.github.io/SwordsMan/ 라이브 배포"
      ],
      relationNote: "CrimsonCore와 12챕터 시나리오·전투 코어를 상호 교차 발전시켜 완성한 공개 배포용 프로젝트예요.",
      todos: [
        { id: "sm-1", text: "클리어 후 다회차(New Game+) 무공 숙련도 인계 및 보스 타임어택 모드 검토", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\SwordsMan",
        port: "Live / 5188",
        command: "cd C:\\Gemini\\SwordsMan\nnpm run build\nnpm start",
        note: "온라인 배포본 즉시 실행 가능: https://schuna.github.io/SwordsMan/ (로컬: 5188 포트)"
      }
    },
    {
      id: "crimson-core",
      name: "CrimsonCore",
      title: "CrimsonCore (1993 Classic Isometric Engine)",
      subtitle: "12챕터 전체 시나리오 통합 · 5대 무공 · 컷신 & 멀티 엔딩 · 세이브 v3 탑재 코어 엔진",
      category: "game-engine",
      categoryLabel: "게임 · 시뮬 엔진",
      visibility: "private",
      language: "TypeScript",
      techStack: ["TypeScript", "Vite 2.9", "HTML5 Canvas", "Procedural Pixel Art", "Web Audio OPL2 Synth", "Save v3"],
      repoUrl: "https://github.com/schuna/CrimsonCore",
      liveUrl: null,
      deployType: "local-server",
      statusBadge: "12챕터·5무공·멀티엔딩·Save v3 통합 완료",
      statusLevel: "completed",
      progress: 98,
      lastUpdated: "2026-11-19",
      summary: "1993년 동방불패(소오강호) DOS판의 쿼터뷰 감성을 현대 웹 기술로 재해석한 코어 엔진 레포지터리예요. 12챕터 전체 시나리오와 5대 무공, 컷신, 멀티 엔딩, 세이브 v3가 메인 브랜치에 완전 통합되어 있어요.",
      highlights: [
        "기존 6챕터 프로토타입에서 12챕터 전체 시나리오, 5대 무공, 레터박스 컷신, 4종 멀티 엔딩 및 Save v3 통합 완료",
        "ReadOnlyUIState 스냅샷 및 CombatEvent 버스 기반의 깔끔한 로직·UI 분리 설계",
        "public/assets/ 로컬 원작 컷신(.mp4) 및 BGM 존재 시 자동 재생하고 없을 때 프로시저럴 신스로 폴백하는 하이브리드 로더",
        "SwordsMan과 양방향으로 엔진·시나리오 개선 사항을 공유하는 마스터 코어 저장소"
      ],
      relationNote: "SwordsMan 프로젝트의 전투·렌더링·사운드 합성 코어를 탄생시키고 12챕터 통합본까지 완비한 코어 엔진 저장소예요.",
      todos: [
        { id: "cc-1", text: "로컬 고화질 커스텀 컷신·음원 에셋 팩 선택적 마운트 테스트 및 디버그 치트 패널 확장 검토", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\CrimsonCore",
        port: "5188",
        command: "cd C:\\Gemini\\CrimsonCore\nnpm run dev",
        note: "main 브랜치 12챕터 통합본 · http://localhost:5188 접속"
      }
    },
    {
      id: "google-drive-manager",
      name: "GoogleDriveManager",
      title: "GoogleDriveManager (시맨틱 탐색기 & 자동 분류기)",
      subtitle: "Google Drive 5대 대분류 구조화 · 10ms 웹 탐색기 · Inbox 선택형 분류 및 영구 제외(Ignore) 관리 대시보드",
      category: "ai-workflow",
      categoryLabel: "AI · 자동화",
      visibility: "private",
      language: "Python",
      techStack: ["Python 3.10+", "FastAPI / HTTP Server", "Google Drive API v3", "MCP Server", "Semantic Rule Engine"],
      repoUrl: "https://github.com/schuna/GoogleDriveManager",
      liveUrl: null,
      deployType: "local-server",
      statusBadge: "Inbox 영구 제외 관리 탭 & API 완료",
      statusLevel: "completed",
      progress: 98,
      lastUpdated: "2026-11-19",
      summary: "Google Drive에 흩어진 파일들을 의미적 유사성 기준 5대 대분류로 구조화하고, 10ms 이내 실시간 검색, 체크박스 선택형 Inbox 자동 분류, 그리고 분류 제외(Ignore) 파일 영구 관리 기능을 제공하는 로컬 웹 대시보드예요.",
      highlights: [
        "Inbox 분류 대상에서 특정 파일을 영구 제외/무시(Ignore)하고 제외 목록 탭에서 복원·관리하는 기능 및 API 완비",
        "초고속 시맨틱 탐색기(localhost:5188): Ctrl+K 즉시 필터링, 카테고리 트리·문서 타입별 필터, 구글 웹 뷰어 원클릭 연결",
        "Inbox 스마트 자동 분류기: DDR5·반도체 등 도메인 규칙 매칭, 하위 폴더 자동 생성, 체크박스 선택형 일괄 이동 지원",
        "무삭제 안전 원칙(삭제 권한 원천 배제) 및 data/operations.jsonl 감사 로그 기반 언제든 원상 복구 가능"
      ],
      relationNote: "로컬 PC(C:\\Gemini)뿐 아니라 클라우드(Google Drive)의 연구·개발 문서 자산까지 AI 규칙 엔진으로 체계화하는 생산성 도구예요.",
      todos: [
        { id: "gd-1", text: "새로 유입되는 프로젝트 문서 키워드 패턴 모니터링 및 시맨틱 분류 룰 주기적 보강", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\GoogleDriveManager",
        port: "5188",
        command: "cd C:\\Gemini\\GoogleDriveManager\n.\\.venv\\Scripts\\python.exe -m webapp.server",
        note: "start_explorer.bat 더블클릭 실행 가능 · http://localhost:5188 접속"
      }
    },
    {
      id: "suunto-fit-analytics",
      name: "suunto-fit-analytics",
      title: "Suunto Fit Analytics & Dashboard",
      subtitle: "2,228세션 운동·수면·PMC 분석 · Jack Daniels 5대 훈련 페이스 & 레이스 예측 · SNS 인포그래픽 카드 생성기",
      category: "fitness-analytics",
      categoryLabel: "피트니스 · 데이터",
      visibility: "private",
      language: "Python",
      techStack: ["Python 3.10+", "FastAPI", "SQLite (2.8MB)", "Jack Daniels VDOT", "Pillow Infographic Card", "Chart.js / Leaflet"],
      repoUrl: "https://github.com/schuna/suunto-fit-analytics",
      liveUrl: null,
      deployType: "local-server",
      statusBadge: "레이스 예측 & SNS 인포그래픽 카드 생성 완료",
      statusLevel: "completed",
      progress: 96,
      lastUpdated: "2026-11-14",
      summary: "Suunto 스마트워치 2,228개 운동 세션과 954일 생체 데이터를 초고속 인덱싱하고, 러닝(4,808km)·웨이트(405세션)·PMC 훈련부하 분석부터 Jack Daniels 5단계 훈련 페이스와 SNS 공유용 인포그래픽 카드(1080×1350) 생성까지 제공하는 대시보드예요.",
      highlights: [
        "최신 동기화 반영(802cf08, fcff844): 월별·전체 누적 기록을 1080×1350 고해상도 PNG로 렌더링하는 SNS 스포츠 인포그래픽 카드 생성기(generate_card.py) 및 레이스 기록 예측·Jack Daniels 5대 훈련 페이스 탭 추가",
        "Pure-Python 고속 바이너리 파서(etl.py): 2,228개 운동 세션 및 954일 치 일별 생체 데이터를 2.8MB SQLite DB로 인덱싱",
        "누적 분석 하이라이트: 러닝 853세션(4,808km, 평균 페이스 6:40/km, 최고 VO2max 52.8), 웨이트 405세션(291.2시간), 더블데이 208일",
        "스포츠 과학 지표: 일별 훈련 부하(TSS) 기반 체력(CTL), 피로(ATL), 컨디션(TSB) PMC 차트 및 수면·회복 상관관계 분석"
      ],
      relationNote: "workout_coach의 세트별 중량·슈퍼세트·유산소 기록과 Suunto 워치의 심박·칼로리·수면·TSB 컨디션 지표를 연결하는 데이터 웨어하우스예요.",
      todos: [
        { id: "sf-2", text: "신규 Suunto Export 압축파일 드롭 시 변경분만 반영하는 증분 ETL(Incremental Indexing) 스크립트 고도화", priority: "medium", done: false },
        { id: "sf-3", text: "workout_coach 구글 시트 데이터와 Suunto Gym 세션을 타임스탬프로 매칭하는 통합 뷰 기획", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\suunto-fit-analytics",
        port: "8080",
        command: "cd C:\\Gemini\\suunto-fit-analytics\\dashboard\npython -m uvicorn server:app --host 127.0.0.1 --port 8080 --reload",
        note: "5173 포트 회피 준수 · http://localhost:8080 접속 (run_dashboard.bat 더블클릭 가능)"
      }
    },
    {
      id: "squadron",
      name: "Squadron",
      title: "Squadron (스쿼드론)",
      subtitle: "이종 AI 에이전트 통합 관제 · Phase 4 실시간 WebSocket 웹 대시보드 & 3계층 거버넌스 플랫폼",
      category: "ai-workflow",
      categoryLabel: "AI · 자동화",
      visibility: "private",
      language: "Python",
      techStack: ["Python 3.10+", "FastAPI + WebSocket", "Docker Sandbox", "OpenAI Codex CLI", "Google Antigravity", "Matrix ChatOps", "31/31 Tests"],
      repoUrl: "https://github.com/schuna/Squadron",
      liveUrl: null,
      deployType: "local-server",
      statusBadge: "Phase 4 웹 관제 대시보드 완료 · 31/31 통과",
      statusLevel: "completed",
      progress: 96,
      lastUpdated: "2026-10-25",
      summary: "단일 AI 벤더 종속과 자체 리뷰 편향을 극복하기 위해 OpenAI Codex CLI(TDD 자율 구현)와 Google Antigravity(심층 아키텍처 조사 & 교차 코드 리뷰)를 페어로 구성하고, 실시간 WebSocket 웹 대시보드와 예산/DLP 통제를 결합한 거버넌스 시스템이에요.",
      highlights: [
        "최신 동기화 반영(56fee53): Phase 4 웹 컨트롤 대시보드(dashboard.html) 및 실시간 WebSocket 파이프라인 스트리밍 UI 구축 완료 (단위·통합 테스트 31/31 통과)",
        "Layer 1 거버넌스: 이원화 예산 Hard-Cap 차단기(BudgetManager) 및 민감정보 자동 마스킹(DLPFilter)",
        "Layer 2 오케스트레이션: 5단계 파이프라인, 최대 2회 자율 치유(Self-Healing) 루프, Matrix 실시간 승인 봇 데몬",
        "Layer 3 샌드박스 & 검증: --network none 일회용 격리 Verifier, TOCTOU 해시 대조 후 git apply 및 GitHub PR 자동 생성"
      ],
      relationNote: "CodexWorkFlow의 격리 실행·검증 루프와 ClaudeLearn의 토큰 예산 거버넌스 개념을 멀티 에이전트 아키텍처로 통합한 상위 플랫폼이에요.",
      todos: [
        { id: "sq-1", text: "로컬 Docker 샌드박스 이미지(Dockerfile.codex / verifier) 빌드 및 실전 태스크 E2E 드라이런", priority: "high", done: false },
        { id: "sq-2", text: "Matrix #squadron-ops 실서버 계정 연결 및 승인/반려 웹훅 실전 테스트", priority: "medium", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\Squadron",
        port: "8000",
        command: "cd C:\\Gemini\\Squadron\npython -m pytest tests -vv\npython -m uvicorn squadron_core.server:app --reload --port 8000",
        note: "Python 3.10+ 환경 · http://localhost:8000 웹 관제 대시보드 접속"
      }
    },
    {
      id: "codex-workflow",
      name: "CodexWorkFlow",
      title: "CodexWorkFlow",
      subtitle: "작업 단위 상태 벡터(PROGRESS.md) 기반 Codex CLI & 로컬 GUI 실행·검증 워크플로우",
      category: "ai-workflow",
      categoryLabel: "AI · 자동화",
      visibility: "public",
      language: "Python",
      techStack: ["Python", "Vanilla JS", "Codex CLI", "Unittest (58 tests)", "PowerShell"],
      repoUrl: "https://github.com/schuna/CodexWorkFlow",
      liveUrl: null,
      deployType: "local-app",
      statusBadge: "P1~P3 구현 · 회귀 58/58 통과",
      statusLevel: "active",
      progress: 70,
      lastUpdated: "2026-11-07",
      summary: "장기 대화 세션에서 발생하는 컨텍스트 오염과 토큰 급증을 막기 위해, 목표 분할 → 작업별 격리 실행 → 검증 명령 자동 확인 → 상태 벡터(PROGRESS.md) 인계로 이어지는 Codex 실사용 워크플로우 도구예요.",
      highlights: [
        "P1 상태 코어(.codex-workflow & PROGRESS.md) 원자적 저장, 잠금(execution.lock) 및 복구 계약 구현",
        "P2 CLI 실행기 및 P3 로컬 웹 GUI(프로젝트 선택 → 계획 검토 → 실행 → 결과 확인) 구축 완료",
        "문서·수용표 정합화 완료 및 회귀 테스트 58/58(100%) 통과, Windows 수용 체크리스트(W01~W10) 수립",
        "로컬 C:\\Gemini\\CodexWorkFlow 클론 동기화 완료 및 원클릭 런처(start-workflow.ps1) 지원"
      ],
      relationNote: "ClaudeLearn과 동일한 작업 단위 상태 인계 철학을 OpenAI Codex 환경에 맞게 구현했으며, 후속 실험(P4)을 통해 정량적 토큰 절감 효과를 실측해요.",
      todos: [
        { id: "cw-1", text: "[followup-windows] 격리 Windows 환경에서 실패·권한·인코딩·중단 복구(W01~W06) 실환경 시험", priority: "high", done: false },
        { id: "cw-2", text: "[followup-usability] 첫 사용자 3명 대상 무설명 사용성 평가 및 막힘 지점 개선", priority: "high", done: false },
        { id: "cw-3", text: "[followup-comparison] P4 동일 조건 장기 대화 vs 작업별 인계 토큰·성공률 비교 실험", priority: "medium", done: false },
        { id: "cw-4", text: "[followup-policy & release] P5 실측 기반 운영 정책 정비 및 클린 Windows 설치 최종 수용 검증", priority: "medium", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\CodexWorkFlow",
        port: "Local GUI",
        command: "cd C:\\Gemini\\CodexWorkFlow\npython -m unittest discover -s tests -v\n.\\start-workflow.ps1",
        note: "C:\\Gemini\\CodexWorkFlow 클론 완료 · PowerShell 런처로 즉시 실행"
      }
    },
    {
      id: "claude-learn",
      name: "ClaudeLearn",
      title: "ClaudeLearn (cx + Control Center)",
      subtitle: "WSL Ubuntu & Docker 컨테이너용 Claude CLI 토큰 80~90% 절감 스마트 래퍼 및 웹 컨트롤 센터",
      category: "ai-workflow",
      categoryLabel: "AI · 자동화",
      visibility: "private",
      language: "JavaScript",
      techStack: ["Node.js (v14+)", "Bash (WSL)", "Docker CLI", "SVG Telemetry Chart", "Zero-Dependency Server"],
      repoUrl: "https://github.com/schuna/ClaudeLearn",
      liveUrl: null,
      deployType: "local-server",
      statusBadge: "Phase 1~4 전구간 완료 · 동기화됨",
      statusLevel: "completed",
      progress: 94,
      lastUpdated: "2026-11-07",
      summary: "상시 구동 중인 프로젝트별 Docker 컨테이너 환경에서 CLAUDE.md(4-Block 거버넌스) + PROGRESS.md(1,000 토큰 상태 벡터) + /clear(톱니바퀴 리셋) 워크플로우를 단축 명령어(cx)와 로컬 웹 대시보드(3200 포트)로 자동화하는 솔루션이에요.",
      highlights: [
        "5단계 스마트 래퍼(cx init / plan / save / resume / -p): 접속 전 Pre-Flight 브리핑 및 종료 후 토큰 영수증 출력",
        "실시간 과열 경고 상태줄(statusline-hook.sh): 12턴 또는 20k 토큰 초과 시 즉각 압축·/clear 경고 배지 노출",
        "웹 컨트롤 센터(Port 3200): 1,000 토큰 예산 게이지, PROGRESS.md 인터랙티브 체크리스트, 원클릭 거버넌스 배포",
        "실제 ~/.claude JSONL 로그 파싱 기반 톱니바퀴 절감 차트 및 AI 워크플로우 습관 점수(Habit Score 100점 만점) 코칭"
      ],
      relationNote: "Docker 컨테이너 기반 개발 환경에서 Claude CLI 비용을 크게 낮추는 핵심 도구로, 로컬 C:\\Gemini\\ClaudeLearn 동기화까지 모두 완료되었어요.",
      todos: [
        { id: "cl-2", text: "WSL Ubuntu ~/.bashrc 에 bash ./bin/install-wsl.sh 실행하여 cx 별칭 상시 등록", priority: "medium", done: false },
        { id: "cl-3", text: "실제 구동 컨테이너 장기 세션 JSONL 데이터를 통한 Habit Score 가중치 미세 튜닝", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\ClaudeLearn",
        port: "3200",
        command: "cd C:\\Gemini\\ClaudeLearn\nnpm test\nnpm start",
        note: "외부 패키지 설치 불필요 (Node v14 내장 모듈) · http://localhost:3200 접속"
      }
    },
    {
      id: "regex-learn",
      name: "RegexLearn",
      title: "RegexLearn (PyRegex Studio v2.0)",
      subtitle: "Step-by-Step AST 매칭 트레이서 & 월드맵 기반 Python re 정규표현식 시각적 학습 웹앱",
      category: "sw-learning",
      categoryLabel: "SW · 어학 학습",
      visibility: "public",
      language: "JavaScript",
      techStack: ["React 18", "Vite 2.9", "Tailwind CSS", "Generator AST Tracer", "Lucide Icons"],
      repoUrl: "https://github.com/schuna/RegexLearn",
      liveUrl: "https://schuna.github.io/RegexLearn/",
      liveStatus: "live",
      deployType: "static-webapp",
      statusBadge: "v2.0 완료 · Live 배포 중",
      statusLevel: "completed",
      progress: 98,
      lastUpdated: "2026-11-07",
      summary: "Python(re 모듈) 정규표현식을 기초부터 전후방 탐색·명명된 그룹·백트래킹 최적화까지 체계적으로 익힐 수 있도록, 제너레이터 기반 Step-by-Step 디버거와 시각적 Goal Diff 뷰어를 결합한 학습 플랫폼이에요.",
      highlights: [
        "Step-by-Step 매칭 트레이서: 토큰 포인터, 텍스트 커서, Zero-width(|) 포인터, 백트래킹 과정을 스텝 단위로 재생 및 슬라이더 탐색",
        "Goal Diff 비교 뷰어 & Before/After 개념 시연 위젯: 과다 매칭·누락 매칭 실시간 진단",
        "5단계 커리큘럼 스테이지 월드맵 & 정량적 마스터 별점 보상 + Python 코드 원클릭 복사",
        "Public 전환 및 https://schuna.github.io/RegexLearn/ 정적 빌드 배포 완료"
      ],
      relationNote: "DockerLearn과 함께 시각적 디버깅 UX를 적용한 대표적인 100% 클라이언트 사이드 교육용 웹앱이에요.",
      todos: [
        { id: "rl-3", text: "사용자 커스텀 정규식 퀴즈 JSON 공유 기능 및 ReDoS 백트래킹 심화 미션 추가 검토", priority: "low", done: false },
        { id: "rl-4", text: "모바일 작은 화면(360px 이하)에서 트레이서 컨트롤 바 접기/펼치기 UX 개선 검토", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\RegexLearn",
        port: "Live / 5188",
        command: "cd C:\\Gemini\\RegexLearn\nnpm run dev",
        note: "온라인 배포본 즉시 사용 가능: https://schuna.github.io/RegexLearn/ (로컬: 5188 포트)"
      }
    },
    {
      id: "docker-learn",
      name: "DockerLearn",
      title: "DockerLearn (Virtual Docker Studio v3.0)",
      subtitle: "인메모리 가상 도커 엔진 & React Flow 실시간 토폴로지 시각화 학습 플랫폼",
      category: "sw-learning",
      categoryLabel: "SW · 어학 학습",
      visibility: "public",
      language: "TypeScript",
      techStack: ["React 18", "TypeScript", "React Flow", "Zustand", "Tailwind CSS", "Vite 2.9"],
      repoUrl: "https://github.com/schuna/DockerLearn",
      liveUrl: "https://schuna.github.io/DockerLearn/",
      liveStatus: "live",
      deployType: "static-webapp",
      statusBadge: "v3.0 완료 · Live 배포 중",
      statusLevel: "completed",
      progress: 98,
      lastUpdated: "2026-11-07",
      summary: "백엔드 서버나 실제 Docker 데몬 없이 웹 브라우저 메모리 상에서 컨테이너·이미지 레이어·볼륨·브리지 네트워크 라이프사이클을 시뮬레이션하고 React Flow 캔버스에 실시간 애니메이션으로 시각화하는 학습 플랫폼이에요.",
      highlights: [
        "100% 클라이언트 가상 도커 엔진 + 최대 20스텝 상태 스냅샷 타임머신(undo / redo) 및 화이트리스트 CLI 파서",
        "React Flow 커스텀 노드(Container, ImageStack, Volume, NetworkGroup) 및 포트/볼륨 트래픽 발광 파티클 엣지",
        "가상 Bash 터미널(방향키 히스토리, Tab 자동완성, 힌트 알약) + 내장 Dockerfile / compose.yaml 탭 에디터",
        "Public 전환 및 https://schuna.github.io/DockerLearn/ 정적 빌드 배포 완료"
      ],
      relationNote: "서버리스 인메모리 시뮬레이션 구조 덕분에 GitHub Pages 정적 호스팅만으로 언제 어디서나 무료 도커 실습 환경을 제공해요.",
      todos: [
        { id: "dl-3", text: "커스텀 실습 시나리오 JSON 에디터 및 다국어(i18n) 확장 검토", priority: "low", done: false },
        { id: "dl-4", text: "PWA(Service Worker) 매니페스트 추가로 오프라인 도커 실습 환경 지원 검토", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\DockerLearn",
        port: "Live / 5188",
        command: "cd C:\\Gemini\\DockerLearn\nnpm run dev",
        note: "온라인 배포본 즉시 사용 가능: https://schuna.github.io/DockerLearn/ (로컬: 5188 포트)"
      }
    },
    {
      id: "dfe-learn",
      name: "DfeLearn",
      title: "DfeLearn (DDR5 DFE Platform v2.1)",
      subtitle: "JEDEC JESD79-5 규격 기반 DDR5 Decision Feedback Equalizer 인터랙티브 시뮬레이터",
      category: "semiconductor",
      categoryLabel: "반도체 · 하드웨어",
      visibility: "private",
      language: "TypeScript",
      techStack: ["TypeScript", "React", "Vite 2.9", "HTML5 Canvas", "JEDEC JESD79-5 DB"],
      repoUrl: "https://github.com/schuna/DfeLearn",
      liveUrl: "https://schuna.github.io/DfeLearn/",
      liveStatus: "live",
      deployType: "static-webapp",
      statusBadge: "v2.1 완료 · Live 배포 중",
      statusLevel: "completed",
      progress: 98,
      lastUpdated: "2026-11-07",
      summary: "고속 DDR5 메모리 인터페이스(6.4Gbps+)의 채널 손실(ISI)과 반사 노이즈를 보정하는 4-Tap DFE 아키텍처, 위상 인터리빙(1/2/4-way), JEDEC 모드 레지스터(MR111~MR255) 제어 및 2D Eye Shmoo 플롯을 웹에서 직접 조작하며 학습하는 시뮬레이터예요.",
      highlights: [
        "초급 모듈: 전송선 삽입 손실(dB)·스텁 반사 슬라이더, CTLE(노이즈 증폭 부작용) vs DFE(순수 ISI 차감) A/B 비교 및 논문 프리셋",
        "중급 모듈: 4-Tap DFE 계수 제어(Tap1~4, 1.0X/2.0X 벤더 배율), 슬라이서 연산 추적기, 1/2/4-way 위상 구조 및 tDFE 타이밍 시뮬레이션",
        "고급 & 챌린지 모듈: MR111 극성 반전 함정(0B=Enabled) 반영, 18개 핀 그룹(DML/DMU/DQL/DQU) 개별 레지스터 디코딩 및 2D Shmoo 플롯",
        "원본 저장소 Private 유지(JEDEC 표준 PDF 보호) + https://schuna.github.io/DfeLearn/ 정적 번들 Live 배포 완료"
      ],
      relationNote: "SemiLearn의 기초 소자 학습 이후 고속 디지털 I/O 및 메모리 신호 무결성(SI) 엔지니어링으로 넘어가는 심화 플랫폼이에요.",
      todos: [
        { id: "df-3", text: "DDR5 JEDEC 차기 개정판(6.8Gbps+ 규격) 확정 시 수치 업데이트", priority: "low", done: false },
        { id: "df-4", text: "실제 PCB 채널 측정 S-parameter (Touchstone .s4p) 파일 업로드 파서 확장 검토", priority: "low", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\DfeLearn",
        port: "Live / 5188",
        command: "cd C:\\Gemini\\DfeLearn\nnpm run dev",
        note: "온라인 배포본 즉시 사용 가능: https://schuna.github.io/DfeLearn/ (로컬: 5188 포트)"
      }
    },
    {
      id: "semi-learn",
      name: "SemiLearn",
      title: "SemiLearn (반도체 인터랙티브 학습 플랫폼)",
      subtitle: "Lessons In Electric Circuits Vol. III 기반 반도체 이론 요약 · 원문/번역 병렬 열람 · Canvas 실험실",
      category: "semiconductor",
      categoryLabel: "반도체 · 하드웨어",
      visibility: "public",
      language: "JavaScript",
      techStack: ["HTML5", "Vanilla JS", "Tailwind CDN", "KaTeX", "Canvas Simulation", "Playwright"],
      repoUrl: "https://github.com/schuna/SemiLearn",
      liveUrl: "https://schuna.github.io/SemiLearn/",
      liveStatus: "live",
      deployType: "static-webapp",
      statusBadge: "Phase 1 & Ch 1 번역 파일럿 · Live",
      statusLevel: "active",
      progress: 55,
      lastUpdated: "2026-11-07",
      summary: "Tony R. Kuphaldt의 교재(CC BY 4.0) 13개 챕터를 바탕으로 핵심 개념 요약, 전자/정공 이동 및 정류 회로 Canvas 시뮬레이션, KaTeX 수식 분석, 그리고 영어 원문·한국어 문단 대조 읽기 탭을 제공하는 정적 웹 플랫폼이에요.",
      highlights: [
        "13개 챕터 내비게이션 셸 및 5대 학습 탭(핵심 요약 / 인터랙티브 랩 / 심층 탐구 / 교재 원문·번역 / 추천 보충 자료) 구축",
        "Ch 1~3 Canvas 시뮬레이터: 신호 증폭·클리핑·dB 계산기(Ch1), 에너지 밴드갭·P-N 접합(Ch2), 브리지 정류 도통 경로·RC 평활·쇼클리 I-V 곡선(Ch3)",
        "Ch 1(증폭기와 능동 소자) 1.1~1.7절 원문·한국어 병렬 번역 및 Analog Devices/Keysight 보충 해설 파일럿 탑재",
        "로컬 .git 복구(.nojekyll 추가) 및 https://schuna.github.io/SemiLearn/ GitHub Pages 라이브 배포 완료"
      ],
      relationNote: "기초 반도체 물성과 아날로그 회로 원리를 다루며, 고속 디지털 신호 무결성을 다루는 DfeLearn과 상호 보완돼요.",
      todos: [
        { id: "sl-3", text: "Phase 1 마감 검증: Ch 2/3 그래픽 결함 수정본 Playwright 재캡처(npm run capture:phase1) 및 외부 링크 확인", priority: "high", done: false },
        { id: "sl-4", text: "Ch 1 잔여 문단(1.3, 1.5~1.7)·수식·그림 대조 완료 후 Ch 1 부분 공개 표기 해제", priority: "high", done: false },
        { id: "sl-5", text: "Phase 2(Ch 4~6: BJT, JFET, MOSFET) 캐리어 흐름·핀치오프·반전층 Canvas 시뮬레이터 및 번역 확장", priority: "medium", done: false }
      ],
      localLaunch: {
        path: "C:\\Gemini\\SemiLearn",
        port: "Live / 8000",
        command: "cd C:\\Gemini\\SemiLearn\npython -m http.server 8000",
        note: "온라인 배포본 즉시 사용 가능: https://schuna.github.io/SemiLearn/ (로컬: 8000 포트)"
      }
    }
  ],

  syncDiagnostics: [
    {
      repo: "20개 핵심 레포지터리 전체 (C:\\Gemini\\*)",
      localPath: "C:\\Gemini\\[20개 폴더 전체]",
      status: "ok",
      statusLabel: "20/20 동기화 완료 (2027-01-01)",
      detail: "신규 4종(yumtrack Live #8, sqlite_code_graph_poc, sysmon-mcp v0.2.0, MaxStudio 로컬 Pull 완료)을 등록하고, workout_coach(4탭·인바디 연동), EnglishStudio(장문 독해 모드), GitManager(2027-01-01 재스캔)까지 20개 저장소를 모두 동기화했어요.",
      fixCommand: "Get-ChildItem C:\\Gemini -Directory | ForEach-Object { if (Test-Path \"$($_.FullName)\\.git\") { Write-Host $_.Name; git -C $_.FullName status -sb } }"
    },
    {
      repo: "신규 등록 4종 (yumtrack · MaxStudio · Code Graph · sysmon-mcp)",
      localPath: "C:\\Gemini\\yumtrack · MaxStudio · sqlite_code_graph_poc · sysmon-mcp",
      status: "ok",
      statusLabel: "2026-12-25 ~ 2027-01-01 신규 반영",
      detail: "yumtrack(GitHub Pages 라이브 #8, React 19 + Recharts + Apps Script 식단 대시보드), MaxStudio(Fast-forward Pull 5e7a1f5, 프로세스 가드 리포터), sqlite_code_graph_poc(TS/JS/C#/Go tree-sitter + FastMCP), sysmon-mcp(v0.2.0 Go 폐쇄망 모니터)를 추가했어요.",
      fixCommand: "foreach ($d in @('yumtrack','MaxStudio','sqlite_code_graph_poc','sysmon-mcp')) { Write-Host \"=== $d ===\"; git -C \"C:\\Gemini\\$d\" log -n 1 --oneline }"
    },
    {
      repo: "workout_coach · EnglishStudio · GitManager 최신 반영",
      localPath: "C:\\Gemini\\workout_coach · EnglishStudio · GitManager",
      status: "ok",
      statusLabel: "2026-12-12 ~ 2027-01-01 업데이트",
      detail: "workout_coach(4탭 단순화 및 인바디 신체 측정 기록 양방향 연동), EnglishStudio(장문 독해 모드·Passages 시트·4단계 가이드 배포 완료), GitManager(전체 GitHub 저장소 2027-01-01 감사 재스캔)를 허브에 반영했어요.",
      fixCommand: "foreach ($d in @('workout_coach','EnglishStudio','GitManager')) { Write-Host \"=== $d ===\"; git -C \"C:\\Gemini\\$d\" log -n 1 --oneline }"
    },
    {
      repo: "웹앱 3종 정적 빌드 재배포 원클릭 스크립트",
      localPath: "RegexLearn · DockerLearn · DfeLearn → schuna.github.io",
      status: "info",
      statusLabel: "업데이트 시 사용",
      detail: "향후 RegexLearn, DockerLearn, DfeLearn 소스 수정 후 Live Demo를 갱신할 때 아래 명령어를 복사해 실행하면 빌드부터 배포까지 한 번에 처리돼요.",
      fixCommand: "foreach ($a in @('RegexLearn','DockerLearn','DfeLearn')) { cd C:\\Gemini\\$a; npm run build; Copy-Item -Recurse -Force dist/* C:\\Gemini\\schuna.github.io\\$a/ }; cd C:\\Gemini\\schuna.github.io; git add .; git commit -m 'chore: update static web app builds'; git push"
    }
  ]
};
