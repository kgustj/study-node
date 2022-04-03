const express = require("express");
const router = express.Router();
const { User, Post } = require("../models");

router.get("/:shortId/posts", async (req, res) => {
    try {
        const { shortId } = req.params;
        const user = await User.findOne({ shortId });

        const page = Number(req.query.page || 1);
        const perPage = Number(req.query.perPage || 10);

        const [posts, totalPage] = await Post.getPaginatedPosts({ author: user }, page, perPage);

        return res.json({ posts, page, perPage, totalPage, user });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
