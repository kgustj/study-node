const express = require("express");
const router = express.Router();
const { User, Post } = require("../models");

router.get("/", async (req, res, next) => {
    try {
        if (req.query.write) {
            return res.render("post/edit");
        }
        const page = Number(req.query.page || 1);
        const perPage = Number(req.query.perPage || 10);

        const [posts, totalPage] = await Post.getPaginatedPosts({}, page, perPage);

        // return res.json({ posts, page, perPage, totalPage });
        return res.render("post/list", { posts, page, perPage, totalPage, path: req.baseUrl });
    } catch (err) {
        next(err);
    }
});

router.get("/:shortId", async (req, res, next) => {
    try {
        const { shortId } = req.params;
        const post = await Post.findOne({ shortId }).populate("author");

        if (req.query.edit) {
            res.render("post/edit", { post });
            return;
        }

        // return res.json(post);
        return res.render("post/view", { post });
    } catch (err) {
        next(err);
    }
});

router.post("/", async (req, res, next) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            throw new Error("제목과 내용을 입력 해 주세요");
        }

        const author = await User.findOne({ shortId: req.user.shortId });

        const post = await Post.create({ title, content, author });
        return res.json(post);
    } catch (err) {
        next(err);
    }
});

router.post("/:shortId", async (req, res, next) => {
    try {
        const { shortId } = req.params;
        const { title, content } = req.body;

        if (!title || !content) {
            throw new Error("제목과 내용을 입력 해 주세요");
        }
        const post = await Post.findOne({ shortId }).populate("author");
        if (post.author.shortId !== req.user.shortId) {
            throw new Error("권한이 없습니다.");
        }

        const updatedPost = await Post.findOneAndUpdate({ shortId }, { title, content });
        res.json(updatedPost);
    } catch (err) {
        next(err);
    }
});

router.delete("/:shortId", async (req, res, next) => {
    try {
        const { shortId } = req.params;
        const post = await Post.findOne({ shortId }).populate("author");
        if (post.author.shortId !== req.user.shortId) {
            throw new Error("권한이 없습니다.");
        }

        await Post.deleteOne({ shortId });

        return res.json({ result: "success" });
    } catch (err) {
        next(err);
    }
});

router.get("/:shortId/comments", async (req, res, next) => {
    try {
        const { shortId } = req.params;
        const post = await Post.findOne({ shortId });

        await User.populate(post.comments, { path: "author" });

        return res.json(post.comments);
    } catch (err) {
        console.log(err);
        next(err);
    }
});

router.post("/:shortId/comments", async (req, res, next) => {
    try {
        const { shortId } = req.params;
        const { content } = req.body;
        const author = await User.findOne({ shortId: req.user.shortId });

        await Post.updateOne(
            { shortId },
            {
                $push: { comments: { content, author } },
            },
        );

        return res.json({ result: "success" });
    } catch (err) {
        console.log(err);
        next(err);
    }
});

module.exports = router;
