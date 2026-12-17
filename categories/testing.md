# 테스트·검증

에이전트가 실제 브라우저를 열어 화면을 누르고, 콘솔과 네트워크를 보고, 성능을 측정하게 하는 도구입니다. 만든 화면이 진짜로 동작하는지 사람 대신 확인시킬 때 씁니다.

이 분야를 한 번에 받는 명령입니다.

```bash
npx -y github:cheesebam/ai-skills testing
```

| 스킬 | 역할 | 목적 | 이렇게 씁니다 |
|---|---|---|---|
| [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) (플러그인) | 에이전트가 Chrome을 직접 조작하고 DevTools로 콘솔, 네트워크, 성능을 본다 | 화면 오류를 재현하거나 느린 페이지를 분석할 때 | "localhost:3000 열어서 로그인 버튼 눌러 보고 콘솔 오류 알려줘" |
