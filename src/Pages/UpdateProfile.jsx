import React, { use } from "react";
import { AuthContext } from "../Providers/AuthProvider";
import avatar from "../assets/avatar.png";
import { useNavigate } from "react-router";

const UpdateProfile = () => {
  const { user, setUser, updateUser, loading, setLoading } = use(AuthContext);
  const navigate = useNavigate()

  const handleUpdate = (e) => {
    e.preventDefault()
    const displayName = e.target.name.value
    const photoURL = e.target.photoURL.value
    updateUser({ displayName, photoURL })
          .then(() => {
            setUser({ ...user, displayName, photoURL });
            navigate("/profile");
            setLoading(false)
          })
          .catch((err) => {
            console.log(err.message);
            setUser(user);
          });
  };
  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 px-4 mb-10">
        <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md text-center">
          <div className="space-y-2">
            {/* Profile Image */}
            <div className="flex justify-center mb-5">
              <img
                src={user ? user?.photoURL : avatar}
                alt="User"
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-md"
              />
            </div>
            <form onSubmit={handleUpdate}>
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 text-left">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Photo URL */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 text-left">
                  Photo URL
                </label>
                <input
                  type="text"
                  name="photoURL"
                  placeholder="Enter your photo URL"
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              {/* Update Button */}
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 mt-3 rounded-full transition duration-300 shadow-md">
                Update Profile
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateProfile;
