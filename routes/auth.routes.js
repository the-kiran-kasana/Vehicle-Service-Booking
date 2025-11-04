const express = require("express");
const userRoutes = express.Router();
const userModel = require("../models/user.model");
var jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const saltRounds = 10;
require('dotenv').config()
const nodemailer = require("nodemailer");





// Signup
userRoutes.post("/signup", async (req, res) => {
  try {
    const { username, email, password,role } = req.body;

    // Hash password
    const hash = await bcrypt.hash(password, saltRounds);
    await userModel.create({ username,  email, password: hash , role});
    let registerLink = `http://localhost:8080/userRoutes/sendEmail`
    res.status(200).json({message : "reset password link sent to the register email" ,  registerLink })

    res.status(200).json({ msg: "Signup success" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Something went wrong in signup" });
  }
});







//// Login
userRoutes.post("/login", async (req, res) => {
  try {
      const { email, password } = req.body;

       const user = await userModel.findOne({ email });
        if (!user) {
          return res.status(404).json({ msg: "User not found" });
        }
         const isMatch = await bcrypt.compare(password, user.password);
         var token = jwt.sign({ userId: user._id ,role : user.role }, 'shhhhh',{ expiresIn: 100000000  } );


        if (!isMatch) {
          return res.status(401).json({ msg: "Invalid credentials" });
        }

    res.status(200).json({ msg: "Login success", user , token});
  } catch (err) {

    res.status(500).json({ msg: "Something went wrong in login" });
  }
});




const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GOOGLE_APP_EMAIL,
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});


userRoutes.get("/sendEmail" , async (req, res) =>{
         const info = await transporter.sendMail({
             from: '"kiran kasana" <${process.env.GOOGLE_APP_EMAIL}>',
             to: "kkasanacoder@gmail.com",
             subject: "this is email sender",
             html: "<b> successful registration , Vehicle Service Booking app</b>",
           });
           res.status(201).json({message : "email sent"})
})




module.exports = { userRoutes };