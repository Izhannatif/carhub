// // // import React, { useEffect, useState } from "react";
// // // import { getGroupedApplicantReceivings } from "../UserManagement/api";

// // // const GroupedApplicantReceivings = () => {
// // //   const [data, setData] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState(null);

// // //   useEffect(() => {
// // //     const fetchData = async () => {
// // //       try {
// // //         const response = await getGroupedApplicantReceivings();
// // //         setData(response.data);
// // //         setLoading(false);
// // //       } catch (err) {
// // //         setError(err.message || "Failed to fetch data");
// // //         setLoading(false);
// // //       }
// // //     };

// // //     fetchData();
// // //   }, []);

// // //   if (loading) return <p>Loading...</p>;
// // //   if (error) return <p>Error: {error}</p>;

// // //   return (
// // //     <div>
// // //       <h1>Grouped Applicant Receivings</h1>
// // //       {data.length > 0 ? (
// // //         <table border="1">
// // //           <thead>
// // //             <tr>
// // //               <th>Agency Document ID</th>
// // //               <th>Buyer</th>
// // //               <th>Vehicle Name</th>
// // //               <th>Chassis</th>
// // //               <th>Sale Price</th>
// // //               <th>Total Percentage Received</th>
// // //               <th>Remaining Amount</th>
// // //               <th>Is Fully Paid?</th>
// // //               <th>Receivings</th>
// // //             </tr>
// // //           </thead>
// // //           <tbody>
// // //             {data.map((item, index) => (
// // //               <tr key={index}>
// // //                 <td>{item.agency_document}</td>
// // //                 <td>{item.buyer}</td>
// // //                 <td>{item.vehicle_name}</td>
// // //                 <td>{item.chassis}</td>
// // //                 <td>{item.sale_price}</td>
// // //                 <td>{item.total_percentage_received}%</td>
// // //                 <td>{item.remaining_amount}</td>
// // //                 <td>{item.is_fully_paid ? "Yes" : "No"}</td>
// // //                 <td>
// // //                   <ul>
// // //                     {item.receivings.map((receiving) => (
// // //                       <li key={receiving.id}>
// // //                         Amount: {receiving.amount_received}, Date: {receiving.date_of_receiving}
// // //                       </li>
// // //                     ))}
// // //                   </ul>
// // //                 </td>
// // //               </tr>
// // //             ))}
// // //           </tbody>
// // //         </table>
// // //       ) : (
// // //         <p>No data available</p>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default GroupedApplicantReceivings;


// // import React, { useEffect, useState } from "react";
// // import axios from "axios";
// // import { Button, Modal, Form, Table, Space, message } from "antd";
// // import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
// // import { deleteApplicantReceivings, getGroupedApplicantReceivings, updateApplicantReceiving } from "../UserManagement/api";

// // const ApplicantReceivables = () => {
// //   const [receivables, setReceivables] = useState([]);
// //   const [isModalVisible, setIsModalVisible] = useState(false);
// //   const [isEditing, setIsEditing] = useState(false);
// //   const [editingRecord, setEditingRecord] = useState(null);
// //   const [form] = Form.useForm();

// //   const fetchReceivables = async () => {
// //     try {
// //       const response = await getGroupedApplicantReceivings();
// //       console.log(response.data)
// //       setReceivables(response.data);
// //     } catch (error) {
// //       console.error("Error fetching receivables:", error);
// //       message.error("Failed to fetch receivables.");
// //     }
// //   };

// //   const handleAdd = () => {
// //     form.resetFields();
// //     setEditingRecord(null);
// //     setIsEditing(false);
// //     setIsModalVisible(true);
// //   };

// //   const handleEdit = (record) => {
// //     setEditingRecord(record);
// //     form.setFieldsValue(record);
// //     setIsEditing(true);
// //     setIsModalVisible(true);
// //   };

