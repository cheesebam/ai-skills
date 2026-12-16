# 문서·지식 관리

| 스킬 | 출처 | 역할 | 언제 쓰는지 | 쓸 수 있는 곳 | 설치 |
|---|---|---|---|---|---|
| obsidian-second-brain | [eugeniughelbur/obsidian-second-brain](https://github.com/eugeniughelbur/obsidian-second-brain) | Obsidian 볼트를 스스로 갱신되는 세컨드 브레인으로 운영한다: 노트 저장, 데일리, 칸반, 결정·사람·프로젝트 기록, 리서치 명령(/research, /youtube 등) | 볼트 읽기·쓰기·정리, 대화에서 남길 내용이 생겼을 때 | Claude Code·Codex·Gemini CLI 등 | `git clone https://github.com/eugeniughelbur/obsidian-second-brain ~/.claude/skills/obsidian-second-brain` 후 `scripts/setup.sh "<볼트 경로>"` |
| convert-documents-to-markdown | [firecrawl/anydoc](https://github.com/firecrawl/anydoc) | Word·PowerPoint·Excel·OpenDocument·RTF·EPUB·CSV·PDF를 GitHub 마크다운으로 바꾼다 | 문서 내용을 AI가 읽어야 할 때 | Claude Code 등 | `npx skills add firecrawl/anydoc` |
