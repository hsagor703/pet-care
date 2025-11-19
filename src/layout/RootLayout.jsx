import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Footer from "../components/Footer";
import { ToastContainer } from "react-toastify";
import { Toaster } from "react-hot-toast";

const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <header>
        <nav className="">
          <Navbar />
        </nav>
      </header>

      <main className="container mx-auto flex-1">
        <Outlet/>
      </main>

      <footer>
        <Footer/>
      </footer>
      <ToastContainer></ToastContainer>
      <Toaster/>
    </div>
  );
};

export default RootLayout;
