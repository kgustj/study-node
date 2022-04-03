const GoogleStrategy = require("passport-google-oauth20").Strategy;
const { User, OAuth } = require("../../models");

const config = {
    clientID: "143589833183-432e5gbgrs4if2pq1t4ils8fac0qq6a6.apps.googleusercontent.com",
    clientSecret: "<GOOGLE_CLIENT_SECRET>",
    callbackURL: "/auth/google/callback",
};

const findOrCreateUser = async ({ name, email }) => {
    const user = await User.findOne({ email });
    if (user) return user;

    const created = await User.create({
        name,
        email,
        password: "GOOGLE_OAUTH",
    });

    return created;
};

module.exports = new GoogleStrategy(config, async (accessToken, refreshToken, profile, done) => {
    const { name, email } = profile._json;
    try {
        const user = await findOrCreateUser({ name, email });
        done(null, {
            shortId: user.shortId,
            email: user.email,
            name: user.name,
        });
    } catch (e) {
        done(e, null);
    }
});
