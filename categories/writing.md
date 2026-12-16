# 글쓰기

AI가 쓴 글에서 티 나는 표현을 걷어 내는 스킬입니다. 영어 글은 humanizer, 한국어 문서는 stop-slop-ko를 씁니다.

이 분야를 한 번에 받는 명령입니다.

```bash
npx -y github:plumpsqrl9744/ai-skills writing
```

| 스킬 | 역할 | 목적 | 이렇게 씁니다 |
|---|---|---|---|
| [humanizer](https://github.com/blader/humanizer) | AI가 쓴 티가 나는 글을 쓴 사람 말투로 고친다 (영어 기준) | 글이 AI처럼 읽힐 때 | "이 릴리스 노트 humanize 해줘" → "We're thrilled to unveil..." 같은 문장을 바뀐 점만 말하는 문장으로 |
| [stop-slop-ko](https://github.com/leeandev/stop-slop-ko) (플러그인) | 한국어 문서에서 AI 티(긴 줄표, ` · ` 나열, 별표, 번역투, 조사 앞 공백)를 걷어 낸다. docx, pptx, xlsx, md 검사기 포함 | 보고서, 회의록, 메일, 블로그 글을 다듬을 때 | "이 회의록 AI 티 빼줘" → 종결어미와 숫자는 그대로 두고 부호와 번역투만 고친 뒤 검사 결과(PASS/FAIL) 보고 |
