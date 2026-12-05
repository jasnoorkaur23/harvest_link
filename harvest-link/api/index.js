// entry point used by Vercel (locally, server.js is used instead)
const app = require("../app");
const connectDB = require("../config/db");
const ensureAdmin = require("../config/seedAdmin");

let ready; // reuse the database connection between requests

module.exports = async function (req, res) {
    try {
        if (!ready) ready = connectDB().then(ensureAdmin);
        await ready;
    } catch (err) {
        ready = null; // try again on the next request
        console.error("Database connection failed:", err.message);
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        return res.end(JSON.stringify({ message: "Could not connect to the database." }));
    }
    return app(req, res);
};
