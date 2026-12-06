const express= require("express");
const session= require("express-session");
const bodyparser= require("body-parser");
const path= require("path");
const app= express();

app.use(bodyparser.urlencoded({extended:true}));
//set up session
app.use(session({
    secret:"mysecretkey",
    resave:false,
    saveUninitialized:true,
    cookie:{maxAge:60000}
}));
//store username and password
 const user={
    username:"biniyam",
    password:"123456"
 };
 app.get("/",(req,res)=>{
    if(req.session.username){
        res.redirect("/welcome");
    }
    res.sendFile(path.join(__dirname, "index.html"));

 });
 app.post("/login",(req,res)=>{
    const {username,password} = req.body;
    if(username===user.username && password===user.password){
        req.session.username=username;
        res.redirect("/welcome");
    } else{
        res.send("Invalid username or password . <a href="/">Try again</a>");
    }
 });
 app.get("/welcome",(req,res)=>{
    if(req.session.username)
        return res.sendFile(path.join(__dirname, "welcome.html"));
    res.redirect("/");
 });
 app.get("/logout",(req,res)=>{
    req.session.destroy();
    res.redirect("/");
 })
 app.listen(3000,()=>{
    console.log("server is running on port 3000");
 })
