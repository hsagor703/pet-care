

import React from "react";
import { useLoaderData, useParams } from "react-router";
import { toast } from "react-toastify";

const ServiceDetails = () => {
  const details = useLoaderData();
  const { id } = useParams();
  const findData = details.find((data) => data.serviceId === Number(id));
  const {
    image,
    serviceName,
    description,
    providerName,
    providerEmail,
    category,
    slotsAvailable,
    price,
    rating,
  } = findData;

  const handleBooking = (e) => {
    e.preventDefault()
    e.target.reset()
    toast.success("Booking successfully")
  }

    
  return (
    <div className="">
      <title>{serviceName}</title>
      <div  className=" bg-gray-100 py-10 px-4 grid md:grid-cols-12 mb-10 gap-4">
        {/* Details Card */}
        <div className=" mx-auto bg-white rounded-2xl shadow-lg overflow-hidden p-6 md:grid col-span-6 ">
          <img
            src={image}
            alt={serviceName}
            className="w-full h-64 object-cover rounded-xl"
          />

          <div className="mt-6 space-y-3">
            <h2 className="text-2xl font-bold text-gray-800">{serviceName}</h2>
            <p className="text-gray-600">{description}</p>

            <div className="grid grid-cols-2 gap-4 mt-4 text-sm text-gray-700">
              <p>
                <span className="font-semibold">Provider:</span> {providerName}
              </p>
              <p>
                <span className="font-semibold">Email:</span> {providerEmail}
              </p>
              <p>
                <span className="font-semibold">Category:</span> {category}
              </p>
              <p>
                <span className="font-semibold">Slots:</span> {slotsAvailable}
              </p>
              <p>
                <span className="font-semibold">Price:</span> ${price}
              </p>
              <p>
                <span className="font-semibold">Rating:</span> ⭐ {rating}
              </p>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="w-full mx-auto  bg-blue-500/10 p-6 rounded-2xl shadow-md md:grid col-span-6">
          <form onSubmit={handleBooking} className="flex items-center justify-center">
            <fieldset className="fieldset bg-white/20 border-base-300 rounded-box md:w-xs border p-4 shadow-2xl">
              <legend className="fieldset-legend md:text-2xl text-md">Book This Service</legend>

              <label className="label text-xl">Name</label>
              <input
                type="text"
                className="input bg-white/20 "
                placeholder="Enter Your Name"
                required
              />
              <label className="label text-xl">Email</label>
              <input
                type="email"
                className="input bg-white/20"
                placeholder="Enter Your Email"
                required
              />

              <button className="btn btn-primary mt-4">Book Now</button>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;
