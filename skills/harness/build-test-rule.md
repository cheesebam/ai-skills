---
title: 테스트
kind: rule
enabled: true
order: 10
appliesTo: [central, worker]
keywords: []
---
# 빌드 · 테스트 규칙

모든 프로젝트 공통. 빌드와 테스트는 **고친 곳만 짧게** 돌리고, 전체 확인은 머지 · CI 때 한다.

## 왜

한 프로젝트 한 달 작업 로그를 세어 보니 단위 테스트 실행의 약 43%, 빌드의 약 38% 가 실패였다. 상당수는 버그 검출이 아니라 아래에서 나왔다.

- 테스트를 먼저 쓰고 일부러 실패시키는 단계
- 빌드 없이 코드를 쓰고 마지막에 몰아 빌드해 생긴 컴파일 오류 왕복
- 환경 · 공통 코드가 통째로 깨진 상태에서 같은 테스트 반복 실행

그 결과 빌드 15~20분, 테스트 30분씩 기다리는 일이 생겼다.

## 규칙

| 번호 | 규칙 | 효과 |
|---|---|---|
| 1 | **고친 모듈만 빌드, 고친 곳 테스트만** — 전체 빌드 · 전체 테스트 금지 | 가장 큼 |
| 2 | **같은 실패 2번이면 멈춤** — 같은 테스트 · 같은 컴파일 오류가 두 번 실패하면 더 돌리지 않고 원인 보고 | 반복 실행 차단 |
| 3 | **실패 먼저 보는 단계 생략** — 테스트를 쓰면 구현까지 맞춘 뒤 한 번만 실행 | 실행 횟수 절반 |
| 4 | **변형 빌드(에디션 · 플랫폼 · 플레이버 여러 벌)는 머지 때만** — 작업 중엔 기본 하나 | 반영 전 대기 감소 |
| 5 | **코드 쓸 때 시그니처 · import 를 읽어서 맞춤** | 컴파일 실패 왕복 감소 |
| 6 | **큰 작업은 처음에 2~3개로 쪼개 에이전트 동시 실행** — 겹치지 않는 파일 단위 | 전체 대기 감소 |
| 7 | **빌드 요청은 빌드 + 실행만** — 테스트 · 린트를 덧붙이지 않음 | 요청 범위 밖 시간 제거 |
| 8 | **앱 · 장비가 돌고 있으면 빌드 전에 묻기** — 빌드가 실행 중인 작업을 끊을 수 있음 | 사고 방지 |

## 언제 무엇을 돌리나

| 시점 | 빌드 | 테스트 |
|---|---|---|
| 브랜치 작업 중 | 고친 모듈만 | 고친 곳만 필터, 다시 빌드하지 않음 |
| 실행 파일 · 미리보기 요청 | 실행 대상만 | 돌리지 않음 (요청 시만) |
| 머지 · 반영 | 변형 전부 | CI 에 맡김 (CI 없으면 이때 전체 1회) |

전체 테스트 · 전체 검사 스크립트 · 린트 전체는 브랜치 작업 중에 돌리지 않는다.

## 도구별 예시

```sh
# .NET — 프로젝트 하나 빌드, 필터 테스트
dotnet build path/to/Project.csproj
dotnet test path/to/Tests.csproj --no-build --filter "FullyQualifiedName~ClassA|FullyQualifiedName~ClassB"

# JS/TS (Jest · Vitest) — 고친 파일 관련 테스트만
npx jest --findRelatedTests src/a.ts src/b.ts
npx vitest related src/a.ts --run
npx tsc --noEmit -p packages/app      # 타입 확인은 고친 패키지만

# Python (pytest)
pytest tests/test_a.py -k "name" -x

# Gradle / Maven — 모듈 하나
./gradlew :module:test --tests "com.x.ClassA"
mvn -pl module -am test -Dtest=ClassA

# 모노레포 — 바뀐 것만
npx turbo run build test --filter=...[origin/main]
npx nx affected -t build test
```

## 에이전트에게 맡길 때

지시에 아래를 그대로 넣는다.

> 고친 모듈만 빌드하고, 고친 곳 테스트만 필터로 한 번 돌린다. 실패부터 보는 단계는 하지 않는다. 같은 실패가 2번이면 멈추고 원인을 보고한다. 전체 테스트 · 전체 검사 스크립트 · 변형 빌드는 돌리지 않는다.
