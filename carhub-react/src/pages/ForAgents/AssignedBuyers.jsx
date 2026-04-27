
import { useState, useEffect, useContext } from "react"
import { Table, message } from "antd"
import { getAssignedBuyers } from "../UserManagement/api"
import { AuthContext } from "../../context/AuthContext"

const AssignedBuyers = () => {
  const [buyers, setBuyers] = useState([])
  const { user } = useContext(AuthContext)

  useEffect(() => {
    fetchBuyers()
  }, [])

  const fetchBuyers = async () => {
    try {
      if (user && user.user_id) {
        const response = await getAssignedBuyers(user.user_id)
        setBuyers(response.data)
      } else {
        console.error("User ID is not available")
      }
    } catch (error) {
      console.error("Failed to fetch assigned buyers:", error)
      message.error("Failed to fetch assigned buyers")
    }
  }

  const columns = [
    { title: "Name", dataIndex: "buyer", key: "name" },
    { title: "Email", dataIndex: "buyer_email", key: "email" },
    { title: "Phone", dataIndex: "buyer_number", key: "phone_number" },
    { title: "Country", dataIndex: "country", key: "country" },
  ]

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Assigned Buyers</h1>
      <Table dataSource={buyers} columns={columns} />
    </div>
  )
}

export default AssignedBuyers