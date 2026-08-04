import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { getItem, setItem, removeItem, KEYS } from "../services/storage";
import { DEFAULT_VITALS, CHECKIN_HISTORY } from "../services/mockData";

const AuthContext = createContext(null);

const DEFAULT_BAND = {
  connected: true,
  battery: 87,
  lastSync: new Date().toISOString(),
  state: "otimo", // otimo | atencao | desconectado
};

export function AuthProvider({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [vitals, setVitals] = useState(DEFAULT_VITALS);
  const [history, setHistory] = useState(CHECKIN_HISTORY);
  const [band, setBand] = useState(DEFAULT_BAND);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    (async () => {
      const savedUser = await getItem(KEYS.USER);
      const savedSession = await getItem(KEYS.SESSION);
      const savedHistory = await getItem(KEYS.HISTORY);
      const savedBand = await getItem(KEYS.BAND);
      const savedAppointments = await getItem(KEYS.APPOINTMENTS);
      if (savedSession && savedUser) setUser(savedUser);
      if (savedHistory) setHistory(savedHistory);
      if (savedBand) setBand(savedBand);
      if (savedAppointments) setAppointments(savedAppointments);
      setIsLoading(false);
    })();
  }, []);

  const signup = useCallback(async (data) => {
    const newUser = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      cpf: data.cpf,
      address: data.address || "",
      city: data.city || "Gravataí, RS",
      password: data.password, // NOTE: demo only — never store plain-text passwords in production
      emergencyContacts: [
        { name: "Mãe", phone: "(51) 98765-4321" },
        { name: "Hospital Santa Maria", phone: "(51) 3789-1234" },
      ],
      createdAt: new Date().toISOString(),
    };
    await setItem(KEYS.USER, newUser);
    await setItem(KEYS.SESSION, { active: true });
    setUser(newUser);
    return newUser;
  }, []);

  const login = useCallback(async (email, password) => {
    const savedUser = await getItem(KEYS.USER);
    if (!savedUser) {
      throw new Error(
        "Nenhuma conta encontrada neste dispositivo. Cadastre-se primeiro."
      );
    }
    if (savedUser.email !== email || savedUser.password !== password) {
      throw new Error("Email ou senha incorretos.");
    }
    await setItem(KEYS.SESSION, { active: true });
    setUser(savedUser);
    return savedUser;
  }, []);

  const logout = useCallback(async () => {
    await removeItem(KEYS.SESSION);
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    async (partial) => {
      const updated = { ...user, ...partial };
      await setItem(KEYS.USER, updated);
      setUser(updated);
      return updated;
    },
    [user]
  );

  const addCheckin = useCallback(
    async (entry) => {
      const updated = [...history.slice(1), entry];
      setHistory(updated);
      await setItem(KEYS.HISTORY, updated);
    },
    [history]
  );

  const updateVitals = useCallback((partial) => {
    setVitals((prev) => ({
      ...prev,
      ...partial,
      lastUpdated: new Date().toISOString(),
    }));
  }, []);

  const updateBand = useCallback(
    async (partial) => {
      const updated = { ...band, ...partial };
      setBand(updated);
      await setItem(KEYS.BAND, updated);
    },
    [band]
  );

  const bookAppointment = useCallback(
    async ({ specialty, doctor, location, time }) => {
      const newAppointment = {
        id: `appt_${Date.now()}`,
        specialty,
        doctor,
        location,
        time,
        read: false,
        createdAt: new Date().toISOString(),
      };
      const updated = [newAppointment, ...appointments];
      setAppointments(updated);
      await setItem(KEYS.APPOINTMENTS, updated);
      return newAppointment;
    },
    [appointments]
  );

  const cancelAppointment = useCallback(
    async (id) => {
      const updated = appointments.filter((a) => a.id !== id);
      setAppointments(updated);
      await setItem(KEYS.APPOINTMENTS, updated);
    },
    [appointments]
  );

  const markAppointmentsRead = useCallback(async () => {
    setAppointments((prev) => {
      const updated = prev.map((a) => ({ ...a, read: true }));
      setItem(KEYS.APPOINTMENTS, updated);
      return updated;
    });
  }, []);

  const unreadAppointmentsCount = appointments.filter((a) => !a.read).length;

  return (
    <AuthContext.Provider
      value={{
        isLoading,
        user,
        vitals,
        history,
        band,
        appointments,
        unreadAppointmentsCount,
        signup,
        login,
        logout,
        updateProfile,
        addCheckin,
        updateVitals,
        updateBand,
        bookAppointment,
        cancelAppointment,
        markAppointmentsRead,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
