import { Link } from "react-router-dom";
import {
  FaHome,
  FaSeedling,
  FaCloudSunRain,
  FaBug,
  FaFlask,
  FaChartLine,
  FaRobot,
  FaUser,
} from "react-icons/fa";

function Sidebar() {
  const menu = [
    { name: "Dashboard", icon: <FaHome />, path: "/dashboard" },
    { name: "Crop Recommendation", icon: <FaSeedling />, path: "/crop" },
    { name: "Weather", icon: <FaCloudSunRain />, path: "/weather" },
    { name: "Disease Detection", icon: <FaBug />, path: "/disease" },
    { name: "Fertilizer", icon: <FaFlask />, path: "/fertilizer" },
    { name: "Market Prices", icon: <FaChartLine />, path: "/market" },
    { name: "AI Chatbot", icon: <FaRobot />, path: "/chatbot" },
    { name: "Profile", icon: <FaUser />, path: "/profile" },
  ];

  return (
    <div className="w-72 bg-green-800 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-10">🌱 Smart Agriculture</h1>

      <div className="space-y-3">
        {menu.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-700"
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;