import { useEffect, useState } from "react"
import { Button, Table, DatePicker, message } from "antd"
import { clockIn, clockOut } from "../pages/UserManagement/api"

const { RangePicker } = DatePicker

const OFFICE_LAT = 24.880899555340445
const OFFICE_LON = 67.03552174132618
const ALLOWED_RADIUS = 1 // in kilometers

const AttendanceSystem = ({ attendanceLog }) => {
  const [loading, setLoading] = useState(false)

  const [currentMonthLog, setCurrentMonthLog] = useState([])

  useEffect(() => {
    // Filter attendanceLog to only include current month entries
    const currentDate = new Date()
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
    const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)

    const filteredLog = attendanceLog.filter((entry) => {
      const entryDate = new Date(entry.date)
      return entryDate >= firstDayOfMonth && entryDate <= lastDayOfMonth
    })

    setCurrentMonthLog(filteredLog)
  }, [attendanceLog])

  const handleClockIn = async () => {
    try {
      const position = await getCurrentPosition()
      console.log(`Current Clock In Poition: ${position.coords.latitude}, ${position.coords.longitude}`)
      const location = `${position.coords.latitude}, ${position.coords.longitude}`
      if (isWithinOffice(position.coords.latitude, position.coords.longitude)) {
        await clockIn(location)
        message.success("Clocked in successfully")
      } else {
        message.error("You are not within the office premises")
      }
    } catch (error) {
      message.error("Failed to clock in")
    }
  }

  const handleClockOut = async () => {
    try {
      const position = await getCurrentPosition()
      console.log(`Current Clock Out Poition: ${position.coords.latitude}, ${position.coords.longitude}`)
      const location = `${position.coords.latitude}, ${position.coords.longitude}`
      if (isWithinOffice(position.coords.latitude, position.coords.longitude)) {
        await clockOut(location)
        message.success("Clocked out successfully")
      } else {
        message.error("You are not within the office premises")
      }
    } catch (error) {
      message.error("Failed to clock out")
    }
  }

  const getCurrentPosition = () => {
    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject)
    })
  }

  const isWithinOffice = (lat, lon) => {
    const distance = getDistanceFromLatLonInKm(OFFICE_LAT, OFFICE_LON, lat, lon)
    return distance <= ALLOWED_RADIUS
  }

  const getDistanceFromLatLonInKm = (lat1, lon1, lat2, lon2) => {
    const R = 6371 // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1)
    const dLon = deg2rad(lon2 - lon1)
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    const d = R * c // Distance in km
    return d
  }

  const deg2rad = (deg) => {
    return deg * (Math.PI / 180)
  }

  const columns = [
    { title: "Date", dataIndex: "date", key: "date" },
    { title: "Present", dataIndex: "is_present", key: "is_present", render: (value) => (value ? "Yes" : "No")  },
    { title: "Clock In", dataIndex: "clock_in", key: "clock_in" },
    { title: "Clock Out", dataIndex: "clock_out", key: "clock_out" },
    { title: "Late", dataIndex: "is_late", key: "is_late", render: (value) => (value ? "Yes" : "No") },
    { title: "Half Day", dataIndex: "is_half_day", key: "is_half_day", render: (value) => (value ? "Yes" : "No") },
    { title: "Location", dataIndex: "location", key: "location" },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">Attendance System</h2>
      <div className="flex space-x-4 mb-4">
        <Button onClick={handleClockIn} type="primary">
          Clock In
        </Button>
        <Button onClick={handleClockOut}>Clock Out</Button>
      </div>
      <Table columns={columns} dataSource={currentMonthLog} rowKey="id" loading={loading} />
    </div>
  )
}

export default AttendanceSystem