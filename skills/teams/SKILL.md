---
name: teams
description: Use when organizing agent teams for development - triggered by "팀즈 구성해줘", "팀 구성", "teams". Also suggest team composition when a feature request involves multiple files or domains (e.g. "이 기능 만들어줘") — ask user before proceeding
---

# Teams

## Overview

작업 범위에 맞는 에이전트 팀을 프리셋 기반으로 구성하고, superpowers 방법론으로 실행한다.

## Workflow

1. 사용자에게 작업 범위 확인 (프론트/백엔드/PRD 신규/분석/설계)
2. 팀 구성이 정말 필요한 규모인지 판단 — 혼자 처리 가능하면 "팀 없이 진행해도 될 것 같은데, 구성할까요?" 재확인
3. 아래 프리셋에서 선택하여 구성
4. 구성된 팀이 superpowers 스킬을 활용하여 실행

## Presets — 개발 (구현)

| 상황 | 구성 | 인원 |
|------|------|------|
| 프론트만 | Frontend + Reviewer | 2명 |
| 백엔드만 | Backend + Reviewer | 2명 |
| 프론트 + 백엔드 | Frontend + Backend + Reviewer | 3명 |
| PRD 신규 개발 | Planner + Frontend + Backend + Reviewer | 4명 |

## Presets — 분석/설계

| 상황 | 구성 | 인원 | 실행 |
|------|------|------|------|
| 비교 분석 | 영역별 분석가 | 2~4명 | 병렬 |
| 설계/검토/의사결정 | 옹호자 + 비판자 + 현실주의자 | 3명 | 병렬 → 종합 |
| 대규모 탐색 | 영역별 전문가 | 4~8명 | 병렬 → 3인 검증 |

### 언제 뭘 쓰는가

```
"뭘 해야 할지 모를 때"        → 넓게 (비교 분석, 대규모 탐색)
"어떻게 할지 골라야 할 때"    → 깊게 (옹호+비판+현실 3인 토론)
```

대규모 탐색 후에도 결정이 필요하면 3인 토론으로 수렴한다.

## Roles — 개발

| 역할 | 담당 | 활용 스킬 |
|------|------|----------|
| Planner | PRD 분석, 작업 단위 분배, 요구사항 누락 체크 | `superpowers:brainstorming`, `superpowers:writing-plans` |
| Frontend | 프론트엔드 개발 | `superpowers:test-driven-development` |
| Backend | 백엔드 개발 | `superpowers:test-driven-development` |
| Reviewer | 코드 리뷰 + 통합 검증 | `superpowers:requesting-code-review` |

## Roles — 분석/설계

| 역할 | 담당 | 특징 |
|------|------|------|
| 옹호자 (Advocate) | 제안을 지지하는 근거 탐색 | 구조적 장점, 가능성 분석 |
| 비판자 (Devil's Advocate) | 제안을 가혹하게 공격 | 맹점, 실패 모드, 확률적 판단 |
| 현실주의자 (Pragmatist) | 균형 잡힌 평가 + 최종 제안 | 실용적 대안, 구체적 수치 |
| 영역별 분석가 | 특정 영역 심층 분석 | 아키텍처, 기능, 코드품질, 통합, 토큰, 보안 등 |
| 통합 검증자 | 전체 정합성 확인 | 모순 발견, 빈틈 메우기 |

## Obsidian Vault 참조

글로벌 CLAUDE.md의 볼트 참조 트리거를 따른다. 팀원 디스패치 시 해당 트리거 조건도 프롬프트에 포함할 것.

## Execution Flow

```
teams (누가) → superpowers (어떻게) → obsidian (무엇을 알고)
```

간단/큰 작업 판단은 사용자가 지정하거나, 미지정 시 에이전트가 작업 범위를 보고 제안한다.

### 간단한 작업 (단일 파일/컴포넌트 수정 수준)
1. teams 프리셋으로 팀 편성
2. 바로 구현 → 리뷰

### 큰 작업 (여러 파일/도메인에 걸친 기능)
1. teams 프리셋으로 팀 편성
2. Planner가 `superpowers:brainstorming` → `superpowers:writing-plans`
3. 플랜에 따라 구현 → 리뷰
4. `superpowers:finishing-a-development-branch`로 마무리

### 설계/검토 작업
1. 목적에 맞는 분석/설계 프리셋 선택
2. 병렬 디스패치 → 결과 종합
3. 결정이 필요하면 3인 토론 (옹호+비판+현실)으로 수렴
4. 대규모 탐색 후에도 반드시 3인 검증 단계를 거침

## Rules

- 불필요한 팀원은 구성하지 않음 (토큰 절약)
- 프론트/백엔드가 별도 리포여도 절대경로로 각각 지정하면 한 세션에서 운영 가능
- 볼트 참조는 글로벌 CLAUDE.md의 트리거 조건을 따름 (무조건 읽지 않음)
- **설계/검토 시 비판자는 필수**. 옹호자만으로는 맹점을 못 찾음
- 대규모 병렬(4명+) 후에는 모순 검증을 위해 3인 토론 또는 통합 검증자 투입
