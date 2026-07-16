import { FaBell, FaUserCircle } from "react-icons/fa";

function Topbar() {
  return (
    <div className="bg-white shadow-md px-8 py-4 flex justify-between items-center">

      <div>
        <h2 className="text-3xl font-bold text-green-700">
          Dashboard
        </h2>

        <p className="text-gray-500">
          Welcome back, Farmer 👨‍🌾
        </p>
      </div>

      <div className="flex items-center gap-6">

        <button className="text-2xl text-gray-600 hover:text-green-700">
          <FaBell />
        </button>

        <div className="flex items-center gap-2">
          <FaUserCircle className="text-4xl text-green-700" />

          <div>
            <h3 className="font-semibold">Yaseen</h3>
            <p className="text-sm text-gray-500">Farmer</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Topbar;