import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../services/api";
import Navbaradmin from "../components/Navbaradmin";
import Footer from "../components/Footer";

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    API.get("/appointments/doctor/me")
      .then((res) => {
        console.log("Appointments:", res.data);
        setAppointments(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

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
            Doctor Panel
          </p>

          <h1 className="text-4xl font-bold text-slate-900">
            My <span className="text-emerald-500">Appointments</span>
          </h1>

          <p className="mt-3 max-w-2xl text-slate-500">
            View your upcoming patient appointments, schedules, and consultation
            details in a clean premium dashboard.
          </p>
        </motion.div>

        {/* Appointment Cards */}
        {appointments.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-lg"
          >
            <p className="text-lg text-slate-500">No appointments found</p>
          </motion.div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {appointments.map((appt, index) => (
              <motion.div
                key={appt._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-slate-100 bg-white p-6 shadow-lg transition"
              >
                <h2 className="mb-4 text-xl font-semibold text-slate-800">
                  {appt.patientId?.name}
                </h2>

                <div className="space-y-2 text-slate-600">
                  <p>
                    <span className="font-medium text-slate-800">Date:</span>{" "}
                    {appt.date}
                  </p>
                  <p>
                    <span className="font-medium text-slate-800">Time:</span>{" "}
                    {appt.time}
                  </p>
                  <p>
  <span className="font-medium text-slate-800">Status:</span>{" "}
  <span
    className={`font-medium ${
      appt.status === "confirmed"
        ? "text-emerald-500"
        : appt.status === "pending"
        ? "text-yellow-500"
        : "text-red-500"
    }`}
  >
    {appt.status}
  </span>
</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      <Footer />
    </div>
  );
}