import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CropRecommendation from "./pages/CropRecommendation";
import Weather from "./pages/Weather";
import DiseaseDetection from "./pages/DiseaseDetection";
import Fertilizer from "./pages/Fertilizer";
import MarketPrices from "./pages/MarketPrices";
import Chatbot from "./pages/Chatbot";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/crop" element={<CropRecommendation />} />
      <Route path="/weather" element={<Weather />} />
      <Route path="/disease" element={<DiseaseDetection />} />
      <Route path="/fertilizer" element={<Fertilizer />} />
      <Route path="/market" element={<MarketPrices />} />
      <Route path="/chatbot" element={<Chatbot />} />
    </Routes>
  );
}

export default App;