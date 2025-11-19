import React from "react";
const Loading = () => {
  return (
    <div className="flex justify-center items-center h-screen ">
      <div className="relative inline-block text-black font-bold text-5xl font-sans">
        L
        <span className="relative inline-block w-9 h-9 align-middle mx-0.5">
          <span className="absolute inset-0 rounded-full border-[5px] border-white border-b-[#FF3D00] animate-spin"></span>
        </span>
        ading
      </div>
    </div>
  );
};

export default Loading;
