const multer = require("multer");

// keep the file in memory; the route then saves it to MongoDB
const storage = multer.memoryStorage();

function imageFilter(req, file, cb) {
    const ok = /^image\/(jpeg|png|webp|gif)$/.test(file.mimetype);
    if (!ok) {
        return cb(new Error("Only JPG, PNG, WEBP or GIF images are allowed."));
    }
    cb(null, true);
}

const upload = multer({
    storage: storage,
    fileFilter: imageFilter,
    limits: { fileSize: 2 * 1024 * 1024 } // 2 MB
});

module.exports = upload;
