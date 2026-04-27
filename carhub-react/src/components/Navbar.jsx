import { useContext, useEffect, useState } from "react"
import {
  FiMenu,
  FiChevronDown,
  FiChevronUp,
  FiHome,
  FiUsers,
  FiFileText,
  FiDatabase,
  FiShoppingCart,
  FiClock,
} from "react-icons/fi"
import { PiUserCircle } from "react-icons/pi"
import { CiLogout } from "react-icons/ci"
import { AuthContext } from "../context/AuthContext"
import { Link, useLocation } from "react-router-dom"

const Sidebar = ({ isSidebarOpen, setSidebarOpen }) => {
  const [dropdownOpen, setDropdownOpen] = useState({})
  const [username, setUsername] = useState("")
  const [userType, setUserType] = useState("")
  const location = useLocation()
  const toggleDropdown = (section) => {
    setDropdownOpen((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }
  const { logout, user } = useContext(AuthContext)
  useEffect(() => {
    setUsername(user?.username || "")
    setUserType(user?.user_type || "")
  }, [user])

  const adminMenuItems = [
    { label: "Dashboard", icon: <FiHome />, link: "/dashboard" },
    {
      label: "User Management",
      icon: <FiUsers />,
      children: [
        { label: "Users", link: "/users" },
        { label: "Salary", link: "/user-salaries" },
        { label: "Limit Doc Buyers", link: "/assign-buyers" },
      ],
    },
    {
      label: "Doc Management",
      icon: <FiFileText />,
      children: [
        { label: "Agency Documents Agent", link: "/agency-documents" },
        { label: "Agency Documents Admin", link: "/admin/agency-documents" },
      ],
    },
    {
      label: "Data Entry",
      icon: <FiDatabase />,
      children: [
        { label: "Applicant Receivables", link: "/applicant-receivables" },
        { label: "Applicant Payables", link: "/applicant-payables" },
        { label: "Expense", link: "/income-expense" },
        { label: "Payroll", link: "/payroll" },
      ],
    },
    { label: "Buyers", icon: <FiShoppingCart />, link: "/buyers" },
  ]

  const userMenuItems = [
    { label: "Dashboard", icon: <FiHome />, link: "/dashboard" },
    { label: "Assigned Documents", icon: <FiFileText />, link: "/assigned-documents" },
    { label: "Assigned Buyers", icon: <FiUsers />, link: "/assigned-buyers" },
    { label: "Attendance", icon: <FiClock />, link: "/attendance" },
  ]

  const menuItems = userType === "USER" ? userMenuItems : adminMenuItems

  return (
    <div
      className={`h-screen bg-slate-950 parkin ${
        isSidebarOpen ? "w-64" : "w-16"
      } duration-300 shadow-lg flex flex-col justify-between h-full`}
    >
      <div>
        {/* Sidebar Header */}
        <div
          className="flex items-center justify-between px-4 py-3 bg-slate-950 text-white cursor-pointer"
          onClick={() => setSidebarOpen(!isSidebarOpen)}
        >
          <div className="flex items-center gap-2">
            <FiMenu className="text-2xl" />
            {isSidebarOpen && <span className="text-xl font-bold">CARHUB</span>}
          </div>
        </div>

        {/* User Info */}
        {isSidebarOpen && (
          <div className="flex flex-col items-start py-5 px-2 text-white bg-[#0f172a91] backdrop-blur-2xl">
            <div className="flex items-center gap-5 text-left">
              <div>
                <PiUserCircle size={40} />
              </div>
              <div>
                <h2 className="text-lg font-semibold capitalize">{username}</h2>
                <p className="text-sm text-gray-400 lowercase">{userType}</p>
              </div>
            </div>
          </div>
        )}
        <br />
        {/* Sidebar Links */}
        <nav className={`flex flex-col gap-4 ${isSidebarOpen ? "items-start ml-2" : "items-center"}`}>
          {menuItems.map((item, index) => (
            <div key={index}>
              {/* Parent Link */}
              <div
                className={`text-white hover:bg-slate-700 px-3 py-2 rounded-lg cursor-pointer flex items-center justify-between text-sm ${
                  location.pathname === item.link ? "bg-slate-800 font-bold" : ""
                }`}
                onClick={() => item.children && isSidebarOpen && toggleDropdown(index)}
              >
                <Link to={item.link}>
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{item.icon}</span>
                    {isSidebarOpen && <span>{item.label}</span>}
                  </div>
                </Link>

                {item.children && isSidebarOpen && (
                  <span
                    className={`text-xl transition-transform duration-300 ${
                      dropdownOpen[index] ? "rotate-0" : "rotate-180"
                    }`}
                  >
                    {dropdownOpen[index] ? <FiChevronUp /> : <FiChevronDown />}
                  </span>
                )}
              </div>

              {/* Dropdown Links */}
              {item.children && dropdownOpen[index] && isSidebarOpen && (
                <div className={`flex flex-col gap-2 mt-2 ${isSidebarOpen ? "ml-6" : "ml-2"}`}>
                  {item.children.map((subItem, subIndex) => (
                    <Link key={subIndex} to={subItem.link}>
                      <div
                        className={`text-sm text-gray-300 hover:bg-slate-700 px-3 py-2 rounded-lg cursor-pointer ${
                          location.pathname === subItem.link ? "bg-slate-800 font-bold" : ""
                        }`}
                      >
                        {subItem.label}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
      <div
        onClick={logout}
        className={`rounded-xl  text-white flex justify-between items-center ${
          isSidebarOpen ? "hover:bg-red-900 px-4 py-2 bg-slate-900 m-3" : "mb-3 ml-5 hover:text-red-800 "
        } transition-all duration-300 cursor-pointer`}
      >
        {isSidebarOpen && <div className="">Logout</div>}
        <CiLogout size={25} />
      </div>
    </div>
  )
}

export default Sidebar