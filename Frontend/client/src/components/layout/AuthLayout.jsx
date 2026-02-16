import React from "react";
import Card from "../../assets/images/Card.jpeg";
import { LuTrendingUpDown } from "react-icons/lu";

const AuthLayout = ({ children }) => {
  return (
    <div className="flex">
      {/* Left Section */}
      <div className="w-screen h-screen md:w-[60vw] pt-12 pb-12 px-12 overflow-hidden"> 
        <h2 className="text-2xl font-semibold text-black">Expense Tracker</h2>
        {children}
      </div>

      {/* Right Section (Image Side) */}
      <div className="hidden md:block w-[50vw] h-screen bg-violet-50 bg-auth-bg-img bg-cover bg-no-repeat bg-center overflow-x-hidden p-8 relative">
        <div className="w-48 h-48 rounded-[40px] bg-purple-600 absolute -top-7 -left-5"/>
        <div className="w-48 h-48 rounded-[40px] border-[20px] border-fuchsia-600 absolute top-[30%] right-10"/>
        <div className="w-48 h-48 rounded-[40px] bg-violet-500 absolute -bottom-7 -left-7"/>

        <div className="grit grid-cols-1 z-20 px-2">
            <StatsInfoCard
            icon={<LuTrendingUpDown/>}
            label="Track Your Income & Expenses"
            value="430,000"
            color="bg-purple-600"
            />
        </div>

        <img src={Card} alt="Card Visual" className=" w-60 lg:w-[78%] h-90 absolute 
        bottom-20 shadow-lg shadow-blue-400/15 "/>
      </div>
    </div>
  );
};

export default AuthLayout;

const StatsInfoCard = ({ icon, label, value, color }) => {
  return (
    <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-xl shadow-md border border-gray-200 w-[450px] absolute ">
      <div className={`w-12 h-12 flex items-center justify-center text-[25px] text-white rounded-full ${color}`}>
        {icon}
      </div>
      <div>
        <h6 className="text-sm text-gray-500 px-6 font-medium">{label}</h6>
        <p className="text-xl  px-6 font-semibold text-black">${value}</p>
      </div>
    </div>
  );
};