// //   const handleDelete = async (id) => {
// //     try {
// //       await deleteApplicantReceivings(id);
// //       message.success("Receivable deleted successfully.");
// //       fetchReceivables();
// //     } catch (error) {
// //       console.error("Error deleting receivable:", error);
// //       message.error("Failed to delete receivable.");
// //     }
// //   };

// //   const handleSubmit = async (values) => {
// //     try {
// //       if (isEditing && editingRecord) {
// //         await updateApplicantReceiving(id);
// //         message.success("Receivable updated successfully.");
// //       } else {
// //         await axios.post("/api/applicantreceivables/", values);
// //         message.success("Receivable added successfully.");
// //       }
// //       fetchReceivables();
// //       setIsModalVisible(false);
// //     } catch (error) {
// //       console.error("Error saving receivable:", error);
// //       message.error("Failed to save receivable.");
// //     }
// //   };

// //   useEffect(() => {
// //     fetchReceivables();
// //   }, []);

// //   return (
// //     <div className="p-10">
// //       <Space style={{ marginBottom: 16 }}>
// //         <Button type="primary" onClick={handleAdd}>Add Receivable</Button>
// //       </Space>

// //       <Table dataSource={receivables} rowKey="id" bordered>
// //         <Table.Column title="Buyer Name" dataIndex="buyer_name" key="buyer_name" />
// //         <Table.Column title="Amount" dataIndex="amount" key="amount" />
// //         <Table.Column title="Status" dataIndex="status" key="status" />
// //         <Table.Column
// //           title="Actions"
// //           render={(text, record) => (
// //             <Space>
// //               <Button
// //                 type="link"
// //                 icon={<EditOutlined />}
// //                 onClick={() => handleEdit(record)}
// //               />
// //               <Button
// //                 type="link"
// //                 icon={<DeleteOutlined />}
// //                 danger
// //                 onClick={() => handleDelete(record.id)}
// //               />
// //             </Space>
// //           )}
// //         />
// //       </Table>

// //       <Modal
// //         title={isEditing ? "Edit Receivable" : "Add Receivable"}
// //         visible={isModalVisible}
// //         onCancel={() => setIsModalVisible(false)}
// //         onOk={() => {
// //           form
// //             .validateFields()
// //             .then((values) => {
// //               handleSubmit(values);
// //               form.resetFields();
// //             })
// //             .catch((info) => console.error("Validation failed:", info));
// //         }}
// //       >
// //         <Form form={form} layout="vertical">
// //           <Form.Item
// //             name="buyer_name"
// //             label="Buyer Name"
// //             rules={[{ required: true, message: "Please enter buyer name." }]}
// //           >
// //             <input />
// //           </Form.Item>
// //           <Form.Item
// //             name="amount"
// //             label="Amount"
// //             rules={[{ required: true, message: "Please enter the amount." }]}
// //           >
// //             <input type="number" />
// //           </Form.Item>
// //           <Form.Item
// //             name="status"
// //             label="Status"
// //             rules={[{ required: true, message: "Please select a status." }]}
// //           >
// //             <select>
// //               <option value="Pending">Pending</option>
// //               <option value="Paid">Paid</option>
// //               <option value="Overdue">Overdue</option>
// //             </select>
// //           </Form.Item>
// //         </Form>
// //       </Modal>
// //     </div>
// //   );
// // };

// // export default ApplicantReceivables;

// import React, { useEffect, useState } from "react";
// import { Button, Modal, Form, Table, Space, message } from "antd";
// import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
// import { createApplicantReceiving, deleteApplicantReceivings, getAgencyDocuments, getGroupedApplicantReceivings, updateApplicantReceiving } from "../UserManagement/api";
// import axios from "axios";

// const { Column, ColumnGroup } = Table;

