import { createContext, useState } from "react";

export let AuthStore = createContext();

export let AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const signup = (name, email, password, accountType) => {
    const existing = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]",
    );
    const alreadyExists = existing.some((u) => u.email === email);
    if (alreadyExists)
      return { success: false, message: "Email already registered" };

    const newUser = { name, email, password, accountType };
    localStorage.setItem(
      "registeredUsers",
      JSON.stringify([...existing, newUser]),
    );

    localStorage.setItem("user", JSON.stringify({ name, email, accountType }));
    setUser({ name, email, accountType });
    return { success: true };
  };

  const login = (email, password) => {
    const existing = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]",
    );
    const found = existing.find(
      (u) => u.email === email && u.password === password,
    );
    if (!found) return { success: false, message: "Invalid email or password" };

    localStorage.setItem(
      "user",
      JSON.stringify({
        name: found.name,
        email,
        accountType: found.accountType,
      }),
    );
    setUser({ name: found.name, email, accountType: found.accountType });
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthStore.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthStore.Provider>
  );
};
