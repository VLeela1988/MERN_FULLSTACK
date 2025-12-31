const express = require("express");
const mdb = require("mongoose");
const cors=require("cors")
const Signup=require('./models/signupSchema')

const app = express();
app.use(express.json())
app.use(cors())
mdb
  .connect("mongodb://localhost:27017/vcetDB")
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((err) => {
    console.log("MongoDB connection unsuccessfull",err);
  });
app.get("/", (req, res) => {
  res.send("Welcome VCET to Backend server");
});
app.get("/json", (req, res) => {
  res.json({ Message: "VCET College", Cluster: "Computing" });
});
app.get("/static", (req, res) => {
  res.sendFile("D:/Goms/Backend/index.html");
});
app.post("/signup",(req,res)=>{
    console.log(req.body);
    const {username,email,password}=req.body;
    console.log(username,email,password);
    const newUser=new Signup({
        username:username,
        email:email,
        password:password
    })
    newUser.save();
    res.json({"message":"Signup successful","isSignup":true})
})
app.post("/login",async(req,res)=>{
    const {email,password}=req.body;
    const existingUser=await Signup.findOne({email:email});
    if(existingUser){
        if(existingUser.password===password)
        {
            res.json({"message":"Login successful","isLogin":true})
        }
        else{
            res.json({"message":"Invalid Password","isLogin":false})
        }
    }
    else{
      res.json({"message":"User not found","isLogin":false})
    }
})
app.listen(3001, () => {
  console.log("Backend server started successfully");
});
