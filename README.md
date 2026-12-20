# 2027 이사·입주 준비 가이드 사이트 (guide-site)

디비디비딥(DBDBDeep) **무제한·사전검수 없는 3개 캠페인**만 다루는 무자본 유입용 정적 가이드 사이트입니다.
스튜디오노운(StudioNoun) 톤 — 따뜻한 뉴트럴, 에디토리얼, 배너·팝업 없음.

## 페이지 구성

| 파일 | 내용 | 연결 캠페인 (CTA) |
|---|---|---|
| `index.html` | 2027 이사·입주 준비 체크리스트 & 무료 견적 비교 허브 | 없음 (4개 가이드로 연결) |
| `moving.html` | 포장이사·반포장이사 견적 비교 체크리스트 | 모두이사 (신규) `S00280362T` → `https://dbdbdeep.com/ma/link.php?lncd=S00280362TC06157056Z` |
| `curtain.html` | 거실·침실 맞춤 커튼·블라인드 시공 체크리스트 (순수 가이드 — 제휴 CTA 없음, 하단에서 `cleaning.html` 안내) | 없음 (커튼명장 `S00281518O`는 2026-12-21 총잔여DB 0건 종료로 링크·업체명 제거) |
| `small-moving.html` | 원룸·투룸 소형이사·반포장 체크리스트 | 용달이사참잘하는집 `S00282570I` → `https://dbdbdeep.com/ma/link.php?lncd=S00282570IC06157078N` |
| `cleaning.html` | 입주·이사·인테리어 청소 체크리스트 & 견적 준비 가이드 | 모두클린(신규) `S00281433E` → `https://dbdbdeep.com/ma/link.php?lncd=S00281433EC06160243R` |
| `assets/style.css` | 공통 스타일 (모바일 우선, 외부 폰트·이미지 없음) | — |
| `assets/app.js` | 체크리스트 진행률 + 브라우저(localStorage) 저장 | — |
| `sitemap.xml` | 5개 URL(허브 + 가이드 4종) | — |
| `robots.txt` | 전체 허용 + sitemap | — |
| `.nojekyll` | GitHub Pages Jekyll 처리 생략 | — |
| `qa/verify.py` | Playwright 자동 검증 (링크·자산·고지·오버플로·체크리스트) | — |
| `qa-report.json` | 최근 검증 결과 (5/5 PASS) | — |
| `screens/` | 모바일(390px)·데스크톱(1280px) 검증 스크린샷 | — |

## 필수 준수 사항 (모든 페이지에 반영됨)

- 최상단 고지 문구(첫 번째 표시 요소): `이 포스팅은 마케팅이즈 이벤트 참여를 위해 작성되었습니다.`
- 하단 제휴·대가 안내: 디비디비딥 제휴 마케팅 활동, 상담 승인 시 (주)마케팅이즈 수수료 지급, 이용자 추가 비용 없음, 개인정보 제공처 명시.
- 각 CTA 링크: `target="_blank" rel="sponsored nofollow noopener"`, CTA 바로 아래에도 제휴 고지.
- 제휴 CTA가 있는 3개 가이드 페이지(`moving.html`·`small-moving.html`·`cleaning.html`)는 히어로 영역(모바일 390px 첫 화면, 스크롤 없이 보임)에 상단 CTA 버튼(`class="btn-top"`)과 바로 아래 작은 문구 `제휴 링크 · 상담 승인 시 수수료 지급 (이용자 추가 비용 없음)`을 두고, 하단 CTA(`class="btn"`)도 그대로 유지합니다. 상단 버튼 문구: 포장이사 `무료 견적 바로 확인하기 →`, 소형이사 `소형이사 무료 견적 확인하기 →`, 입주청소 `입주청소 무료 견적 확인하기 →`. 링크 URL 텍스트는 화면에 노출하지 않습니다.
- `curtain.html`은 2026-12-21 커튼명장 종료(총잔여DB 0건)에 따라 제휴 CTA·업체명을 제거한 순수 가이드입니다. 하단 '다음에 읽어 보세요'에서 `cleaning.html`로 연결합니다.
- 사전 검수(소재 공유)가 필요하거나 채널이 제한된 캠페인, 별도 카탈로그 사이트 관련 내용·링크 없음.
- 금지된 모델(배우) 이미지·이름 없음 (이미지 자체가 0개인 순수 CSS/HTML 사이트).
- 캠페인 규칙을 사용자 눈높이로 안내:
  - 모두이사: 이사 예정일 60일 이내, 만 19세 이상, 제주도 제외, 이사일 미정·단순 용달·타사 계약 후 신청 제외.
  - 용달이사참잘하는집: 가정이사 투룸 이상부터 인정, 단순 운송(용달) 제외, 이사 예정일 90일 이내(신청일 2일 후 ~ 90일 이내 선택), 미성년자·해외 거주자 불가.
  - 모두클린(신규): 입주·이사·인테리어·사업장 청소 및 전문·코팅 시공, **청소 희망일이 신청일로부터 60일 이내**, 만 19세 이상, 해외 거주자 불가. **고객 오인 가능성이 있는 할인 문구 사용 금지**(페이지에 할인·이벤트·최저가 표현 없음).
  - 커튼명장(`S00281518O`): 2026-12-21 총잔여DB 0건 종료 — 링크·업체명 제거 완료.

