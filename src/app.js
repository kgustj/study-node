const express = require("express");
const app = express();
const passport = require("passport");
const dotenv = require("dotenv").config();
const path = require("path");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const logger = require("morgan");
const dayjs = require("dayjs");

const loginRequired = require("./middlewares/login-required");
const getUserFromJWT = require("./middlewares/get-user-from-jwt");

const indexRouter = require("./routes");
const postsRouter = require("./routes/posts");
const usersRouter = require("./routes/users");
const authRouter = require("./routes/auth");
require("./passport")();

const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/crudboard");
const db = mongoose.connection;
db.on("error", (error) => console.log("❌ DB Error:", error));
db.once("open", () => console.log("✅ Connected to DB"));

// app.locals - JavaScript 객체이며, property들은 애플리케이션 내의 지역 변수들이다.
app.locals.formatDate = (date) => {
    return dayjs(date).format("YYYY-MM-DD HH:mm:ss");
};

app.set("view engine", "pug");
app.set("views", process.cwd() + "/src/views");

app.use(logger("dev"));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

// passport init middlewares
app.use(
    session({
        secret: "elice",
        resave: false,
        saveUninitialized: true,
    }),
);
app.use(passport.initialize());
app.use(passport.session());
app.use(getUserFromJWT);

app.use("/", indexRouter);
app.use("/posts", loginRequired, postsRouter);
app.use("/users", loginRequired, usersRouter);
app.use("/auth", authRouter);

// render the error page
app.use((err, req, res, next) => {
    res.json({ error: err.message }).status(err.status || 500);
});

const PORT = 7936; // process.env.PORT
app.listen(PORT, () => console.log(`✅ Running on http://localhost:${PORT} 🚀`));
