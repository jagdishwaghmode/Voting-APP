const jwt = require("jsonwebtoken");
const User = require("../models/user");

async function verifyAdmin(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.redirect("/login");
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "J@gdish03");

        const user = await User.findById(decoded.userId);

        if (!user || user.role !== "admin") {
            return res.status(403).send("Access denied");
        }

        req.user = user; // optional
        next();
    } catch (err) {
        return res.redirect("/login");
    }
}

module.exports = verifyAdmin;
