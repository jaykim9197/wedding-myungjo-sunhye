# 모바일 청첩장 커스터마이징 & 배포 가이드

## 1. 내 사진 & 예식 정보 바꾸기
1. `public/images/` 폴더에 본인의 웨딩 사진들을 넣어주세요. (예: `main.jpg`, `intro.jpg`, `groom.jpg`, `bride.jpg`, `gallery-01.jpg` 등)
2. `src/data/wedding.ts` 파일을 열고 이름, 혼주 성함, 연락처, 예식 일시, 예식장 주소·좌표, 계좌번호, 타임라인 문구, 사진 경로(`/images/...`)를 수정하세요.
3. 본인 BGM(MP3)을 쓰고 싶다면 `public/audio/bgm.mp3` 파일을 추가하고 `src/data/wedding.ts`의 `bgm.audioSrc` 주석을 해제하세요. (미설정 시 내장 오르골 피아노 사운드가 재생됩니다.)

---

## 2. 카카오톡 · 문자 공유 썸네일 (OG 이미지) 세팅
1. 공유 시 보여줄 대표 썸네일 사진을 `public/og-thumbnail.jpg`로 덮어쓰세요.
   - 권장 비율: `1200 x 630` (가로형) 또는 `800 x 1000` (카카오톡 세로형)
   - 용량: 500KB 이하 JPG 권장 (카톡 로딩 속도 최적화)
2. `index.html` 상단의 아래 4줄을 실제 배포 주소와 예식 정보로 수정하세요.
   - `<title>`
   - `og:url` (예: `https://minjun-seoyoon.pages.dev/`)
   - `og:title`, `og:description`
   - `og:image` (반드시 `https://...` 절대 경로로 입력!)
3. **카카오톡 썸네일이 수정 후에도 예전 이미지로 보일 때**:
   - [카카오 공유 디버거](https://developers.kakao.com/tool/debugger/sharing)에서 배포 URL을 입력하고 **캐시 초기화**를 누르면 즉시 새 썸네일이 반영됩니다.
4. (선택) 노란색 **"카카오톡으로 초대장 보내기"** 버튼에서 커스텀 피드 카드를 띄우려면 [Kakao Developers](https://developers.kakao.com)에서 앱 생성 → 플랫폼(Web)에 배포 도메인 등록 → JavaScript 키를 환경변수 `VITE_KAKAO_JS_KEY`에 넣으세요. (미입력 시에도 모바일 기본 공유 시트 / 주소 복사로 자동 동작합니다.)

---

## 3. Supabase 연동 (방명록 · RSVP · 하객 스냅)
1. Supabase 대시보드 → **SQL Editor**에서 [`supabase/schema.sql`](supabase/schema.sql) 내용을 붙여넣고 실행하세요.
2. 프로젝트 루트에 `.env` 파일을 만들고(`.env.example` 참고) 아래 값을 채우세요.
   ```env
   VITE_SUPABASE_URL=https://본인프로젝트.supabase.co
   VITE_SUPABASE_ANON_KEY=본인_anon_key
   ```
3. 하객이 제출한 참석의사(`rsvp_responses`), 방명록(`guestbook_entries`), 스냅 사진(`wedding-snaps` 버킷)은 Supabase Table Editor / Storage에서 바로 확인·엑셀(CSV) 내보내기 할 수 있습니다.

---

## 4. Cloudflare Pages 배포 & 주소 연결
1. 이 폴더를 GitHub 저장소에 push 합니다.
2. [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. 빌드 설정:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. **Environment variables**에 `.env`에 넣었던 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (선택: `VITE_KAKAO_JS_KEY`) 추가 후 배포!
5. 배포 완료 후 `https://원하는이름.pages.dev` 주소가 즉시 발급되며, **Custom domains** 탭에서 개인 도메인(예: `wedding.mydomain.kr`)도 무료 SSL로 바로 연결할 수 있습니다.
