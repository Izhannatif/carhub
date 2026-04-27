// // import React, { useState, useEffect } from 'react';
// // import { Table, DatePicker, Button, Card, Statistic, Row, Col } from 'antd';
// // import { getIncomeExpenseSummary } from '../UserManagement/api';

// // const { RangePicker } = DatePicker;

// // const IncomeExpenseTable = () => {
// //   const [summary, setSummary] = useState(null);
// //   const [dateRange, setDateRange] = useState([]);

// //   const fetchSummary = async () => {
// //     if (dateRange.length === 2) {
// //       const [startDate, endDate] = dateRange;
// //       const data = await getIncomeExpenseSummary(startDate.format('YYYY-MM-DD'), endDate.format('YYYY-MM-DD'));
// //       console.log(data.data)
// //       setSummary(data.data);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchSummary();
// //   }, [dateRange]);

// //   const incomeColumns = [
// //     { title: 'Vehicle', dataIndex: 'agency_document__vehicle_name', key: 'vehicle' },
// //     { title: 'Amount', dataIndex: 'total', key: 'amount', render: (text) => `$${text.toFixed(2)}` },
// //   ];

// //   const expenseColumns = [
// //     { title: 'Category', dataIndex: 'category', key: 'category' },
// //     { title: 'Amount', dataIndex: 'total', key: 'amount', render: (text) => `$${text.toFixed(2)}` },
// //   ];

// //   return (
// //     <div className="p-6">
// //       <h1 className="text-2xl font-bold mb-4">Income and Expense Summary</h1>
// //       <RangePicker onChange={setDateRange} className="mb-4" />
// //       <Button onClick={fetchSummary} type="primary" className="mb-4 ml-2">
// //         Generate Report
// //       </Button>
// //       {summary && (
// //         <>
// //           <Row gutter={16} className="mb-4">
// //             <Col span={8}>
// //               <Card>
// //                 <Statistic title="Total Income" value={summary.total_income} prefix="$" precision={2} />
// //               </Card>
// //             </Col>
// //             <Col span={8}>
// //               <Card>
// //                 <Statistic title="Total Expense" value={summary.total_expense} prefix="$" precision={2} />
// //               </Card>
// //             </Col>
// //             <Col span={8}>
// //               <Card>
// //                 <Statistic title="Net Profit" value={summary.net_profit} prefix="$" precision={2} />
// //               </Card>
// //             </Col>
// //           </Row>
// //           <Row gutter={16}>
// //             <Col span={12}>
// //               <h2 className="text-xl font-semibold mb-2">Income Breakdown</h2>
// //               <Table dataSource={summary.income_breakdown} columns={incomeColumns} pagination={false} />
// //             </Col>
// //             <Col span={12}>
// //               <h2 className="text-xl font-semibold mb-2">Expense Breakdown</h2>
// //               <Table dataSource={summary.expense_breakdown} columns={expenseColumns} pagination={false} />
// //             </Col>
// //           </Row>
// //         </>
// //       )}
// //     </div>
// //   );
// // };

// // export default IncomeExpenseTable;



// import React, { useState, useEffect } from 'react';
// import { Table, DatePicker, Button, Card, Statistic, Row, Col, Tabs } from 'antd';
// import { getIncomeExpenseSummary } from '../UserManagement/api';

// const { RangePicker } = DatePicker;
// const { TabPane } = Tabs;

// const IncomeExpenseTable = () => {
//     const [summary, setSummary] = useState(null);
//     const [dateRange, setDateRange] = useState([]);

//     const fetchSummary = async () => {
//         if (dateRange.length === 2) {
//             const [startDate, endDate] = dateRange;
//             const response = await getIncomeExpenseSummary(startDate.format('YYYY-MM-DD'), endDate.format('YYYY-MM-DD'));
//             console.log(response.data)
//             setSummary(response.data);
//         }
//     };
//     function numberWithCommas(x) {
//         return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//     }
//     useEffect(() => {
//         fetchSummary();
//     }, [dateRange]);

