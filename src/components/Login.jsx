import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { RotatingLines } from "react-loader-spinner";
import { useAuth } from "./Auth.jsx";
import { Flag } from "lucide-react";
import axios from "axios";
import FingerprintJS from "@fingerprintjs/fingerprintjs";

const Login = () => {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [passShow, setPassShow] = useState(false);
  const toastId = React.useRef(null);
  const { login } = useAuth();

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Generate (or reuse) a stable device id via FingerprintJS
  const getDeviceId = async () => {
    try {
      const cached = localStorage.getItem("deviceId");
      if (cached) return cached;

      const fp = await FingerprintJS.load();
      const result = await fp.get();
      localStorage.setItem("deviceId", result.visitorId);
      return result.visitorId;
    } catch (error) {
      console.error("Error generating device id:", error);
      return "";
    }
  };

  // Handle Click From Submition
  const handleFromSignIn = async (event) => {
    event.preventDefault();

    // Input validation
    if (!email) {
      if (!toast.isActive(toastId.current)) {
        toastId.current = toast.error("email is required", {
          position: "top-center",
        });
      }
      return;
    }

    if (!password) {
      if (!toast.isActive(toastId.current)) {
        toastId.current = toast.error("Password is required", {
          position: "top-center",
        });
      }
      return;
    }

    setIsLoading(true);
    try {
      const deviceId = await getDeviceId();

      const response = await axiosInstance.post(
        "/auth/signin_fromNodeJWT",
        {
          email: email,
          password: password,
          sign_up_by: "node_jwt",
          // roles: [selectedOption],
        },
        {
          headers: {
            "Content-type": "application/json",
            "x-device-id": deviceId,
          },
        },
      );

      const text = response.data;
      setIsLoading(false);

      login(text.accessToken, text.roles[0]);
      toast("Successed");
      localStorage.setItem("username", email);

      if (text.roles[0] === "ROLE_ADMIN") {
        navigate("/content/uplode", {
          state: {
            id: text.id,
            username: text.username,
            email: text.email,
            roles: text.roles,
            accessToken: text.accessToken,
          },
        });
      } else {
        navigate("/home", {
          state: {
            id: text.id,
            username: text.username,
            email: text.email,
            roles: text.roles,
            accessToken: text.accessToken,
          },
        });
      }
    } catch (error) {
      console.error("Error saving data:", error);
      setIsLoading(false);

      if (!toast.isActive(toastId.current)) {
        toastId.current = toast.error(
          error?.response?.data?.message ||
            "Username Or Password is Not Correct.",
          { position: "top-center" },
        );
      }
    }
  };

  return (
    <div className="h-[100vh] w-[100vw] flex items-center justify-center">
      <div className="shadow-lmsShadow w-[24rem] h-[28rem] m-1 flex flex-col items-center justify-center gap-2 rounded-md">
        <span className="flex flex-col items-center justify-center">
          <img src="/images/signin_vct.PNG" alt="" className="w-20" />
          <h2 className="text-xl font-bold text-lmsfontend-forth_color">
            Login
          </h2>
        </span>
        <form action="">
          <div className="flex flex-col items-center justify-center gap-4 h-[20rem]">
            <span className="flex items-center shadow-second_shadow rounded-md">
              <img src="/images/email.PNG" alt="" className="w-10 px-1" />
              <div className="inputDiv">
                <input
                  type="email"
                  placeholder=" "
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
                <span>Email</span>
              </div>
            </span>
            <span className="flex items-center shadow-second_shadow rounded-md">
              <img src="/images/password.PNG" alt="" className="w-10 px-1" />
              <div className="inputDiv">
                <input
                  type="password"
                  placeholder=" "
                  required
                  onChange={(event) => setPassword(event.target.value)}
                />
                <span>Password</span>
              </div>
            </span>
            <span className="">
              <div className="bg-black flex items-center rounded shadow-second_shadow active:scale-95">
                <img
                  src="/images/submit_icon.PNG"
                  alt=""
                  className="w-10 px-1"
                />
                <button
                  className="bg-yellow-300 p-1 font-semibold rounded-r"
                  onClick={handleFromSignIn}
                >
                  Submit
                </button>
              </div>
            </span>
            <span>
              <p className="text-xl font-normal text-blue-600 mt-1 text-center ">
                <Link to="/forget-passwod">Forget Password?</Link>
              </p>
              <p className="text-sm text-lmsfontend-forth_color font-normal mt-3 ">
                If You have not any account then{" "}
                <a
                  href="/signup"
                  className="text-green-400 font-semibold underline"
                >
                  SignUp
                </a>
              </p>
              <ToastContainer stacked autoClose={2000} position="top-center" />
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
