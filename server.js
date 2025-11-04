const express = require("express");
const {connectDB} = require("./config/db")
const {userRoutes} = require("./routes/auth.routes");
const ServiceRouter = require("./routes/service.routes");
const app = express();
app.use(express.json());
require('dotenv').config()


const PORT = process.env.PORT;
connectDB();


app.use("/userRoutes" , userRoutes);
app.use("/serviceRoutes" , ServiceRouter);



app.use((req,res) => {
   res.status(404).json({msg : "404 not found"});
})



app.listen(7070 , () => {
 console.log("server is running on localhost 7070");
})