//     const incomeColumns = [
//         { title: 'Date', dataIndex: 'date', key: 'date' },
//         { title: 'Vehicle', dataIndex: 'vehicle_name', key: 'vehicle' },
//         { title: 'Chassis', dataIndex: 'chassis', key: 'chassis' },
//         { title: 'Buyer', dataIndex: 'buyer_name', key: 'buyer' },
//         { title: 'Agent', dataIndex: 'agent_name', key: 'agent' },
//         {
//             title: 'Amount',
//             dataIndex: 'amount_received',
//             key: 'amount',
//             render: (text) => `Rs ${numberWithCommas(parseFloat(text).toFixed(0))}/-`,
//             sorter: (a, b) => a.amount_received - b.amount_received,
//         },
//     ];

//     const expenseColumns = [
//         { title: 'Date', dataIndex: 'date', key: 'date' },
//         {
//             title: 'Category',
//             dataIndex: 'category',
//             key: 'category',
//             render: (text, record) => text || (record.vehicle_name ? 'vehicle_name' : 'Other'),
//         },
//         {
//             title: 'Description',
//             dataIndex: 'description',
//             key: 'description',
//             render: (text, record) => text || `${record.vehicle_name} - ${record.chassis}`,
//         },
//         {
//             title: 'Amount',
//             dataIndex: 'amount',
//             key: 'amount',
//             render: (text) => `Rs ${numberWithCommas(parseFloat(text).toFixed(0))} /-`,
//             sorter: (a, b) => a.amount - b.amount,
//         },
//     ];

//     return (
//         <div className="p-6">
//             <h1 className="text-2xl font-bold mb-4">Income and Expense Summary</h1>
//             <Row gutter={16} className="mb-4">
//                 <Col span={12}>
//                     <RangePicker onChange={setDateRange} className="w-full" />
//                 </Col>
//                 <Col span={12}>
//                     <Button onClick={fetchSummary} type="primary" className="w-full">
//                         Generate Report
//                     </Button>
//                 </Col>
//             </Row>
//             {summary && (
//                 <>
//                     <Row gutter={16} className="mb-4">
//                         <Col span={8}>
//                             <Card>
//                                 <Statistic title="Total Income" value={summary.total_income} prefix="Rs " suffix=" /-" precision={0} />
//                             </Card>
//                         </Col>
//                         <Col span={8}>
//                             <Card>
//                                 <Statistic title="Total Expense" value={summary.total_expense} prefix="Rs " suffix=" /-" precision={0} />
//                             </Card>
//                         </Col>
//                         <Col span={8}>
//                             <Card>
//                                 <Statistic title="Net Profit" value={summary.net_profit} prefix="Rs " suffix=" /-" precision={0} />
//                             </Card>
//                         </Col>
//                     </Row>
//                     <Tabs defaultActiveKey="1">
//                         <TabPane tab="Income Breakdown" key="1">
//                             <Table
//                                 dataSource={summary.income_breakdown}
//                                 columns={incomeColumns}
//                                 pagination={{ pageSize: 10 }}
//                                 scroll={{ x: true }}
//                             />
//                         </TabPane>
//                         <TabPane tab="Expense Breakdown" key="2">
//                             <Table
//                                 dataSource={summary.expense_breakdown}
//                                 columns={expenseColumns}
//                                 pagination={{ pageSize: 10 }}
//                                 scroll={{ x: true }}
//                             />
//                         </TabPane>
//                     </Tabs>
//                 </>
//             )}
//         </div>
//     );
// };

// export default IncomeExpenseTable;



import React, { useState, useEffect } from 'react';
import { Table, DatePicker, Button, Card, Statistic, Row, Col, Tabs  } from 'antd';
import { Pie } from "@ant-design/charts";
import { DownloadOutlined } from '@ant-design/icons';
import { getIncomeExpenseSummary } from '../UserManagement/api';
import { jsPDF } from "jspdf";
import "jspdf-autotable";
import * as XLSX from 'xlsx';

