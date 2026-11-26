import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");
    const email = localStorage.getItem("email");

    if (token) {
      setUser({
        token,
        username,
        email,
      });
    }

    setLoading(false);
  }, []);

 const login = (data) => {
  console.log("LOGIN DATA =", data);

  localStorage.setItem("token", data.access);
  localStorage.setItem("refresh", data.refresh);
  localStorage.setItem("username", data.username);
  localStorage.setItem("email", data.email);

  console.log("TOKEN AFTER SAVE =", localStorage.getItem("token"));

  setUser({
    token: data.access,
    username: data.username,
    email: data.email,
  });
};

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);