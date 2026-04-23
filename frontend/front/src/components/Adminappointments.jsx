import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../services/api";
import Navbaradmin from "./Navbaradmin";
import Footer from "./Footer";

export default function Adminappointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await API.get("/appointments/admin/all");
      setAppointments(res.data);
    } catch (error) {
      console.error(error);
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
            Appointment Management
          </p>

          <h1 className="text-4xl font-bold text-slate-900">
            All <span className="text-emerald-500">Appointments</span>
          </h1>

          <p className="mt-3 text-slate-500">
            View and manage all booked appointments across the hospital system.
          </p>
        </motion.div>

        {/* Table Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-emerald-50">
                <tr className="text-left text-slate-700">
                  <th className="px-6 py-4">Patient</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Doctor</th>
                  <th className="px-6 py-4">Specialization</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Time</th>
                </tr>
              </thead>

              <tbody>
                {appointments.length > 0 ? (
                  appointments.map((appt, index) => (
                    <motion.tr
                      key={appt._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index, duration: 0.4 }}
                      className="border-t border-slate-100 transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-4 font-medium text-slate-800">
                        {appt.patientId?.name}
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {appt.patientId?.email}
                      </td>

                      <td className="px-6 py-4 font-medium text-slate-800">
                        {appt.doctorId?.name}
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {appt.doctorId?.specialization}
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {appt.date}
                      </td>

                      <td className="px-6 py-4 text-slate-500">
                        {appt.time}
                      </td>
                    </motion.tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-10 text-center text-slate-500"
                    >
                      No appointments found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>

      <Footer />
    </div>
  );
}