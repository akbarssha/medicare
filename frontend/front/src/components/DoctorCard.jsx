import { useState } from "react";

export default function DoctorCard({ doctor, onBook }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  const handleBookingClick = () => {
    if (!date || !time) {
      return alert("Please select date and time");
    }
    setShowConfirm(true);
  };

  const confirmBooking = () => {
    onBook(doctor._id, date, time);
    setShowConfirm(false);
    setDate("");
    setTime("");
  };

  const cancelBooking = () => {
    setShowConfirm(false);
  };

  return (
    <>
      {/* Premium hospital theme doctor card */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <img
          src={
            doctor.profileImage ||
            "https://via.placeholder.com/150x200?text=Doctor"
          }
          alt={doctor.name}
          className="mx-auto mb-5 h-40 w-32 rounded-2xl object-cover shadow-md"
        />

        <h3 className="text-xl font-bold text-center text-slate-900">
          {doctor.name || doctor.userId?.name || "Doctor"}
        </h3>

        <p className="mt-1 text-center text-sm text-emerald-500 font-medium">
          {doctor.specialization}
        </p>

        <div className="mt-5 space-y-2 text-sm text-slate-600">
          <p>
            <span className="font-semibold text-slate-800">Experience:</span>{" "}
            {doctor.experience} years
          </p>
          <p>
            <span className="font-semibold text-slate-800">Consultation:</span>{" "}
            ₹{doctor.fees}
          </p>
        </div>

        <input
          type="date"
          value={date}
          min={new Date().toISOString().split("T")[0]}
          onChange={(e) => setDate(e.target.value)}
          className="mt-5 w-full rounded-xl border border-slate-200 bg-white p-3 text-slate-700 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
        />

        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="mt-3 w-full rounded-xl border border-slate-200 bg-white p-3 text-slate-700 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
        >
          <option value="">Select Time Slot</option>
          {(doctor.availableSlots || []).map((slot, index) => (
            <option key={index} value={slot}>
              {slot}
            </option>
          ))}
        </select>

        <button
          onClick={handleBookingClick}
          className="mt-5 w-full rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-white shadow-md transition hover:bg-emerald-600 hover:shadow-lg"
        >
          Book Appointment
        </button>
      </div>

      {/* Confirm Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="w-96 rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="mb-4 text-center text-2xl font-bold text-slate-900">
              Confirm Booking
            </h2>

            <p className="mb-6 text-center text-slate-600 leading-7">
              Are you sure you want to book an appointment with{" "}
              <span className="font-semibold text-emerald-500">
                {doctor.name}
              </span>
              ?
            </p>

            <div className="flex gap-4">
              <button
                onClick={confirmBooking}
                className="flex-1 rounded-xl bg-emerald-500 py-3 font-semibold text-white transition hover:bg-emerald-600"
              >
                Confirm
              </button>

              <button
                onClick={cancelBooking}
                className="flex-1 rounded-xl border border-slate-200 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}