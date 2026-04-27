// // import React, { useEffect, useState } from "react";
// // import { Button, Modal, Form, Table, Space, message } from "antd";
// // import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
// // import { createApplicantPayable, deleteApplicantPayable, getAgencyDocuments, getApplicantPayable, getGroupedApplicantPayables, updateApplicantPayable } from "../UserManagement/api";
// // import Select from "react-select";

// // const { Column } = Table;

// // const ApplicantPayables = () => {
// //     const [payables, setPayables] = useState([]);
// //     const [isModalVisible, setIsModalVisible] = useState(false);
// //     const [isEditing, setIsEditing] = useState(false);
// //     const [editingRecord, setEditingRecord] = useState(null);
// //     const [agencyDocuments, setAgencyDocuments] = useState([]);
// //     const [form] = Form.useForm();

// //     const fetchPayables = async () => {
// //         try {
// //             const response = await getGroupedApplicantPayables();
// //             console.log(response.data)
// //             setPayables(response.data);
// //         } catch (error) {
// //             console.error("Error fetching payables:", error);
// //             message.error("Failed to fetch payables.");
// //         }
// //     };

// //     const fetchAgencyDocuments = async () => {
// //         try {
// //             const response = await getAgencyDocuments();
// //             setAgencyDocuments(response.data);
// //         } catch (error) {
// //             console.error("Error fetching Agency Documents:", error);
// //             message.error("Failed to fetch Agency Documents.");
// //         }
// //     };

// //     const handleAdd = () => {
// //         form.resetFields();
// //         setEditingRecord(null);
// //         setIsEditing(false);
// //         setIsModalVisible(true);
// //     };

// //     // const handleEdit = async (record) => {
// //     //     try {
// //     //         console.log(record);
// //     //         const payableId = record.payables[0].id; // Get the ID of the first payable in the group
// //     //         console.log(payableId);
// //     //         const response = await getApplicantPayable(payableId);
// //     //         setEditingRecord(response.data);
// //     //         form.setFieldsValue({
// //     //             ...response.data,
// //     //             agency_document: { value: record.agency_document, label: `${record.vehicle_name} - ${record.chassis}` }
// //     //         });
// //     //         setIsEditing(true);
// //     //         setIsModalVisible(true);
// //     //     } catch (error) {
// //     //         console.error("Error fetching payable details:", error);
// //     //         message.error("Failed to fetch payable details.");
// //     //     }
// //     // };

// //     // const handleDelete = async (record) => {
// //     //     try {
// //     //         const payableId = record.payables[0].id; // Get the ID of the first payable in the group
// //     //         await deleteApplicantPayable(payableId);
// //     //         message.success("Payable deleted successfully.");
// //     //         fetchPayables();
// //     //     } catch (error) {
// //     //         console.error("Error deleting payable:", error);
// //     //         message.error("Failed to delete payable.");
// //     //     }
// //     // };

// //     const handleEdit = async (payable, agencyDocument) => {
// //         try {
// //             const response = await getApplicantPayable(payable.id);
// //             setEditingRecord(response.data);
// //             form.setFieldsValue({
// //                 ...response.data,
// //                 agency_document: { value: agencyDocument.agency_document, label: `${agencyDocument.vehicle_name} - ${agencyDocument.chassis}` }
// //             });
// //             setIsEditing(true);
// //             setIsModalVisible(true);
// //         } catch (error) {
// //             console.error("Error fetching payable details:", error);
// //             message.error("Failed to fetch payable details.");
// //         }
// //     };

// //     const handleDelete = async (payableId) => {
// //         try {
// //             await deleteApplicantPayable(payableId);
// //             message.success("Payable deleted successfully.");
// //             fetchPayables();
// //         } catch (error) {
// //             console.error("Error deleting payable:", error);
// //             message.error("Failed to delete payable.");
// //         }
// //     };

// //     const handleSubmit = async (values) => {
// //         try {
// //             const formData = new FormData();
// //             formData.append("agency_document", values.agency_document.value);
// //             formData.append("date_of_payment", values.date_of_payment);
// //             formData.append("amount_paid", values.amount_paid);
// //             formData.append("reason", values.reason);
// //             if (values.company_document) {
// //                 formData.append("company_document", values.company_document.file.originFileObj);
// //             }

// //             if (isEditing && editingRecord) {
// //                 await updateApplicantPayable(editingRecord.id, formData);
// //                 message.success("Payable updated successfully.");
// //             } else {
// //                 console.log(values);
// //                 await createApplicantPayable(formData);
// //                 message.success("Payable added successfully.");
// //             }