## 로컬 미리보기

```bash
cd work/cpa/guide-site
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 열기
```

## 배포 — 별도 저장소 `living-guide` (기존 카탈로그 사이트와 완전 분리)

기존에 운영 중인 별도 카탈로그 사이트와 완전히 분리된 새 GitHub 저장소를 씁니다.
예상 공개 URL: `https://dkfqleldh4-prog.github.io/living-guide/`

**사용자 승인 후 실행할 명령 (gh CLI는 이미 로그인되어 있음):**

```bash
cd work/cpa/guide-site
git init -b main
git add .
git commit -m "Add StudioNoun 2027 living guide (moving / curtain / small-moving)"
gh repo create dkfqleldh4-prog/living-guide --public --source=. --push
# GitHub Pages 활성화 (main 브랜치 루트)
gh api -X POST repos/dkfqleldh4-prog/living-guide/pages \
  -f 'source[branch]=main' -f 'source[path]=/'
```

- 또는 GitHub 웹에서 저장소 `living-guide`를 Public으로 만든 뒤 **Settings → Pages → Deploy from a branch → main / (root)** 를 선택해도 됩니다.
- 배포 후 확인: `https://dkfqleldh4-prog.github.io/living-guide/` , `/moving.html` , `/curtain.html` , `/small-moving.html`
- 상대 경로만 사용하므로 프로젝트 하위 경로(`/living-guide/`)에서도 그대로 동작합니다.
- 배포 후 `work/cpa/promo-kit/` 의 `{{GUIDE_SITE_URL}}` 자리표시자를 위 주소로 바꿔 핀·블로그·쓰레드에 사용합니다.
- 나중에 링크를 바꾸려면 각 HTML의 `class="btn-top" href="..."`(상단)과 `class="btn" href="..."`(하단) — 페이지당 2곳, 총 6곳 — 을 수정하면 됩니다.

## 자동 검증

`qa/verify.py`는 로컬 HTTP 서버를 띄워 Playwright(Chromium)로 5개 페이지를 검사합니다.

```bash
export PYTHONPATH=/workspace/.pwlibs
export PLAYWRIGHT_BROWSERS_PATH=/workspace/.pw-browsers
export LD_LIBRARY_PATH=/workspace/.pw-sysroot/usr/lib/x86_64-linux-gnu:/workspace/.pw-sysroot/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH
python3 work/cpa/guide-site/qa/verify.py
```

검사 항목: 페이지 상태 200, 실패 요청·콘솔 오류 0, 내부 링크·자산 존재, 최상단 고지 문구 일치, 하단 제휴 고지, CTA URL·rel·target, 상단 히어로 CTA(문구·URL·rel·target·390x844 첫 화면 안에 표시·바로 아래 제휴 문구·원본 URL 텍스트 비노출), 320/360/390/768/1280px 가로 오버플로 없음, 체크리스트 10개 토글·진행률·새로고침 후 유지, 한국어 렌더링.
결과: `qa-report.json` (2026-12-21 기준 **5/5 PASS**).