const { RangePicker } = DatePicker;
const { TabPane } = Tabs;

// const IncomeExpenseTable = () => {
//     const [summary, setSummary] = useState(null);
//     const [dateRange, setDateRange] = useState([]);
//     function numberWithCommas(x) {
//         return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
//     }
//     const fetchSummary = async (start, end) => {
//         const response = await getIncomeExpenseSummary(start, end);
//         setSummary(response.data);
//     };

//     useEffect(() => {
//         // Fetch current month data by default
//         const today = new Date();
//         const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
//         const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
//         fetchSummary(startOfMonth.toISOString().split('T')[0], endOfMonth.toISOString().split('T')[0]);
//     }, []);

//     const handleDateRangeChange = (dates) => {
//         if (dates && dates.length === 2) {
//             setDateRange(dates);
//             fetchSummary(dates[0].format('YYYY-MM-DD'), dates[1].format('YYYY-MM-DD'));
//         }
//     };

//     const incomeColumns = [
//         { title: 'Vehicle', dataIndex: 'agency_document__vehicle_name', key: 'vehicle' },
//         { title: 'Amount', dataIndex: 'total', key: 'amount', render: (text) => `Rs ${numberWithCommas(parseFloat(text).toFixed(0))}/-` },
//     ];

//     const expenseColumns = [
//         { title: 'Category', dataIndex: 'category', key: 'category' },
//         { title: 'Amount', dataIndex: 'total', key: 'amount', render: (text) => `Rs ${numberWithCommas(parseFloat(text).toFixed(0))}/-` },
//     ];

//     const exportToPDF = () => {
//         const doc = new jsPDF();
//         doc.text("Income and Expense Summary", 14, 15);
//         doc.autoTable({ html: '#incomeTable' });
//         doc.autoTable({ html: '#expenseTable', startY: doc.lastAutoTable.finalY + 10 });
//         doc.save("income_expense_summary.pdf");
//     };

//     const exportToExcel = () => {
//         const wb = XLSX.utils.book_new();
//         const incomeWs = XLSX.utils.json_to_sheet(summary.income_breakdown);
//         const expenseWs = XLSX.utils.json_to_sheet(summary.expense_breakdown);
//         XLSX.utils.book_append_sheet(wb, incomeWs, "Income");
//         XLSX.utils.book_append_sheet(wb, expenseWs, "Expense");
//         XLSX.writeFile(wb, "income_expense_summary.xlsx");
//     };

//     const renderPieChart = (data, title) => {
//         const chartData = data.map(item => ({
//             type: item.agency_document__vehicle_name || item.category,
//             value: item.total
//         }));

//         return (
//             <Pie
//                 data={chartData}
//                 title={{
//                     visible: true,
//                     text: title
//                 }}
//                 angleField="value"
//                 colorField="type"
//                 radius={0.8}
//                 label={{
//                     type: 'outer',
//                     content: '{name} {percentage}'
//                 }}
//             />
//         );
//     };

