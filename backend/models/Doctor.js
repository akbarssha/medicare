const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: String,
    specialization: String,
    experience: Number,
    fees: Number,
    availableSlots: [String],
    profileImage: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);