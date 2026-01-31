const jwt = require("jsonwebtoken");

function verifyUser(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.redirect("/login");
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "J@gdish03");
        req.userId = decoded.userId;
        next();
    } catch (err) {
        return res.redirect("/login");
    }
}

module.exports = verifyUser;
