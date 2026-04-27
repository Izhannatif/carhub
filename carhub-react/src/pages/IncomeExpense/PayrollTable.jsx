// // import React, { useState, useEffect } from 'react';
// // import { Table, DatePicker, Button, message } from 'antd';
// // import { DownloadOutlined } from '@ant-design/icons';
// // import { getPayrollData, generatePayroll } from '../api/payroll';
// // import * as XLSX from 'xlsx';

// // const { RangePicker } = DatePicker;

// // const PayrollTable = () => {
// //     const [payrollData, setPayrollData] = useState([]);
// //     const [loading, setLoading] = useState(false);
// //     const [dateRange, setDateRange] = useState([]);

// //     useEffect(() => {
// //         if (dateRange.length === 2) {
// //             fetchPayrollData();
// //         }
// //     }, [dateRange]);

// //     const fetchPayrollData = async () => {
// //         setLoading(true);
// //         try {
// //             const startDate = dateRange[0].format('YYYY-MM-DD');
// //             const endDate = dateRange[1].format('YYYY-MM-DD');
// //             const data = await getPayrollData(startDate, endDate);
// //             console.log(data.data);
// //             setPayrollData(data);
// //         } catch (error) {
// //             message.error('Failed to fetch payroll data');
// //         }
// //         setLoading(false);
// //     };
// //     const handleDateRangeChange = async (dates) => {
// //         if (dates && dates.length === 2) {
// //           setLoading(true)
// //           try {
// //             const data = await getPayrollData(dates[0].format("YYYY-MM-DD"), dates[1].format("YYYY-MM-DD"))
// //             setPayrollData(data)
// //           } catch (error) {
// //             console.error("Error fetching payroll data:", error)
// //             message.error("Failed to fetch payroll data")
// //           }
// //           setLoading(false)
// //         }
// //       }
    
// //     const handleGeneratePayroll = async () => {
// //         setLoading(true);
// //         try {
// //             const year = dateRange[0].year();
// //             const month = dateRange[0].month() + 1; // JavaScript months are 0-indexed
// //             console.log(`${month} - ${year}`)
// //             const response = await generatePayroll(year, month);
// //             console.log(response.data)
// //             message.success('Payroll generated successfully');
// //             fetchPayrollData();
// //         } catch (error) {
// //             message.error('Failed to generate payroll');
// //         }
// //         setLoading(false);
// //     };

// //     const exportToExcel = () => {
// //         const ws = XLSX.utils.json_to_sheet(payrollData);
// //         const wb = XLSX.utils.book_new();
// //         XLSX.utils.book_append_sheet(wb, ws, "Payroll");
// //         XLSX.writeFile(wb, "payroll_data.xlsx");
// //     };

// //     const columns = [
// //         { title: 'Employee', dataIndex: ['user', 'username'], key: 'employee' },
// //         { title: 'Base Salary', dataIndex: 'base_salary', key: 'base_salary' },
// //         { title: 'Commission', dataIndex: 'total_commission', key: 'commission' },
// //         { title: 'Punctuality Bonus', dataIndex: 'punctuality_bonus', key: 'punctuality_bonus' },
// //         { title: 'Deductions', dataIndex: 'deductions', key: 'deductions' },
// //         { title: 'Total Salary', dataIndex: 'total_salary', key: 'total_salary' },
// //     ];

// //     return (
// //         <div className="p-6">
// //             <h1 className="text-2xl font-bold mb-4">Payroll Management</h1>
// //             <div className="mb-4 flex items-center">
// //                 <RangePicker onChange={handleDateRangeChange} className="mr-4" />
// //                 <Button onClick={handleGeneratePayroll} type="primary" className="mr-4">
// //                     Generate Payroll
// //                 </Button>
// //                 <Button onClick={exportToExcel} icon={<DownloadOutlined />}>
// //                     Export to Excel
// //                 </Button>
// //             </div>
// //             <Table
// //                 columns={columns}
// //                 dataSource={payrollData}
// //                 loading={loading}
// //                 rowKey={(record) => `${record.user.id}-${record.month}`}
// //             />
// //         </div>
// //     );
// // };

// // export default PayrollTable;



// import { useState, useEffect } from "react"
// import { Table, DatePicker, Button, message } from "antd"
// import { DownloadOutlined } from "@ant-design/icons"
// import { getPayrollData, generatePayroll } from "../api/payroll"
// import * as XLSX from "xlsx"

// const { RangePicker } = DatePicker

// const PayrollTable = () => {
//   const [payrollData, setPayrollData] = useState([])
//   const [loading, setLoading] = useState(false)
//   const [dateRange, setDateRange] = useState([])

//   useEffect(() => {
//     if (dateRange.length === 2) {
//       fetchPayrollData()
//     }
//   }, [dateRange])

//   const fetchPayrollData = async () => {
//     setLoading(true)
//     try {
//       const startDate = dateRange[0].format("YYYY-MM-DD")
//       const endDate = dateRange[1].format("YYYY-MM-DD")
//       const data = await getPayrollData(startDate, endDate)
//       setPayrollData(data)
//     } catch (error) {
//       message.error("Failed to fetch payroll data")
//     }
//     setLoading(false)
//   }

//   const handleDateRangeChange = (dates) => {
//     if (dates && dates.length === 2) {
//       setDateRange(dates)
//     }
//   }

