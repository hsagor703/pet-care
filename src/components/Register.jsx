import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Providers/AuthProvider";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false)
  const { createUser, user, setUser, updateUser, loginWithGoogle } = use(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  // console.log("registration", location);
  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const photoURL = e.target.photoURL.value;
    const password = e.target.password.value;
    const strongPasswordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;
    if (!strongPasswordPattern.test(password)) {
      return toast.error(
        "❌ Password must contain uppercase, lowercase, number, special character, and be at least 6 characters long."
      );
    }
    createUser(email, password)
      .then((res) => {
        const user = res.user;
        e.target.reset();
        toast.success("registration successfully");
        updateUser({ displayName: name, photoURL })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL });
            navigate("/");
          })
          .catch((err) => {
            console.log(err.message);
            setUser(user);
          });
      })
      .catch((err) => {
        console.log(err);
        toast.error(err.code);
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
  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 mb-10">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
          {/* Title */}
          <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
            Sign Up
          </h1>

          {/* Signup Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Photo URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Photo URL
              </label>
              <input
                type="text"
                name="photoURL"
                placeholder="Enter your photo URL"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type={show ? "password" : "text" }
                name="password"
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <button type="button" onClick={() => setShow(!show)} className="absolute top-9 right-3">
                {
                  show ? <FaEyeSlash></FaEyeSlash> :<FaEye ></FaEye>
                }
                
              </button>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition duration-200"
            >
              Register
            </button>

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

            {/* Already have account */}
            <p className="text-center text-sm text-gray-600 mt-3">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-600 font-medium hover:text-blue-700"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