// //             fetchPayables();
// //             setIsModalVisible(false);
// //         } catch (error) {
// //             console.error("Error saving payable:", error);
// //             message.error("Failed to save payable.");
// //         }
// //     };

// //     useEffect(() => {
// //         fetchPayables();
// //         fetchAgencyDocuments();
// //     }, []);

// //     const customStyles = {
// //         control: (base) => ({
// //             ...base,
// //             borderRadius: '500px',
// //             border: '1px solid #ccc',
// //             padding: '2px 4px',
// //             backgroundColor: 'transparent',
// //         }),
// //         option: (base, { isFocused }) => ({
// //             ...base,
// //             backgroundColor: isFocused ? '#f1f1f1' : 'white',
// //             color: 'black',
// //             borderRadius: '100px'
// //         }),
// //     };

// //     return (
// //         // <div className="p-10 parkin">
// //         //     <div className="w-full flex justify-between py-5" style={{ marginBottom: 20 }}>
// //         //         <h2 className="text-3xl font-bold">Applicant Payables</h2>
// //         //         <Button className="bg-slate-800 parkin px-4 py-2 rounded-full" type="primary" onClick={handleAdd}>
// //         //             Add Payable
// //         //         </Button>
// //         //     </div>

// //         //     <Table dataSource={payables} rowKey={(record) => record.agency_document} bordered tableLayout="auto" showSorterTooltip={true} className="rounded-3xl border">
// //         //         <Column title="Buyer" dataIndex="buyer" key="buyer" />
// //         //         <Column title="Vehicle Name" dataIndex="vehicle_name" key="vehicle_name" />
// //         //         <Column title="Chassis" dataIndex="chassis" key="chassis" />
// //         //         <Column
// //         //             title="Total Amount Paid"
// //         //             dataIndex="total_amount_paid"
// //         //             key="total_amount_paid"
// //         //             render={(text) => (
// //         //                 <span>{Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(text)}</span>
// //         //             )}
// //         //         />
// //         //         <Column
// //         //             title="Payables"
// //         //             dataIndex="payables"
// //         //             key="payables"
// //         //             render={(payables) => (
// //         //                 <ul>
// //         //                     {payables.map((payable) => (
// //         //                         <li key={payable.id} className="border-b py-1">
// //         //                             {Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(payable.amount_paid)} -
// //         //                             {payable.date_of_payment} -
// //         //                             {payable.reason}
// //         //                         </li>
// //         //                     ))}
// //         //                 </ul>
// //         //             )}
// //         //         />
// //         //         <Column
// //         //             title="Actions"
// //         //             key="actions"
// //         //             render={(_, record) => (
// //         //                 <Space>
// //         //                     <Button
// //         //                         type="link"
// //         //                         icon={<EditOutlined />}
// //         //                         onClick={() => handleEdit(record)}
// //         //                     />
// //         //                     <Button
// //         //                         type="link"
// //         //                         icon={<DeleteOutlined />}
// //         //                         danger
// //         //                         onClick={() => handleDelete(record)}
// //         //                     />
// //         //                 </Space>
// //         //             )}
// //         //         />
// //         //     </Table>
// //         <div className="p-10 parkin">
// //         <div className="w-full flex justify-between py-5" style={{ marginBottom: 20 }}>
// //             <h2 className="text-3xl font-bold">Applicant Payables</h2>
// //             <Button className="bg-slate-800 parkin px-4 py-2 rounded-full" type="primary" onClick={handleAdd}>
// //                 Add Payable
// //             </Button>
// //         </div>

