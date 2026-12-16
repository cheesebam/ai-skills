# 디자인·시각화

## unslop-anything

- **출처**: [erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything)
- **역할**: AI가 만든 티가 나는 UI·UX를 찾아 고친다. 진단(24점 채점) → 수정 방향 합의 → 단계별 수정(간격 → 색 → 아이콘 → 문구 → 글꼴 → 배치) → 검증 순서. 정적 탐지기(`detect.js`)가 포커스 제거, 색 점, 자리표시 라벨, 카드 속 카드 같은 패턴을 찾는다
- **언제 쓰는지**: 화면이 템플릿처럼 보일 때, 디자인 점검·다듬기·네이티브답게 만들기. 명령: `review`(진단만), `treat`(수정), `style <이름>`(material-you·ios-native·monochrome·editorial), `scan`, `follow-up`
- **쓸 수 있는 곳**: 웹(React·Vue·Svelte·Astro·HTML/CSS·Tailwind), 모바일(SwiftUI·Compose·React Native·Flutter 등). Claude Code·Codex·Cursor·Gemini CLI
- **설치**:

```
npx unslop-anything
/unslop-anything review
```

## anatomy

- **출처**: [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy)
- **역할**: 기술 개념을 실제 사물(시험 장치, 게이지, 서랍장 등)처럼 그린 정밀한 아이소메트릭 SVG 그림으로 만든다. 4단계 음영, 움직임, 실시간 수치 표시, WebGL 효과, A4 PDF 출력까지
- **언제 쓰는지**: 문서·블로그·랜딩 페이지에 넣을 설명 그림, 시스템·알고리즘 동작을 보여주는 인터랙티브 그림이 필요할 때
- **쓸 수 있는 곳**: 프레임워크 없는 TS/JS, React·Next.js
- **설치**:

```
npx skills add wheresryan22/anatomy
```
