const mongoose = require("mongoose");
const User = require("../models/user");
const Election = require("../models/election");
const jwt = require("jsonwebtoken");
const verifyUser = require("../middlewares/auth");

async function userLogin(req,res) {
    const { aadharNumber, password} = req.body;

    const user = await User.findOne({
        aadharNumber,
        password,
    });

    if (!user) {
        return res.redirect("/login");
    }

    const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET || "J@gdish03",
        { expiresIn: "1d" }
    );
    res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax"
});

    if (user.role === "admin") {
    return res.redirect("/admin");
}
else{
    return res.redirect("/");
}
}


async function userSignUp(req,res){
    console.log("Req at signup")
    const {name,email,password,age,aadharNumber} = req.body;
    const user = await User.create({
        name:name,
        email:email,
        password:password,
        age:age,
        aadharNumber:aadharNumber,
    })
    if(!user){
        return res.redirect("/signup");
    }

    return res.redirect("/login");
}

async function createElection(req, res) {
    try {
        const { electionTitle, candidateName, party } = req.body;
        
        if (!electionTitle) {
            return res.send("Election title missing");
        }

        // Handle both array and single value cases
        let candidateNames = Array.isArray(candidateName) ? candidateName : [candidateName];
        let parties = Array.isArray(party) ? party : [party];

        // Filter out empty values
        candidateNames = candidateNames.filter(name => name && name.trim() !== "");
        parties = parties.filter(p => p && p.trim() !== "");

        if (candidateNames.length === 0 || parties.length === 0) {
            return res.send("At least one candidate with party is required");
        }

        if (candidateNames.length !== parties.length) {
            return res.send("Number of candidates and parties must match");
        }

        const candidates = candidateNames.map((cname, index) => ({
            candidateName: cname.trim(),
            party: parties[index].trim(),
            votes: 0
        }));

        const newElection = new Election({
            electionTitle: electionTitle.trim(),
            candidates
        });

        await newElection.save();
        res.redirect("/admin");
    } catch (error) {
        console.error("Error creating election:", error);
        return res.status(500).send("Error creating election: " + error.message);
    }
}
async function vote(req,res) {
    const { electionId, candidateId } = req.body;
    const userId = req.userId;

    const user = await User.findById(userId);

    if (user.hasVoted) {
        return res.send("You have already voted");
    }

    await Election.updateOne(
        { _id: electionId, "candidates._id": candidateId },
        { $inc: { "candidates.$.votes": 1 } }
    );

    user.hasVoted = true;
    await user.save();

    res.redirect(`/user?electionId=${electionId}`);
}

function logout(req, res) {
    res.clearCookie("token");
    res.redirect("/");
}

module.exports = {
    userLogin,userSignUp,createElection,vote,logout
}