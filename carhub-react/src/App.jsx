import { useContext, useEffect, useState } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import "./App.css"
import LoginPage from "./pages/LoginPage"
import Dashboard from "./pages/Dashboard"
import UserDashboard from "./pages/UserDashboard"
import Navbar from "./components/Navbar"
import { AuthContext } from "./context/AuthContext"
import Users from "./pages/UserManagement/Users"
import Buyers from "./pages/Buyers/Buyers"
import AssignAgentBuyers from "./pages/Buyers/AssignAgentBuyers"
import { Flip, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import AgencyDocuments from "./pages/Agency/AgencyDocument"
import GroupedApplicantReceivings from "./pages/DataEntry/ApplicantReceivables"
import AdminAgencyDocument from "./pages/Agency/AdminAgencyDocument"
import ApplicantPayables from "./pages/DataEntry/ApplicantPayables"
import IncomeExpenseTable from "./pages/IncomeExpense/IncomeExpenseTable"
import PayrollTable from "./pages/IncomeExpense/PayrollTable"
import UserSalariesPage from "./pages/SalaryManagement/UserSalaries"
import AttendanceSystem from "./components/AttendanceSystem"
import AssignedBuyers from "./pages/ForAgents/AssignedBuyers"
import AssignedDocuments from "./pages/ForAgents/AssignedDocuments"

function App() {
  // const [loggedIn, setIsLoggedIn] = useState(false)
  const { isLoggedIn, user } = useContext(AuthContext)
  const [isSidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    console.log(isLoggedIn);
    // setIsLoggedIn(isLoggedIn)
  }, [isLoggedIn])

  // const getDashboard = () => {
  //   if (!loggedIn) return <Navigate to="/login" />
  //   if (!user) return <LoginPage />
  //   return user.user_type === "USER" ? <UserDashboard /> : <Dashboard />
  // }

  const getRoutes = () => {
    if (!user) return null
    if (user.user_type === "USER") {
      return (
        <>
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/attendance" element={<AttendanceSystem />} />
          <Route path="/assigned-buyers" element={<AssignedBuyers />} />
          <Route path="/assigned-documents" element={<AssignedDocuments />} />
        </>
      )
    } else {
      return (
        <>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/buyers" element={<Buyers />} />
          <Route path="/assign-buyers" element={<AssignAgentBuyers />} />
          <Route path="/agency-documents" element={<AgencyDocuments />} />
          <Route path="/admin/agency-documents" element={<AdminAgencyDocument />} />
          <Route path="/applicant-receivables" element={<GroupedApplicantReceivings />} />
          <Route path="/applicant-payables" element={<ApplicantPayables />} />
          <Route path="/income-expense" element={<IncomeExpenseTable />} />
          <Route path="/payroll" element={<PayrollTable />} />
          <Route path="/user-salaries" element={<UserSalariesPage />} />
        </>
      )
    }
  }

  return (
    <>
      <ToastContainer draggable autoClose={3500} transition={Flip} closeOnClick />
      <div className="flex">
        <div className="fixed">
          {isLoggedIn && <Navbar isSidebarOpen={isSidebarOpen} setSidebarOpen={setSidebarOpen} />}
        </div>
        <div className={`${isSidebarOpen ? "ml-64 w-[84%]" : "ml-16 w-[96%]"} transition-all duration-300`}>
          <Routes>
            <Route path="/login" element={isLoggedIn ? <Navigate to="/dashboard" /> : <LoginPage />} />
            {getRoutes()}
            {/* <Route path="*" element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} />} /> */}
          </Routes>
        </div>
      </div>
    </>
  )
}

export default App