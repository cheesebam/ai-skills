# Development

Plugins that put a structured process around writing and fixing code: keeping design and tests in order, keeping code simple, looping until tests pass, and pulling in current library docs. All are Claude Code plugins, so [Claude Code](https://docs.claude.com/en/docs/claude-code) is required.

Install this category:

```bash
npx @cheesebam/ai-skills development
```

| Skill | What it does | When to use it | Example |
|---|---|---|---|
| [superpowers](https://github.com/obra/superpowers) (plugin) | Planning, TDD, debugging and code-review workflows packaged as skills | Designing, building and verifying a feature | "Build a password reset flow" → asks about requirements, writes a plan, writes tests first |
| [ponytail](https://github.com/DietrichGebert/ponytail) (plugin) | Steers the agent to the simplest code that works | Code is getting more complex than it needs to be | `/ponytail-review` → flags abstractions and dependencies the change can drop |
| [ralph-loop](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/ralph-loop) (plugin) | Feeds the same prompt back until a completion signal appears | Keep fixing until every test passes | `/ralph-loop "Make all tests pass" --completion-promise "DONE"` |
| [context7](https://github.com/upstash/context7) (plugin) | Fetches current, version-matched library docs and examples for the agent | The agent invents APIs or writes code for an old version | "Show me Supabase email sign-up. use context7" → code based on the current docs |
