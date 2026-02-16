import {
    LuLayoutDashboard,
    LuHandCoins,
    LuWalletMinimal,
    LuLogOut,   // ✅ keep only this
} from "react-icons/lu";

export const SIDE_MENU_DATA = [
    {
        id:"01",
        label: "Dashboard",
        icon: LuLayoutDashboard,
        path: "/dashboard",
    },
    {
        id:"02",
        label: "Income",
        icon: LuWalletMinimal,
        path: "/Income",
    },
    {
        id:"03",
        label: "Expense",
        icon: LuHandCoins,
        path: "/Expense",
    },
    {
        id:"06",
        label: "Logout",
        icon: LuLogOut,
        path: "Logout",
    },
    
];