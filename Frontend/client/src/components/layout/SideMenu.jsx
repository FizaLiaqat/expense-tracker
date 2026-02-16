import React, { useContext } from "react";
import { SIDE_MENU_DATA } from "../../utills/data";
import { UserContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";

const SideMenu = ({ activeMenu }) => {
  const { user, clearUser } = useContext(UserContext);

const navigate = useNavigate();

const handleClick = (route) => {
  if (route === "logout") {
    handleLogout();
    return;
  }
  navigate(route);
};

const handleLogout = () => {
  localStorage.clear();
  clearUser();
  navigate("/Login");
};

return <div className="w-64 h-[calc(100vh-61px)] bg-white border-r border-gray-300 p-4 sticky top-[61px] z-200">
  <div className="flex flex-col items-center justify-center gap-3 mt-3 mb-5">
    {user?.profileImageUrl ? (
      <img
      src={user?.profileImageUrl || ""}
      alt="Profile Image"
      className="w-20 h-20 bg-slate-400 rounded-dull"
      />) : (
      <CharAvatar
      fullName={user?.fullName}
      width="w-20"
      height="h-20"
      style="text-xl"
      />
      )}

      <h5 className="text-gray-950 font-medium leading-6">
       {user?.fullName || ""}
      </h5>
  </div>
{SIDE_MENU_DATA.map((item, index) => (
  <button
    key={`menu_${index}`}
    onClick={() => handleClick(item.path)}
    className={`w-full flex items-center gap-4 text-[15px] py-3 px-6 rounded-lg mb-3
      ${
        activeMenu === item.label
          ? "bg-blue-600 text-white"   // active: blue bg + white text
          : "text-gray-700 hover:bg-gray-100" // inactive: gray + hover effect
      }`}
  >
    <item.icon
      className={`text-xl ${
        activeMenu === item.label ? "text-white" : "text-gray-700"
      }`}
    />
    {item.label}
  </button>
))}


</div>
};

export default SideMenu;
