import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const ReminderPage = () => {

  const { reminders, setReminders } = useContext(AppContext);

  const markDone = (id) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4 font-semibold">🔔 Reminders</h2>

      {reminders.length === 0 ? (
        <p>No reminders</p>
      ) : (
        reminders.map((r) => (
          <div
            key={r.id}
            className="border p-4 mb-3 rounded shadow-sm flex justify-between items-center"
          >
            <p className="text-lg">
              🩺 {r.text}
            </p>

            <button
              onClick={() => markDone(r.id)}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Done
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default ReminderPage;