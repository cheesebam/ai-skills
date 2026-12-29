# Docs & knowledge

Skills for notes and documents: filing conversation output into an Obsidian vault, and turning Word, Excel or PDF files into Markdown an agent can read.

Install this category:

```bash
npx @cheesebam/ai-skills knowledge
```

| Skill | What it does | When to use it | Example |
|---|---|---|---|
| [obsidian-second-brain](https://github.com/eugeniughelbur/obsidian-second-brain) | Maintains an Obsidian vault: notes, dailies, kanban boards, decision logs | Saving what came out of a conversation or task | "Save the release date we agreed on today to my vault" → creates a decision note and links it from the daily note |
| [convert-documents-to-markdown](https://github.com/firecrawl/anydoc) | Converts Word, PowerPoint, Excel and PDF files to Markdown | The agent needs to read a document | "Total each line item in quote.xlsx" → converts the sheet to Markdown, then answers |
| [claude-mem](https://github.com/thedotmack/claude-mem) (plugin) | Records what each session did and feeds it back when the next session starts | Picking up work across sessions without re-explaining it | "Where did we leave the release branch?" → finds yesterday's session notes and answers |

After installing obsidian-second-brain, connect your vault:

```bash
bash ~/.claude/skills/obsidian-second-brain/scripts/setup.sh "<vault path>"
```
