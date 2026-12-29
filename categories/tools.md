# Agent tools

Tools for the agent itself: finding new skills, cutting the tokens it spends, and showing its state in the status line.

Install this category:

```bash
npx @cheesebam/ai-skills tools
```

| Skill | What it does | When to use it | Example |
|---|---|---|---|
| [find-skills](https://github.com/vercel-labs/skills) | Searches for a skill that fits the task and installs it | You need a capability you don't have yet | "Is there a skill for building PDF reports?" → candidate skills and their install commands |
| [caveman](https://github.com/JuliusBrussee/caveman) (plugin) | Makes the agent answer in short, plain sentences while code, commands and errors stay exact | Long sessions where output tokens and reading time add up | "Why does this test fail?" → the cause and the fix in two lines, no preamble |
| [claude-hud](https://github.com/jarrodwatts/claude-hud) (plugin) | Shows context usage, rate limits, running tools, agents and todo progress below the input | You want to see how full the context is before it runs out | Run `/hud` once → a two-line status bar with model, project and usage meters |
