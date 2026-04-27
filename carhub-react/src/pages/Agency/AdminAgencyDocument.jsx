// // // // import React, { useState, useEffect } from 'react';
// // // // import { Select, Input, Button, message } from 'antd';
// // // // import { getAgencyDocuments, createAdminRecord } from '../UserManagement/api';

// // // // const { Option } = Select;

// // // // const AdminAgencyDocument = () => {
// // // //   const [agencyDocuments, setAgencyDocuments] = useState([]);
// // // //   const [selectedDocument, setSelectedDocument] = useState(null);
// // // //   const [formData, setFormData] = useState({
// // // //     buying_price: '',
// // // //     auction_charges: '',
// // // //     storage_charges: '',
// // // //     a2b_charges: '',
// // // //     inland_transportation: '',
// // // //     freight_charges: '',
// // // //     service_charge_amount: '',
// // // //     repairing_charges: '',
// // // //     dhl_charges: '',
// // // //     sale_price: '',
// // // //     cubic_meters: '',
// // // //   });

// // // //   useEffect(() => {
// // // //     fetchAgencyDocuments();
// // // //   }, []);

// // // //   const fetchAgencyDocuments = async () => {
// // // //     try {
// // // //       const response = await getAgencyDocuments();
// // // //       setAgencyDocuments(response.data);
// // // //     } catch (error) {
// // // //       console.error('Failed to fetch agency documents:', error);
// // // //       message.error('Failed to fetch agency documents');
// // // //     }
// // // //   };

// // // //   const handleDocumentSelect = (value) => {
// // // //     const selected = agencyDocuments.find(doc => doc.id === value);
// // // //     setSelectedDocument(selected);
// // // //     setFormData({
// // // //       buying_price: selected.buying_price || '',
// // // //       auction_charges: selected.auction_charges || '',
// // // //       storage_charges: selected.storage_charges || '',
// // // //       a2b_charges: selected.a2b_charges || '',
// // // //       inland_transportation: selected.inland_transportation || '',
// // // //       freight_charges: selected.freight_charges || '',
// // // //       service_charge_amount: selected.service_charge_amount || '',
// // // //       repairing_charges: selected.repairing_charges || '',
// // // //       dhl_charges: selected.dhl_charges || '',
// // // //       sale_price: selected.sale_price || '',
// // // //       cubic_meters: selected.cubic_meters || '',
// // // //     });
// // // //   };

// // // //   const handleInputChange = (e) => {
// // // //     const { name, value } = e.target;
// // // //     setFormData(prevState => ({
// // // //       ...prevState,
// // // //       [name]: value
// // // //     }));
// // // //   };

// // // //   const handleSubmit = async (e) => {
// // // //     e.preventDefault();
// // // //     if (!selectedDocument) {
// // // //       message.error('Please select an agency document');
// // // //       return;
// // // //     }
// // // //     try {
// // // //       const dataToSubmit = {
// // // //         agency_document_id: selectedDocument.id,
// // // //         ...formData
// // // //       };
// // // //       console.log(dataToSubmit);
// // // //       await createAdminRecord(dataToSubmit);
// // // //       message.success('Admin record created successfully');
// // // //       setSelectedDocument(null);
// // // //       setFormData({
// // // //         buying_price: '',
// // // //         auction_charges: '',
// // // //         storage_charges: '',
// // // //         a2b_charges: '',
// // // //         inland_transportation: '',
// // // //         freight_charges: '',
// // // //         service_charge_amount: '',
// // // //         repairing_charges: '',
// // // //         dhl_charges: '',
// // // //         sale_price: '',
// // // //         cubic_meters: '',
// // // //       });
// // // //     } catch (error) {
// // // //       console.error('Failed to create admin record:', error);
// // // //       message.error('Failed to create admin record');
// // // //     }
// // // //   };

// // // //   const calculateTotalCost = () => {
// // // //     return Object.keys(formData).reduce((total, key) => {
// // // //       if (key !== 'sale_price' && key !== 'cubic_meters') {
// // // //         return total + parseFloat(formData[key] || 0);
// // // //       }
// // // //       return total;
// // // //     }, 0);
// // // //   };

// // // //   const calculateProfitLoss = () => {
// // // //     const totalCost = calculateTotalCost();
// // // //     const salePrice = parseFloat(formData.sale_price);
// // // //     return isNaN(salePrice - totalCost) ? 'N/A' : (salePrice - totalCost).toFixed(2);
// // // //   };

// // // //   return (
// // // //     <div className="p-6 max-w-2xl mx-auto bg-white rounded-xl shadow-md">
// // // //       <h2 className="text-2xl font-bold mb-4">Create Admin Record</h2>
// // // //       <form onSubmit={handleSubmit} className="space-y-4">
// // // //         <div>
// // // //           <label className="block text-sm font-medium text-gray-700">Select Agency Document</label>
// // // //           <Select
// // // //             className="w-full"
// // // //             placeholder="Select a document"
// // // //             onChange={handleDocumentSelect}
// // // //           >
// // // //             {agencyDocuments.map(doc => (
// // // //               <Option key={doc.id} value={doc.id}>{`${doc.vehicle_name} - ${doc.chassis}`}</Option>
// // // //             ))}
// // // //           </Select>
// // // //         </div>
// // // //         {Object.keys(formData).map(key => (
// // // //           <div key={key}>
// // // //             <label className="block text-sm font-medium text-gray-700">{key.replace('_', ' ').toUpperCase()}</label>
// // // //             <Input
// // // //               type="number"
// // // //               name={key}
// // // //               value={formData[key]}
// // // //               onChange={handleInputChange}
// // // //               className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
// // // //             />
// // // //           </div>
// // // //         ))}
// // // //         <div>
// // // //           <label className="block text-sm font-medium text-gray-700">Total Cost</label>
// // // //           <Input
// // // //             value={calculateTotalCost().toFixed(2)}
// // // //             disabled
// // // //             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-gray-100"
// // // //           />
// // // //         </div>
// // // //         <div>
// // // //           <label className="block text-sm font-medium text-gray-700">Profit/Loss</label>
// // // //           <Input
// // // //             value={calculateProfitLoss()}
// // // //             disabled
// // // //             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-gray-100"
// // // //           />
// // // //         </div>
// // // //         <Button type="primary" htmlType="submit" className="w-full">
// // // //           Create Admin Record
// // // //         </Button>
// // // //       </form>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default AdminAgencyDocument;




