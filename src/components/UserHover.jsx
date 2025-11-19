import React, { useState } from "react";

const UserHover = () => {
  const [showName, setShowName] = useState(false);
  const user = { name: "Danish Sagor", photo: "https://i.pravatar.cc/100" };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div
        className="relative"
        onMouseEnter={() => setShowName(true)}
        onMouseLeave={() => setShowName(false)}
      >
        {/* User Image */}
        <img
          src={user.photo}
          alt="user"
          className="w-16 h-16 rounded-full cursor-pointer border-2 border-blue-500"
        />

        {/* Tooltip */}
        {showName && (
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-sm px-3 py-1 rounded-md shadow-md whitespace-nowrap">
            {user.name}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserHover;
