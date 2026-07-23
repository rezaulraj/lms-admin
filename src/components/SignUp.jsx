import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { RotatingLines } from "react-loader-spinner";
import { Link } from "react-router-dom";
import axios from "axios";

const SignUp = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [passShow, setPassShow] = useState(false);
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [OTP, setOTP] = useState("");
  const [selectedRoles, setSelectedRoles] = useState("admin");
  const [isLoading, setIsLoading] = useState(false);
  const toastId = React.useRef(null);

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
  });

  //  OTP Send Function
  const handleOtp = async (event) => {
    event.preventDefault();

    if (!email) {
      if (!toast.isActive(toastId.current)) {
        toastId.current = toast.error("Email is required", {
          position: "top-center",
        });
      }
      return;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      if (!toast.isActive(toastId.current)) {
        toastId.current = toast.error("Invalid email format", {
          position: "top-center",
        });
      }
      return;
    }

    setIsLoading(true);
    try {
      const response = await axiosInstance.post("/auth/otp", { email });

      setIsLoading(false);

      if (!toast.isActive(toastId.current)) {
        toastId.current = toast("Successfully Sent Otp In Your Email.");
      }

      if (response.status === 200) {
        setIsFormOpen(true);
      }
    } catch (error) {
      setIsLoading(false);
      console.error("Error saving data:", error);

      if (!toast.isActive(toastId.current)) {
        toastId.current = toast.error(
          error?.response?.data?.message || "Failed to send OTP",
          { position: "top-center" },
        );
      }
    }
  };

  // Registation form Funcation

  const handleFromSubmit = async (event) => {
    event.preventDefault();
    const newErrors = {};

    if (!userName) {
      newErrors.userName = "Username is required";
    }

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!OTP) {
      newErrors.OTP = "OTP is required";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters long";
    }

    if (selectedRoles.length === 0) {
      newErrors.selectedRoles = "Select at least one role";
    }

    // If there are validation errors, display toast messages
    if (Object.keys(newErrors).length > 0) {
      Object.values(newErrors).forEach((error) => {
        if (!toast.isActive(toastId.current)) {
          toastId.current = toast.error(error, {
            position: "top-center",
          });
        }
      });
      return;
    }
    // Input Validation End
    setIsLoading(true);

    try {
      const response = await axiosInstance.post("/auth/signup_fromNodeJWT", {
        username: userName,
        email: email,
        OTP: OTP,
        password: password,
        roles: [selectedRoles],
        sign_up_by: "node_jwt",
      });

      setIsLoading(false);

      if (!toast.isActive(toastId.current)) {
        toastId.current = toast(
          response?.data?.message || "Signed up successfully",
        );
      }
    } catch (error) {
      setIsLoading(false);
      console.error("Error saving data:", error);

      if (!toast.isActive(toastId.current)) {
        toastId.current = toast.error(
          error?.response?.data?.message || "Signup failed",
          { position: "top-center" },
        );
      }
    }
  };

  return (
    <>
      <ToastContainer stacked autoClose={3000} position="top-center" />
      <div className="h-[100vh] w-[100vw] flex items-center justify-center">
        {!isFormOpen && (
          <div className="shadow-lmsShadow w-[22rem] h-[22rem] m-2 p-2 flex flex-col items-center rounded-md">
            <span className="text-center flex flex-col items-center">
              <img src="/images/forget_password.PNG" alt="" className="w-20" />
              <h2 className="text-xl font-bold text-lmsfontend-forth_color">
                Sign Up?
              </h2>
              <p>
                Enter eamil address associated{" "}
                <span className="block">with your account.</span>
              </p>
            </span>
            <div className="flex flex-col items-center justify-center gap-10 h-[20rem]">
              <span className="flex items-center shadow-second_shadow rounded-md">
                <img src="/images/email.PNG" alt="" className="w-10 px-1" />
                <div className="inputDiv">
                  <input
                    type="email"
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder=" "
                    required
                  />
                  <span>Email</span>
                </div>
              </span>
              <span className="ml-10 relative">
                <div
                  className="bg-black flex items-center rounded shadow-second_shadow"
                  onClick={handleOtp}
                >
                  <img
                    src="/images/submit_icon.PNG"
                    alt=""
                    className="w-10 px-1"
                  />
                  <button className="bg-yellow-300 p-1 rounded-r font-semibold">
                    Submit
                  </button>
                </div>
              </span>
              {isLoading && (
                <div className="loader-container">
                  <RotatingLines color="#333" height={50} width={50} />
                </div>
              )}
            </div>
          </div>
        )}
        {isFormOpen && (
          <div className="shadow-lmsShadow w-[24rem] h-[32rem] p-2 flex flex-col items-center gap-2  rounded-lg">
            <span className="text-center flex flex-col items-center">
              <img src="/images/sign_up.PNG" alt="" className="w-20" />
              <h2 className="text-xl font-semibold">SIGN UP</h2>
            </span>
            <div className="flex flex-col items-center justify-center gap-3 h-[20rem]">
              <span className="flex items-center shadow-second_shadow rounded-md">
                <img src="/images/name.PNG" alt="" className="w-10 px-1" />
                <div className="inputDiv">
                  <input
                    type="text"
                    placeholder=" "
                    required
                    onChange={(event) => setOTP(event.target.value)}
                  />
                  <span>Otp</span>
                </div>
              </span>
              <span className="flex items-center shadow-second_shadow rounded-md">
                <img src="/images/name.PNG" alt="" className="w-10 px-1" />
                <div className="inputDiv">
                  <input
                    type="text"
                    placeholder=" "
                    required
                    onChange={(event) => setUserName(event.target.value)}
                  />
                  <span>Name</span>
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
              <span className="flex items-center shadow-second_shadow rounded-md">
                <img
                  src="/images/phone_icon.PNG"
                  alt=""
                  className="w-10 px-1"
                />
                <div className="inputDiv">
                  <input
                    type="number"
                    placeholder=" "
                    required
                    onChange={(event) => setPhone(event.target.value)}
                  />
                  <span>Phone</span>
                </div>
              </span>
            </div>
            <span className="ml-10 relative">
              <div
                className="bg-black flex items-center shadow-second_shadow rounded"
                onClick={handleFromSubmit}
              >
                <img
                  src="/images/submit_icon.PNG"
                  alt=""
                  className="w-10 px-1"
                />
                <button className="bg-yellow-300 p-1">Submit</button>
              </div>
            </span>
            <span className="text-center ">
              Already have an Account?
              <Link to={"/"} className="text-green-400 font-semibold text-xl">
                Sign In
              </Link>
            </span>
            {isLoading && (
              <div className="loader-container">
                <RotatingLines color="#333" height={50} width={50} />
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default SignUp;
