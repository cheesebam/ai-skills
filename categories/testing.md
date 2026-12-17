# Testing & verification

A tool that lets the agent open a real browser, click through the UI, read the console and network, and measure performance. Use it to have the agent check that a screen actually works.

Install this category:

```bash
npx @cheesebam/ai-skills testing
```

| Skill | What it does | When to use it | Example |
|---|---|---|---|
| [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) (plugin) | Lets the agent drive Chrome and inspect console, network and performance through DevTools | Reproducing a UI bug or profiling a slow page | "Open localhost:3000, click the login button and tell me about any console errors" |