// const ApplicantReceivables = () => {
//     const [receivables, setReceivables] = useState([]);
//     const [isModalVisible, setIsModalVisible] = useState(false);
//     const [isEditing, setIsEditing] = useState(false);
//     const [editingRecord, setEditingRecord] = useState(null);
//     const [agencyDocuments, setAgencyDocuments] = useState([]);
//     const [form] = Form.useForm();

//     const fetchReceivables = async () => {
//         try {
//             const response = await getGroupedApplicantReceivings();
//             console.log(response.data);
//             setReceivables(response.data);

//         } catch (error) {
//             console.error("Error fetching receivables:", error);
//             message.error("Failed to fetch receivables.");
//         }
//     };
//     const fetchAgencyDocuments = async () => {
//         try {
//             const response = await getAgencyDocuments();
//             console.log(response.data);
//             setAgencyDocuments(response.data);

//         } catch (error) {
//             console.error("Error fetching Agency Documents:", error);
//             message.error("Failed to fetch Agency Documents.");
//         }
//     };

//     const handleAdd = () => {
//         form.resetFields();
//         setEditingRecord(null);
//         setIsEditing(false);
//         setIsModalVisible(true);
//     };

//     const handleEdit = (record) => {
//         setEditingRecord(record);
//         form.setFieldsValue(record);
//         setIsEditing(true);
//         setIsModalVisible(true);
//     };

//     const handleDelete = async (id) => {
//         try {
//             await deleteApplicantReceivings(id);
//             message.success("Receivable deleted successfully.");
//             fetchReceivables();
//         } catch (error) {
//             console.error("Error deleting receivable:", error);
//             message.error("Failed to delete receivable.");
//         }
//     };

//     const handleSubmit = async (values) => {
//         try {
//             const formData = new FormData();
//             formData.append("agency_document", values.agency_document);
//             formData.append("date_of_receiving", values.date_of_receiving);
//             formData.append("amount_received", values.amount_received);
//             if (values.applicant_document) {
//                 formData.append("applicant_document", values.applicant_document.file.originFileObj);
//             }
//             if (values.company_document) {
//                 formData.append("company_document", values.company_document.file.originFileObj);
//             }

//             if (isEditing && editingRecord) {
//                 await updateApplicantReceiving(editingRecord.id, formData);
//                 message.success("Receivable updated successfully.");
//             } else {
//                 await createApplicantReceiving(formData);
//                 message.success("Receivable added successfully.");
//             }

//             fetchReceivables();
//             setIsModalVisible(false);
//         } catch (error) {
//             console.error("Error saving receivable:", error);
//             message.error("Failed to save receivable.");
//         }
//     };

//     useEffect(() => {
//         fetchReceivables();
//         fetchAgencyDocuments();
//     }, []);

//     return (
//         <div className="p-10 parkin">
//             <div className="w-full flex justify-between py-5" style={{ marginBottom: 20 }}>
//                 <h2 className="text-3xl font-bold">Applicant Receivings</h2>
//                 <Button className="bg-slate-800 parkin px-4 py-2 rounded-full" type="primary" onClick={handleAdd}>
//                     Add Receivable
//                 </Button>
//             </div>

//             <Table dataSource={receivables} rowKey={(record) => record.agency_document} bordered tableLayout="auto" showSorterTooltip={true} className="rounded-3xl border " >
//                 <Column title="Buyer" dataIndex="buyer" key="buyer" />
//                 <Column title="Vehicle Name" dataIndex="vehicle_name" key="vehicle_name" />
//                 <Column title="Chassis" dataIndex="chassis" key="chassis" />
//                 <Column title="Sale Price" dataIndex="sale_price" key="sale_price" />
//                 <Column title="Remaining Amount" dataIndex="remaining_amount" key="remaining_amount" />
//                 <Column className="text-center" title="Total % Received" dataIndex="total_percentage_received" key="total_percentage_received"  />
//                 <Column
//                     title="Payment Status"
//                     key="payment_status"
//                     render={(_, record) => (record.is_fully_paid ? "Fully Paid" : "Pending")}
                    
