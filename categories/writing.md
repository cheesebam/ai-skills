# Writing

Skills that strip AI tells from writing: humanizer for English, stop-slop-ko for Korean documents.

Install this category:

```bash
npx @cheesebam/ai-skills writing
```

| Skill | What it does | When to use it | Example |
|---|---|---|---|
| [humanizer](https://github.com/blader/humanizer) | Rewrites AI-sounding English prose in the writer's own voice | Text reads like it was written by an AI | "Humanize these release notes" → turns lines like "We're thrilled to unveil..." into a plain statement of what changed |
| [stop-slop-ko](https://github.com/leeandev/stop-slop-ko) (plugin) | Removes AI tells from Korean documents (long dashes, ` · ` lists, asterisks, translationese, stray spaces before particles); includes checkers for docx, pptx, xlsx and md | Polishing Korean reports, meeting notes, emails or blog posts | "Remove the AI tells from these meeting notes" → fixes punctuation and translationese only, keeps sentence endings and numbers, then reports PASS/FAIL |
