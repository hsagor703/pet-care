import React, { useEffect } from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router";
import { motion } from "framer-motion";
import Aos from "aos";
import "aos/dist/aos.css";


const PetsCard = ({ pets }) => {
  const { serviceName, image, price, rating, serviceId } = pets;
   useEffect(() => {
      Aos.init({
        duration: 1000, 
        once: false, 
        offset: 120, 
        easing: "ease-in-out", 
        delay: 100,
      });
    }, []);
  return (
    <motion.div
      // whileHover={{ scale: 1.1 }}
      // whileTap={{ scale: 1 }}
      // transition={{ type: "spring", stiffness: 300 }}
    >
      <div data-aos="fade-up" className="card bg-base-100  shadow-sm mb- h-100">
        <figure>
          <img
            className=" hover:scale-110 transition ease-in-out"
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="p-5 space-y-2">
          <h2 className="card-title">{serviceName}</h2>
          <div className="flex justify-between">
            <p className="font-semibold">Price: ${price}</p>

            <p className="font-semibold flex items-center gap-2">
              Rating: {rating}
              <FaStar color="#F7BA00"></FaStar>
            </p>
          </div>

          <div className="">
            <Link
              to={`/serviceDetails/${serviceId}`}
              className="btn btn-primary w-full"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PetsCard;
