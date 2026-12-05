const mongoose = require("mongoose");

// food photos are kept in the database, so they survive on hosts without permanent disk space
const imageSchema = new mongoose.Schema(
    {
        data: { type: Buffer, required: true },
        contentType: { type: String, required: true }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Image", imageSchema);
