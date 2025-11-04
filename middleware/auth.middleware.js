 var jwt = require('jsonwebtoken');
 const userModel = require("../models/user.model");




 module.exports = async (req, res, next) => {
   try {
     const token = req.headers.authorization?.split(" ")[1];
     if (!token) return res.status(401).json({ message: "Unauthorized" });

     const decoded = jwt.verify(token, process.env.JWT_SECRET);
     const user = await userModel.findById(decoded.id);

     if (!user) return res.status(401).json({ message: "User not found" });

     req.user = user;
     next();
   } catch (err) {
     return res.status(401).json({ message: "Invalid token" });
   }
 };










//  const authMiddleware = (role) => {
//    return (req , res , next) =>{
//             //check the token if token is valid  allow next
//                     let token = req.headers?.authorization?.split(" ")[1];
//                     console.log(token)
//
//                     if(token)
//                     {
//                        var decoded = jwt.verify(token, 'shhhhh');
//
//                        if(decoded){
//                            if(role.includes(decoded.role))
//                            {
//                               req.user = decoded.userId;
//                               next();
//                               console.log("pass through auth middleware ")
//                            }else{
//                               res.status(401).json({ msg: "unauthorized ......" });
//                            }
//                        }else{
//                            res.status(401).json({ msg: "try login again" });
//                        }
//                     } else{
//                        res.status(401).json({ msg: "not  through auth middleware" });
//                     }
//            }
//
//
//  }
