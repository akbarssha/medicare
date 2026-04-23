const router = require("express").Router();
const User = require("../models/User");

router.get("/", async (req, res) => {
  try {
    const role = req.query.role;

    const users = await User.find({ role }).select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;