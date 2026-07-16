import farmer from "../assets/farmer.png";
function Hero() {
  return (
    <section className="bg-green-50 min-h-[85vh] flex items-center">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

    {/* Left Side */}
    <div>
      <h1 className="text-6xl font-bold text-green-700 mb-6">
        Grow Smarter with AI
      </h1>

      <p className="text-xl text-gray-700 mb-8">
        AI Powered Smart Agriculture System that helps farmers with crop recommendation,
        disease detection, weather forecasting and fertilizer suggestions.
      </p>

      <button className="bg-green-700 text-white px-8 py-4 rounded-lg hover:bg-green-800">
        Get Started
      </button>
    </div>

    {/* Right Side */}
    <div className="flex justify-center">
      <img
        src={farmer}
        alt="Farmer"
        className="w-[500px] rounded-xl"
      />
    </div>

  </div>
</section>
  );
}

export default Hero;