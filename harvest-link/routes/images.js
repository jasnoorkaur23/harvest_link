const express = require("express");
const Image = require("../models/Image");

const router = express.Router();

// GET /api/images/:id  (public, because <img> tags can't send a token)
router.get("/:id", async (req, res) => {
    try {
        const image = await Image.findById(req.params.id);
        if (!image) {
            return res.status(404).json({ message: "Image not found." });
        }
        res.set("Content-Type", image.contentType);
        res.set("X-Content-Type-Options", "nosniff");
        res.send(image.data);
    } catch (err) {
        res.status(404).json({ message: "Image not found." });
    }
});

module.exports = router;