// // // import React, { useEffect, useState } from "react";
// // // import {
// // //   getAdminAgencyDocuments,
// // //   createAdminAgencyDocument,
// // //   updateAdminAgencyDocument,
// // //   deleteAdminAgencyDocument,
// // //   getAgencyDocuments,
// // // } from "../UserManagement/api"; // Import API functions
// // // import { MdEditDocument } from "react-icons/md";
// // // import { TiDocumentAdd } from "react-icons/ti";
// // // import { TiDocumentDelete } from "react-icons/ti";
// // // import { IoClose } from "react-icons/io5";
// // // import Select from "react-select";
// // // import { Button, Table, Input, Space, Popconfirm } from "antd";
// // // import { SearchOutlined } from "@ant-design/icons";

// // // const AdminAgencyDocuments = () => {
// // //   const [documents, setDocuments] = useState([]);
// // //   const [formData, setFormData] = useState({
// // //     agency_document_id: "",
// // //     buying_price: "",
// // //     storage_charges: "",
// // //     a2b_charges: "",
// // //     dhl_charges: "",
// // //     inland_transportation: "",
// // //     repairing_charges: "",
// // //     sale_price: "",
// // //     cubic_meters: "",
// // //   });
// // //   const [editingDocId, setEditingDocId] = useState(null);
// // //   const [showForm, setShowForm] = useState(false);
// // //   const [agencyDocuments, setAgencyDocuments] = useState([]);

// // //   const customStyles = {
// // //     control: (base) => ({
// // //       ...base,
// // //       borderRadius: '500px',
// // //       border: '1px solid #ccc',
// // //       padding: '2px 4px',
// // //       backgroundColor: 'transparent',
// // //     }),
// // //     option: (base, { isFocused }) => ({
// // //       ...base,
// // //       backgroundColor: isFocused ? '#f1f1f1' : 'white',
// // //       color: 'black',
// // //       borderRadius: '100px'
// // //     }),
// // //   };

// // //   useEffect(() => {
// // //     fetchDocuments();
// // //     fetchAgencyDocuments();
// // //   }, []);

// // //   const fetchDocuments = async () => {
// // //     try {
// // //       const response = await getAdminAgencyDocuments();
// // //       setDocuments(response.data);
// // //     } catch (error) {
// // //       console.error("Failed to fetch admin documents:", error);
// // //     }
// // //   };

// // //   const fetchAgencyDocuments = async () => {
// // //     try {
// // //       const response = await getAgencyDocuments();
// // //       setAgencyDocuments(response.data.map(doc => ({
// // //         value: doc.id,
// // //         label: `${doc.vehicle_name} - ${doc.chassis}`
// // //       })));
// // //     } catch (error) {
// // //       console.error("Failed to fetch agency documents:", error);
// // //     }
// // //   };

// // //   const handleInputChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFormData({
// // //       ...formData,
// // //       [name]: value,
// // //     });
// // //   };

