
import { useState, useEffect, useContext } from "react"
import { Table, message } from "antd"
import { getAgencyDocuments } from "../UserManagement/api"
import { AuthContext } from "../../context/AuthContext"

const AssignedDocuments = () => {
  const [documents, setDocuments] = useState([])
  const { user } = useContext(AuthContext)

  useEffect(() => {
    fetchDocuments()
  }, [])

  const fetchDocuments = async () => {
    try {
      const response = await getAgencyDocuments()
      setDocuments(response.data.filter((doc) => doc.agent === user.user_id))
    } catch (error) {
      console.error("Failed to fetch assigned documents:", error)
      message.error("Failed to fetch assigned documents")
    }
  }

  const columns = [
    { title: "Vehicle Name", dataIndex: "vehicle_name", key: "vehicle_name" },
    { title: "Chassis", dataIndex: "chassis", key: "chassis" },
    { title: "Buyer", dataIndex: "buyer_name", key: "buyer_name" },
    { title: "Agency", dataIndex: "agency_name", key: "agency_name" },
    { title: "Auction House", dataIndex: "auction_house_name", key: "auction_house_name" },
    { title: "Buying Price", dataIndex: "buying_price", key: "buying_price" },
    { title: "Sale Price", dataIndex: "sale_price", key: "sale_price" },
    { title: "Vessel Status", dataIndex: "vessel_status", key: "vessel_status" },
  ]

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Assigned Documents</h1>
      <Table dataSource={documents} columns={columns} />
    </div>
  )
}

export default AssignedDocuments