import axios from "axios"

const API_BASE_URL = "http://localhost:8000/api/"

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
    },
  })
  
  export const getPayrollData = async (startDate, endDate) => {
    console.log(localStorage.getItem('accessToken'))
    try {
      const response = await axiosInstance.get("payroll/", {
        params: { start_date: startDate, end_date: endDate },
      })
      return response.data
    } catch (error) {
      console.error("Error fetching payroll data:", error)
      throw error
    }
  }
  
  export const generatePayroll = async (year, month) => {
    try {
      const response = await axiosInstance.post("payroll/generate/", { year, month })
      return response.data
    } catch (error) {
      console.error("Error generating payroll:", error)
      throw error
    }
  }