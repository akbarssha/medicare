import { useState } from "react";

export default function AppointmentCard({ appointment, onCancel }) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleCancelClick = () => {
    setShowConfirm(true);
  };

  const confirmCancel = () => {
    onCancel(appointment._id);
    setShowConfirm(false);
  };

  const closeModal = () => {
    setShowConfirm(false);
  };

  return (
    <>
      {/* Premium hospital appointment card */}
      <div className="mx-auto w-full max-w-xl rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <h3 className="mb-4 text-xl font-bold text-slate-900">
          Appointment Details
        </h3>

        <div className="space-y-2 text-slate-600">
          <p>
            <span className="font-semibold text-slate-800">Doctor:</span>{" "}
            {appointment.doctorId?.name}
          </p>
          <p>
            <span className="font-semibold text-slate-800">Date:</span>{" "}
            {appointment.date}
          </p>
          <p>
            <span className="font-semibold text-slate-800">Time:</span>{" "}
            {appointment.time}
          </p>
        </div>

        <button
          onClick={handleCancelClick}
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-5 py-3 font-semibold text-red-600 transition hover:bg-red-100"
        >
          Cancel Appointment
        </button>
      </div>

      {/* Premium cancel confirmation modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="w-96 rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="mb-4 text-center text-2xl font-bold text-slate-900">
              Cancel Appointment
            </h2>

            <p className="mb-6 text-center text-slate-600 leading-7">
              Are you sure you want to cancel this appointment?
            </p>

            <div className="flex gap-4">
              <button
                onClick={confirmCancel}
                className="flex-1 rounded-xl bg-red-500 py-3 font-semibold text-white transition hover:bg-red-600"
              >
                Confirm
              </button>

              <button
                onClick={closeModal}
                className="flex-1 rounded-xl border border-slate-200 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Keep
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}