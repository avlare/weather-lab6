import { useCookies } from "react-cookie";

export function useAuth() {
  const [cookies, setCookie, removeCookie] = useCookies(["auth"]);

  const loginUser = (username, password, remember) => {
    if (username === "anya" && password === "anya4") {
      const options = {
        path: "/",
        ...(remember && { maxAge: 7 * 24 * 60 * 60 }),
      };
      setCookie("auth", "true", options);
      return true;
    }
    removeCookie("auth", { path: "/" });
    return false;
  };

  const logoutUser = () => {
    removeCookie("auth", { path: "/" });
  };

  const isAuthenticated = checkAuth().isAuthenticated;

  return { loginUser, logoutUser, isAuthenticated };
}

export function checkAuth() {
  const [cookies] = useCookies(["auth"]);
  return { isAuthenticated: Boolean(cookies.auth) };
}
