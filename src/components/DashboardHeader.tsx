import { Bell, CircleUser } from "lucide-react";
import React from "react";

const DashboardHeader = () => {
  return (
    <div className="flex justify-between items-center mb-8 bg-white p-4 md:p-8 rounded-lg">
      <div className="flex flex-col md:flex-row items-center gap-4">
        <h1 className="font-medium text-lg md:text-3xl">Dashboard</h1>
        <h5 className="text-gray-500">Overview of your financial health</h5>
      </div>
      <div className="flex items-center gap-8">
        <Bell size={30} />

        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <CircleUser size={50} />
          <div className="flex flex-col">
            <span>Jhon Doe</span>
            <span>doe@email.com</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
