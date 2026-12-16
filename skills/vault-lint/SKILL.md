---
name: vault-lint
description: 옵시디언 볼트 건강 점검 - "볼트 점검해줘", "vault-lint"
---

# vault-lint

## 개요
프로젝트별 옵시디언 위키의 건강 상태를 점검한다. 자동 수정 없이 리포트만 출력한다.

## 입력
- 프로젝트명 (선택). 미지정 시 vault/projects/ 하위 전체 프로젝트 대상

## 점검 항목

### 1. 고아 페이지
- 프로젝트 폴더 내 .md 파일 목록과 _index.md 항목을 비교
- _index.md에 없는 .md 파일을 고아 페이지로 보고
- 제외: _index.md 자체, 버그_목록.md (프로젝트 루트 관리 파일), _private/ 내 파일

### 2. 깨진 링크
- 모든 .md 파일에서 [[wiki-link]] 패턴을 추출
- 타겟 파일이 존재하지 않으면 깨진 링크로 보고
- 제외: _private/ 내 파일은 스캔 대상에서 제외 + _private/를 가리키는 링크도 점검 제외

### 3. _index.md 불일치
- _index.md에 등재됐으나 실제 파일이 없는 항목을 보고

### 4. 90일 미갱신 (domain/, code-guide/만)
- `git log -1 --format=%ci -- {file}` 명령으로 최종 수정일 추출
- domain/과 code-guide/ (하위 web/, api/ 포함) 폴더의 파일만 대상
- 오늘 기준 90일 초과 시 보고
- code-lookup/, troubleshooting/, meetings/, installer/는 미갱신이 정상이므로 제외

## 출력 형식

프로젝트별로 아래 형식으로 출력한다:

```
## vault-lint 결과: {project-name}

### 고아 페이지 (N건)
- path/to/orphan.md

### 깨진 링크 (N건)
- file.md → [[missing-target]]

### _index.md 불일치 (N건)
- _index.md에 있지만 파일 없음: [[missing-file]]

### 90일 미갱신 — domain/, code-guide/ (N건)
- domain/some-doc.md (최종: 2026-01-05)

---
문제 없음 시: "모든 점검 항목 통과"
문제 있음 시: "N건 발견 — 자동 수정 없음, 검토 후 조치하세요."
```

## Workflow
1. 대상 프로젝트 결정 (입력값 또는 전체)
2. 각 프로젝트에 대해:
   a. _index.md 읽기
   b. 프로젝트 폴더 내 .md 파일 목록 수집 (Glob)
   c. 고아 페이지 점검 (_index.md 항목과 파일 목록 비교)
   d. 모든 .md 파일에서 [[wiki-link]] 추출 후 타겟 존재 확인 (Grep + Glob)
   e. _index.md 항목의 실제 파일 존재 확인
   f. domain/, code-guide/ 파일에 대해 git log로 최종 수정일 확인 (Bash)
3. 결과를 출력 형식에 맞춰 보고
