# 케미체크119 현장 대응 대시보드

상황실 담당자가 전화 전사를 검토하고 현장 대원이 물질 후보별 공식 자료를 찾아보는 React 대시보드

[샘플 신고 데모](https://chemicheck119-lab.github.io/front/)　첫 화면에서 샘플 신고를 열어 합성 전사 수정부터 승인까지 체험

## 아키텍처

![전화 전사 검토부터 현장 물질 확인을 거쳐 대응 기록을 남기는 과정](docs/architecture/repository.png)

## 주요 기술

**React** TypeScript로 신고 접수부터 현장 확인까지 필요한 화면 구현

**EventSource** 사건별 SSE를 구독해 새 전사를 표시하고 뒤늦게 도착한 이전 버전은 제외

**OpenAPI** 백엔드 계약을 기준으로 TypeScript 타입 생성

**Vite** 서버 연동 또는 오프라인 시연 용도에 맞춰 웹 번들 생성

## 신고 한 건의 화면 흐름

**전화 접수** 상황실에서 사건을 접수 대기로 등록한 뒤 통화 중 신고자 발화를 화면에서 확인

**전사 검토** 통화 종료 후 담당자가 최종 전사를 검토하고 필요한 문구를 수정한 뒤 승인본으로 분석 요청

**물질 확인** 현장 대원이 후보의 공식 출처를 조회하고 사고 물질부터 시설 물질까지 CAS 번호 두 개를 확인한 뒤 조합 규칙 결과 표시

![공모전 시연 화면에 표시된 물질 검색 후보](docs/screenshots/03-substance-search.jpg)

## 공모전 검증 기록

공개 합성 시연에서는 대응 기록을 JSON 파일로 내려받는 기능 제공

[전사 이벤트 테스트](src/api/phone.test.ts)에서 다른 사건의 발화를 화면에서 제외하는 동작 확인

[화면 복원 테스트](src/pages/IntegratedMainPage.phone.test.tsx)에서 재접속 후에도 최종 전사를 승인하기 전까지 분석을 차단하는 동작 확인

[10월 2일 프론트엔드 검증 기록](https://github.com/chemicheck119-lab/front/actions/runs/37003406067)　[백엔드 연동 계약](contracts/README.md)
