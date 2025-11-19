import React, { use } from "react";
import Slider from "../components/Slider";
import Navbar from "../components/Navbar";
import { Link, useLoaderData } from "react-router";
import PetsCard from "../components/PetsCard";
import Loading from "./Loading";
import WinterCareTips from "../components/WinterCareTips";
import MeetOurVets from "../components/MeetOurVets";
import { AuthContext } from "../Providers/AuthProvider";
import { motion, useScroll } from "framer-motion";

const Home = () => {
  const allPetsData = useLoaderData();
  // console.log(allPetsData);
  const cutData = allPetsData.slice(0, 3);
  // console.log(cutData);
  const { user } = use(AuthContext);
  // console.log("user form provider", user);
  return (
    <motion.div
      
    >
      <div>
        <title>Pet-Care - Home Page</title>
        <Slider></Slider>
        <div className="space-y-2 my-10 p-5 md:p-0">
          <h1 className="font-bold text-2xl md:text-3xl text-gray-800 mb-2 text-center">
            Popular Winter Care Services
          </h1>
          <p className="text-center text-gray-500 mb-8">
            All Needed Service Are Here. you can see and check out. Thank you so
            much{" "}
          </p>

          <div className="flex items-center justify-between">
            <p className="text-3xl text-gray-800">
              Some Items:{" "}
              <span className="text-green-500">({cutData.length})</span>
            </p>
            <Link to="/service" className="btn btn-success text-white">
              Show All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  mx-auto gap-5">
            {cutData.map((pets) => (
              <PetsCard key={pets.serviceId} pets={pets}></PetsCard>
            ))}
          </div>
        </div>
        <WinterCareTips></WinterCareTips>
        <MeetOurVets></MeetOurVets>
      </div>
    </motion.div>
  );
};

export default Home;
