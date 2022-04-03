const express = require("express");
const router = express.Router();
const passport = require("passport");
const { getUserToken, setUserToken } = require("../utils/jwt");

router.post("/", passport.authenticate("local", { session: false }), (req, res) => {
    // const token = getUserToken(req.user);
    // return res.json({ token });
    setUserToken(res, req.user);
    return res.redirect("/");
});

router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get("/google/callback", passport.authenticate("google", { session: false }), (req, res) => {
    // const token = getUserToken(req.user);
    // return res.json({ token });
    setUserToken(res, req.user);
    return res.redirect("/");
});

module.exports = router;
