# 에이전트·하네스

| 스킬 | 출처 | 역할 | 언제 쓰는지 | 쓸 수 있는 곳 | 설치 |
|---|---|---|---|---|---|
| teams | [skills/teams](../skills/teams/SKILL.md) (직접 만든 스킬) | 작업 범위에 맞는 에이전트 팀을 프리셋(프론트·백엔드·리뷰어, 옹호·비판·현실주의자 등)으로 구성해 실행한다 | "팀 구성해줘", "/teams", 여러 파일·도메인에 걸친 기능 | Claude Code (서브에이전트) | 폴더를 `~/.claude/skills/teams`에 복사 |
| Agent Dock 중재자 스킬 | [skills/agent-dock-mediator](../skills/agent-dock-mediator/SKILL.md) | 중앙 에이전트가 직접 수정하지 않고 일을 나눠 에이전트를 배치하게 강제한다: 조사 → 구현 → 검증 배치, 과분할 금지, 공용 파일은 한 명, 하네스 규칙 준수 판정, 사용자 결정 요청 | 큰 작업을 여러 에이전트에게 나눠 맡길 때 | Agent Dock (Claude Code·Codex 중앙 에이전트) | Agent Dock에 내장. 다른 곳에서는 시스템 프롬프트로 붙여 넣기 |
| Token Efficiency | [skills/harness/token-efficiency.md](../skills/harness/token-efficiency.md) | 필요한 부분만 읽기, 출력 제한, 재읽기 금지, 근거 중심 간결 보고, 중앙은 task에 조사 요약 포함 | 구현·조사·버그 수정 전반 | 모든 에이전트 작업 | Agent Dock 하네스 스킬 또는 `~/.claude/skills`에 SKILL.md로 |
| find-skills | [vercel-labs/skills](https://github.com/vercel-labs/skills) | 필요한 기능에 맞는 에이전트 스킬을 찾아 설치하도록 돕는다 | "X 하는 스킬 있어?", "스킬 찾아줘" | Claude Code 등 skills CLI 지원 도구 | `npx skills add vercel-labs/skills` |
| ai-skill-catalog | [skills/ai-skill-catalog](../skills/ai-skill-catalog/SKILL.md) (직접 만든 스킬) | 새로 쓴 스킬을 이 저장소에 분야별로 기록하고 push한다 | 스킬을 추가·설치·적용한 뒤 | Claude Code | 폴더를 `~/.claude/skills/ai-skill-catalog`에 복사 |
