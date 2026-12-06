# 실시간 친구 · 댓글 켜는 방법 (Firebase, 무료)

1. https://console.firebase.google.com 에서 **프로젝트 추가** (구글 애널리틱스는 꺼도 돼요).
2. **빌드 → Authentication → 시작하기 → 로그인 방법 → 익명** 을 사용 설정해요.
3. **빌드 → Firestore Database → 데이터베이스 만들기** (위치: asia-northeast3 서울, 프로덕션 모드).
   만든 뒤 **규칙** 탭에 이 폴더의 `firestore.rules` 내용을 통째로 붙여넣고 **게시**해요.
4. 톱니바퀴 **프로젝트 설정 → 일반 → 내 앱 → 웹(</>)** 앱을 추가하고, 나오는 `firebaseConfig` 값
   (apiKey, authDomain, projectId, appId)을 `firebase-config.js` 에 붙여넣어요.
5. **Authentication → 설정 → 승인된 도메인**에 배포한 주소(예: `내아이디.github.io`, `xxx.netlify.app`)를 추가해요.
6. 파일들을 다시 올리면 친구 탭에 **내 친구 코드**가 나타나요.

## 알아둘 점
- apiKey는 비밀번호가 아니에요. 데이터는 `firestore.rules` 가 지켜줘요.
- 현재 제공된 규칙은 인증된 모든 사용자에게 공유 목표 읽기를 허용합니다. 친구만 접근하도록 하려면 별도 접근 제어를 구현하고 검증한 뒤 Firebase를 활성화하세요. 공유하지 않은 목표와 사진은 서버에 올라가지 않아요.
- 로그인 없이(익명) 쓰기 때문에, 브라우저 데이터를 지우면 내 계정(코드)도 새로 만들어져요.
