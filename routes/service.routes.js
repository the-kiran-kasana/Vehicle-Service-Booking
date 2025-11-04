const express = require("express");
const ServiceRouter = express.Router();
const Service = require("../models/service.model");
const authMiddleware = require("../middleware/auth.middleware");
const nodemailer = require("nodemailer");



ServiceRouter.post("/book", authMiddleware, async (req, res) => {
  try {
        const { vehicleModel, serviceType, bookingDate } = req.body;
        const userId = req.user._id;

        if (!vehicleModel || !serviceType || !bookingDate) {
          return res.status(400).json({ message: "All fields are required" });
        }

        let cost = 0;
        if (serviceType === "basic") cost = 1000;
        else if (serviceType === "premium") cost = 2000;
        else if (serviceType === "full") cost = 3000;
        else return res.status(400).json({ message: "Invalid service type" });


        const service = new Service({ user: userId, vehicleModel, serviceType, bookingDate, cost, });

        await service.save();

        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });


        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: "kkasanacoder@gmail.com",
          subject: "Service Booking Confirmation",
          html: `<h3>AutoCare Service Center</h3>
                 <p>Your vehicle service has been successfully booked!</p>
                 <p><strong>Booking ID:</strong> {{userId}}</p>
                 <ul>
                         <li><b>Service Type:</b> ${serviceType}</li>
                         <li><b>Booking Date:</b> ${bookingDate}</li>
                         <li><b>Total Cost:</b> ₹${cost}</li>
                 </ul>`
        });


        return res.status(201).json({
          message: "Service booked successfully",
        });
      } catch (error) {
        return res.status(500).json({ message: "Internal Server Error" });
      }
});




ServiceRouter.patch("/complete/:id", authMiddleware, async (req, res) => {

     const { id } = req.params;
     const service = await Service.findById(id).populate("user");

    if (!service) {
          return res.status(404).json({ message: "Service not found" });
    }

     service.status = "completed";
     await service.save();



     const transporter = nodemailer.createTransport({
           service: "gmail",
           auth: {
             user: process.env.EMAIL_USER,
             pass: process.env.EMAIL_PASS,
           },
         });




         await transporter.sendMail({
               from: process.env.EMAIL_USER,
               to: service.user.email,
               subject: "Your Vehicle Service Has Been Completed",
               html : `<p>Your vehicle service has been successfully completed.</p>`
             });

             res.status(200).json({ message: "Service marked as completed and email sent"});

});


module.exports = ServiceRouter;
