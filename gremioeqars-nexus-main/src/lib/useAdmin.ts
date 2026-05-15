import { useEffect, useState } from "react";

const KEY = "vdr-admin";

export function useAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    setIsAdmin(sessionStorage.getItem(KEY) === "1");
  }, []);
  const login = (user: string, pass: string) => {
    if (user.trim().toLowerCase() === "isabela" && pass === "isabela34") {
      sessionStorage.setItem(KEY, "1");
      setIsAdmin(true);
      return true;
    }
    return false;
  };
  const logout = () => {
    sessionStorage.removeItem(KEY);
    setIsAdmin(false);
  };
  return { isAdmin, login, logout };
}
