import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import Navbar from "./Navbar";
import SideMenu from "./SideMenu";
import { useUserAuth } from "../../hooks/useUserAuth";

const DashboardLayout = ({ children, activeMenu }) => {
  const { user, loading } = useUserAuth();

  if (loading) return null;

  return (
    <div>
      <Navbar activeMenu={activeMenu} />
      {user && (
        <div className="flex">
          <SideMenu activeMenu={activeMenu} />
          <div className="grow mx-5">{children}</div>
        </div>
      )}
    </div>
  );
};


export default DashboardLayout;
