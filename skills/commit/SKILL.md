---
name: commit
description: Use when committing code changes - triggered by "커밋해줘", "커밋", "commit", or any context where staged changes need to be committed with a JIRA-formatted message
---

# Commit

## Overview

JIRA 번호를 브랜치명에서 추출하고, 변경 내용을 분석해 커밋 메시지를 자동 생성하는 워크플로우.

## Workflow

1. `git diff --cached`로 스테이지된 변경사항 확인
2. 브랜치명에서 JIRA 번호 추출 (예: `feature/kimminsu/PHAROS-8388` → `PHAROS-8388`)
3. 변경 내용 분석 후 TYPE 자동 판단

| TYPE | 용도 |
|------|------|
| FEAT | 새 기능 |
| FIX | 버그 수정 |
| UPDATE | 기존 기능 수정/개선 |
| REFACTOR | 리팩토링 |
| ADD | 파일/리소스 추가 |
| REMOVE | 파일/리소스 삭제 |
| STYLE | 포맷팅, 코드 스타일 |

4. 커밋 메시지 형식: `[JIRA-NUMBER][TYPE] 설명`
5. 메시지를 보여주고 사용자 확인 후 커밋
6. 푸시는 하지 않음
