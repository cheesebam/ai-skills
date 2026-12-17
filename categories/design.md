# Design & visuals

Skills for designing new screens, reviewing and fixing existing ones, and drawing explanatory figures. Use them when a screen looks like every other AI-built app, or when a doc needs a diagram.

Install this category:

```bash
npx @cheesebam/ai-skills design
```

| Skill | What it does | When to use it | Example |
|---|---|---|---|
| [unslop-anything](https://github.com/erkamyaman/unslop-anything) | Finds and fixes UI that looks AI-generated | A screen looks like a template | `/unslop-anything review home screen` → a score out of 24 and a list of fixes; `treat` applies them |
| [anatomy](https://github.com/wheresryan22/anatomy) | Draws technical ideas as detailed isometric SVG figures | A doc or blog post needs an explanatory figure | "Draw an isometric figure of a load balancer splitting requests across three servers" |
| [frontend-design](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design) (plugin) | Commits to one visual direction and writes UI code with matching type, color and motion | Building a new screen or redesigning one | "Build a settings page with dark mode" → picks a direction, then ships working code |
