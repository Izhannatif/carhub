// import { useState, useEffect, useContext } from "react"
// import { Card, Table, Button } from "antd"
// import { getAgencyDocuments, getAssignedBuyers, getAttendanceLog, getPayrollData } from "./UserManagement/api"
// import { AuthContext } from "../context/AuthContext"
// import AttendanceSystem from "../components/AttendanceSystem"

// const UserDashboard = () => {
//   const [assignedDocuments, setAssignedDocuments] = useState([])
//   const [assignedBuyers, setAssignedBuyers] = useState([])
//   const [attendanceLog, setAttendanceLog] = useState([])
// //   const [payrollData, setPayrollData] = useState([])
//   const { user } = useContext(AuthContext)

//   useEffect(() => {
//     fetchAssignedDocuments()
//     fetchAssignedBuyers()
//     fetchAttendanceLog()
//   }, [user])

//   const fetchAssignedDocuments = async () => {
//     try {
//       const response = await getAgencyDocuments()
//       console.log(response.data)
//       setAssignedDocuments(response.data.filter((doc) => doc.agent === user.id))
//     } catch (error) {
//       console.error("Failed to fetch assigned documents:", error)
//     }
//   }

//   const fetchAssignedBuyers = async () => {
//     try {
//         console.log(user.user_id)
//       if (user && user.user_id) {
//         const response = await getAssignedBuyers(user.user_id)
//         console.log(response.data)
//         setAssignedBuyers(response.data)
//       } else {
//         console.error("User ID is not available")
//       }
//     } catch (error) {
//       console.error("Failed to fetch assigned buyers:", error)
//     }
//   }

//   const fetchAttendanceLog = async () => {
//     try {
//       const response = await getAttendanceLog()
//       setAttendanceLog(response.data)
//     } catch (error) {
//       console.error("Failed to fetch attendance log:", error)
//     }
//   }

// //   const fetchPayrollData = async () => {
// //     try {
// //       const response = await getPayrollData()
// //       setPayrollData(response.data)
// //     } catch (error) {
// //       console.error("Failed to fetch payroll data:", error)
// //     }
// //   }

//   const documentColumns = [
//     { title: "Vehicle Name", dataIndex: "vehicle_name", key: "vehicle_name" },
//     { title: "Chassis", dataIndex: "chassis", key: "chassis" },
//     { title: "Buyer", dataIndex: "buyer_name", key: "buyer_name" },
//   ]

//   const buyerColumns = [
//     { title: "Name", dataIndex: "buyer", key: "name" },
//     { title: "Email", dataIndex: "buyer_email", key: "email" },
//     { title: "Phone", dataIndex: "buyer_number", key: "phone_number" },
//   ]

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-6">User Dashboard</h1>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <Card title="Assigned Documents" extra={<Button>View All</Button>}>
//           <Table dataSource={assignedDocuments} columns={documentColumns} pagination={{ pageSize: 5 }} />
//         </Card>
//         <Card title="Assigned Buyers" extra={<Button>View All</Button>}>
//           <Table dataSource={assignedBuyers} columns={buyerColumns} pagination={{ pageSize: 5 }} />
//         </Card>
//       </div>
//       <div className="mt-6">
//         <AttendanceSystem />
//       </div>

//     </div>
//   )
// }

// export default UserDashboard




import { useState, useEffect, useContext } from "react"
import { Card, Table, Button, message } from "antd"
import { getAgencyDocuments, getAssignedBuyers, getAttendanceLog } from "./UserManagement/api"
import { AuthContext } from "../context/AuthContext"
import AttendanceSystem from "../components/AttendanceSystem"
import { Link } from "react-router-dom"

const UserDashboard = () => {
    const [assignedDocuments, setAssignedDocuments] = useState([])
    const [assignedBuyers, setAssignedBuyers] = useState([])
    const [attendanceLog, setAttendanceLog] = useState([])
    const { user } = useContext(AuthContext)

    useEffect(() => {
        console.log(user)
        if (user && user.user_id) {
            fetchAssignedDocuments()
            fetchAssignedBuyers()
            fetchAttendanceLog()
        }
    }, [user])

    const fetchAssignedDocuments = async () => {
        try {
            const response = await getAgencyDocuments()
            console.log("Assigned Documents:", response.data)
            setAssignedDocuments(response.data.filter((doc) => doc.agent === user.user_id))
        } catch (error) {
            console.error("Failed to fetch assigned documents:", error)
            message.error("Failed to fetch assigned documents")
        }
    }

    const fetchAssignedBuyers = async () => {
        try {
            if (user && user.user_id) {
                const response = await getAssignedBuyers(user.user_id)
                console.log("Assigned Buyers:", response.data)
                setAssignedBuyers(response.data)
            } else {
                console.error("User ID is not available")
            }
        } catch (error) {
            console.error("Failed to fetch assigned buyers:", error)
            message.error("Failed to fetch assigned buyers")
        }
    }

    //   const fetchAttendanceLog = async () => {
    //     try {
    //       const currentDate = new Date()
    //       const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
    //       const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)

    //       const response = await getAttendanceLog(
    //         firstDayOfMonth.toISOString().split("T")[0],
    //         lastDayOfMonth.toISOString().split("T")[0],
    //       )
    //       setAttendanceLog(response.data)
    //     } catch (error) {
    //       console.error("Failed to fetch attendance log:", error)
    //       message.error("Failed to fetch attendance log")
    //     }
    //   }

    const fetchAttendanceLog = async () => {
        try {
            const currentDate = new Date()
            const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
            const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)

            const response = await getAttendanceLog(
                firstDayOfMonth.toISOString().split("T")[0],
                lastDayOfMonth.toISOString().split("T")[0],
            )
            // Filter the response to only include dates from the current month
            const filteredAttendanceLog = response.data.filter((entry) => {
                const entryDate = new Date(entry.date)
                return entryDate >= firstDayOfMonth && entryDate <= lastDayOfMonth
            })
            setAttendanceLog(filteredAttendanceLog)
        } catch (error) {
            console.error("Failed to fetch attendance log:", error)
            message.error("Failed to fetch attendance log")
        }
    }
    const documentColumns = [
        { title: "Vehicle Name", dataIndex: "vehicle_name", key: "vehicle_name" },
        { title: "Chassis", dataIndex: "chassis", key: "chassis" },
        { title: "Buyer", dataIndex: "buyer_name", key: "buyer_name" },
    ]

    const buyerColumns = [
        { title: "Name", dataIndex: "buyer", key: "name" },
        { title: "Email", dataIndex: "buyer_email", key: "email" },
        { title: "Phone", dataIndex: "buyer_number", key: "phone_number" },
    ]

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">User Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card title="Assigned Documents" extra={
                    <Link to="/assigned-documents">
                        <Button>View All</Button>
                    </Link>}>
                    <Table dataSource={assignedDocuments} columns={documentColumns} pagination={{ pageSize: 5 }} />
                </Card>
                <Card title="Assigned Buyers" extra={<Link to="/assigned-buyers">
                    <Button>View All</Button>
                </Link>}>
                    <Table dataSource={assignedBuyers} columns={buyerColumns} pagination={{ pageSize: 5 }} />
                </Card>
            </div>
            {/* <Link to={<AttendanceSystem attendanceLog={attendanceLog} />}>
                <Button>View All</Button>
            </Link> */}
            <div className="mt-6">
                <AttendanceSystem attendanceLog={attendanceLog} />
            </div>
        </div>
    )
}

export default UserDashboard