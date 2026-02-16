// import React, { useState } from "react";
import React, { useState, useContext } from "react"; // ✅ Now useContext is available
import { UserContext } from "../../context/UserContext";
import AuthLayout from "../../components/layout/AuthLayout";
import { useNavigate, Link } from "react-router-dom";
import Input from "../../components/Input/Input";
import { validateEmail } from "../../utills/helper";
import axiosInstance from "../../utills/axiosInstance";
import { API_PATHS } from "../../utills/apiPaths";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { updateUser } = useContext(UserContext);

  const navigate = useNavigate();

  // Handle Login Form Submit
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter the password");
      return;
    }

    setError("");

    // Login API call here
try {
  const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
    email,
    password,
  });
  const { token, user } = response.data;

  if (token) {
  localStorage.setItem("token", response.data.token );
  updateUser(user);
  navigate("/dashboard");
}
} catch (error) {
  if (error.response && error.response.data.message) {
    setError(error.response.data.message);
  } else {
    setError("Something went wrong. Please try again.");
  }
}
}

  return (
    <AuthLayout>
      <div className="lg:w-[70%] h-3/4 md:h-full flex-col justify-center pt-20">
        <h3 className="text-2xl font-bold text-black">Welcome Back</h3>
        <p className="text-sm text-slate-700 mt-1 mb-6">
          Please Enter Your Detail for Login
        </p>

        <form onSubmit={handleLogin}>
          <Input
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            label="Email Address"
            placeholder="Enter your Email"
            type="text"
          />

          <Input
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            label="Password"
            placeholder="Enter your password"
            type="password"
          />

          {error && <p className="text-red-500 text-xs pb-2.5">{error}</p>}

          <button type="submit" className="btn-primary">Login</button>

          <p className="text-[13px] text-slate-800 mt-3">
            Don't have an account?{" "}
            <Link className="font-medium text-primary underline" to="/SignUp">
              SignUp
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;
