import { FiDatabase, FiFolder, FiHome, FiMail, FiUser } from "react-icons/fi";
import { MdNote } from "react-icons/md";

import { LOCAL_STORAGE_KEYS } from "../../config";
import { useCachedState } from "../../context/CacheContext";
import SideBar from "../SideBar/SideBar";

import "./DashboardComp.scss";
import Navbar from "../Navbar/Navbar";

export default function Dashboard({ children }) {
  const navItems = [
    { id: 1, label: "Home", href: "/", icon: <FiHome /> },
    { id: 2, label: "Profile", href: "/profile", icon: <FiUser /> },
    { id: 3, label: "Notes Types", href: "/note_types", icon: <FiFolder /> },
    { id: 4, label: "Notes", href: "/notes", icon: <MdNote /> },
  ];

  return (
    <div className={`dashboard_root `}>
      <Navbar navItems={navItems} />
      <div className={`content_root `}>{children}</div>
    </div>
  );
}