//   const handleGeneratePayroll = async () => {
//     setLoading(true)
//     try {
//       const year = dateRange[0].year()
//       const month = dateRange[0].month() + 1 // JavaScript months are 0-indexed
//       const response = await generatePayroll(year, month)
//       message.success("Payroll generated successfully")
//       fetchPayrollData()
//     } catch (error) {
//       message.error("Failed to generate payroll")
//     }
//     setLoading(false)
//   }

//   const exportToExcel = () => {
//     const ws = XLSX.utils.json_to_sheet(payrollData)
//     const wb = XLSX.utils.book_new()
//     XLSX.utils.book_append_sheet(wb, ws, "Payroll")
//     XLSX.writeFile(wb, "payroll_data.xlsx")
//   }

//   const columns = [
//     { title: "Employee", dataIndex: ["user", "username"], key: "employee" },
//     { title: "Base Salary", dataIndex: "base_salary", key: "base_salary" },
//     { title: "Commission", dataIndex: "total_commission", key: "commission" },
//     { title: "Punctuality Bonus", dataIndex: "punctuality_bonus", key: "punctuality_bonus" },
//     { title: "Deductions", dataIndex: "deductions", key: "deductions" },
//     { title: "Total Salary", dataIndex: "total_salary", key: "total_salary" },
//   ]

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Payroll Management</h1>
//       <div className="mb-4 flex items-center">
//         <RangePicker onChange={handleDateRangeChange} className="mr-4" />
//         <Button onClick={handleGeneratePayroll} type="primary" className="mr-4">
//           Generate Payroll
//         </Button>
//         <Button onClick={exportToExcel} icon={<DownloadOutlined />}>
//           Export to Excel
//         </Button>
//       </div>
//       <Table
//         columns={columns}
//         dataSource={payrollData}
//         loading={loading}
//         rowKey={(record) => `${record.user.id}-${record.month}`}
//       />
//     </div>
//   )
// }

// export default PayrollTable



import { useState, useEffect } from "react"
import { Table, DatePicker, Button, message, Tooltip } from "antd"
import { DownloadOutlined, InfoCircleOutlined } from "@ant-design/icons"
import { getPayrollData, generatePayroll } from "../api/payroll"
import * as XLSX from "xlsx"

const { RangePicker } = DatePicker

const PayrollTable = () => {
  const [payrollData, setPayrollData] = useState([])
  const [loading, setLoading] = useState(false)
  const [dateRange, setDateRange] = useState([])

  useEffect(() => {
    if (dateRange.length === 2) {
      fetchPayrollData()
    }
  }, [dateRange])

  const fetchPayrollData = async () => {
    setLoading(true)
    try {
      const startDate = dateRange[0].format("YYYY-MM-DD")
      const endDate = dateRange[1].format("YYYY-MM-DD")
      const data = await getPayrollData(startDate, endDate)
      console.log("Fetched payroll data:", data)
      setPayrollData(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error("Failed to fetch payroll data:", error)
      message.error("Failed to fetch payroll data")
    }
    setLoading(false)
  }

  const handleDateRangeChange = (dates) => {
    if (dates && dates.length === 2) {
      setDateRange(dates)
    }
  }

  const handleGeneratePayroll = async () => {
    setLoading(true)
    try {
      const year = dateRange[0].year()
      const month = dateRange[0].month() + 1 // JavaScript months are 0-indexed
      const response = await generatePayroll(year, month)
      console.log("Generated payroll data:", response)
      message.success("Payroll generated successfully")
      // Fetch the newly generated payroll data
      await fetchPayrollData()
    } catch (error) {
      console.error("Failed to generate payroll:", error)
      message.error("Failed to generate payroll")
    }
    setLoading(false)
  }

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(payrollData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Payroll")
    XLSX.writeFile(wb, "payroll_data.xlsx")
  }

  const columns = [
    { title: "Employee", dataIndex: ["user", "username"], key: "employee" },
    { title: "Base Salary", dataIndex: "base_salary", key: "base_salary" },
    { title: "Commission", dataIndex: "total_commission", key: "commission" },
    { title: "Punctuality Bonus", dataIndex: "punctuality_bonus", key: "punctuality_bonus" },
    // { title: "Deductions", dataIndex: "deductions", key: "deductions" },
    {
        title: "Deductions",
        dataIndex: "total_deductions",
        key: "deductions",
        render: (text, record) => (
          <Tooltip
            title={
              <div>
                <p>Unpaid Leave: ${record.unpaid_leave_deduction}</p>
                <p>Half Days: ${record.half_day_deduction}</p>
                <p>Lates: ${record.late_deduction}</p>
              </div>
            }
          >
            <span>
              ${text} <InfoCircleOutlined />
            </span>
          </Tooltip>
        ),
      },
      { title: "Total Salary", dataIndex: "total_salary", key: "total_salary" },
    ]

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Payroll Management</h1>
      <div className="mb-4 flex items-center">
        <RangePicker onChange={handleDateRangeChange} className="mr-4" />
        <Button onClick={handleGeneratePayroll} type="primary" className="mr-4">
          Generate Payroll
        </Button>
        <Button onClick={exportToExcel} icon={<DownloadOutlined />} disabled={payrollData.length === 0}>
          Export to Excel
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={payrollData}
        loading={loading}
        rowKey={(record) => `${record.user.id}-${record.month}`}
      />
    </div>
  )
}

export default PayrollTable

