import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../services/api";
import Navbaradmin from "../components/Navbaradmin";
import Footer from "../components/Footer";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    specialization: "",
    experience: "",
    fees: "",
    availableSlots: "",
    email: "",
    password: "",
    profileImage: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const createDoctor = async () => {
    try {
      const data = new FormData();
      data.append("name", form.name);
      data.append("specialization", form.specialization);
      data.append("experience", form.experience);
      data.append("fees", form.fees);
      data.append("email", form.email);
      data.append("password", form.password);
      data.append(
        "availableSlots",
        JSON.stringify(
          form.availableSlots.split(",").map((slot) => slot.trim())
        )
      );

      if (form.profileImage) {
        data.append("profileImage", form.profileImage);
      }

      await API.post("/doctors", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Doctor created successfully");

      setForm({
        name: "",
        specialization: "",
        experience: "",
        fees: "",
        availableSlots: "",
        email: "",
        password: "",
        profileImage: null,
      });
    } catch (error) {
      console.error(error);
      alert("Failed to create doctor");
    }
  };

  return (
    <div>
      <Navbaradmin />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="min-h-screen bg-white px-8 py-14 md:px-16"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
              Admin Panel
            </p>

            <h1 className="text-4xl font-bold text-slate-900">
              Manage <span className="text-emerald-500">Doctors</span>
            </h1>

            <p className="mt-3 max-w-2xl text-slate-500">
              Add new doctor profiles, upload professional images, and manage
              appointment slots with a premium hospital dashboard.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/update")}
            className="rounded-2xl bg-emerald-500 px-6 py-3 font-medium text-white shadow-lg transition hover:bg-emerald-600"
          >
            Update Existing Doctor
          </motion.button>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="rounded-3xl border border-slate-100 bg-white p-8 shadow-lg"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <input
              name="name"
              value={form.name}
              placeholder="Doctor Name"
              onChange={handleChange}
              className="rounded-2xl border border-slate-200 p-4 outline-none transition focus:border-emerald-400"
            />

            <input
              name="specialization"
              value={form.specialization}
              placeholder="Specialization"
              onChange={handleChange}
              className="rounded-2xl border border-slate-200 p-4 outline-none transition focus:border-emerald-400"
            />

            <input
              name="experience"
              value={form.experience}
              placeholder="Experience"
              onChange={handleChange}
              className="rounded-2xl border border-slate-200 p-4 outline-none transition focus:border-emerald-400"
            />

            <input
              name="fees"
              value={form.fees}
              placeholder="Consultation Fees"
              onChange={handleChange}
              className="rounded-2xl border border-slate-200 p-4 outline-none transition focus:border-emerald-400"
            />

            <input
              name="availableSlots"
              value={form.availableSlots}
              placeholder="10:00 AM, 11:00 AM"
              onChange={handleChange}
              className="rounded-2xl border border-slate-200 p-4 outline-none transition focus:border-emerald-400 md:col-span-2"
            />

            <input
              name="email"
              value={form.email}
              placeholder="Doctor Login Email"
              onChange={handleChange}
              className="rounded-2xl border border-slate-200 p-4 outline-none transition focus:border-emerald-400"
            />

            <input
              type="password"
              name="password"
              value={form.password}
              placeholder="Temporary Password"
              onChange={handleChange}
              className="rounded-2xl border border-slate-200 p-4 outline-none transition focus:border-emerald-400"
            />

            <input
              type="file"
              name="profileImage"
              onChange={handleChange}
              className="rounded-2xl border border-slate-200 p-4 text-slate-500 md:col-span-2"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={createDoctor}
            className="mt-8 w-full rounded-2xl bg-emerald-500 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-emerald-600"
          >
            Create Doctor Profile
          </motion.button>
        </motion.div>
      </motion.div>

      <Footer />
    </div>
  );
}