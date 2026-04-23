const appointmentRouter = require("express").Router();
const appointmentController = require("../controllers/appointmentController");
const auth = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

appointmentRouter.post("/",auth, appointmentController.bookAppointment);

// get all appointments for a patient
appointmentRouter.get("/user/:userId", appointmentController.getAppointmentsByUser);

appointmentRouter.get("/doctor/me", auth, appointmentController.getAppointmentsByDoctor);

appointmentRouter.get("/admin/all",auth,  roleMiddleware("admin"),appointmentController.getAllAppointments);

// update one appointment
appointmentRouter.put("/:id", appointmentController.updateAppointment);

// cancel one appointment
appointmentRouter.delete("/:id", appointmentController.cancelAppointment);


module.exports = appointmentRouter;