// //         <Table dataSource={payables} rowKey={(record) => record.agency_document} bordered tableLayout="auto" showSorterTooltip={true} className="rounded-3xl border">
// //             <Column title="Buyer" dataIndex="buyer" key="buyer" />
// //             <Column title="Vehicle Name" dataIndex="vehicle_name" key="vehicle_name" />
// //             <Column title="Chassis" dataIndex="chassis" key="chassis" />
// //             <Column
// //                 title="Total Amount Paid"
// //                 dataIndex="total_amount_paid"
// //                 key="total_amount_paid"
// //                 render={(text) => (
// //                     <span>{Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(text)}</span>
// //                 )}
// //             />
// //             <Column
// //                 title="Payables"
// //                 dataIndex="payables"
// //                 key="payables"
// //                 render={(payables, record) => (
// //                     <Table
// //                         dataSource={payables}
// //                         pagination={false}
// //                         showHeader={false}
// //                         rowKey={(item) => item.id}
// //                     >
// //                         <Column
// //                             title="Details"
// //                             key="details"
// //                             render={(payable) => (
// //                                 <span>
// //                                     {Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(payable.amount_paid)} -
// //                                     {payable.date_of_payment} -
// //                                     {payable.reason}
// //                                 </span>
// //                             )}
// //                         />
// //                         <Column
// //                             title="Actions"
// //                             key="actions"
// //                             render={(payable) => (
// //                                 <Space>
// //                                     <Button
// //                                         type="link"
// //                                         icon={<EditOutlined />}
// //                                         onClick={() => handleEdit(payable, record)}
// //                                     />
// //                                     <Button
// //                                         type="link"
// //                                         icon={<DeleteOutlined />}
// //                                         danger
// //                                         onClick={() => handleDelete(payable.id)}
// //                                     />
// //                                 </Space>
// //                             )}
// //                         />
// //                     </Table>
// //                 )}
// //             />
// //         </Table>
// //             <Modal
// //                 className="parkin"
// //                 visible={isModalVisible}
// //                 onCancel={() => setIsModalVisible(false)}
// //                 onOk={() => {
// //                     form
// //                         .validateFields()
// //                         .then((values) => {
// //                             handleSubmit(values);
// //                             form.resetFields();
// //                         })
// //                         .catch((info) => console.error("Validation failed:", info));
// //                 }}
// //             >
// //                 <p className="text-center font-semibold">Add Applicant Payable</p>
// //                 <Form form={form} layout="vertical" className="p-5">
// //                     <Form.Item
// //                         name="agency_document"
// //                         label="Agency Document"
// //                         rules={[{ required: true, message: "Please select an agency document." }]}
// //                     >
// //                         <Select
// //                             styles={customStyles}
// //                             options={agencyDocuments.map((doc) => ({
// //                                 value: doc.id,
// //                                 label: `${doc.vehicle_name} - ${doc.chassis}`
// //                             }))}
// //                             isClearable
// //                             placeholder="Select Agency Document"
// //                         />
// //                     </Form.Item>

// //                     <Form.Item
// //                         name="date_of_payment"
// //                         label="Date of Payment"
// //                         rules={[{ required: true, message: "Please select the date of payment." }]}
// //                     >
// //                         <input className="border px-4 py-2 rounded-full outline-none" type="date" />
// //                     </Form.Item>

// //                     <Form.Item
// //                         name="amount_paid"
// //                         label="Amount Paid"
// //                         rules={[{ required: true, message: "Please enter the amount paid." }]}
// //                     >
// //                         <input className="border px-4 py-2 rounded-full outline-none" type="number" step="0.01" />
// //                     </Form.Item>

// //                     <Form.Item
// //                         name="reason"
// //                         label="Reason"
// //                         rules={[{ required: true, message: "Please enter the reason for payment." }]}
// //                     >
// //                         <input className="border px-4 py-2 rounded-full outline-none" type="text" />
// //                     </Form.Item>

// //                     <Form.Item
// //                         name="company_document"
// //                         label="Company Document"
// //                         valuePropName="filelist"
// //                         getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.filelist)}
// //                     >
// //                         <input type="file" />
// //                     </Form.Item>
// //                 </Form>
// //             </Modal>
// //         </div>
// //     );
// // };

// // export default ApplicantPayables;



// import React, { useEffect, useState } from "react";
// import { Button, Modal, Form, Table, Space, message } from "antd";
// import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
// import { createApplicantPayable, deleteApplicantPayable, getAgencyDocuments, getApplicantPayable, getGroupedApplicantPayables, updateApplicantPayable } from "../UserManagement/api";
// import Select from "react-select";

// const { Column } = Table;

// const ApplicantPayables = () => {
//     const [payables, setPayables] = useState([]);
//     const [isModalVisible, setIsModalVisible] = useState(false);
//     const [isEditing, setIsEditing] = useState(false);
//     const [editingRecord, setEditingRecord] = useState(null);
//     const [agencyDocuments, setAgencyDocuments] = useState([]);
//     const [form] = Form.useForm();

//     const fetchPayables = async () => {
//         try {
//             const response = await getGroupedApplicantPayables();
//             setPayables(response.data);
//         } catch (error) {
//             console.error("Error fetching payables:", error);
//             message.error("Failed to fetch payables.");
//         }
//     };

