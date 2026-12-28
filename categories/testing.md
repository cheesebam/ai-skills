# Testing & verification

Tools that let the agent open a browser, click through the UI, read the console and network, and measure performance. Use them to have the agent check that a screen actually works.

Install this category:

```bash
npx @cheesebam/ai-skills testing
```

| Skill | What it does | When to use it | Example |
|---|---|---|---|
| [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) (plugin) | Lets the agent drive Chrome and inspect console, network and performance through DevTools | Reproducing a UI bug or profiling a slow page | "Open localhost:3000, click the login button and tell me about any console errors" |
| [obscura](https://github.com/h4ckf0r0day/obscura) (MCP server) | Headless browser in one ~70 MB binary: navigate, click, fill, snapshot, screenshot over MCP; also serves CDP for Playwright/Puppeteer | Web scraping or page checks without installing Chrome | "Open example.com with obscura and list the table rows" |

obscura is not installed by the installer. Download the archive for your OS from its [releases](https://github.com/h4ckf0r0day/obscura/releases), put `obscura` on your `PATH`, then connect it:

```bash
claude mcp add --scope user obscura -- obscura mcp
```

It blocks localhost and private-network addresses by default; add `--allow-private-network` to reach a local dev server.
