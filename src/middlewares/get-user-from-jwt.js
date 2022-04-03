const passport = require("passport");

module.exports = (req, res, next) => {
    if (!req.cookies.token) {
        next();
        return;
    }
    // 기본적으로 인증이 성공하면 속성이 인증된 사용자로 설정되고 세션이 설정되고 스택의 다음 함수가 호출된다.
    // 이 다음 기능은 일반적으로 사용자를 대신하여 요청을 처리하는 애플리케이션별 로직이다.
    // 실패하면 401 상태로 응답하고, 성공하면 다음 핸들러가 호출되어서 'req.user' 속성이 인증된 사용자로 설정된다.
    // { session: false }를 통해 로그인 세션을 유지하지 않을 수 있다. API 서버는 유지하지 않는게 안전.
    return passport.authenticate("jwt", { session: false })(req, res, next);
};
