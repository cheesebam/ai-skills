# 디자인·시각화

화면을 새로 디자인하거나 점검해 고치고, 설명용 그림을 만드는 스킬입니다. 만든 화면이 다른 서비스와 비슷해 보일 때, 문서에 넣을 그림이 필요할 때 씁니다.

이 분야를 한 번에 받는 명령입니다.

```bash
npx -y github:cheesebam/ai-skills design
```

| 스킬 | 역할 | 목적 | 이렇게 씁니다 |
|---|---|---|---|
| [unslop-anything](https://github.com/erkamyaman/unslop-anything) | AI로 만든 티가 나는 화면을 찾아서 고쳐 준다 | 화면이 템플릿처럼 보일 때 | `/unslop-anything review 홈 화면` → 24점 만점 점수와 고칠 곳 목록. `treat`로 바꾸면 직접 고침 |
| [anatomy](https://github.com/wheresryan22/anatomy) | 기술 개념을 입체 SVG 그림으로 그려 준다 | 문서나 블로그에 설명 그림이 필요할 때 | "로드 밸런서가 요청을 서버 세 대로 나누는 과정을 아이소메트릭 그림으로 그려줘" |
| [frontend-design](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design) (플러그인) | 디자인 방향을 하나 정하고 글꼴, 색, 움직임까지 맞춘 화면 코드를 짠다 | 새 화면을 만들거나 기존 화면을 다시 디자인할 때 | "다크 모드가 있는 설정 화면 만들어줘" → 방향을 정한 뒤 바로 쓸 수 있는 코드 |
