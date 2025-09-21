import authService from "@/services/authService";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    setLoading(true);
    const response = await authService.getUser();
    if (response && !response.error) {
      setUser(response);
    } else {
      setUser(null);
    }
    setLoading(false);
  };
  // Login
  const login = async (email, password) => {
    const response = await authService.login(email, password);
    if (response?.error) {
      return response;
    }
    await checkUser();
    return { success: true };
  };

  //   Register
  const register = async (email, password) => {
    const response = await authService.register(email, password);
    if (response?.error) {
      return response;
    }
    return login(email, password); // Auto-login after registration
  };

  const logout = async () => {
    const response = await authService.logout();
    if (response?.error) {
      return response;
    }
    setUser(null);
    await checkUser();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        checkUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