// // //   const handleSelectChange = (selectedOption) => {
// // //     setFormData({
// // //       ...formData,
// // //       agency_document_id: selectedOption ? selectedOption.value : ""
// // //     });
// // //   };

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     try {
// // //       if (editingDocId) {
// // //         await updateAdminAgencyDocument(editingDocId, formData);
// // //       } else {
// // //         await createAdminAgencyDocument(formData);
// // //       }
// // //       fetchDocuments();
// // //       setShowForm(false);
// // //       resetForm();
// // //     } catch (error) {
// // //       console.error("Failed to save admin document:", error);
// // //     }
// // //   };

// // //   const handleDelete = async (docId) => {
// // //     if (window.confirm("Are you sure you want to delete this admin document?")) {
// // //       try {
// // //         await deleteAdminAgencyDocument(docId);
// // //         fetchDocuments();
// // //       } catch (error) {
// // //         console.error("Failed to delete admin document:", error);
// // //       }
// // //     }
// // //   };

// // //   const resetForm = () => {
// // //     setFormData({
// // //       agency_document_id: "",
// // //       buying_price: "",
// // //       storage_charges: "",
// // //       a2b_charges: "",
// // //       dhl_charges: "",
// // //       inland_transportation: "",
// // //       repairing_charges: "",
// // //       sale_price: "",
// // //       cubic_meters: "",
// // //     });
// // //     setEditingDocId(null);
// // //   };

// // //   const handleEdit = (doc) => {
// // //     console.log(doc);
// // //     setFormData({
// // //       agency_document_id: doc.original_document,
// // //       buying_price: doc.buying_price,
// // //       storage_charges: doc.storage_charges || "",
// // //       a2b_charges: doc.a2b_charges || "",
// // //       dhl_charges: doc.dhl_charges || "",
// // //       inland_transportation: doc.inland_transportation || "",
// // //       repairing_charges: doc.repairing_charges || "",
// // //       sale_price: doc.sale_price,
// // //       cubic_meters: doc.cubic_meters,
// // //     });
// // //     console.log(doc.id)
// // //     setEditingDocId(doc.id);
// // //     setShowForm(true);
// // //   };

// // //   const getColumnSearchProps = (dataIndex) => ({
// // //     filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
// // //       <div style={{ padding: 8 }}>
// // //         <Input
// // //           placeholder={`Search ${dataIndex}`}
// // //           value={selectedKeys[0]}
// // //           onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
// // //           onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
// // //           style={{ marginBottom: 8, display: "block" }}
// // //         />
// // //         <Space>
// // //           <Button
// // //             type="primary"
// // //             onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
// // //             icon={<SearchOutlined />}
// // //             size="small"
// // //             style={{ width: 90 }}
// // //           >
// // //             Search
// // //           </Button>
// // //           <Button
// // //             onClick={() => handleReset(clearFilters)}
// // //             size="small"
// // //             style={{ width: 90 }}
// // //           >
// // //             Reset
// // //           </Button>
// // //         </Space>
// // //       </div>
// // //     ),
// // //     filterIcon: (filtered) => (
// // //       <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />
// // //     ),
// // //     onFilter: (value, record) =>
// // //       record[dataIndex]
// // //         ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase())
// // //         : "",
// // //     onFilterDropdownVisibleChange: (visible) => {
// // //       if (visible) {
// // //         setTimeout(() => document.getElementById("searchInput").select(), 100);
// // //       }
// // //     },
// // //   });

// // //   const handleSearch = (selectedKeys, confirm, dataIndex) => {
// // //     confirm();
// // //     // Implement search functionality
// // //   };

// // //   const handleReset = (clearFilters) => {
// // //     clearFilters();
// // //     // Reset search
// // //   };

// // //   const columns = [
// // //     {
// // //       title: "ID",
// // //       dataIndex: "id",
// // //       key: "id",
// // //       sorter: (a, b) => a.id - b.id,
// // //     },
// // //     {
// // //       title: "Agency Document",
// // //       dataIndex: "chassis",
// // //       key: "agency_document",
// // //       ...getColumnSearchProps("original_document.vehicle_name"),
// // //     },
// // //     {
// // //       title: "Buying Price",
// // //       dataIndex: "buying_price",
// // //       key: "buying_price",
// // //       sorter: (a, b) => a.buying_price - b.buying_price,
// // //     },
// // //     {
// // //       title: "Sale Price",
// // //       dataIndex: "sale_price",
// // //       key: "sale_price",
// // //       sorter: (a, b) => a.sale_price - b.sale_price,
// // //     },
// // //     {
// // //       title: "Total Cost",
// // //       dataIndex: "total_cost",
// // //       key: "total_cost",
// // //       sorter: (a, b) => a.total_cost - b.total_cost,
// // //     },
// // //     {
// // //       title: "Profit/Loss",
// // //       dataIndex: "profit_loss",
// // //       key: "profit_loss",
// // //       sorter: (a, b) => a.profit_loss - b.profit_loss,
// // //     },
// // //     {
// // //       title: "Actions",
// // //       key: "actions",
// // //       render: (_, record) => (
// // //         <Space>
// // //           <Button onClick={() => { 
// // //             console.log(record)
// // //             handleEdit(record) 
// // //             }}>Edit</Button>
// // //           <Popconfirm
// // //             title="Are you sure to delete?"
// // //             onConfirm={() => handleDelete(record.id)}
// // //           >
// // //             <Button danger>Delete</Button>
// // //           </Popconfirm>
// // //         </Space>
// // //       ),
// // //     },
// // //   ];

// // //   return (
// // //     <div className="p-10 w-full parkin">
// // //       <div className="flex justify-between items-start">
// // //         <h1 className="text-3xl font-bold mb-4">Admin Agency Documents</h1>
// // //         <button
// // //           className={`${showForm ? "bg-red-600 px-1 py-1" : "bg-slate-900 px-4 py-2"
// // //             } text-white rounded-full mb-4 text-sm`}
// // //           onClick={() => setShowForm(!showForm)}
// // //         >
// // //           {showForm ?
// // //             <p onClick={resetForm}><IoClose size={20} /></p> : <div className="flex items-center gap-3">Add Admin Document <span><TiDocumentAdd size={20} /></span></div>}
// // //         </button>
// // //       </div>
// // //       {showForm && (
// // //         <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-4 mt-5">
// // //           <div className="w-full text-sm">
// // //             <label htmlFor="agency_document_id" className="block font-medium mb-1">
// // //               Agency Document
// // //             </label>
// // //             <Select
// // //               styles={customStyles}
// // //               name="agency_document_id"
// // //               value={agencyDocuments.find(option => option.value === formData.agency_document_id)}
// // //               onChange={handleSelectChange}
// // //               options={agencyDocuments}
// // //               isClearable
// // //               placeholder="Select Agency Document"
// // //               className="outline-none border bg-transparent w-full rounded-full"
// // //             />
// // //           </div>
// // //           {Object.keys(formData).map((key) =>
// // //             key !== "agency_document_id" ? (
// // //               <div className="w-full text-sm" key={key}>
// // //                 <label htmlFor={key} className="block font-medium mb-1">
// // //                   {key.replace("_", " ").toUpperCase()}
// // //                 </label>
// // //                 <input
// // //                   type="number"
// // //                   step="0.01"
// // //                   name={key}
// // //                   value={formData[key]}
// // //                   onChange={handleInputChange}
// // //                   placeholder={key.replace("_", " ").toUpperCase()}
// // //                   className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
// // //                 />
// // //               </div>
// // //             ) : null
// // //           )}
// // //           <div className="w-full flex items-center justify-center">
// // //             <button type="submit" className="w-max bg-slate-900 hover:bg-slate-800 transition-all duration-300 text-white px-4 py-2 rounded-full mt-4 ">
// // //               Save Admin Document
// // //             </button>
// // //           </div>
// // //         </form>
// // //       )}
// // //       {!showForm && (
// // //         <div className="overflow-x-auto mt-6 text-left">
// // //           <Table
// // //             columns={columns}
// // //             dataSource={documents}
// // //             rowKey="id"
// // //             className="mt-4"
// // //             pagination={{ pageSize: 10 }}
// // //           />
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // };

// // // export default AdminAgencyDocuments;



// // import React, { useEffect, useState } from "react";
// // import {
// //   getAdminAgencyDocuments,
// //   createAdminAgencyDocument,
// //   updateAdminAgencyDocument,
// //   deleteAdminAgencyDocument,
// //   getAgencyDocuments,
// // } from "../UserManagement/api";
// // import { MdEditDocument } from "react-icons/md";
// // import { TiDocumentAdd } from "react-icons/ti";
// // import { TiDocumentDelete } from "react-icons/ti";
// // import { IoClose } from "react-icons/io5";
// // import Select from "react-select";
// // import { Button, Table, Input, Space, Popconfirm } from "antd";
// // import { SearchOutlined } from "@ant-design/icons";

// // const AdminAgencyDocuments = () => {
// //   const [documents, setDocuments] = useState([]);
// //   const [formData, setFormData] = useState({
// //     agency_document_id: "",
// //     buying_price: "",
// //     storage_charges: "",
// //     a2b_charges: "",
// //     dhl_charges: "",
// //     inland_transportation: "",
// //     repairing_charges: "",
// //     sale_price: "",
// //     cubic_meters: "",
// //   });
// //   const [editingDocId, setEditingDocId] = useState(null);
// //   const [showForm, setShowForm] = useState(false);
// //   const [agencyDocuments, setAgencyDocuments] = useState([]);

// //   const customStyles = {
// //     control: (base) => ({
// //       ...base,
// //       borderRadius: '500px',
// //       border: '1px solid #ccc',
// //       padding: '2px 4px',
// //       backgroundColor: 'transparent',
// //     }),
// //     option: (base, { isFocused }) => ({
// //       ...base,
// //       backgroundColor: isFocused ? '#f1f1f1' : 'white',
// //       color: 'black',
// //       borderRadius: '100px'
// //     }),
// //   };

// //   useEffect(() => {
// //     fetchDocuments();
// //     fetchAgencyDocuments();
// //   }, []);

// //   const fetchDocuments = async () => {
// //     try {
// //       const response = await getAdminAgencyDocuments();
// //       setDocuments(response.data);
// //     } catch (error) {
// //       console.error("Failed to fetch admin documents:", error);
// //     }
// //   };

// //   const fetchAgencyDocuments = async () => {
// //     try {
// //       const response = await getAgencyDocuments();
// //       setAgencyDocuments(response.data.map(doc => ({
// //         value: doc.id,
// //         label: `${doc.vehicle_name} - ${doc.chassis}`
// //       })));
// //     } catch (error) {
// //       console.error("Failed to fetch agency documents:", error);
// //     }
// //   };

// //   const handleInputChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData({
// //       ...formData,
// //       [name]: value,
// //     });
// //   };

// //   const handleSelectChange = (selectedOption) => {
// //     setFormData({
// //       ...formData,
// //       agency_document_id: selectedOption ? selectedOption.value : ""
// //     });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       if (editingDocId) {
// //         await updateAdminAgencyDocument(editingDocId, formData);
// //       } else {
// //         await createAdminAgencyDocument(formData);
// //       }
// //       fetchDocuments();
// //       setShowForm(false);
// //       resetForm();
// //     } catch (error) {
// //       console.error("Failed to save admin document:", error);
// //     }
// //   };

// //   const handleDelete = async (docId) => {
// //     if (window.confirm("Are you sure you want to delete this admin document?")) {
// //       try {
// //         await deleteAdminAgencyDocument(docId);
// //         fetchDocuments();
// //       } catch (error) {
// //         console.error("Failed to delete admin document:", error);
// //       }
// //     }
// //   };

// //   const resetForm = () => {
// //     setFormData({
// //       agency_document_id: "",
// //       buying_price: "",
// //       storage_charges: "",
// //       a2b_charges: "",
// //       dhl_charges: "",
// //       inland_transportation: "",
// //       repairing_charges: "",
// //       sale_price: "",
// //       cubic_meters: "",
// //     });
// //     setEditingDocId(null);
// //   };

// //   const handleEdit = (doc) => {
// //     setFormData({
// //       agency_document_id: doc.original_document,
// //       buying_price: doc.buying_price,
// //       storage_charges: doc.storage_charges || "",
// //       a2b_charges: doc.a2b_charges || "",
// //       dhl_charges: doc.dhl_charges || "",
// //       inland_transportation: doc.inland_transportation || "",
// //       repairing_charges: doc.repairing_charges || "",
// //       sale_price: doc.sale_price,
// //       cubic_meters: doc.cubic_meters,
// //     });
// //     setEditingDocId(doc.id);
// //     setShowForm(true);
// //   };

// //   const getColumnSearchProps = (dataIndex) => ({
// //     filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
// //       <div style={{ padding: 8 }}>
// //         <Input
// //           placeholder={`Search ${dataIndex}`}
// //           value={selectedKeys[0]}
// //           onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
// //           onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
// //           style={{ marginBottom: 8, display: "block" }}
// //         />
// //         <Space>
// //           <Button
// //             type="primary"
// //             onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
// //             icon={<SearchOutlined />}
// //             size="small"
// //             style={{ width: 90 }}
// //           >
// //             Search
// //           </Button>
// //           <Button
// //             onClick={() => handleReset(clearFilters)}
// //             size="small"
// //             style={{ width: 90 }}
// //           >
// //             Reset
// //           </Button>
// //         </Space>
// //       </div>
// //     ),
// //     filterIcon: (filtered) => (
// //       <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />
// //     ),
// //     onFilter: (value, record) =>
// //       record[dataIndex]
// //         ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase())
// //         : "",
// //     onFilterDropdownVisibleChange: (visible) => {
// //       if (visible) {
// //         setTimeout(() => document.getElementById("searchInput").select(), 100);
// //       }
// //     },
// //   });

// //   const handleSearch = (selectedKeys, confirm, dataIndex) => {
// //     confirm();
// //     // Implement search functionality
// //   };

// //   const handleReset = (clearFilters) => {
// //     clearFilters();
// //     // Reset search
// //   };

// //   const columns = [
// //     {
// //       title: "ID",
// //       dataIndex: "id",
// //       key: "id",
// //       sorter: (a, b) => a.id - b.id,
// //     },
// //     {
// //       title: "Vehicle Name",
// //       dataIndex: "vehicle_name",
// //       key: "vehicle_name",
// //       ...getColumnSearchProps("vehicle_name"),
// //     },
// //     {
// //       title: "Chassis",
// //       dataIndex: "chassis",
// //       key: "chassis",
// //       ...getColumnSearchProps("chassis"),
// //     },
// //     {
// //       title: "Buying Price",
// //       dataIndex: "buying_price",
// //       key: "buying_price",
// //       sorter: (a, b) => a.buying_price - b.buying_price,
// //     },
// //     {
// //       title: "Sale Price",
// //       dataIndex: "sale_price",
// //       key: "sale_price",
// //       sorter: (a, b) => a.sale_price - b.sale_price,
// //     },
// //     {
// //       title: "Total Cost",
// //       dataIndex: "total_cost",
// //       key: "total_cost",
// //       sorter: (a, b) => a.total_cost - b.total_cost,
// //     },
// //     {
// //       title: "Profit/Loss",
// //       dataIndex: "profit_loss",
// //       key: "profit_loss",
// //       sorter: (a, b) => a.profit_loss - b.profit_loss,
// //     },
// //     {
// //       title: "Actions",
// //       key: "actions",
// //       render: (_, record) => (
// //         <Space>
// //           <Button onClick={() => handleEdit(record)}>Edit</Button>
// //           <Popconfirm
// //             title="Are you sure to delete?"
// //             onConfirm={() => handleDelete(record.id)}
// //           >
// //             <Button danger>Delete</Button>
// //           </Popconfirm>
// //         </Space>
// //       ),
// //     },
// //   ];

// //   return (
// //     <div className="p-10 w-full parkin">
// //       <div className="flex justify-between items-start">
// //         <h1 className="text-3xl font-bold mb-4">Admin Agency Documents</h1>
// //         <button
// //           className={`${showForm ? "bg-red-600 px-1 py-1" : "bg-slate-900 px-4 py-2"
// //             } text-white rounded-full mb-4 text-sm`}
// //           onClick={() => setShowForm(!showForm)}
// //         >
// //           {showForm ?
// //             <p onClick={resetForm}><IoClose size={20} /></p> : <div className="flex items-center gap-3">Add Admin Document <span><TiDocumentAdd size={20} /></span></div>}
// //         </button>
// //       </div>
// //       {showForm && (
// //         <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-4 mt-5">
// //           <div className="w-full text-sm">
// //             <label htmlFor="agency_document_id" className="block font-medium mb-1">
// //               Agency Document
// //             </label>
// //             <Select
// //               styles={customStyles}
// //               name="agency_document_id"
// //               value={agencyDocuments.find(option => option.value === formData.agency_document_id)}
// //               onChange={handleSelectChange}
// //               options={agencyDocuments}
// //               isClearable
// //               placeholder="Select Agency Document"
// //               className="outline-none border bg-transparent w-full rounded-full"
// //             />
// //           </div>
// //           {Object.keys(formData).map((key) =>
// //             key !== "agency_document_id" ? (
// //               <div className="w-full text-sm" key={key}>
// //                 <label htmlFor={key} className="block font-medium mb-1">
// //                   {key.replace("_", " ").toUpperCase()}
// //                 </label>
// //                 <input
// //                   type="number"
// //                   step="0.01"
// //                   name={key}
// //                   value={formData[key]}
// //                   onChange={handleInputChange}
// //                   placeholder={key.replace("_", " ").toUpperCase()}
// //                   className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
// //                 />
// //               </div>
// //             ) : null
// //           )}
// //           <div className="w-full flex items-center justify-center">
// //             <button type="submit" className="w-max bg-slate-900 hover:bg-slate-800 transition-all duration-300 text-white px-4 py-2 rounded-full mt-4 ">
// //               Save Admin Document
// //             </button>
// //           </div>
// //         </form>
// //       )}
// //       {!showForm && (
// //         <div className="overflow-x-auto mt-6 text-left">
// //           <Table
// //             columns={columns}
// //             dataSource={documents}
// //             rowKey="id"
// //             className="mt-4"
// //             pagination={{ pageSize: 10 }}
// //           />
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default AdminAgencyDocuments;



// import React, { useEffect, useState } from "react";
// import {
//   getAdminAgencyDocuments,
//   createAdminAgencyDocument,
//   updateAdminAgencyDocument,
//   deleteAdminAgencyDocument,
//   getAgencyDocuments,
// } from "../UserManagement/api";
// import { MdEditDocument } from "react-icons/md";
// import { TiDocumentAdd } from "react-icons/ti";
// import { TiDocumentDelete } from "react-icons/ti";
// import { IoClose } from "react-icons/io5";
// import Select from "react-select";
// import { Button, Table, Input, Space, Popconfirm, Tooltip } from "antd";
// import { SearchOutlined, InfoCircleOutlined } from "@ant-design/icons";

// const AdminAgencyDocuments = () => {
//   const [documents, setDocuments] = useState([]);
//   const [formData, setFormData] = useState({
//     agency_document_id: "",
//     buying_price: "",
//     storage_charges: "",
//     a2b_charges: "",
//     dhl_charges: "",
//     inland_transportation: "",
//     repairing_charges: "",
//     sale_price: "",
//     cubic_meters: "",
//   });
//   const [editingDocId, setEditingDocId] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [agencyDocuments, setAgencyDocuments] = useState([]);

//   const customStyles = {
//     control: (base) => ({
//       ...base,
//       borderRadius: '500px',
//       border: '1px solid #ccc',
//       padding: '2px 4px',
//       backgroundColor: 'transparent',
//     }),
//     option: (base, { isFocused }) => ({
//       ...base,
//       backgroundColor: isFocused ? '#f1f1f1' : 'white',
//       color: 'black',
//       borderRadius: '100px'
//     }),
//   };

//   useEffect(() => {
//     fetchDocuments();
//     fetchAgencyDocuments();
//   }, []);

//   const fetchDocuments = async () => {
//     try {
//       const response = await getAdminAgencyDocuments();
//       setDocuments(response.data);
//     } catch (error) {
//       console.error("Failed to fetch admin documents:", error);
//     }
//   };

//   const fetchAgencyDocuments = async () => {
//     try {
//       const response = await getAgencyDocuments();
//       setAgencyDocuments(response.data.map(doc => ({
//         value: doc.id,
//         label: `${doc.vehicle_name} - ${doc.chassis}`
//       })));
//     } catch (error) {
//       console.error("Failed to fetch agency documents:", error);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleSelectChange = (selectedOption) => {
//     setFormData({
//       ...formData,
//       agency_document_id: selectedOption ? selectedOption.value : ""
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingDocId) {
//         await updateAdminAgencyDocument(editingDocId, formData);
//       } else {
//         await createAdminAgencyDocument(formData);
//       }
//       fetchDocuments();
//       setShowForm(false);
//       resetForm();
//     } catch (error) {
//       console.error("Failed to save admin document:", error);
//     }
//   };

//   const handleDelete = async (docId) => {
//     if (window.confirm("Are you sure you want to delete this admin document?")) {
//       try {
//         await deleteAdminAgencyDocument(docId);
//         fetchDocuments();
//       } catch (error) {
//         console.error("Failed to delete admin document:", error);
//       }
//     }
//   };

//   const resetForm = () => {
//     setFormData({
//       agency_document_id: "",
//       buying_price: "",
//       storage_charges: "",
//       a2b_charges: "",
//       dhl_charges: "",
//       inland_transportation: "",
//       repairing_charges: "",
//       sale_price: "",
//       cubic_meters: "",
//     });
//     setEditingDocId(null);
//   };

//   const handleEdit = (doc) => {
//     setFormData({
//       agency_document_id: doc.agency_document_id,
//       buying_price: doc.buying_price,
//       storage_charges: doc.storage_charges || "",
//       a2b_charges: doc.a2b_charges || "",
//       dhl_charges: doc.dhl_charges || "",
//       inland_transportation: doc.inland_transportation || "",
//       repairing_charges: doc.repairing_charges || "",
//       sale_price: doc.sale_price,
//       cubic_meters: doc.cubic_meters,
//     });
//     setEditingDocId(doc.id);
//     setShowForm(true);
//   };

//   const getColumnSearchProps = (dataIndex) => ({
//     filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
//       <div style={{ padding: 8 }}>
//         <Input
//           placeholder={`Search ${dataIndex}`}
//           value={selectedKeys[0]}
//           onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
//           onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
//           style={{ marginBottom: 8, display: "block" }}
//         />
//         <Space>
//           <Button
//             type="primary"
//             onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
//             icon={<SearchOutlined />}
//             size="small"
//             style={{ width: 90 }}
//           >
//             Search
//           </Button>
//           <Button
//             onClick={() => handleReset(clearFilters)}
//             size="small"
//             style={{ width: 90 }}
//           >
//             Reset
//           </Button>
//         </Space>
//       </div>
//     ),
//     filterIcon: (filtered) => (
//       <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />
//     ),
//     onFilter: (value, record) =>
//       record[dataIndex]
//         ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase())
//         : "",
//     onFilterDropdownVisibleChange: (visible) => {
//       if (visible) {
//         setTimeout(() => document.getElementById("searchInput").select(), 100);
//       }
//     },
//   });

//   const handleSearch = (selectedKeys, confirm, dataIndex) => {
//     confirm();
//     // Implement search functionality
//   };

//   const handleReset = (clearFilters) => {
//     clearFilters();
//     // Reset search
//   };

//   const columns = [
//     {
//       title: "ID",
//       dataIndex: "id",
//       key: "id",
//       sorter: (a, b) => a.id - b.id,
//     },
//     {
//       title: "Vehicle Name",
//       dataIndex: "vehicle_name",
//       key: "vehicle_name",
//       ...getColumnSearchProps("vehicle_name"),
//     },
//     {
//       title: "Chassis",
//       dataIndex: "chassis",
//       key: "chassis",
//       ...getColumnSearchProps("chassis"),
//     },
//     {
//       title: "Buying Price",
//       dataIndex: "buying_price",
//       key: "buying_price",
//       sorter: (a, b) => a.buying_price - b.buying_price,
//     },
//     {
//       title: "Auction Charges",
//       dataIndex: "auction_charges",
//       key: "auction_charges",
//       sorter: (a, b) => a.auction_charges - b.auction_charges,
//     },
//     {
//       title: "Storage Charges",
//       dataIndex: "storage_charges",
//       key: "storage_charges",
//       sorter: (a, b) => a.storage_charges - b.storage_charges,
//     },
//     {
//       title: "A2B Charges",
//       dataIndex: "a2b_charges",
//       key: "a2b_charges",
//       sorter: (a, b) => a.a2b_charges - b.a2b_charges,
//     },
//     {
//       title: "DHL Charges",
//       dataIndex: "dhl_charges",
//       key: "dhl_charges",
//       sorter: (a, b) => a.dhl_charges - b.dhl_charges,
//     },
//     {
//       title: "Inland Transportation",
//       dataIndex: "inland_transportation",
//       key: "inland_transportation",
//       sorter: (a, b) => a.inland_transportation - b.inland_transportation,
//     },
//     {
//       title: "Repairing Charges",
//       dataIndex: "repairing_charges",
//       key: "repairing_charges",
//       sorter: (a, b) => a.repairing_charges - b.repairing_charges,
//     },
//     {
//       title: "Freight Charges",
//       dataIndex: "freight_charges",
//       key: "freight_charges",
//       sorter: (a, b) => a.freight_charges - b.freight_charges,
//     },
//     {
//       title: "Service Charge",
//       dataIndex: "service_charge_amount",
//       key: "service_charge_amount",
//       sorter: (a, b) => a.service_charge_amount - b.service_charge_amount,
//     },
//     {
//       title: "Sale Price",
//       dataIndex: "sale_price",
//       key: "sale_price",
//       sorter: (a, b) => a.sale_price - b.sale_price,
//     },
//     {
//       title: "Total Cost",
//       dataIndex: "total_cost",
//       key: "total_cost",
//       sorter: (a, b) => a.total_cost - b.total_cost,
//       render: (text, record) => (
//         <Tooltip title="Sum of all charges">
//           <span>{text} <InfoCircleOutlined /></span>
//         </Tooltip>
//       ),
//     },
//     {
//       title: "Profit/Loss",
//       dataIndex: "profit_loss",
//       key: "profit_loss",
//       sorter: (a, b) => a.profit_loss - b.profit_loss,
//       render: (text, record) => (
//         <Tooltip title="Sale Price - Total Cost">
//           <span>{text} <InfoCircleOutlined /></span>
//         </Tooltip>
//       ),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (_, record) => (
//         <Space>
//           <Button onClick={() => handleEdit(record)}>Edit</Button>
//           <Popconfirm
//             title="Are you sure to delete?"
//             onConfirm={() => handleDelete(record.id)}
//           >
//             <Button danger>Delete</Button>
//           </Popconfirm>
//         </Space>
//       ),
//     },
//   ];

//   return (
//     <div className="p-10 w-full parkin">
//       <div className="flex justify-between items-start">
//         <h1 className="text-3xl font-bold mb-4">Admin Agency Documents</h1>
//         <button
//           className={`${showForm ? "bg-red-600 px-1 py-1" : "bg-slate-900 px-4 py-2"
//             } text-white rounded-full mb-4 text-sm`}
//           onClick={() => setShowForm(!showForm)}
//         >
//           {showForm ?
//             <p onClick={resetForm}><IoClose size={20} /></p> : <div className="flex items-center gap-3">Add Admin Document <span><TiDocumentAdd size={20} /></span></div>}
//         </button>
//       </div>
//       {showForm && (
//         <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-4 mt-5">
//           <div className="w-full text-sm">
//             <label htmlFor="agency_document_id" className="block font-medium mb-1">
//               Agency Document
//             </label>
//             <Select
//               styles={customStyles}
//               name="agency_document_id"
//               value={agencyDocuments.find(option => option.value === formData.agency_document_id)}
//               onChange={handleSelectChange}
//               options={agencyDocuments}
//               isClearable
//               placeholder="Select Agency Document"
//               className="outline-none border bg-transparent w-full rounded-full"
//             />
//           </div>
//           {Object.keys(formData).map((key) =>
//             key !== "agency_document_id" ? (
//               <div className="w-full text-sm" key={key}>
//                 <label htmlFor={key} className="block font-medium mb-1">
//                   {key.replace("_", " ").toUpperCase()}
//                 </label>
//                 <input
//                   type="number"
//                   step="0.01"
//                   name={key}
//                   value={formData[key]}
//                   onChange={handleInputChange}
//                   placeholder={key.replace("_", " ").toUpperCase()}
//                   className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
//                 />
//               </div>
//             ) : null
//           )}
//           <div className="w-full flex items-center justify-center">
//             <button type="submit" className="w-max bg-slate-900 hover:bg-slate-800 transition-all duration-300 text-white px-4 py-2 rounded-full mt-4 ">
//               Save Admin Document
//             </button>
//           </div>
//         </form>
//       )}
//       {!showForm && (
//         <div className="overflow-x-auto mt-6 text-left">
//           <Table
//             columns={columns}
//             dataSource={documents}
//             rowKey="id"
//             className="mt-4"
//             pagination={{ pageSize: 10 }}
//             scroll={{ x: true }}
//           />
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminAgencyDocuments;


import React, { useEffect, useState } from "react";
import {
  getAdminAgencyDocuments,
  createAdminAgencyDocument,
  updateAdminAgencyDocument,
  deleteAdminAgencyDocument,
  getAgencyDocuments,
  getAgencyDocument,
} from "../UserManagement/api";
import { MdEditDocument } from "react-icons/md";
import { TiDocumentAdd } from "react-icons/ti";
import { TiDocumentDelete } from "react-icons/ti";
import { IoClose } from "react-icons/io5";
import Select from "react-select";
import { Button, Table, Input, Space, Popconfirm, Tooltip, message } from "antd";
import { SearchOutlined, InfoCircleOutlined } from "@ant-design/icons";

const AdminAgencyDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [formData, setFormData] = useState({
    agency_document_id: "",
    buying_price: "",
    storage_charges: "",
    a2b_charges: "",
    dhl_charges: "",
    inland_transportation: "",
    repairing_charges: "",
    sale_price: "",
    cubic_meters: "",
    auction_charges: "",
    freight_charges: "",
    service_charge_amount: "",
  });
  const [editingDocId, setEditingDocId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [agencyDocuments, setAgencyDocuments] = useState([]);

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

  useEffect(() => {
    fetchDocuments();
    fetchAgencyDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await getAdminAgencyDocuments();
      setDocuments(response.data);
    } catch (error) {
      console.error("Failed to fetch admin documents:", error);
      message.error("Failed to fetch admin documents");
    }
  };

  const fetchAgencyDocuments = async () => {
    try {
      const response = await getAgencyDocuments();
      setAgencyDocuments(response.data.map(doc => ({
        value: doc.id,
        label: `${doc.vehicle_name} - ${doc.chassis}`
      })));
    } catch (error) {
      console.error("Failed to fetch agency documents:", error);
      message.error("Failed to fetch agency documents");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSelectChange = async (selectedOption) => {
    if (selectedOption) {
      try {
        const response = await getAgencyDocument(selectedOption.value);
        const agencyDoc = response.data;
        setFormData({
          original_document: agencyDoc.id,
          buying_price: agencyDoc.buying_price,
          storage_charges: agencyDoc.storage_charges || "",
          a2b_charges: agencyDoc.a2b_charges || "",
          dhl_charges: agencyDoc.dhl_charges || "",
          inland_transportation: agencyDoc.inland_transportation || "",
          repairing_charges: agencyDoc.repairing_charges || "",
          sale_price: agencyDoc.sale_price,
          cubic_meters: agencyDoc.cubic_meters,
          auction_charges: agencyDoc.auction_charges,
          freight_charges: agencyDoc.freight_charges,
          service_charge_amount: agencyDoc.service_charge_amount,
        });
      } catch (error) {
        console.error("Failed to fetch agency document details:", error);
        message.error("Failed to fetch agency document details");
      }
    } else {
      resetForm();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingDocId) {
        await updateAdminAgencyDocument(editingDocId, formData);
        message.success("Admin document updated successfully");
      } else {
        console.log(formData);
        await createAdminAgencyDocument(formData);
        message.success("Admin document created successfully");
      }
      fetchDocuments();
      setShowForm(false);
      resetForm();
    } catch (error) {
      console.error("Failed to save admin document:", error);
      message.error("Failed to save admin document");
    }
  };

  const handleDelete = async (docId) => {
    try {
      await deleteAdminAgencyDocument(docId);
      fetchDocuments();
      message.success("Admin document deleted successfully");
    } catch (error) {
      console.error("Failed to delete admin document:", error);
      message.error("Failed to delete admin document");
    }
  };

  const resetForm = () => {
    setFormData({
      agency_document_id: "",
      buying_price: "",
      storage_charges: "",
      a2b_charges: "",
      dhl_charges: "",
      inland_transportation: "",
      repairing_charges: "",
      sale_price: "",
      cubic_meters: "",
      auction_charges: "",
      freight_charges: "",
      service_charge_amount: "",
      original_document : ""
    });
    setEditingDocId(null);
  };

  const handleEdit = (doc) => {
    setFormData({
      agency_document_id: doc.original_document,
      buying_price: doc.buying_price,
      storage_charges: doc.storage_charges || "",
      a2b_charges: doc.a2b_charges || "",
      dhl_charges: doc.dhl_charges || "",
      inland_transportation: doc.inland_transportation || "",
      repairing_charges: doc.repairing_charges || "",
      sale_price: doc.sale_price,
      cubic_meters: doc.cubic_meters,
      auction_charges: doc.auction_charges,
      freight_charges: doc.freight_charges,
      service_charge_amount: doc.service_charge_amount,
      original_document : doc.original_document
    });
    setEditingDocId(doc.id);
    setShowForm(true);
  };

  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
          style={{ marginBottom: 8, display: "block" }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90 }}
          >
            Search
          </Button>
          <Button
            onClick={() => handleReset(clearFilters)}
            size="small"
            style={{ width: 90 }}
          >
            Reset
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered) => (
      <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase())
        : "",
    onFilterDropdownVisibleChange: (visible) => {
      if (visible) {
        setTimeout(() => document.getElementById("searchInput").select(), 100);
      }
    },
  });

  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm();
    // Implement search functionality
  };

  const handleReset = (clearFilters) => {
    clearFilters();
    // Reset search
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      sorter: (a, b) => a.id - b.id,
    },
    {
      title: "Vehicle Name",
      dataIndex: "vehicle_name",
      key: "vehicle_name",
      ...getColumnSearchProps("vehicle_name"),
    },
    {
      title: "Chassis",
      dataIndex: "chassis",
      key: "chassis",
      ...getColumnSearchProps("chassis"),
    },
    {
      title: "Buying Price",
      dataIndex: "buying_price",
      key: "buying_price",
      sorter: (a, b) => a.buying_price - b.buying_price,
    },
    {
      title: "Auction Charges",
      dataIndex: "auction_charges",
      key: "auction_charges",
      sorter: (a, b) => a.auction_charges - b.auction_charges,
    },
    {
      title: "Storage Charges",
      dataIndex: "storage_charges",
      key: "storage_charges",
      sorter: (a, b) => a.storage_charges - b.storage_charges,
    },
    {
      title: "A2B Charges",
      dataIndex: "a2b_charges",
      key: "a2b_charges",
      sorter: (a, b) => a.a2b_charges - b.a2b_charges,
    },
    {
      title: "DHL Charges",
      dataIndex: "dhl_charges",
      key: "dhl_charges",
      sorter: (a, b) => a.dhl_charges - b.dhl_charges,
    },
    {
      title: "Inland Transportation",
      dataIndex: "inland_transportation",
      key: "inland_transportation",
      sorter: (a, b) => a.inland_transportation - b.inland_transportation,
    },
    {
      title: "Repairing Charges",
      dataIndex: "repairing_charges" ,
      key: "repairing_charges",
      sorter: (a, b) => a.repairing_charges - b.repairing_charges,
    },
    {
      title: "Freight Charges",
      dataIndex: "freight_charges",
      key: "freight_charges",
      sorter: (a, b) => a.freight_charges - b.freight_charges,
    },
    {
      title: "Service Charge",
      dataIndex: "service_charge_amount",
      key: "service_charge_amount",
      sorter: (a, b) => a.service_charge_amount - b.service_charge_amount,
    },
    {
      title: "Sale Price",
      dataIndex: "sale_price",
      key: "sale_price",
      sorter: (a, b) => a.sale_price - b.sale_price,
    },
    {
      title: "Total Cost",
      dataIndex: "total_cost",
      key: "total_cost",
      sorter: (a, b) => a.total_cost - b.total_cost,
      render: (text, record) => (
        <Tooltip title="Sum of all charges">
          <span>{text} <InfoCircleOutlined /></span>
        </Tooltip>
      ),
    },
    {
      title: "Profit/Loss",
      dataIndex: "profit_loss",
      key: "profit_loss",
      sorter: (a, b) => a.profit_loss - b.profit_loss,
      render: (text, record) => (
        <Tooltip title="Sale Price - Total Cost">
          <span>{text} <InfoCircleOutlined /></span>
        </Tooltip>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button onClick={() => handleEdit(record)}>Edit</Button>
          <Popconfirm
            title="Are you sure to delete?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-10 parkin ">
      <div className="flex justify-between items-start">
        <h1 className="text-3xl font-bold mb-4">Admin Agency Documents</h1>
        <button
          className={`${showForm ? "bg-red-600 px-1 py-1" : "bg-slate-900 px-4 py-2"
            } text-white rounded-full mb-4 text-sm`}
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ?
            <p onClick={resetForm}><IoClose size={20} /></p> : <div className="flex items-center gap-3">Add Admin Document <span><TiDocumentAdd size={20} /></span></div>}
        </button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-4 mt-5">
          <div className="w-full text-sm">
            <label htmlFor="agency_document_id" className="block font-medium mb-1">
              Agency Document
            </label>
            <Select
              styles={customStyles}
              name="agency_document_id"
              value={agencyDocuments.find(option => option.value === formData.agency_document_id)}
              onChange={handleSelectChange}
              options={agencyDocuments}
              isClearable
              placeholder="Select Agency Document"
              className="outline-none border bg-transparent w-full rounded-full"
            />
          </div>
          {Object.keys(formData).map((key) =>
            key !== "agency_document_id" &&  key !== "original_document"? (
              <div className="w-full text-sm" key={key}>
                <label htmlFor={key} className="block font-medium mb-1">
                  {key.replace("_", " ").toUpperCase()}
                </label>
                <input
                  type="number"
                  step="0.01"
                  name={key}
                  value={formData[key]}
                  onChange={handleInputChange}
                  placeholder={key.replace("_", " ").toUpperCase()}
                  className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
                  readOnly={["auction_charges", "freight_charges", "service_charge_amount"].includes(key)}
                />
              </div>
            ) : null
          )}
          <div className="w-full flex items-center justify-center">
            <button type="submit" className="w-max bg-slate-900 hover:bg-slate-800 transition-all duration-300 text-white px-4 py-2 rounded-full mt-4 ">
              {editingDocId ? "Update" : "Create"} Admin Document
            </button>
          </div>
        </form>
      )}
      {!showForm && (
        <div className="overflow-x-auto mt-6 text-left">
          <Table
            columns={columns}
            
            dataSource={documents}
            rowKey="id"
            className="mt-4 "
            pagination={{ pageSize: 10 }}
            scroll={{ x: true }}
          />
        </div>
      )}
    </div>
  );
};

export default AdminAgencyDocuments;