//     const fetchAgencyDocuments = async () => {
//         try {
//             const response = await getAgencyDocuments();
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

//     const handleEdit = async (payable, agencyDocument) => {
//         try {
//             const response = await getApplicantPayable(payable.id);
//             setEditingRecord(response.data);
//             form.setFieldsValue({
//                 ...response.data,
//                 agency_document: { value: agencyDocument.agency_document, label: `${agencyDocument.vehicle_name} - ${agencyDocument.chassis}` }
//             });
//             setIsEditing(true);
//             setIsModalVisible(true);
//         } catch (error) {
//             console.error("Error fetching payable details:", error);
//             message.error("Failed to fetch payable details.");
//         }
//     };

//     const handleDelete = async (payableId) => {
//         try {
//             await deleteApplicantPayable(payableId);
//             message.success("Payable deleted successfully.");
//             fetchPayables();
//         } catch (error) {
//             console.error("Error deleting payable:", error);
//             message.error("Failed to delete payable.");
//         }
//     };

//     const handleSubmit = async (values) => {
//         try {
//             const formData = new FormData();
//             formData.append("agency_document", values.agency_document.value);
//             formData.append("date_of_payment", values.date_of_payment);
//             formData.append("amount_paid", values.amount_paid);
//             formData.append("reason", values.reason);
//             if (values.company_document) {
//                 formData.append("company_document", values.company_document.file.originFileObj);
//             }

//             if (isEditing && editingRecord) {
//                 await updateApplicantPayable(editingRecord.id, formData);
//                 message.success("Payable updated successfully.");
//             } else {
//                 await createApplicantPayable(formData);
//                 message.success("Payable added successfully.");
//             }

//             fetchPayables();
//             setIsModalVisible(false);
//         } catch (error) {
//             console.error("Error saving payable:", error);
//             message.error("Failed to save payable.");
//         }
//     };

//     useEffect(() => {
//         fetchPayables();
//         fetchAgencyDocuments();
//     }, []);

//     const customStyles = {
//         control: (base) => ({
//             ...base,
//             borderRadius: '500px',
//             border: '1px solid #ccc',
//             padding: '2px 4px',
//             backgroundColor: 'transparent',
//         }),
//         option: (base, { isFocused }) => ({
//             ...base,
//             backgroundColor: isFocused ? '#f1f1f1' : 'white',
//             color: 'black',
//             borderRadius: '100px'
//         }),
//     };

//     return (
//         <div className="p-10 parkin">
//             <div className="w-full flex justify-between py-5" style={{ marginBottom: 20 }}>
//                 <h2 className="text-3xl font-bold">Applicant Payables</h2>
//                 <Button className="bg-slate-800 parkin px-4 py-2 rounded-full" type="primary" onClick={handleAdd}>
//                     Add Payable
//                 </Button>
//             </div>

//             <Table dataSource={payables} rowKey={(record) => record.agency_document} bordered tableLayout="auto" showSorterTooltip={true} className="rounded-3xl border">
//                 <Column title="Buyer" dataIndex="buyer" key="buyer" />
//                 <Column title="Vehicle Name" dataIndex="vehicle_name" key="vehicle_name" />
//                 <Column title="Chassis" dataIndex="chassis" key="chassis" />
//                 <Column 
//                     title="Total Amount Paid" 
//                     dataIndex="total_amount_paid" 
//                     key="total_amount_paid"
//                     render={(text) => (
//                         <span>{Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(text)}</span>
//                     )}
//                 />
//                 <Column 
//                     title="Total Amount Received" 
//                     dataIndex="total_amount_received" 
//                     key="total_amount_received"
//                     render={(text) => (
//                         <span>{Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(text)}</span>
//                     )}
//                 />
//                 <Column
//                     title="Payables"
//                     dataIndex="payables"
//                     key="payables"
//                     className="m-0"
//                     render={(payables, record) => (
//                         <Table
//                             dataSource={payables}
//                             pagination={false}
//                             showHeader={false}
//                             rowKey={(item) => item.id}
//                         >
//                             <Column
//                                 title="Details"
//                                 key="details"
//                                 render={(payable) => (
//                                     <span className="">
//                                         {Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(payable.amount_paid)} - 
//                                         {payable.date_of_payment} - 
//                                         {payable.reason}
//                                     </span>
//                                 )}
//                             />
//                             <Column
//                                 title="Actions"
//                                 key="actions"
//                                 render={(payable) => (
//                                     <Space>
//                                         <Button
//                                             type="link"
//                                             icon={<EditOutlined />}
//                                             onClick={() => handleEdit(payable, record)}
//                                         />
//                                         <Button
//                                             type="link"
//                                             icon={<DeleteOutlined />}
//                                             danger
//                                             onClick={() => handleDelete(payable.id)}
//                                         />
//                                     </Space>
//                                 )}
//                             />
//                         </Table>
//                     )}
//                 />
//             </Table>

