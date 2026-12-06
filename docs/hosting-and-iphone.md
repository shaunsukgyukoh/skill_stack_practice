# 온라인 호스팅과 iPhone 사용

## 배포 선택

앱스토어 등록은 필요하지 않습니다. 앱을 HTTPS 정적 호스트에 배포하고 Safari에서 열면 됩니다. GitHub Actions가 `dist/`를 빌드하도록 `.github/workflows/pages.yml`을 준비했습니다.

GitHub 저장소는 **공개**이며 GitHub Free Pages로 배포했습니다. [Stack Path 열기](https://shaunsukgyukoh.github.io/skill_stack_practice/). `.github/workflows/pages.yml`은 `main` push 후 빌드·배포하고 수동 실행도 지원합니다. 초기 배포는 run [47674247042](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47674247042)이 통과했습니다. 2026-12-07 콘텐츠 확장 배포는 PR [#2](https://github.com/shaunsukgyukoh/skill_stack_practice/pull/2)이 commit `e8981b9`로 병합된 뒤 quality run [47691165571](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47691165571)과 Pages run [47691165503](https://github.com/shaunsukgyukoh/skill_stack_practice/actions/runs/47691165503)이 성공했습니다. 공개 URL, 심화 콘텐츠 파일, 팀 실습 자료, 새 평가 코드에서 새 문항/진단 기능을 HTTP 200과 현재 콘텐츠 문자열로 확인했습니다.

GitHub Enterprise Cloud에서는 Pages 프로젝트 사이트의 접근 범위를 private로 설정할 수 있습니다. 개인용 GitHub Pages의 일반 공개 사이트와 구분하세요.

선택지는 다음과 같습니다.

1. `.github/workflows/pages.yml`이 `main` push마다 테스트·빌드·배포합니다. 필요하면 저장소의 **Actions → Deploy Stack Path to GitHub Pages → Run workflow**로 수동 실행할 수 있습니다.
2. 현재 사이트 주소는 [https://shaunsukgyukoh.github.io/skill_stack_practice/](https://shaunsukgyukoh.github.io/skill_stack_practice/)입니다. GitHub의 **Settings → Pages → Visit site**에서도 확인할 수 있습니다.
3. 대체 정적 호스트로는 Vercel이 있습니다. **Framework: Other, Build command: `npm run build`, Output directory: `dist`**를 사용하고 GitHub 계정에서 이 공개 저장소를 import할 수 있습니다.

GitHub Pages 사이트는 공개 URL입니다. 로그인이나 사용자별 서버 저장은 이 버전에 포함되지 않습니다.

GitHub Pages와 Vercel은 배포 제공자이며, 앱은 외부 AI API를 호출하지 않습니다. 퀴즈 결과는 서비스로 전송하지 않습니다. 공개 URL을 사용해도 사용자별 진도는 각 iPhone 브라우저에 보관됩니다.

## iPhone Safari에서 추가하기

1. 배포된 `https://` URL을 iPhone의 **Safari**에서 엽니다.
2. 페이지 메뉴/공유 버튼을 눌러 **홈 화면에 추가**를 선택합니다.
3. “웹 앱으로 열기(Open as Web App)” 옵션이 표시되면 켠 뒤 **추가**를 탭합니다.
4. 홈 화면의 아이콘을 열어 강의와 진단이 잘 보이는지 확인합니다. 네트워크를 잠시 끊고 이전에 열었던 강의가 열리는지도 직접 점검할 수 있습니다.

최근 방문 화면은 PWA 캐시에 들어갈 수 있지만 첫 방문·콘텐츠 업데이트에는 인터넷 연결이 필요합니다. 진도는 해당 브라우저 저장 공간에 있으므로 iPhone을 교체하거나 브라우저 데이터를 비우기 전에 앱의 **설정과 백업**에서 JSON을 저장하세요. 백업은 암호화되지 않으므로 민감한 내용을 넣지 마세요.

## 출처

- [Apple Support: iPhone에서 Safari 웹사이트를 앱처럼 열기](https://support.apple.com/en-ie/guide/iphone/iphea86e5236/27/ios/27)
- [Apple Support: Safari 웹사이트를 iPhone 홈 화면에 추가](https://support.apple.com/guide/iphone/bookmark-a-website-iph42ab2f3a7/27/ios/27)
- [GitHub Docs: GitHub Pages 사이트 만들기와 요금제 범위](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Vercel Docs: Git 저장소를 연결하고 배포하기](https://vercel.com/docs/git)
