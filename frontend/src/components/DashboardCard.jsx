function DashboardCard({ title, icon, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition duration-300 cursor-pointer">

      <div className="text-5xl text-green-600 mb-4">
        {icon}
      </div>

      <h2 className="text-xl font-bold mb-2">
        {title}
      </h2>

      <p className="text-gray-600">
        {description}
      </p>

    </div>
  );
}

export default DashboardCard;