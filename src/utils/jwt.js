const jwt = require("jsonwebtoken");

const secret = process.env.JWT_SECRET;

exports.secret = secret;

exports.getUserToken = (user) => {
    return jwt.sign(user, secret);
};

exports.setUserToken = (res, user) => {
    const token = jwt.sign(user, secret);
    return res.cookie("token", token);
};
