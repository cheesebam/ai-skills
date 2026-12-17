# 개발

코드를 짜고 고치는 과정을 정해진 절차로 이끄는 플러그인입니다. 설계와 테스트 순서를 지키게 하거나, 코드를 단순하게 유지하거나, 테스트가 통과할 때까지 작업을 반복시킵니다. 라이브러리 최신 문서를 끌어오는 것도 있습니다. 모두 Claude Code 플러그인이라 Claude Code가 있어야 합니다.

이 분야를 한 번에 받는 명령입니다.

```bash
npx -y github:cheesebam/ai-skills development
```

| 스킬 | 역할 | 목적 | 이렇게 씁니다 |
|---|---|---|---|
| [superpowers](https://github.com/obra/superpowers) (플러그인) | 계획 세우기, TDD, 디버깅, 코드 리뷰 절차를 스킬로 묶어 둔 플러그인 | 기능을 설계하고 만들고 검증할 때 | "비밀번호 재설정 기능 만들어줘" → 요구사항 질문, 계획서, 테스트 먼저 작성 순서로 진행 |
| [ponytail](https://github.com/DietrichGebert/ponytail) (플러그인) | 돌아가는 가장 단순한 코드로 짜게 한다 | 코드가 쓸데없이 복잡해질 때 | `/ponytail-review` → 지금 변경에서 없어도 되는 추상화와 의존성 짚기 |
| [ralph-loop](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/ralph-loop) (플러그인) | 끝났다는 신호가 나올 때까지 같은 지시를 다시 넣어 작업을 반복시킨다 | 테스트가 모두 통과할 때까지 계속 고치게 할 때 | `/ralph-loop "테스트가 모두 통과하게 고쳐" --completion-promise "DONE"` |
| [context7](https://github.com/upstash/context7) (플러그인) | 라이브러리의 최신 문서와 예제를 버전에 맞춰 가져와 에이전트에게 넘긴다 | 없는 API를 지어내거나 옛 버전 코드를 쓸 때 | "Supabase 이메일 가입 API 보여줘. use context7" → 지금 버전 문서 기준 코드 |
