const Doctor = require("../models/Doctor");
const cloudinary = require("../config/cloudinary");
const fs = require("fs");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

exports.createDoctor = async (req, res) => {
  try {
    const {
      name,
      specialization,
      experience,
      fees,
      availableSlots,
      email,
      password,
    } = req.body;

    // validate required login fields
    if (!email?.trim() || !password?.trim()) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // prevent duplicate login email
    const existingUser = await User.findOne({
      email: email.trim(),
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Doctor email already exists",
      });
    }

    let imageUrl = "";

    // upload image
    if (req.file) {
      const uploaded = await cloudinary.uploader.upload(req.file.path, {
        folder: "doctors",
      });

      imageUrl = uploaded.secure_url;

      if (fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
    }

    // create doctor login
    const hashedPassword = await bcrypt.hash(password.trim(), 10);

    const user = await User.create({
      name: name || "Doctor",
      email: email.trim(),
      password: hashedPassword,
      role: "doctor",
    });

    // create doctor profile
    const doctor = await Doctor.create({
      userId: user._id,
      name,
      specialization,
      experience: Number(experience) || 0,
      fees: Number(fees) || 0,
      availableSlots: availableSlots
        ? JSON.parse(availableSlots)
        : [],
      profileImage: imageUrl,
    });

    res.status(201).json({
      message: "Doctor created successfully",
      doctor,
      login: {
        email: user.email,
      },
    });
  } catch (error) {
    console.error("CREATE DOCTOR ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().populate(
      "userId",
      "email name role"
    );

    res.json(doctors);
  } catch (error) {
    console.error("GET DOCTORS ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).populate(
      "userId",
      "email name role"
    );

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    res.json(doctor);
  } catch (error) {
    console.error("GET DOCTOR ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    const updateData = {
      name: req.body.name || doctor.name,
      specialization:
        req.body.specialization || doctor.specialization,
      experience: req.body.experience
        ? Number(req.body.experience)
        : doctor.experience,
      fees: req.body.fees
        ? Number(req.body.fees)
        : doctor.fees,
      availableSlots: req.body.availableSlots
        ? JSON.parse(req.body.availableSlots)
        : doctor.availableSlots,
    };

    // image update
    if (req.file) {
      const uploaded = await cloudinary.uploader.upload(
        req.file.path,
        { folder: "doctors" }
      );

      updateData.profileImage = uploaded.secure_url;
    }

    // ✅ create missing login for old doctors
    let user = null;

    if (doctor.userId) {
      user = await User.findById(doctor.userId);
    }

    if (!user && req.body.email?.trim() && req.body.password?.trim()) {
      const existingUser = await User.findOne({
        email: req.body.email.trim(),
      });

      if (existingUser) {
        return res.status(400).json({
          message: "Email already exists",
        });
      }

      const hashedPassword = await bcrypt.hash(
        req.body.password.trim(),
        10
      );

      user = await User.create({
        name: req.body.name || doctor.name,
        email: req.body.email.trim(),
        password: hashedPassword,
        role: "doctor",
      });

      updateData.userId = user._id;
    }

    // ✅ update existing linked user
    if (user) {
      if (req.body.email?.trim()) {
        user.email = req.body.email.trim();
      }

      if (req.body.password?.trim()) {
        user.password = await bcrypt.hash(
          req.body.password.trim(),
          10
        );
      }

      if (req.body.name?.trim()) {
        user.name = req.body.name.trim();
      }

      await user.save();
    }

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({
      message: "Doctor updated successfully",
      doctor: updatedDoctor,
    });
  } catch (error) {
    console.error("UPDATE DOCTOR ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    // delete linked login user also
    if (doctor.userId) {
      await User.findByIdAndDelete(doctor.userId);
    }

    await Doctor.findByIdAndDelete(req.params.id);

    res.json({
      message: "Doctor and login deleted successfully",
    });
  } catch (error) {
    console.error("DELETE DOCTOR ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};