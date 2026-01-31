const express = require("express");
const {userLogin,userSignUp,createElection,vote,logout} = require("../controllers/user");
const Election = require("../models/election");
const User = require("../models/user");
const verifyUser = require("../middlewares/auth");
const verifyAdmin = require("../middlewares/adminAuth");
const optionalAuth = require("../middlewares/optionalAuth");

const router = express.Router();

router.post("/login",userLogin);
router.post("/signup",userSignUp);
router.post("/admin",verifyAdmin,createElection);
router.post("/vote",verifyUser,vote);
router.get("/logout",logout);

router.get("/admin", verifyAdmin, async (req,res)=>{
    const elections = await Election.find();
    res.render("admin",{
        elections,
        isLoggedIn: true
    });
})
router.get("/user", verifyUser, async (req, res) => {
    const { electionId } = req.query;

    if (!electionId) {
        return res.status(400).json({ error: "electionId is required" });
    }

    const election = await Election.findById(electionId);

    if (!election) {
        return res.status(404).json({ error: "Election not found" });
    }

    const user = await User.findById(req.userId);
    const hasVoted = user ? user.hasVoted : false;

    res.render("user",{
        election,
        hasVoted,
        isLoggedIn: true
    });
});

router.get("/login",(req,res)=>{
    res.render("login");
})
router.get("/signup",(req,res)=>{
    res.render("signup");
})
router.get("/", optionalAuth, async (req,res)=>{
    const election = await Election.find();
    let hasVoted = false;
    
    if (req.user) {
        hasVoted = req.user.hasVoted;
    }

    res.render("home",{
        election,
        hasVoted,
        isLoggedIn: !!req.user
    });
})
module.exports = router;