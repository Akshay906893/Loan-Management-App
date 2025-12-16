import { useState } from "react";
import {
  initStorage,
  getUsers,
  saveUsers,
  setLoggedInUser,
  getLoggedInUser,
  logoutUser
} from "../utils/storage";
import { toast } from "react-toastify";

import { AuthContext } from "./AuthContextValue";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    initStorage();
    return getLoggedInUser();
  });
  const [tempUser, setTempUser] = useState(null);

  function login(email, password) {
    const found = getUsers().find(
      u => u.email === email && u.password === password
    );

    if (!found) {
      toast.error("Invalid email or password");
      return false;
    }

    setTempUser(found);
    return true;
  }

  function verifyOtp(otp) {
    if (otp !== tempUser.otp) {
      toast.error("Invalid OTP");
      return false;
    }

    setLoggedInUser(tempUser);
    setUser(tempUser);
    toast.success("Login successful");
    return true;
  }

  function signup(data) {
    const users = getUsers();

    if (users.some(u => u.email === data.email)) {
      toast.error("Email already exists");
      return;
    }

    users.push({
      ...data,
      id: Date.now(),
      otp: "111222"
    });

    saveUsers(users);
    toast.success("Signup successful");
  }

  function logout() {
    logoutUser();
    setUser(null);
    toast.success("Logout successful");
  }

  return (
    <AuthContext.Provider value={{ user, login, verifyOtp, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
