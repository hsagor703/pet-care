import React, { use } from "react";
import { AuthContext } from "../Providers/AuthProvider";
import ErrorPage2 from "../Pages/ErrorPage2";
import ErrorPage1 from "../Pages/ErrorPage1";
import Loading from "../Pages/Loading";
import { Link } from "react-router";

const UserProfile = () => {
  const { user, loading } = use(AuthContext);
  // Dummy user data (you can replace with real Firebase user info later)
  // const users = {
  //   name: "Danish Rahman",
  //   email: "danish@example.com",
  //   photoURL: "https://i.postimg.cc/wj4bcKdp/user-profile.png",
  // };
  if (loading) {
    return <Loading/>
  }

  return (
    <>
      {user ? (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4 mb-10">
          <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md text-center">
            <div>
              {/* Profile Image */}
              <div className="flex justify-center mb-5">
                <img
                  src={user.photoURL}
                  alt="User"
                  className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-md"
                />
              </div>

              {/* User Info */}
              <h2 className="text-2xl font-bold text-gray-800 mb-1">
                {user.displayName}
              </h2>
              <p className="text-gray-600 mb-6">{user.email}</p>

              {/* Update Button */}
              <Link to='/updateProfile' className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-full transition duration-300 shadow-md">
                Update Profile
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <ErrorPage1></ErrorPage1>
      )}
    </>
  );
};

export default UserProfile;
