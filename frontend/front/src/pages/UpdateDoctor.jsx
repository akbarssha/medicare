import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import API from "../services/api";
import Navbaradmin from "../components/Navbaradmin";
import Footer from "../components/Footer";

export default function UpdateDoctor() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState("");

  const [showConfirm, setShowConfirm] = useState(false);
  const [actionType, setActionType] = useState("");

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

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadDoctor = async (doctorId) => {
    setSelectedDoctorId(doctorId);

    try {
      const res = await API.get(`/doctors/${doctorId}`);
      const doctor = res.data;

      setForm({
        name: doctor.name || "",
        specialization: doctor.specialization || "",
        experience: doctor.experience || "",
        fees: doctor.fees || "",
        availableSlots: (doctor.availableSlots || []).join(", "),
        email: doctor.userId?.email ?? "",
        password: "",
        profileImage: null,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const confirmAction = (type) => {
    if (!selectedDoctorId) {
      alert("Select doctor first");
      return;
    }

    setActionType(type);
    setShowConfirm(true);
  };

  const handleConfirmedAction = async () => {
    setShowConfirm(false);

    if (actionType === "update") {
      await updateDoctor();
    }

    if (actionType === "delete") {
      await deleteDoctor();
    }
  };

  const updateDoctor = async () => {
    try {
      const data = new FormData();

      data.append("name", form.name);
      data.append("specialization", form.specialization);
      data.append("experience", form.experience);
      data.append("fees", form.fees);
      data.append("email", form.email);

      if (form.password.trim()) {
        data.append("password", form.password);
      }

      data.append(
        "availableSlots",
        JSON.stringify(
          form.availableSlots.split(",").map((slot) => slot.trim())
        )
      );

      if (form.profileImage) {
        data.append("profileImage", form.profileImage);
      }

      await API.put(`/doctors/${selectedDoctorId}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Doctor profile updated successfully");
      fetchDoctors();
    } catch (error) {
      console.error(error);
      alert("Update failed");
    }
  };

  const deleteDoctor = async () => {
    try {
      await API.delete(`/doctors/${selectedDoctorId}`);

      alert("Doctor deleted successfully");

      setSelectedDoctorId("");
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

      fetchDoctors();
    } catch (error) {
      console.error(error);
      alert("Delete failed");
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
          className="mb-10"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
            Admin Panel
          </p>

          <h1 className="text-4xl font-bold text-slate-900">
            Update <span className="text-emerald-500">Doctor</span>
          </h1>

          <p className="mt-3 max-w-2xl text-slate-500">
            Modify doctor profiles, reset credentials, update consultation
            details, or permanently remove profiles.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="rounded-3xl border border-slate-100 bg-white p-8 shadow-lg"
        >
          <select
            value={selectedDoctorId}
            onChange={(e) => loadDoctor(e.target.value)}
            className="mb-6 w-full rounded-2xl border border-slate-200 p-4 outline-none transition focus:border-emerald-400"
          >
            <option value="">Select Existing Doctor</option>
            {doctors.map((doctor) => (
              <option key={doctor._id} value={doctor._id}>
                {doctor.name || doctor.userId?.email || "Unnamed Doctor"}
              </option>
            ))}
          </select>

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
              placeholder="New Password (optional)"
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

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => confirmAction("update")}
              className="rounded-2xl bg-emerald-500 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-emerald-600"
            >
              Update Doctor Profile
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => confirmAction("delete")}
              className="rounded-2xl bg-red-500 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-red-600"
            >
              Delete Doctor
            </motion.button>
          </div>
        </motion.div>
      </motion.div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="w-[90%] max-w-md rounded-3xl bg-white p-8 shadow-2xl"
            >
              <h2 className="text-2xl font-bold text-slate-800">
                Confirm {actionType === "update" ? "Update" : "Delete"}
              </h2>

              <p className="mt-3 text-slate-500">
                Are you sure you want to{" "}
                {actionType === "update" ? "update" : "delete"} this doctor
                profile?
              </p>

              <div className="mt-6 flex gap-4">
                <button
                  onClick={handleConfirmedAction}
                  className={`flex-1 rounded-xl py-3 font-semibold text-white ${
                    actionType === "update"
                      ? "bg-emerald-500 hover:bg-emerald-600"
                      : "bg-red-500 hover:bg-red-600"
                  }`}
                >
                  Yes
                </button>

                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 rounded-xl bg-slate-200 py-3 font-semibold text-slate-700 hover:bg-slate-300"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}