const jwt = require("jsonwebtoken");
const User = require("../models/user");

async function optionalAuth(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        req.user = null;
        req.userId = null;
        return next();
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "J@gdish03");
        const user = await User.findById(decoded.userId);
        req.user = user;
        req.userId = decoded.userId;
        next();
    } catch (err) {
        req.user = null;
        req.userId = null;
        next();
    }
}

module.exports = optionalAuth;

