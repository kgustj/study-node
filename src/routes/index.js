const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const sendMail = require("../utils/send-mail");
const generatePassword = require("../utils/generate-password");
const { User } = require("../models");

router.get("/", (req, res) => {
    if (req.user) {
        return res.redirect("/posts");
    }
    return res.redirect("/login");
});

router.get("/login", (req, res, next) => {
    return res.render("user/login");
});

router.get("/join", (req, res, next) => {
    return res.render("user/join");
});

router.post("/join", async (req, res, next) => {
    try {
        const { email, name, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 5);
        const user = await User.create({
            email,
            name,
            password: hashedPassword,
        });

        // return res.json({ result: "success" });
        res.redirect("/");
    } catch (err) {
        next(err);
    }
});

router.get("/logout", (req, res, next) => {
    res.cookie("token", null, { maxAge: 0 });
    res.redirect("/");
});

router.get("/reset-password", (req, res, next) => {
    res.render("user/reset-password");
});

router.post("/reset-password", async (req, res, next) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error("해당 메일로 가입된 사용자가 없습니다.");
        }

        const newPassword = generatePassword();

        await User.updateOne(
            { email },
            {
                password: await bcrypt.hash(newPassword, 5),
                passwordReset: true,
            },
        );

        await sendMail(email, "임시 비밀번호가 발급되었습니다", `회원님의 임시 비밀번호는 [${newPassword}] 입니다.`);
        return res.json({ result: "success" });
    } catch (err) {
        next(err);
    }
});

router.get("/change-password", (req, res, next) => {
    res.render("user/change-password");
});

router.post("/change-password", async (req, res, next) => {
    try {
        const { currentPassword, password } = req.body;
        const user = await User.findOne({ shortId: req.user.shortId });
        await !bcrypt.compare(currentPassword, user.password);
        if (await !bcrypt.compare(currentPassword, user.password)) {
            throw new Error("임시 비밀번호가 일치하지 않습니다.");
        }

        await User.updateOne(
            { shortId: user.shortId },
            {
                password: await bcrypt.hash(password, 5),
                passwordReset: false,
            },
        );

        return res.json({ result: "success" });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
