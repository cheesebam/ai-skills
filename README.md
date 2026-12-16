# AI Skills

Claude Code, Codex 같은 AI 코딩 에이전트에서 쓰는 스킬과 플러그인을 분야별로 모았습니다. 모두 GitHub나 플러그인 마켓에 공개된 것입니다.

| 분야 | 스킬 |
|---|---|
| [디자인·시각화](categories/design.md) | unslop-anything, anatomy |
| [개발](categories/development.md) | superpowers, ponytail, ralph-loop |
| [글쓰기](categories/writing.md) | humanizer, stop-slop-ko |
| [문서·지식 관리](categories/knowledge.md) | obsidian-second-brain, convert-documents-to-markdown |
| [스킬 관리](categories/tools.md) | find-skills |
| [국내 서비스](categories/korea.md) | k-skill |

## 설치

Node.js가 있으면 아래 한 줄로 전부 받습니다. 스킬은 [skills CLI](https://github.com/vercel-labs/skills)로, 플러그인은 Claude Code의 `claude plugin`으로 설치합니다.

```bash
npx -y github:plumpsqrl9744/ai-skills
```

분야만 골라 받으려면 분야 이름을 붙입니다. 여러 개는 띄어 씁니다.

```bash
npx -y github:plumpsqrl9744/ai-skills design
npx -y github:plumpsqrl9744/ai-skills development writing
npx -y github:plumpsqrl9744/ai-skills --list
```

| 분야 이름 | 받는 것 |
|---|---|
| `design` | unslop-anything, anatomy |
| `development` | superpowers, ponytail, ralph-loop (플러그인, Claude Code 필요) |
| `writing` | humanizer, stop-slop-ko (플러그인, Claude Code 필요) |
| `knowledge` | obsidian-second-brain, convert-documents-to-markdown |
| `tools` | find-skills |
| `korea` | k-skill (플러그인, Claude Code 필요) |

하나만 받을 때는 각 스킬 링크의 설치 방법을 따릅니다. 목록은 `skills.json`에 있고, 설치 스크립트는 이 파일을 읽습니다.