//     return (
//         <div className="p-6">
//             <h1 className="text-2xl font-bold mb-4">Income and Expense Summary</h1>
//             <Row gutter={16} className="mb-4">
//                 <Col span={12}>
//                     <RangePicker onChange={handleDateRangeChange} className="w-full" />
//                 </Col>
//                 <Col span={6}>
//                     <Button onClick={exportToPDF} icon={<DownloadOutlined />} className="w-full">
//                         Export to PDF
//                     </Button>
//                 </Col>
//                 <Col span={6}>
//                     <Button onClick={exportToExcel} icon={<DownloadOutlined />} className="w-full">
//                         Export to Excel
//                     </Button>
//                 </Col>
//             </Row>
//             {summary && (
//                 <>
//                     <Row gutter={16} className="mb-4">
//                         <Col span={8}>
//                             <Card>
//                                 <Statistic title="Total Income" value={summary.total_income} prefix="Rs " suffix=" /-" precision={0} />
//                             </Card>
//                         </Col>
//                         <Col span={8}>
//                             <Card>
//                                 <Statistic title="Total Expense" value={summary.total_expense} prefix="Rs " suffix=" /-" precision={0} />
//                             </Card>
//                         </Col>
//                         <Col span={8}>
//                             <Card>
//                                 <Statistic title="Net Profit" value={summary.net_profit} prefix="Rs " suffix=" /-" precision={0} />
//                             </Card>
//                         </Col>
//                     </Row>
//                     <Tabs defaultActiveKey="1">
//                         <TabPane tab="Income Breakdown" key="1">
//                             <Row gutter={16}>
//                                 <Col span={12}>
//                                     <Table
//                                         id="incomeTable"
//                                         dataSource={summary.income_breakdown}
//                                         columns={incomeColumns}
//                                         pagination={false}
//                                         scroll={{ y: 240 }}
//                                     />
//                                 </Col>
//                                 <Col span={12}>
//                                     {renderPieChart(summary.income_breakdown, "Income Distribution")}
//                                 </Col>
//                             </Row>
//                         </TabPane>
//                         <TabPane tab="Expense Breakdown" key="2">
//                             <Row gutter={16}>
//                                 <Col span={12}>
//                                     <Table
//                                         id="expenseTable"
//                                         dataSource={summary.expense_breakdown}
//                                         columns={expenseColumns}
//                                         pagination={false}
//                                         scroll={{ y: 240 }}
//                                     />
//                                 </Col>
//                                 <Col span={12}>
//                                     {renderPieChart(summary.expense_breakdown, "Expense Distribution")}
//                                 </Col>
//                             </Row>
//                         </TabPane>
//                     </Tabs>
//                 </>
//             )}
//         </div>
//     );
// };

// export default IncomeExpenseTable;



