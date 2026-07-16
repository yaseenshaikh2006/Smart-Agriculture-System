import { FaSeedling, FaCloudSunRain, FaChartLine } from "react-icons/fa";
import { GiPlantRoots } from "react-icons/gi";

function Features() {
  const features = [
    {
      title: "Crop Recommendation",
      icon: <FaSeedling className="text-5xl text-green-600" />,
      description: "AI recommends the best crop based on soil nutrients and weather."
    },
    {
      title: "Disease Detection",
      icon: <GiPlantRoots className="text-5xl text-green-600" />,
      description: "Upload plant images and detect diseases instantly."
    },
    {
      title: "Weather Forecast",
      icon: <FaCloudSunRain className="text-5xl text-green-600" />,
      description: "View live weather updates to plan farming activities."
    },
    {
      title: "Market Prices",
      icon: <FaChartLine className="text-5xl text-green-600" />,
      description: "Track daily crop prices from different markets."
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-4">
          Our Features
        </h2>

        <p className="text-center text-gray-600 mb-12">
          AI-powered tools designed to help farmers make better decisions.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-green-50 rounded-2xl shadow-lg p-6 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >
              <div className="mb-5">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;