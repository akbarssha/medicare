const doctorRouter = require("express").Router();
const doctorController = require("../controllers/doctorController");
const auth = require("../middleware/authMiddleware");
const role=require("../middleware/roleMiddleware")
const upload = require("../middleware/upload");

doctorRouter.post("/",upload.single("profileImage"),auth,role("admin"),doctorController.createDoctor);
doctorRouter.get("/", doctorController.getDoctors);
doctorRouter.get("/:id", doctorController.getDoctorById);
doctorRouter.put("/:id", upload.single("profileImage"),doctorController.updateDoctor);
doctorRouter.delete("/:id", auth, role("admin"),doctorController.deleteDoctor);

module.exports = doctorRouter;