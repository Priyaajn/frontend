import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

export const AppContext = createContext();

const AppContextProvider = (props) => {

  const currencySymbol = "₹";
  const backendUrl = "https://backend-6z41.onrender.com";

  const [doctors, setDoctors] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [userData, setUserData] = useState(null);

  // 🔔 REMINDERS
  const [reminders, setReminders] = useState([]);

  // 🗓️ APPOINTMENTS
  const [appointments, setAppointments] = useState([]);

  // ✅ ADD APPOINTMENT (AUTO REMINDER IF TODAY)
  const addAppointment = (appointment) => {
    setAppointments((prev) => [...prev, appointment]);

    const today = new Date().toISOString().split("T")[0];

    if (appointment.date === today) {
      setReminders((prev) => [
        ...prev,
        {
          id: appointment.id,
          type: "appointment",
          text: `Appointment today at ${appointment.time}`,
        },
      ]);
    }
  };

  // ⏰ AUTO CHECK UPCOMING (OPTIONAL)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();

      const upcoming = appointments.filter((appt) => {
        const apptTime = new Date(`${appt.date}T${appt.time}`);
        const diff = (apptTime - now) / (1000 * 60 * 60);
        return diff > 0 && diff <= 2;
      });

      setReminders(upcoming.map(a => ({
        id: a.id,
        type: "appointment",
        text: `Appointment at ${a.time}`,
      })));
    }, 60000);

    return () => clearInterval(interval);
  }, [appointments]);

  // ✅ GET DOCTORS
  const getDoctorsData = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/doctor/list');

      if (data.success) {
        setDoctors(data.doctors);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Failed to load doctors");
    }
  };

  // ✅ GET USER PROFILE
  const loadUserProfileData = async () => {
    try {
      const { data } = await axios.get(
        `${backendUrl}/api/user/get-profile`,
        { headers: { token } }
      );

      if (data.success) {
        setUserData(data.userData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    getDoctorsData();
  }, []);

  useEffect(() => {
    if (token) loadUserProfileData();
  }, [token]);

  const value = {
    doctors,
    getDoctorsData,
    currencySymbol,
    backendUrl,
    token,
    setToken,
    userData,
    setUserData,
    loadUserProfileData,

    reminders,
    setReminders,

    appointments,
    addAppointment,
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;