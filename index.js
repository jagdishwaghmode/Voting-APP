require("dotenv").config();
const express = require("express");
const connectDb = require("./connection");
const userRoute = require("./routes/user");
const path = require("path");
const cookieParser = require("cookie-parser");

connectDb().then(()=>{
    console.log("mongoDb Connected");
}
)
.catch((err)=>{
    console.log("Error while connecting");
})

const PORT = 8000;
const app = express();

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.use("/",userRoute);




app.listen(PORT,()=>{
    console.log("app is running on:"+`http://localhost:${PORT}/login`);
})