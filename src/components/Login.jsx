import React, { use, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Providers/AuthProvider";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [error, setError] = useState("");
  const [show, setShow] = useState(false)
  const { logIn, loginWithGoogle, resetPassword } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const emailRef = useRef();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    logIn(email, password)
      .then((res) => {
        console.log(res.user);
        e.target.reset();
        toast.success("login successfully");
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((err) => {
        console.log(err.message);
        setError(err.code);
        // toast.error(err.code)
      });
  };

  const handleGoogle = () => {
    loginWithGoogle()
      .then((res) => {
        console.log(res.user);
        toast.success("login successfully");
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((err) => {
        console.log(err.code);
        setError(err.code);
      });
  };

  const handleResetPassword = () => {
    const email = emailRef.current.value;
    if (!email) {
      return toast.error("please enter a valid email");
    }
    resetPassword(email)
      .then(() => {
        toast.success("Check Your Email Address");
        window.open(`https://mail.google.com/mail/?to=${email}`, "_blank");
      })
      .catch((err) => {
        console.log(err.code);
        toast.error(err.code);
      });
  };

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 mb-10">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
          {/* Title */}
          <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
            Login Your Account
          </h1>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                ref={emailRef}
                required
                // value={formData.email}
                // onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type={show? "password" : "text" }
                name="password"
                placeholder="Enter your password"
                required
                // value={formData.password}
                // onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute top-9 right-3"
              >
                {show ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}
              </button>
            </div>

            {/* Forgot Password */}
            <div className="">
              <a
                onClick={handleResetPassword}
                type="button"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Forgot Password?
              </a>
            </div>

            {error && <p className="font-semibold text-red-500">{error}</p>}

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200"
            >
              Login
            </button>

            <div className="text-center">
              <p className="mb-3">or</p>
              {/* Google */}
              <button
                type="button"
                onClick={() => handleGoogle()}
                className="btn bg-white text-black border-[#e5e5e5] w-full mb-5"
              >
                <svg
                  aria-label="Google logo"
                  width="16"
                  height="16"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <g>
                    <path d="m0 0H512V512H0" fill="#fff"></path>
                    <path
                      fill="#34a853"
                      d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                    ></path>
                    <path
                      fill="#4285f4"
                      d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                    ></path>
                    <path
                      fill="#fbbc02"
                      d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                    ></path>
                    <path
                      fill="#ea4335"
                      d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                    ></path>
                  </g>
                </svg>
                Login with Google
              </button>
              <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-blue-600 font-medium hover:text-blue-700"
                >
                  Register
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
