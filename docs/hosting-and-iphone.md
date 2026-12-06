# 온라인 호스팅과 iPhone 사용

## 배포 선택

앱스토어 등록은 필요하지 않습니다. 앱을 HTTPS 정적 호스트에 배포하고 Safari에서 열면 됩니다. GitHub Actions가 `dist/`를 빌드하도록 `.github/workflows/pages.yml`을 준비했습니다.

현재 GitHub 저장소는 **비공개**입니다. GitHub 공식 문서상 Pages는 GitHub Free 개인 저장소에서는 공개 저장소에만 제공되고, Pro/Team/Enterprise는 비공개 저장소에서도 쓸 수 있습니다. 단, 비공개 저장소에서 만든 Pages 사이트도 인터넷에 공개될 수 있습니다. 따라서 저장소를 공개로 바꾸지 않고, Pages workflow도 자동 실행하지 않도록 설정했습니다.

GitHub Enterprise Cloud에서는 Pages 프로젝트 사이트의 접근 범위를 private로 설정할 수 있습니다. 개인용 GitHub Pages의 일반 공개 사이트와 구분하세요.

선택지는 다음과 같습니다.

1. 계정이 private-repository Pages를 지원하면 저장소에서 **Settings → Pages → Build and deployment → GitHub Actions**를 선택하고 사용자가 workflow를 수동 실행합니다. 사이트 URL은 GitHub 설정의 **Visit site**에서 확인합니다.
2. 플랜이 지원하지 않으면 Vercel에서 GitHub 계정으로 비공개 저장소를 import할 수 있습니다. 개인 계정 저장소 지원과 팀 저장소 조건은 배포 계정 플랜 및 권한에 따라 달라집니다. **Framework: Other, Build command: `npm run build`, Output directory: `dist`**로 정적 배포를 설정할 수 있습니다.
3. 두 경우 모두 배포 URL이 누구나 열 수 있는 공개 URL인지 확인한 뒤 사용합니다. 비공개 교육 공간이 필요하다면 인증을 제공하는 호스트를 별도로 구성해야 합니다. 이 초기 버전에는 로그인·사용자별 동기화가 없습니다.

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