//             <Modal
//                 className="parkin"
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
//                 <p className="text-center font-semibold">Add Applicant Payable</p>
//                 <Form form={form} layout="vertical" className="p-5">
//                     <Form.Item
//                         name="agency_document"
//                         label="Agency Document"
//                         rules={[{ required: true, message: "Please select an agency document." }]}
//                     >
//                         <Select
//                             styles={customStyles}
//                             options={agencyDocuments.map((doc) => ({
//                                 value: doc.id,
//                                 label: `${doc.vehicle_name} - ${doc.chassis}`
//                             }))}
//                             isClearable
//                             placeholder="Select Agency Document"
//                         />
//                     </Form.Item>

//                     <Form.Item
//                         name="date_of_payment"
//                         label="Date of Payment"
//                         rules={[{ required: true, message: "Please select the date of payment." }]}
//                     >
//                         <input className="border px-4 py-2 rounded-full outline-none" type="date" />
//                     </Form.Item>

//                     <Form.Item
//                         name="amount_paid"
//                         label="Amount Paid"
//                         rules={[
//                             { required: true, message: "Please enter the amount paid." },
//                             ({ getFieldValue }) => ({
//                                 validator(_, value) {
//                                     const selectedAgencyDocument = payables.find(p => p.agency_document === getFieldValue('agency_document').value);
//                                     if (selectedAgencyDocument && value > selectedAgencyDocument.total_amount_received) {
//                                         return Promise.reject('Amount paid cannot exceed the total amount received.');
//                                     }
//                                     return Promise.resolve();
//                                 },
//                             }),
//                         ]}
//                     >
//                         <input className="border px-4 py-2 rounded-full outline-none" type="number" step="0.01" />
//                     </Form.Item>

//                     <Form.Item
//                         name="reason"
//                         label="Reason"
//                         rules={[{ required: true, message: "Please enter the reason for payment." }]}
//                     >
//                         <input className="border px-4 py-2 rounded-full outline-none" type="text" />
//                     </Form.Item>

//                     <Form.Item
//                         name="company_document"
//                         label="Company Document"
//                         valuePropName="filelist"
//                         getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.filelist)}
//                     >
//                         <input type="file" />
//                     </Form.Item>
//                 </Form>
//             </Modal>
//         </div>
//     );
// };

// export default ApplicantPayables;



import React, { useEffect, useState } from "react";
import { Button, Modal, Form, Table, Space, message } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { createApplicantPayable, deleteApplicantPayable, getAgencyDocuments, getApplicantPayable, getGroupedApplicantPayables, updateApplicantPayable } from "../UserManagement/api";
import Select from "react-select";

const { Column } = Table;

