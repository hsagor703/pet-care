import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
const WinterCareTips = () => {
  const tips = [
    {
      id: 1,
      title: "Keep Them Warm",
      description:
        "Ensure your pets have cozy bedding away from cold floors and drafts. Use sweaters for small or short-haired pets during walks.",
    },
    {
      id: 2,
      title: "Maintain a Healthy Diet",
      description:
        "Pets may need a bit more food in winter to stay warm, but monitor weight closely to avoid overfeeding.",
    },
    {
      id: 3,
      title: "Protect Paws",
      description:
        "Clean your pet’s paws after walks to remove ice, salt, and chemicals that can irritate their skin.",
    },
    {
      id: 4,
      title: "Limit Bath Time",
      description:
        "Bathing too often removes essential oils. Use pet-safe wipes or dry shampoo to keep your pet clean.",
    },
    {
      id: 5,
      title: "Regular Exercise",
      description:
        "Cold weather shouldn’t stop activity. Play indoors or take short walks to keep your pet active and happy.",
    },
  ];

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
    <section  className="py-10 bg-base-200 mb-10">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">
          🐶❄️ Winter Care Tips for Pets
        </h2>

        <div data-aos="fade-up" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tips.map((tip) => (
            <div data-aos="fade-up"
               key={tip.id}
              className="card bg-base-100 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="card-body">
                <h3 className="card-title text-lg font-semibold text-blue-600">
                  {tip.title}
                </h3>
                <p className="text-gray-600 text-sm">{tip.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WinterCareTips;
