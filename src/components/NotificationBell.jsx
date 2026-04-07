import React from "react";
import { useNavigate } from "react-router-dom";

const NotificationBell = ({ count }) => {
  const navigate = useNavigate();

  return (
    <div className="relative cursor-pointer">
      {/* Bell Icon */}
      <span
        className="text-2xl"
        onClick={() => navigate("/reminders")}
      >
        🔔
      </span>

      {/* Count Badge */}
      {count > 0 && (
        <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full">
          {count}
        </span>
      )}
    </div>
  );
};

export default NotificationBell;