const ApplicantPayables = () => {
    const [payables, setPayables] = useState([]);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editingRecord, setEditingRecord] = useState(null);
    const [agencyDocuments, setAgencyDocuments] = useState([]);
    const [form] = Form.useForm();

    const fetchPayables = async () => {
        try {
            const response = await getGroupedApplicantPayables();
            setPayables(response.data);
        } catch (error) {
            console.error("Error fetching payables:", error);
            message.error("Failed to fetch payables.");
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

    const handleEdit = async (payable, agencyDocument) => {
        try {
            const response = await getApplicantPayable(payable.id);
            setEditingRecord(response.data);
            form.setFieldsValue({
                ...response.data,
                agency_document: { value: agencyDocument.agency_document, label: `${agencyDocument.vehicle_name} - ${agencyDocument.chassis}` }
            });
            setIsEditing(true);
            setIsModalVisible(true);
        } catch (error) {
            console.error("Error fetching payable details:", error);
            message.error("Failed to fetch payable details.");
        }
    };

    const handleDelete = async (payableId) => {
        try {
            await deleteApplicantPayable(payableId);
            message.success("Payable deleted successfully.");
            fetchPayables();
        } catch (error) {
            console.error("Error deleting payable:", error);
            message.error("Failed to delete payable.");
        }
    };

    const handleSubmit = async (values) => {
        try {
            const formData = new FormData();
            formData.append("agency_document", values.agency_document.value);
            formData.append("date_of_payment", values.date_of_payment);
            formData.append("amount_paid", values.amount_paid);
            formData.append("reason", values.reason);
            if (values.company_document) {
                formData.append("company_document", values.company_document.file.originFileObj);
            }

            if (isEditing && editingRecord) {
                await updateApplicantPayable(editingRecord.id, formData);
                message.success("Payable updated successfully.");
            } else {
                await createApplicantPayable(formData);
                message.success("Payable added successfully.");
            }

            fetchPayables();
            setIsModalVisible(false);
        } catch (error) {
            console.error("Error saving payable:", error);
            message.error("Failed to save payable.");
        }
    };

    useEffect(() => {
        fetchPayables();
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
                <h2 className="text-3xl font-bold">Applicant Payables</h2>
                <Button className="bg-slate-800 parkin px-4 py-2 rounded-full" type="primary" onClick={handleAdd}>
                    Add Payable
                </Button>
            </div>

            <Table dataSource={payables} rowKey={(record) => record.agency_document} bordered tableLayout="auto" showSorterTooltip={true} className="rounded-3xl border">
                <Column title="Buyer" dataIndex="buyer" key="buyer" />
                <Column title="Vehicle Name" dataIndex="vehicle_name" key="vehicle_name" />
                <Column title="Chassis" dataIndex="chassis" key="chassis" />
                <Column 
                    title="Total Amount Paid" 
                    dataIndex="total_amount_paid" 
                    key="total_amount_paid"
                    render={(text) => (
                        <span>{Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(text)}</span>
                    )}
                />
                <Column 
                    title="Total Amount Received" 
                    dataIndex="total_amount_received" 
                    key="total_amount_received"
                    render={(text) => (
                        <span>{Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(text)}</span>
                    )}
                />
                <Column
                    title="Payables"
                    dataIndex="payables"
                    key="payables"
                    render={(payables, record) => (
                        <Table
                            dataSource={payables}
                            pagination={false}
                            showHeader={true}
                            rowKey={(item) => item.id}
                            size="small"
                        >
                            <Column
                                title="Amount"
                                dataIndex="amount_paid"
                                key="amount_paid"
                                render={(text) => (
                                    <span>{Intl.NumberFormat('en-US', { style: "currency", currency: 'PKR' }).format(text)}</span>
                                )}
                            />
                            <Column
                                title="Date"
                                dataIndex="date_of_payment"
                                key="date_of_payment"
                            />
                            <Column
                                title="Reason"
                                dataIndex="reason"
                                key="reason"
                            />
                            <Column
                                title="Actions"
                                key="actions"
                                render={(payable) => (
                                    <Space>
                                        <Button
                                            type="link"
                                            icon={<EditOutlined />}
                                            onClick={() => handleEdit(payable, record)}
                                        />
                                        <Button
                                            type="link"
                                            icon={<DeleteOutlined />}
                                            danger
                                            onClick={() => handleDelete(payable.id)}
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
                <p className="text-center font-semibold">Add Applicant Payable</p>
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
                        name="date_of_payment"
                        label="Date of Payment"
                        rules={[{ required: true, message: "Please select the date of payment." }]}
                    >
                        <input className="border px-4 py-2 rounded-full outline-none" type="date" />
                    </Form.Item>

                    <Form.Item
                        name="amount_paid"
                        label="Amount Paid"
                        rules={[
                            { required: true, message: "Please enter the amount paid." },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    const selectedAgencyDocument = payables.find(p => p.agency_document === getFieldValue('agency_document').value);
                                    if (selectedAgencyDocument && value > selectedAgencyDocument.total_amount_received) {
                                        return Promise.reject('Amount paid cannot exceed the total amount received.');
                                    }
                                    return Promise.resolve();
                                },
                            }),
                        ]}
                    >
                        <input className="border px-4 py-2 rounded-full outline-none" type="number" step="0.01" />
                    </Form.Item>

                    <Form.Item
                        name="reason"
                        label="Reason"
                        rules={[{ required: true, message: "Please enter the reason for payment." }]}
                    >
                        <input className="border px-4 py-2 rounded-full outline-none" type="text" />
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

export default ApplicantPayables;

