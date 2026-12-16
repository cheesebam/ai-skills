# 개발

| 스킬 | 출처 | 역할 | 언제 쓰는지 | 쓸 수 있는 곳 | 설치 |
|---|---|---|---|---|---|
| commit | [skills/commit](../skills/commit/SKILL.md) (직접 만든 스킬) | 브랜치명에서 JIRA 번호를 뽑고 변경 내용을 분석해 `[JIRA-번호][TYPE] 설명` 형식으로 커밋한다 | "커밋해줘", "commit" | Claude Code, git 저장소 | 폴더를 `~/.claude/skills/commit`에 복사 |
| 빌드·테스트 규칙 | [skills/harness/build-test-rule.md](../skills/harness/build-test-rule.md) (직접 만든 규칙) | 빌드·테스트는 고친 곳만 짧게(필터 테스트, 프로젝트 하나), 전체 확인은 머지·CI 때. 같은 실패 두 번이면 멈추고 보고. .NET·Jest/Vitest·pytest·Gradle·모노레포별 명령 | 모든 구현 작업에서 항상 (규칙) | 모든 프로젝트. 에이전트 지시에도 넣는다 | Agent Dock 하네스 규칙으로 등록하거나 `CLAUDE.md`/`AGENTS.md`에 붙여 넣기 |
| Clean Code | [skills/harness/clean-code.md](../skills/harness/clean-code.md) | 네이밍, 함수 크기, 중복 제거, 기존 컨벤션 준수, 죽은 코드 점검표 | 리팩터·정리·네이밍·코드 리뷰 요청 | 모든 언어 | Agent Dock 하네스 스킬(키워드: 클린, 리팩터, 리뷰 등) 또는 `~/.claude/skills`에 SKILL.md로 |
| Defensive Coding | [skills/harness/defensive-coding.md](../skills/harness/defensive-coding.md) | 입력 검증, 실패 경로, 비동기 에러, 사용자 메시지, 에러 삼키지 않기, 경계값 점검표 | 예외 처리·에러·검증·API·폼 작업 | 모든 언어 | 위와 같음 |
| Performance | [skills/harness/performance.md](../skills/harness/performance.md) | 디바운스/스로틀, 요청 취소·중복 방지, 리렌더·메모이제이션, 가상화, N+1, 리스너·타이머 정리. 측정 없는 최적화 금지 | 느림·최적화·검색 입력·렌더링 문제 | 프런트엔드 중심, 백엔드 N+1 | 위와 같음 |
| No Overengineering | [skills/harness/no-overengineering.md](../skills/harness/no-overengineering.md) | 요청 범위만, 기존 API·코드 재사용 우선, YAGNI, 플래그 남발 금지, UI 옵션은 단일 옵션 객체 | 추상화·hook·유틸·공통화·설계 작업 | 모든 언어 | 위와 같음 |
| Bold Goals | [skills/harness/bold-goals.md](../skills/harness/bold-goals.md) | 측정 가능한 목표를 크게 잡고, 수정 → 측정 반복, 탐색 후 핵심만 추출, 위험한 방향은 반론 먼저, 실패는 재현 조건으로 남김 (출처: GeekNews "AI 에이전트에게 '망상적' 프롬프트를 던져야 하는 이유") | 최적화·용량·속도·포팅·대량 정리 요청 | 모든 프로젝트 | 위와 같음 |
