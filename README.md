# study-node

Node.js·Express로 만든 게시판(crudboard) 연습입니다. 엘리스 AI 트랙 4기(2022.03~04) 중 개인적으로 공부하며 만들었고, 엘리스 GitLab에서 옮겨 왔습니다.

## 기능

- 회원가입·로그인: 아이디/비밀번호(Passport local), Google 로그인(Passport Google OAuth), JWT
- 게시글 작성·수정·삭제, 댓글, 페이지네이션
- 비밀번호 재설정 메일 발송 (nodemailer)

## 기술

Node.js, Express, MongoDB(Mongoose), Pug, Passport, JWT, Babel

## 실행

1. `npm install`
2. 로컬 MongoDB(`mongodb://127.0.0.1:27017/crudboard`)를 켜고, `.env`에 `JWT_SECRET`을 넣기
   - Google 로그인을 쓰려면 `src/passport/strategies/google.js`의 `<GOOGLE_CLIENT_SECRET>`을 실제 값으로 바꾸기
   - 비밀번호 재설정 메일은 `src/utils/send-mail.js`의 Gmail 계정 설정 필요
3. `npm start`
