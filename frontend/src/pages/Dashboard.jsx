import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import DashboardCard from "../components/DashboardCard";

import {
  FaSeedling,
  FaCloudSunRain,
  FaBug,
  FaFlask,
  FaChartLine,
  FaRobot,
} from "react-icons/fa";

function Dashboard() {

  const cards = [
    {
      title: "Crop Recommendation",
      icon: <FaSeedling />,
      description: "Get AI based crop suggestions."
    },
    {
      title: "Weather",
      icon: <FaCloudSunRain />,
      description: "View live weather forecast."
    },
    {
      title: "Disease Detection",
      icon: <FaBug />,
      description: "Detect crop diseases using AI."
    },
    {
      title: "Fertilizer",
      icon: <FaFlask />,
      description: "Get fertilizer recommendations."
    },
    {
      title: "Market Prices",
      icon: <FaChartLine />,
      description: "Check latest crop prices."
    },
    {
      title: "AI Chatbot",
      icon: <FaRobot />,
      description: "Ask agriculture related questions."
    },
  ];

  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">

        <Topbar />

        <div className="p-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {cards.map((card, index) => (
            <DashboardCard
              key={index}
              title={card.title}
              icon={card.icon}
              description={card.description}
            />
          ))}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;