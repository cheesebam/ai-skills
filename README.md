# AI Skills

[![npm](https://img.shields.io/npm/v/@cheesebam/ai-skills)](https://www.npmjs.com/package/@cheesebam/ai-skills)
[![license](https://img.shields.io/npm/l/@cheesebam/ai-skills)](LICENSE)

A curated set of skills and plugins for AI coding agents such as Claude Code and Codex, grouped by category and installed with one command. Every entry is an existing public project; this package only collects them and runs their official installers.

## Install

Requires [Node.js](https://nodejs.org) 18 or later.

```bash
npx @cheesebam/ai-skills            # install everything
npx @cheesebam/ai-skills design     # one category
npx @cheesebam/ai-skills development writing   # several categories
npx @cheesebam/ai-skills --list     # show categories without installing
```

`npx` downloads the installer, runs it once and leaves nothing behind. To keep the command around instead:

```bash
npm install -g @cheesebam/ai-skills
ai-skills design
```

### What the installer does

- **Skills** are installed globally with the [skills CLI](https://github.com/vercel-labs/skills) (`npx skills add <repo> -g`). They land in `~/.agents/skills` and are linked into every supported agent (Claude Code, Codex, Cursor and others).
- **Plugins** are installed with Claude Code's own CLI (`claude plugin marketplace add` + `claude plugin install`). If `claude` is not on your `PATH`, plugins are skipped and listed at the end.
- **MCP servers** (type `mcp`) ship their own binaries, so the installer does not install them. It prints the download and `claude mcp add` steps at the end.
- The skills CLI shows a security report (Gen Agent Trust Hub, Socket, Snyk) for each skill before installing. Skills run with your agent's permissions, so read it.

## Categories

| Category | Contents |
|---|---|
| `design` | unslop-anything, anatomy, frontend-design |
| `development` | superpowers, ponytail, ralph-loop, context7 |
| `testing` | chrome-devtools-mcp, obscura |
| `writing` | humanizer, stop-slop-ko |
| `knowledge` | obsidian-second-brain, convert-documents-to-markdown, claude-mem |
| `tools` | find-skills, caveman, claude-hud |
| `korea` | k-skill |

## Included skills and plugins

| Name | Type | Category | What it does |
|---|---|---|---|
| [unslop-anything](https://github.com/erkamyaman/unslop-anything) | skill | design | Finds and fixes UI that looks AI-generated. |
| [anatomy](https://github.com/wheresryan22/anatomy) | skill | design | Draws technical ideas as detailed isometric SVG figures. |
| [frontend-design](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design) | plugin | design | Commits to one visual direction and builds UI with matching type, color and motion. |
| [superpowers](https://github.com/obra/superpowers) | plugin | development | Planning, TDD, debugging and code-review workflows as skills. |
| [ponytail](https://github.com/DietrichGebert/ponytail) | plugin | development | Keeps code to the simplest version that works; `/ponytail-review` flags over-engineering. |
| [ralph-loop](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/ralph-loop) | plugin | development | Repeats a prompt until a completion signal appears, e.g. until all tests pass. |
| [context7](https://github.com/upstash/context7) | plugin | development | Pulls current, version-matched library docs into the agent's context. |
| [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) | plugin | testing | Lets the agent drive Chrome and read console, network and performance data. |
| [obscura](https://github.com/h4ckf0r0day/obscura) | MCP server | testing | Lightweight headless browser (Rust, no Chrome needed) that agents drive over MCP or CDP. |
| [humanizer](https://github.com/blader/humanizer) | skill | writing | Rewrites AI-sounding English prose in the writer's own voice. |
| [stop-slop-ko](https://github.com/leeandev/stop-slop-ko) | plugin | writing | Removes AI tells from Korean documents; includes checkers for docx, pptx, xlsx and md. |
| [obsidian-second-brain](https://github.com/eugeniughelbur/obsidian-second-brain) | skill | knowledge | Maintains an Obsidian vault: notes, dailies, kanban boards, decision logs. |
| [convert-documents-to-markdown](https://github.com/firecrawl/anydoc) | skill | knowledge | Converts Word, PowerPoint, Excel and PDF files to Markdown. |
| [claude-mem](https://github.com/thedotmack/claude-mem) | plugin | knowledge | Carries what past sessions did into the next session. |
| [find-skills](https://github.com/vercel-labs/skills) | skill | tools | Searches for and installs a skill that fits the task at hand. |
| [caveman](https://github.com/JuliusBrussee/caveman) | plugin | tools | Makes the agent answer in fewer words; code and errors stay exact. |
| [claude-hud](https://github.com/jarrodwatts/claude-hud) | plugin | tools | Status line with context usage, rate limits, tools and agents. |
| [k-skill](https://github.com/NomaDamas/k-skill) | plugin | korea | About 90 skills for Korean services (SRT/KTX booking, Daangn, Coupang and more). |

Plugins need [Claude Code](https://docs.claude.com/en/docs/claude-code). After installing **obsidian-second-brain**, connect your vault:

```bash
bash ~/.claude/skills/obsidian-second-brain/scripts/setup.sh "<vault path>"
```

Per-category guides with usage examples are in [`categories/`](https://github.com/cheesebam/ai-skills/tree/main/categories).

## Installing a single entry

Follow the install instructions in that project's repository (linked above). The full list, with each entry's source and plugin ID, is in [`skills.json`](skills.json); the installer reads that file.

## License

[MIT](LICENSE). Each included skill and plugin keeps its own license; see its repository.
