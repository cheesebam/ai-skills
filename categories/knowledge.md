# 문서·지식 관리

## obsidian-second-brain

- **출처**: [eugeniughelbur/obsidian-second-brain](https://github.com/eugeniughelbur/obsidian-second-brain)
- **역할**: Obsidian 볼트를 스스로 갱신되는 세컨드 브레인으로 운영한다: 노트 저장, 데일리, 칸반, 결정·사람·프로젝트 기록, 리서치 명령(/research, /youtube 등)
- **언제 쓰는지**: 볼트 읽기·쓰기·정리, 대화에서 남길 내용이 생겼을 때
- **쓸 수 있는 곳**: Claude Code·Codex·Gemini CLI 등
- **설치**:

```
git clone https://github.com/eugeniughelbur/obsidian-second-brain ~/.claude/skills/obsidian-second-brain
bash ~/.claude/skills/obsidian-second-brain/scripts/setup.sh "<볼트 경로>"
```

## convert-documents-to-markdown

- **출처**: [firecrawl/anydoc](https://github.com/firecrawl/anydoc)
- **역할**: Word·PowerPoint·Excel·OpenDocument·RTF·EPUB·CSV·PDF를 GitHub 마크다운으로 바꾼다
- **언제 쓰는지**: 문서 내용을 AI가 읽어야 할 때
- **쓸 수 있는 곳**: Claude Code 등
- **설치**:

```
npx skills add firecrawl/anydoc
```
