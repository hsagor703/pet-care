import React from "react";
import { Link, useLoaderData } from "react-router";
import PetsCard from "../components/PetsCard";

const MyService = () => {
  const allData = useLoaderData();
  // console.log(allData, "form my service");
  return (
    <div>
      <title>Pet-Care - Service Page</title>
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
            All Items:{" "}
            <span className="text-green-500">({allData.length})</span>
          </p>
          {/* <Link to='/service' className="btn btn-success text-white">Show All</Link> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3  mx-auto gap-5">
          {allData.map((pets) => (
            <PetsCard key={pets.serviceId} pets={pets}></PetsCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyService;