//                 />

//                 <ColumnGroup title="Receivings">
//                     <Column
//                         title="Amount Received"
//                         key="amount_received"
//                         render={(_, record) => (
//                             <ul>
//                                 {record.receivings.map((receiving) => (
//                                     <li className="border-b py-1" key={receiving.id}>{Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(receiving.amount_received)}</li>
//                                 ))}
//                             </ul>
//                         )}
//                     />
//                     <Column
//                         title="Dates of Receiving"
//                         key="date_of_receiving"
//                         render={(_, record) => (
//                             <ul>
//                                 {record.receivings.map((receiving) => (
//                                     <li className="border-b py-1" key={receiving.id}>{receiving.date_of_receiving}</li>
//                                 ))}
//                             </ul>
//                         )}
//                     />
//                 </ColumnGroup>

//                 <Column
//                     title="Actions"
//                     key="actions"
//                     render={(_, record) => (
//                         <Space>
//                             <Button
//                                 type="link"
//                                 icon={<EditOutlined />}
//                                 onClick={() => handleEdit(record)}
//                             />
//                             <Button
//                                 type="link"
//                                 icon={<DeleteOutlined />}
//                                 danger
//                                 onClick={() => handleDelete(record.id)}
//                             />
//                         </Space>
//                     )}
//                 />
//             </Table>

//             <Modal
//                 className="parkin"
//                 // title={isEditing ? "Edit Receivable" : "Add Receivable"}
//                 centered
//                 visible={isModalVisible}
//                 onCancel={() => setIsModalVisible(false)}
//                 onOk={() => {
//                     form
//                         .validateFields()
//                         .then((values) => {
//                             handleSubmit(values);
//                             form.resetFields();
//                         })
//                         .catch((info) => console.error("Validation failed:", info));
//                 }}
//             >
//                 <p className="text-center font-semibold">Add Applicant Receiving</p>
//                 <Form form={form} layout="vertical" className="p-5">
//                     {/* Agency Document */}
//                     <Form.Item
//                         name="agency_document"
//                         label="Agency Document"
//                         rules={[{ required: true, message: "Please select an agency document." }]}
//                     >
//                         <select className="border px-4 py-2 rounded-full outline-none">
//                             {agencyDocuments.map((doc) => (
//                                 <option value={doc.id} key={doc.id}>
//                                     {doc.vehicle_name} - {doc.chassis}
//                                 </option>
//                             ))}
//                         </select>
//                     </Form.Item>

//                     {/* Date of Receiving */}
//                     <Form.Item
//                         name="date_of_receiving"
//                         label="Date of Receiving"
//                         rules={[{ required: true, message: "Please select the date of receiving." }]}
//                     >
//                         <input className="border px-4 py-2 rounded-full outline-none" type="date" />
//                     </Form.Item>

//                     {/* Amount Received */}
//                     <Form.Item
//                         name="amount_received"
//                         label="Amount Received"
//                         rules={[{ required: true, message: "Please enter the amount received." }]}
//                     >
//                         <input className="border px-4 py-2 rounded-full outline-none" type="number" step="0.01" />
//                     </Form.Item>

//                     {/* Applicant Document */}
//                     <Form.Item
//                         name="applicant_document"
//                         label="Applicant Document"
//                         valuePropName="fileList"
//                         getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
//                     >
//                         <input type="file" />
//                     </Form.Item>

//                     {/* Company Document */}
//                     <Form.Item
//                         name="company_document"
//                         label="Company Document"
//                         valuePropName="fileList"
//                         getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
//                     >
//                         <input type="file" />
//                     </Form.Item>
//                 </Form>
//             </Modal>
//         </div>
//     );
// };

// export default ApplicantReceivables;




