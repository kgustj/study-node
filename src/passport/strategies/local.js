const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");
const { User } = require("../../models");

const config = {
    usernameField: "email",
    passwordField: "password",
};

const local = new LocalStrategy(config, async (email, password, done) => {
    try {
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error("회원을 찾을 수 없습니다.");
        }
        if (await !bcrypt.compare(password, user.password)) {
            throw new Error("비밀번호가 일치하지 않습니다.");
        }

        done(null, {
            shortId: user.shortId,
            email: user.email,
            name: user.name,
            passwordReset: user.passwordReset,
        });
    } catch (err) {
        done(err, null);
    }
});

module.exports = local;
