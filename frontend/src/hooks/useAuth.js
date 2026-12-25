import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import authService from "../services/authService";

import {
  login,
  logout,
  restoreSession,
  setLoading,
} from "../redux/authSlice";

function useAuth() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isLoggedIn, loading } = useSelector(
    (state) => state.auth
  );

  // Login
  const handleLogin = async (credentials) => {
    const response = await authService.loginUser(credentials);

    if (response.success) {
      dispatch(login(response.data));

      navigate("/dashboard");

      return response;
    }

    return response;
  };

  // Logout
  const handleLogout = async () => {
    try {
      await authService.logoutUser();
    } catch (error) {
      console.error("Logout Error:", error);
    } finally {
      dispatch(logout());

      navigate("/", { replace: true });
    }
  };

  // Restore Session
  const restoreAuthSession = async () => {
    dispatch(setLoading(true));

    try {
      const response = await authService.getCurrentUser();

      if (response.success) {
        dispatch(restoreSession(response.user));
      } else {
        dispatch(logout());
      }
    } catch (error) {
      dispatch(logout());
    } finally {
      dispatch(setLoading(false));
    }
  };

  return {
    user,
    isLoggedIn,
    loading,
    handleLogin,
    handleLogout,
    restoreAuthSession,
  };
}

export default useAuth;