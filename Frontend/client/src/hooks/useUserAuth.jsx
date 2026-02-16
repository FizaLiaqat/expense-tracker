import { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utills/axiosInstance";
import { API_PATHS } from "../utills/apiPaths";

export const useUserAuth = () => {
  const { user, updateUser, clearUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    //  No token → force login
    if (!token) {
      clearUser();
      navigate("/login");
      setLoading(false);
      return;
    }

    // ✅ User already in context
    if (user) {
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchUserInfo = async () => {
      try {
        const response = await axiosInstance.get(
          API_PATHS.AUTH.GET_USER_INFO, {
          signal: controller.signal, // ✅ correct config
      });

        updateUser(response.data);
      } catch (error) {
        if (controller.signal.aborted) return;

        const status = error.response?.status;

        if (status === 401 || status === 403) {
          clearUser();
          localStorage.removeItem("token");
          navigate("/login");
        } else {
          console.error("Auth check failed:", error);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();

    return () => controller.abort();
  }, [user, updateUser, clearUser, navigate]);

  return { user, loading };
};