const IncomeExpenseTable = () => {
    const [summary, setSummary] = useState(null);
    const [dateRange, setDateRange] = useState([]);

    const fetchSummary = async (start, end) => {
        const response = await getIncomeExpenseSummary(start, end);
        setSummary(response.data);
    };
    function numberWithCommas(x) {
        return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    useEffect(() => {
        // Fetch current month data by default
        const today = new Date();
        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        fetchSummary(startOfMonth.toISOString().split('T')[0], endOfMonth.toISOString().split('T')[0]);
    }, []);

    const handleDateRangeChange = (dates) => {
        if (dates && dates.length === 2) {
            setDateRange(dates);
            fetchSummary(dates[0].format('YYYY-MM-DD'), dates[1].format('YYYY-MM-DD'));
        }
    };

    const incomeColumns = [
        { title: 'Date', dataIndex: 'date_of_payment', key: 'date' },
        { title: 'Vehicle', dataIndex: 'vehicle_name', key: 'vehicle' },
        { title: 'Chassis', dataIndex: 'chassis', key: 'chassis' },
        { title: 'Buyer', dataIndex: 'buyer_name', key: 'buyer' },
        { title: 'Country', dataIndex: 'buyer_country', key: 'country' },
        { title: 'Agent', dataIndex: 'agent_name', key: 'agent' },
        { 
            title: 'Amount', 
            dataIndex: 'amount_received', 
            key: 'amount',
            render: (text) => `Rs ${numberWithCommas(parseFloat(text).toFixed(0))}/-`,
            sorter: (a, b) => a.amount_received - b.amount_received,
        },
    ];

    const expenseColumns = [
        { title: 'Date', dataIndex: 'date', key: 'date' },
        { title: 'Category', dataIndex: 'category', key: 'category' },
        { title: 'Description', dataIndex: 'description', key: 'description' },
        { 
            title: 'Amount', 
            dataIndex: 'amount', 
            key: 'amount',
            render: (text) => `Rs ${numberWithCommas(parseFloat(text).toFixed(0))}/-`,
            sorter: (a, b) => a.amount - b.amount,
        },
    ];

    const payableColumns = [
        { title: 'Date', dataIndex: 'date_of_payment', key: 'date' },
        { title: 'Vehicle', dataIndex: 'vehicle_name', key: 'vehicle' },
        { title: 'Chassis', dataIndex: 'chassis', key: 'chassis' },
        { title: 'Buyer', dataIndex: 'buyer_name', key: 'buyer' },
        { title: 'Country', dataIndex: 'buyer_country', key: 'country' },
        { title: 'Agent', dataIndex: 'agent_name', key: 'agent' },
        { title: 'Reason', dataIndex: 'reason', key: 'reason' },
        { 
            title: 'Amount', 
            dataIndex: 'amount_paid', 
            key: 'amount',
            render: (text) => `Rs ${numberWithCommas(parseFloat(text).toFixed(0))}/-`,
            sorter: (a, b) => a.amount_paid - b.amount_paid,
        },
    ];

    // const exportToPDF = () => {
    //     if (!summary) {
    //         console.error("Summary data is not available");
    //         return;
    //     }

    //     try {
    //         const doc = new jsPDF();
    //         doc.text("Income and Expense Summary", 14, 15);

    //         // Helper function to add a table to the PDF
    //         const addTableToPDF = (tableId, title, yPosition) => {
    //             const table = document.getElementById(tableId);
    //             if (table) {
    //                 doc.text(title, 14, yPosition);
    //                 doc.autoTable({
    //                     html: `#${tableId}`,
    //                     startY: yPosition + 5,
    //                     styles: { overflow: 'linebreak' },
    //                     columnStyles: { text: { cellWidth: 'wrap' } },
    //                 });
    //                 return doc.lastAutoTable.finalY;
    //             }
    //             return yPosition;
    //         };

    //         let yPosition = 25;
    //         yPosition = addTableToPDF('incomeTable', 'Income Breakdown', yPosition);
    //         yPosition = addTableToPDF('expenseTable', 'Expense Breakdown', yPosition + 10);
    //         addTableToPDF('payableTable', 'Payables Breakdown', yPosition + 10);

    //         doc.save("income_expense_summary.pdf");
    //     } catch (error) {
    //         console.error("Error generating PDF:", error);
    //     }
    // };
    // const exportToPDF = () => {
    //     if (!summary) {
    //         console.error("Summary data is not available");
    //         return;
    //     }

    //     try {
    //         const doc = new jsPDF();
    //         doc.text("Income and Expense Summary", 14, 15);

    //         // Helper function to add a table to the PDF
    //         const addTableToPDF = (tableId, title, yPosition) => {
    //             const table = document.getElementById(tableId);
    //             if (!table) {
    //                 console.error(`Table with id '${tableId}' not found`);
    //                 return yPosition;
    //             }

    //             const tableRows = table.querySelectorAll('tbody tr');
    //             if (!tableRows || tableRows.length === 0) {
    //                 console.error(`No rows found in table '${tableId}'`);
    //                 return yPosition;
    //             }

    //             const headers = Array.from(table.querySelectorAll('th')).map(th => th.textContent);
    //             const data = Array.from(tableRows).map(row => 
    //                 Array.from(row.querySelectorAll('td')).map(td => td.textContent)
    //             );

    //             doc.text(title, 14, yPosition);
    //             doc.autoTable({
    //                 head: [headers],
    //                 body: data,
    //                 startY: yPosition + 5,
    //                 styles: { overflow: 'linebreak', cellWidth: 'wrap' },
    //                 columnStyles: { text: { cellWidth: 'auto' } },
    //             });

    //             return doc.lastAutoTable.finalY;
    //         };

    //         let yPosition = 25;
    //         yPosition = addTableToPDF('incomeTable', 'Income Breakdown', yPosition);
    //         yPosition = addTableToPDF('expenseTable', 'Expense Breakdown', yPosition + 10);
    //         yPosition = addTableToPDF('payableTable', 'Payables Breakdown', yPosition + 10);

    //         doc.save("income_expense_summary.pdf");
    //     } catch (error) {
    //         console.error("Error generating PDF:", error);
    //     }
    // };

    // const exportToExcel = () => {
    //     const wb = XLSX.utils.book_new();
    //     const incomeWs = XLSX.utils.json_to_sheet(summary.income_breakdown);
    //     const expenseWs = XLSX.utils.json_to_sheet(summary.expense_breakdown);
    //     const payableWs = XLSX.utils.json_to_sheet(summary.payable_breakdown);
    //     XLSX.utils.book_append_sheet(wb, incomeWs, "Income");
    //     XLSX.utils.book_append_sheet(wb, expenseWs, "Expense");
    //     XLSX.utils.book_append_sheet(wb, payableWs, "Payables");
    //     XLSX.writeFile(wb, "income_expense_summary.xlsx");
    // };

    const exportToPDF = () => {
        if (!summary) {
            console.error("Summary data is not available");
            return;
        }

        try {
            const doc = new jsPDF();
            doc.text("Income and Expense Summary", 14, 15);

            // Add total summary
            doc.setFontSize(12);
            doc.text(`Total Income: Rs ${numberWithCommas(summary.total_income)}/-`, 14, 25);
            doc.text(`Total Expense: Rs ${numberWithCommas(summary.total_expense)}/-`, 14, 32);
            doc.text(`Total Profit: Rs ${numberWithCommas(summary.net_profit)}/-`, 14, 39);

            // Helper function to add a table to the PDF
            const addTableToPDF = (tableId, title, yPosition) => {
                const table = document.getElementById(tableId);
                if (!table) {
                    console.error(`Table with id '${tableId}' not found`);
                    return yPosition;
                }

                const tableRows = table.querySelectorAll('tbody tr');
                if (!tableRows || tableRows.length === 0) {
                    console.error(`No rows found in table '${tableId}'`);
                    return yPosition;
                }

                const headers = Array.from(table.querySelectorAll('th')).map(th => th.textContent);
                const data = Array.from(tableRows).map(row => 
                    Array.from(row.querySelectorAll('td')).map(td => td.textContent)
                );

                doc.setFontSize(14);
                doc.text(title, 14, yPosition);
                doc.autoTable({
                    head: [headers],
                    body: data,
                    startY: yPosition + 5,
                    styles: { overflow: 'linebreak', cellWidth: 'wrap' },
                    columnStyles: { text: { cellWidth: 'auto' } },
                });

                return doc.lastAutoTable.finalY;
            };

            let yPosition = 50;
            yPosition = addTableToPDF('incomeTable', 'Income Breakdown', yPosition);
            yPosition = addTableToPDF('expenseTable', 'Other Expenses Breakdown', yPosition + 10);
            yPosition = addTableToPDF('payableTable', 'Payables Expenses Breakdown', yPosition + 10);

            doc.save("income_expense_summary.pdf");
        } catch (error) {
            console.error("Error generating PDF:", error);
        }
    };

    const exportToExcel = () => {
        if (!summary) {
            console.error("Summary data is not available");
            return;
        }

        try {
            const wb = XLSX.utils.book_new();

            // Create a summary sheet
            const summaryData = [
                ['Total Income', `Rs ${numberWithCommas(summary.total_income)}/-`],
                ['Total Expense', `Rs ${numberWithCommas(summary.total_expense)}/-`],
                ['Total Profit', `Rs ${numberWithCommas(summary.net_profit)}/-`],
            ];
            const summaryWs = XLSX.utils.aoa_to_sheet(summaryData);
            XLSX.utils.book_append_sheet(wb, summaryWs, "Summary");

            // Add other sheets
            const incomeWs = XLSX.utils.json_to_sheet(summary.income_breakdown);
            const expenseWs = XLSX.utils.json_to_sheet(summary.expense_breakdown);
            const payableWs = XLSX.utils.json_to_sheet(summary.payable_breakdown);
            XLSX.utils.book_append_sheet(wb, incomeWs, "Income");
            XLSX.utils.book_append_sheet(wb, expenseWs, "Expense");
            XLSX.utils.book_append_sheet(wb, payableWs, "Payables");

            XLSX.writeFile(wb, "income_expense_summary.xlsx");
        } catch (error) {
            console.error("Error generating Excel file:", error);
        }
    };

    const renderPieChart = (data, title, valueField) => {
        const chartData = data ? data.map(item => ({
            type: item.vehicle_name || item.category,
            value: item[valueField]
        })) : null;

        return (
            <Pie
                data={chartData}
                title={{
                    visible: true,
                    text: title
                }}
                angleField="value"
                colorField="type"
                radius={0.8}
                label={{
                    type: 'outer',
                    content: '{name} {percentage}'
                }}
            />
        );
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Income and Expense Summary</h1>
            <Row gutter={16} className="mb-4">
                <Col span={12}>
                    <RangePicker onChange={handleDateRangeChange} className="w-full" />
                </Col>
                <Col span={6}>
                    <Button onClick={exportToPDF} icon={<DownloadOutlined />} className="w-full">
                        Export to PDF
                    </Button>
                </Col>
                <Col span={6}>
                    <Button onClick={exportToExcel} icon={<DownloadOutlined />} className="w-full">
                        Export to Excel
                    </Button>
                </Col>
            </Row>
            {summary && (
                <>
                    <Row gutter={16} className="mb-4">
                        <Col span={8}>
                            <Card>
                                <Statistic title="Total Income" value={summary.total_income} prefix="Rs " suffix=" /-" precision={0} />
                            </Card>
                        </Col>
                        <Col span={8}>
                            <Card>
                                <Statistic title="Total Expense" value={summary.total_expense} prefix="Rs " suffix=" /-" precision={0} />
                            </Card>
                        </Col>
                        <Col span={8}>
                            <Card>
                                <Statistic title="Net Profit" value={summary.net_profit} prefix="Rs " suffix=" /-" precision={0} />
                            </Card>
                        </Col>
                    </Row>
                    <Tabs defaultActiveKey="1">
                        <TabPane tab="Income Breakdown" key="1">
                            <Row gutter={16}>
                                <Col span={16}>
                                    <Table
                                        id="incomeTable"
                                        dataSource={summary.income_breakdown}
                                        columns={incomeColumns}
                                        pagination={{ pageSize: 10 }}
                                        scroll={{ x: true }}
                                    />
                                </Col>
                                <Col span={8}>
                                    {renderPieChart(summary.income_breakdown, "Income Distribution", 'amount_received')}
                                </Col>
                            </Row>
                        </TabPane>
                        <TabPane tab="Expense Breakdown" key="2">
                            <Row gutter={16}>
                                <Col span={16}>
                                    <Table
                                        id="expenseTable"
                                        dataSource={summary.expense_breakdown}
                                        columns={expenseColumns}
                                        pagination={{ pageSize: 10 }}
                                        scroll={{ x: true }}
                                    />
                                </Col>
                                <Col span={8}>
                                    {renderPieChart(summary.expense_breakdown, "Expense Distribution", 'amount')}
                                </Col>
                            </Row>
                        </TabPane>
                        <TabPane tab="Payables Breakdown" key="3">
                            <Row gutter={16}>
                                <Col span={16}>
                                    <Table
                                        id="payableTable"
                                        dataSource={summary.payable_breakdown}
                                        columns={payableColumns}
                                        pagination={{ pageSize: 10 }}
                                        scroll={{ x: true }}
                                    />
                                </Col>
                                <Col span={8}>
                                    {renderPieChart(summary.payable_breakdown, "Payables Distribution", 'amount_paid')}
                                </Col>
                            </Row>
                        </TabPane>
                    </Tabs>
                </>
            )}
        </div>
    );
};

export default IncomeExpenseTable;