import React, { useEffect, useState } from "react";
import { Button, Modal, Form, Table, Space, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { createApplicantReceiving, deleteApplicantReceivings, getAgencyDocuments, getGroupedApplicantReceivings, updateApplicantReceiving, getApplicantReceiving } from "../UserManagement/api";
import Select from "react-select";

const { Column } = Table;

const ApplicantReceivables = () => {
    const [receivables, setReceivables] = useState([]);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingRecord, setEditingRecord] = useState(null);
    const [agencyDocuments, setAgencyDocuments] = useState([]);
    const [form] = Form.useForm();

    const fetchReceivables = async () => {
        try {
            const response = await getGroupedApplicantReceivings();
            setReceivables(response.data);
        } catch (error) {
            console.error("Error fetching receivables:", error);
            message.error("Failed to fetch receivables.");
        }
    };

    const fetchAgencyDocuments = async () => {
        try {
            const response = await getAgencyDocuments();
            setAgencyDocuments(response.data);
        } catch (error) {
            console.error("Error fetching Agency Documents:", error);
            message.error("Failed to fetch Agency Documents.");
        }
    };

    const handleAdd = () => {
        form.resetFields();
        setEditingRecord(null);
        setIsEditing(false);
        setIsModalVisible(true);
    };

    const handleEdit = async (receiving, agencyDocument) => {
        try {
            const response = await getApplicantReceiving(receiving.id);
            console.log(response.data);
            setEditingRecord(response.data);
            form.setFieldsValue({
                ...response.data,
                agency_document: { value: agencyDocument.agency_document, label: `${agencyDocument.vehicle_name} - ${agencyDocument.chassis}` }
            });
            setIsEditing(true);
            setIsModalVisible(true);
        } catch (error) {
            console.error("Error fetching receivable details:", error);
            message.error("Failed to fetch receivable details.");
        }
    };

    const handleDelete = async (receivingId) => {
        try {
            await deleteApplicantReceivings(receivingId);
            message.success("Receivable deleted successfully.");
            fetchReceivables();
        } catch (error) {
            console.error("Error deleting receivable:", error);
            message.error("Failed to delete receivable.");
        }
    };

    const handleSubmit = async (values) => {
        try {
            const formData = new FormData();
            formData.append("agency_document", values.agency_document.value);
            formData.append("date_of_receiving", values.date_of_receiving);
            formData.append("amount_received", values.amount_received);
            if (values.applicant_document) {
                formData.append("applicant_document", values.applicant_document.file.originFileObj);
            }
            if (values.company_document) {
                formData.append("company_document", values.company_document.file.originFileObj);
            }

            if (isEditing && editingRecord) {
                await updateApplicantReceiving(editingRecord.id, formData);
                message.success("Receivable updated successfully.");
            } else {
                await createApplicantReceiving(formData);
                message.success("Receivable added successfully.");
            }

            fetchReceivables();
            setIsModalVisible(false);
        } catch (error) {
            console.error("Error saving receivable:", error);
            message.error("Failed to save receivable.");
        }
    };

    useEffect(() => {
        fetchReceivables();
        fetchAgencyDocuments();
    }, []);

    const customStyles = {
        control: (base) => ({
            ...base,
            borderRadius: '500px',
            border: '1px solid #ccc',
            padding: '2px 4px',
            backgroundColor: 'transparent',
        }),
        option: (base, { isFocused }) => ({
            ...base,
            backgroundColor: isFocused ? '#f1f1f1' : 'white',
            color: 'black',
            borderRadius: '100px'
        }),
    };

    return (
        <div className="p-10 parkin">
            <div className="w-full flex justify-between py-5" style={{ marginBottom: 20 }}>
                <h2 className="text-3xl font-bold">Applicant Receivables</h2>
                <Button className="bg-slate-800 parkin px-4 py-2 rounded-full" type="primary" onClick={handleAdd}>
                    Add Receivable
                </Button>
            </div>

            <Table dataSource={receivables} rowKey={(record) => record.agency_document} bordered tableLayout="auto" showSorterTooltip={true} className="rounded-3xl border">
                <Column title="Buyer" dataIndex="buyer" key="buyer" />
                <Column title="Vehicle Name" dataIndex="vehicle_name" key="vehicle_name" />
                <Column title="Chassis" dataIndex="chassis" key="chassis" />
                <Column 
                    title="Sale Price" 
                    dataIndex="sale_price" 
                    key="sale_price"
                    render={(text) => (
                        <span>{Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(text)}</span>
                    )}
                />
                <Column 
                    title="Remaining Amount" 
                    dataIndex="remaining_amount" 
                    key="remaining_amount"
                    render={(text) => (
                        <span>{Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(text)}</span>
                    )}
                />
                <Column 
                    title="Total % Received" 
                    dataIndex="total_percentage_received" 
                    key="total_percentage_received"
                    render={(text) => `${text}%`}
                />
                <Column
                    title="Payment Status"
                    key="payment_status"
                    render={(_, record) => (record.is_fully_paid ? "Fully Paid" : "Pending")}
                />
                <Column
                    title="Receivings"
                    dataIndex="receivings"
                    key="receivings"
                    render={(receivings, record) => (
                        <Table
                            dataSource={receivings}
                            pagination={false}
                            showHeader={false}
                            rowKey={(item) => item.id}
                        >
                            <Column
                                title="Details"
                                key="details"
                                render={(receiving) => (
                                    <span>
                                        {Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(receiving.amount_received)} -
                                        {receiving.date_of_receiving}
                                    </span>
                                )}
                            />
                            <Column
                                title="Actions"
                                key="actions"
                                render={(receiving) => (
                                    <Space>
                                        <Button
                                            type="link"
                                            icon={<EditOutlined />}
                                            onClick={() => handleEdit(receiving, record)}
                                        />
                                        <Button
                                            type="link"
                                            icon={<DeleteOutlined />}
                                            danger
                                            onClick={() => handleDelete(receiving.id)}
                                        />
                                    </Space>
                                )}
                            />
                        </Table>
                    )}
                />
            </Table>

            <Modal
                className="parkin"
                visible={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                onOk={() => {
                    form
                        .validateFields()
                        .then((values) => {
                            handleSubmit(values);
                            form.resetFields();
                        })
                        .catch((info) => console.error("Validation failed:", info));
                }}
            >
                <p className="text-center font-semibold">Add Applicant Receivable</p>
                <Form form={form} layout="vertical" className="p-5">
                    <Form.Item
                        name="agency_document"
                        label="Agency Document"
                        rules={[{ required: true, message: "Please select an agency document." }]}
                    >
                        <Select
                            styles={customStyles}
                            options={agencyDocuments.map((doc) => ({
                                value: doc.id,
                                label: `${doc.vehicle_name} - ${doc.chassis}`
                            }))}
                            isClearable
                            placeholder="Select Agency Document"
                        />
                    </Form.Item>

                    <Form.Item
                        name="date_of_receiving"
                        label="Date of Receiving"
                        rules={[{ required: true, message: "Please select the date of receiving." }]}
                    >
                        <input className="border px-4 py-2 rounded-full outline-none" type="date" />
                    </Form.Item>

                    <Form.Item
                        name="amount_received"
                        label="Amount Received"
                        rules={[{ required: true, message: "Please enter the amount received." }]}
                    >
                        <input className="border px-4 py-2 rounded-full outline-none" type="number" step="0.01" />
                    </Form.Item>

                    <Form.Item
                        name="applicant_document"
                        label="Applicant Document"
                        valuePropName="filelist"
                        getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.filelist)}
                    >
                        <input type="file" />
                    </Form.Item>

                    <Form.Item
                        name="company_document"
                        label="Company Document"
                        valuePropName="filelist"
                        getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.filelist)}
                    >
                        <input type="file" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default ApplicantReceivables;

