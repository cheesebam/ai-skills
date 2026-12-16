# 개발

## superpowers (플러그인)

- **출처**: [obra/superpowers](https://github.com/obra/superpowers)
- **역할**: 개발 방법론 스킬 모음: 브레인스토밍, 계획 작성·실행, TDD, 체계적 디버깅, 코드 리뷰 요청·반영, 서브에이전트 주도 개발, 병렬 에이전트, git worktree, 완료 전 검증, 브랜치 마무리
- **언제 쓰는지**: 기능 설계·구현·디버깅·리뷰 전 과정. 예: `superpowers:brainstorming`, `superpowers:test-driven-development`, `superpowers:systematic-debugging`
- **쓸 수 있는 곳**: Claude Code (Codex·Cursor 등 다른 도구용 매니페스트도 포함)
- **설치**:

```
/plugin install superpowers@claude-plugins-official
```

## ponytail (플러그인)

- **출처**: [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)
- **역할**: "게으른 시니어 개발자" 모드: 실제로 동작하는 가장 단순·짧은 해법을 강제한다(YAGNI, 표준 라이브러리 우선, 요청하지 않은 추상화 금지). 점검(audit)·기술 부채(debt)·리뷰 명령 포함
- **언제 쓰는지**: 과설계를 막고 싶을 때, 코드 단순화·리뷰. 명령: `ponytail`, `ponytail-audit`, `ponytail-debt`, `ponytail-review`
- **쓸 수 있는 곳**: Claude Code, Codex
- **설치**:

```
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```
