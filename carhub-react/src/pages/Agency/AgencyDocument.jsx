// // // import React, { useEffect, useState } from "react";
// // // import {
// // //     getAgencyDocuments,
// // //     createAgencyDocument,
// // //     updateAgencyDocument,
// // //     deleteAgencyDocument,
// // //     getAgencies,
// // //     getAgents,
// // //     getAuctionHouses,
// // //     getBuyers,
// // // } from "../UserManagement/api"; // Import API functions
// // // import { MdEditDocument } from "react-icons/md";
// // // import { TiDocumentAdd } from "react-icons/ti";
// // // import { TiDocumentDelete } from "react-icons/ti";
// // // import { IoClose } from "react-icons/io5";
// // // import Select from "react-select";
// // // import { Button, Table, Input, Space, Popconfirm } from "antd";
// // // import { SearchOutlined } from "@ant-design/icons";

// // // const AgencyDocuments = () => {
// // //     const [documents, setDocuments] = useState([]);
// // //     const [formData, setFormData] = useState({
// // //         agency: "",
// // //         agent: "",
// // //         auction_house: "",
// // //         port: "",
// // //         vessel_status: "",
// // //         vessel_type: "",
// // //         vessel_number: "",
// // //         buyer: "",
// // //         chasis: '',
// // //         vehicle_name: "",
// // //         color: "",
// // //         model: "",
// // //         year: "",
// // //         mileage: "",
// // //         engine: "",
// // //         buying_price: "",
// // //         storage_charges: "",
// // //         dhl_charges: "",
// // //         repairing_charges: "",
// // //         inland_transportation: "",
// // //         sale_price: "",
// // //         cubic_meters: "",
// // //         etd: "",
// // //         eta: "",
// // //         ec: null,
// // //         as_doc: null,
// // //         bl: null,
// // //         psi: null,
// // //         dhl: null,
// // //         ky: null,
// // //         co: null,
// // //         pc: null,
// // //     });
// // //     const [editingDocId, setEditingDocId] = useState(null);
// // //     const [showForm, setShowForm] = useState(false);
// // //     const [agencies, setAgencies] = useState([]);
// // //     const [agents, setAgents] = useState([]);
// // //     const [auctionHouses, setAuctionHouses] = useState([]);
// // //     const [buyers, setBuyers] = useState([]);
// // //     const customStyles = {
// // //         control: (base) => ({
// // //             ...base,
// // //             borderRadius: '500px',
// // //             border: '1px solid #ccc',
// // //             padding: '2px 4px',
// // //             backgroundColor: 'transparent',
// // //         }),
// // //         option: (base, { isFocused }) => ({
// // //             ...base,
// // //             backgroundColor: isFocused ? '#f1f1f1' : 'white',
// // //             color: 'black',
// // //             borderRadius: '100px'
// // //         }),
// // //     };
// // //     useEffect(() => {
// // //         fetchDocuments();
// // //         fetchDropdownData();

// // //     }, []);

// // //     const fetchDocuments = async () => {
// // //         try {
// // //             const response = await getAgencyDocuments();
// // //             setDocuments(response.data);
// // //         } catch (error) {
// // //             console.error("Failed to fetch documents:", error);
// // //         }
// // //     };

// // //     const fetchDropdownData = async () => {
// // //         try {
// // //             const agenciesResponse = await getAgencies();
// // //             const agentsResponse = await getAgents();
// // //             const auctionHousesResponse = await getAuctionHouses();
// // //             const buyersResponse = await getBuyers();
// // //             setAgencies(agenciesResponse.data.map(agency => ({
// // //                 value: agency.id,
// // //                 label: agency.username
// // //             })));
// // //             setAgents(agentsResponse.data.map(agent => ({
// // //                 value: agent.id,
// // //                 label: agent.username
// // //             })));
// // //             setAuctionHouses(auctionHousesResponse.data.map(auction_house => ({
// // //                 value: auction_house.id,
// // //                 label: auction_house.name
// // //             })));
// // //             setBuyers(buyersResponse.data.map(buyer => ({
// // //                 value: buyer.id,
// // //                 label: buyer.name
// // //             })));
// // //         } catch (error) {
// // //             console.error("Failed to fetch dropdown data:", error);
// // //         }
// // //     };

// // //     const handleInputChange = (e) => {
// // //         const { name, value, type, files } = e.target;
// // //         setFormData({
// // //             ...formData,
// // //             [name]: type === "file" ? files[0] : value,
// // //         });
// // //     };
// // //     const handleSelectChange = (selectedOption, actionMeta) => {
// // //         const { name } = actionMeta;
// // //         setFormData({
// // //             ...formData,
// // //             [name]: selectedOption ? selectedOption.value : ""
// // //         });
// // //     };

// // //     const handleSubmit = async (e) => {
// // //         e.preventDefault();
// // //         const data = {
// // //             agency: formData.agency,
// // //             agent: formData.agent,
// // //             ...formData,
// // //         };
// // //         try {
// // //             if (editingDocId) {
// // //                 await updateAgencyDocument(editingDocId, data);
// // //             } else {
// // //                 console.log(data)
// // //                 await createAgencyDocument(data);
// // //             }
// // //             fetchDocuments();
// // //             setShowForm(false);
// // //             resetForm();
// // //         } catch (error) {
// // //             console.error("Failed to save document:", error);
// // //         }
// // //     };

// // //     const handleDelete = async (docId) => {
// // //         if (window.confirm("Are you sure you want to delete this document?")) {
// // //             try {
// // //                 await deleteAgencyDocument(docId);
// // //                 fetchDocuments();
// // //             } catch (error) {
// // //                 console.error("Failed to delete document:", error);
// // //             }
// // //         }
// // //     };

// // //     const resetForm = () => {
// // //         setFormData({
// // //             agency: "",
// // //             agent: "",
// // //             auction_house: "",
// // //             port: "",
// // //             vessel_status: "",
// // //             vessel_type: "",
// // //             vessel_number: "",
// // //             buyer: "",
// // //             chassis: "",
// // //             vehicle_name: "",
// // //             color: "",
// // //             model: "",
// // //             year: "",
// // //             mileage: "",
// // //             buying_price: "",
// // //             storage_charges: "",
// // //             a2b_charges: "",
// // //             dhl_charges: "",
// // //             repairing_charges: "",
// // //             inland_transportation: "",
// // //             sale_price: "",
// // //             cubic_meters: "",
// // //             etd: "",
// // //             eta: "",
// // //             ec: null,
// // //             as_doc: null,
// // //             bl: null,
// // //             psi: null,
// // //             dhl: null,
// // //             ky: null,
// // //             co: null,
// // //             pc: null,
// // //         });
// // //         setEditingDocId(null);
// // //     };

// // //     const handleEdit = (doc) => {
// // //         const editableFields = {
// // //             agency: doc.agency || "",
// // //             agent: doc.agent || "",
// // //             auction_house: doc.auction_house || "",
// // //             buyer: doc.buyer || "",
// // //             port: doc.port || "",
// // //             vessel: doc.vessel || "",
// // //             chassis: doc.chassis || "",
// // //             vehicle_name: doc.vehicle_name || "",
// // //             color: doc.color || "",
// // //             model: doc.model || "",
// // //             year: doc.year || "",
// // //             mileage: doc.mileage || "",
// // //             buying_price: doc.buying_price || "",
// // //             storage_charges: doc.storage_charges || "",
// // //             a2b_charges: doc.a2b_charges || "",
// // //             inland_transportation: doc.inland_transportation || "",
// // //             sale_price: doc.sale_price || "",
// // //             cubic_meters: doc.cubic_meters || "",
// // //             etd: doc.etd || "",
// // //             eta: doc.eta || "",
// // //             ec: null,
// // //             as_doc: null,
// // //             bl: null,
// // //             psi: null,
// // //             dhl: null,
// // //             ky: null,
// // //             co: null,
// // //             pc: null,
// // //         };

// // //         setFormData({
// // //             ...editableFields,
// // //             agency: doc.agency,
// // //             agent: doc.agent,
// // //             auction_house: doc.auction_house,
// // //             buyer: doc.buyer,
// // //         });

// // //         setEditingDocId(doc.id);
// // //         setShowForm(true);
// // //     };
// // //     const getColumnSearchProps = (dataIndex) => ({
// // //         filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
// // //             <div style={{ padding: 8 }}>
// // //                 <Input
// // //                     placeholder={`Search ${dataIndex}`}
// // //                     value={selectedKeys[0]}
// // //                     onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
// // //                     onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
// // //                     style={{ marginBottom: 8, display: "block" }}
// // //                 />
// // //                 <Space>
// // //                     <Button
// // //                         type="primary"
// // //                         onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
// // //                         icon={<SearchOutlined />}
// // //                         size="small"
// // //                         style={{ width: 90 }}
// // //                     >
// // //                         Search
// // //                     </Button>
// // //                     <Button
// // //                         onClick={() => handleReset(clearFilters)}
// // //                         size="small"
// // //                         style={{ width: 90 }}
// // //                     >
// // //                         Reset
// // //                     </Button>
// // //                 </Space>
// // //             </div>
// // //         ),
// // //         filterIcon: (filtered) => (
// // //             <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />
// // //         ),
// // //         onFilter: (value, record) =>
// // //             record[dataIndex]
// // //                 ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase())
// // //                 : "",
// // //         onFilterDropdownVisibleChange: (visible) => {
// // //             if (visible) {
// // //                 setTimeout(() => document.getElementById("searchInput").select(), 100);
// // //             }
// // //         },
// // //     });

// // //     const handleSearch = (selectedKeys, confirm, dataIndex) => {
// // //         confirm();
// // //         setSearchText(selectedKeys[0]);
// // //         setSearchedColumn(dataIndex);
// // //     };

// // //     const handleReset = (clearFilters) => {
// // //         clearFilters();
// // //         setSearchText("");
// // //     };

// // //     // Table Columns
// // //     const columns = [
// // //         {
// // //             title: "ID",
// // //             dataIndex: "id",
// // //             key: "id",
// // //             sorter: (a, b) => a.id - b.id,
// // //         },
// // //         {
// // //             title: "Agency",
// // //             dataIndex: "agency_name",
// // //             key: "agency_name",
// // //             ...getColumnSearchProps("agency_name"),
// // //         },
// // //         {
// // //             title: "Agent",
// // //             dataIndex: "agent_name",
// // //             key: "agent_name",
// // //             ...getColumnSearchProps("agent_name"),
// // //         },
// // //         {
// // //             title: "Buyer",
// // //             dataIndex: "buyer_name",
// // //             key: "buyer_name",
// // //             ...getColumnSearchProps("buyer_name"),
// // //         },
// // //         {
// // //             title: "Auction House",
// // //             dataIndex: "auction_house_name",
// // //             key: "auction_house_name",
// // //             ...getColumnSearchProps("auction_house_name"),
// // //         },
// // //         {
// // //             title: "Chassis",
// // //             dataIndex: "chassis",
// // //             key: "chassis",
// // //             ...getColumnSearchProps("chassis"),

// // //         },
// // //         {
// // //             title: "Vehicle Name",
// // //             dataIndex: "vehicle_name",
// // //             key: "vehicle_name",
// // //         },
// // //         {
// // //             title: "Buying Price",
// // //             dataIndex: "buying_price",
// // //             key: "buying_price",
// // //             sorter: (a, b) => a.buying_price - b.buying_price,
// // //         },
// // //         {
// // //             title: "Sale Price",
// // //             dataIndex: "sale_price",
// // //             key: "sale_price",
// // //             sorter: (a, b) => a.sale_price - b.sale_price,
// // //         },
// // //         {
// // //             title: "Profit/Loss",
// // //             dataIndex: "profit_loss",
// // //             key: "profit_loss",
// // //             sorter: (a, b) => a.profit_loss - b.profit_loss,
// // //         },
// // //         {
// // //             title: "Actions",
// // //             key: "actions",
// // //             render: (_, record) => (
// // //                 <Space>
// // //                     <Button onClick={() => handleEdit(record)}>Edit</Button>
// // //                     <Popconfirm
// // //                         title="Are you sure to delete?"
// // //                         onConfirm={() => handleDelete(record.id)}
// // //                     >
// // //                         <Button danger>Delete</Button>
// // //                     </Popconfirm>
// // //                 </Space>
// // //             ),
// // //         },
// // //     ];
// // //     return (
// // //         <div className="p-10 w-full parkin">
// // //             <div className="flex justify-between items-start">
// // //                 <h1 className="text-3xl font-bold mb-4">Agency Documents</h1>
// // //                 <button
// // //                     className={`${showForm ? "bg-red-600 px-1 py-1" : "bg-slate-900 px-4 py-2"
// // //                         } text-white rounded-full mb-4 text-sm`}
// // //                     onClick={() => setShowForm(!showForm)}
// // //                 >
// // //                     {showForm ?
// // //                         <p onClick={resetForm}><IoClose size={20} /></p> : <div className="flex items-center gap-3">Add Document <span><TiDocumentAdd size={20} /></span></div>}
// // //                 </button>
// // //             </div>
// // //             {showForm && (
// // //                 <>
// // //                     <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-4 mt-5">
// // //                         {/* Dropdowns for related fields */}
// // //                         <div className="w-full text-sm">
// // //                             <label htmlFor="agency" className="block font-medium mb-1">
// // //                                 Agency
// // //                             </label>
// // //                             <Select
// // //                                 styles={customStyles}
// // //                                 name="agency"
// // //                                 value={agencies.find(option => option.value === formData.agency)}
// // //                                 onChange={handleSelectChange}
// // //                                 options={agencies}
// // //                                 isClearable
// // //                                 placeholder="Select Agency"
// // //                                 className="outline-none border bg-transparent w-full rounded-full"
// // //                             />
// // //                         </div>

// // //                         <div className="w-full text-sm">
// // //                             <label htmlFor="agent" className="block font-medium mb-1">
// // //                                 Agent
// // //                             </label>
// // //                             <Select
// // //                                 styles={customStyles}
// // //                                 name="agent"
// // //                                 value={agents.find(option => option.value === formData.agent)}
// // //                                 onChange={handleSelectChange}
// // //                                 options={agents}
// // //                                 isClearable
// // //                                 placeholder="Select Agent"
// // //                                 className="outline-none border bg-transparent w-full rounded-full"
// // //                             />
// // //                         </div>

// // //                         <div className="w-full rounded-full text-sm">
// // //                             <label htmlFor="auction_house" className="block font-medium mb-1">
// // //                                 Auction House
// // //                             </label>
// // //                             <Select
// // //                                 styles={customStyles}
// // //                                 name="auction_house"
// // //                                 value={auctionHouses.find(option => option.value === formData.auction_house)}
// // //                                 onChange={handleSelectChange}
// // //                                 options={auctionHouses}
// // //                                 isClearable
// // //                                 placeholder="Select Auction House"
// // //                                 className="outline-none border-none bg-transparent w-full rounded-full"
// // //                             />
// // //                         </div>

// // //                         <div className="w-full text-sm">
// // //                             <label htmlFor="buyer" className="block font-medium mb-1">
// // //                                 Buyer
// // //                             </label>
// // //                             <Select
// // //                                 styles={customStyles}
// // //                                 name="buyer"
// // //                                 value={buyers.find(option => option.value === formData.buyer)}
// // //                                 onChange={handleSelectChange}
// // //                                 options={buyers}
// // //                                 isClearable
// // //                                 placeholder="Select Buyer"
// // //                                 className="outline-none border bg-transparent w-full rounded-full"
// // //                             />
// // //                         </div>

// // //                         {/* Other fields */}
// // //                         {Object.keys(formData).map((key) =>
// // //                             ["agency", "agent", "auction_house", "buyer"].includes(key) ? null : (
// // //                                 <div className="w-full text-sm" key={key}>
// // //                                     <label htmlFor={key} className="block  font-medium mb-1">
// // //                                         {key.replace("_", " ").toUpperCase()}
// // //                                     </label>
// // //                                     {["ec", "as_doc", "bl", "psi", "dhl", "ky", "co", "pc"].includes(key) ? (
// // //                                         <input
// // //                                             type="file"
// // //                                             name={key}
// // //                                             onChange={handleInputChange}
// // //                                             accept=".pdf,.jpg,.png"
// // //                                             className="outline-none border bg-transparent px-3 py-2 rounded-full w-full type-file"
// // //                                         />
// // //                                     ) : ["etd", "eta"].includes(key) ? (
// // //                                         <input
// // //                                             type="date"
// // //                                             name={key}
// // //                                             value={formData[key]}
// // //                                             onChange={handleInputChange}
// // //                                             className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
// // //                                         />
// // //                                     ) : ["buying_price", "storage_charges", "a2b_charges", "inland_transportation", "sale_price", "cubic_meters", "mileage", "year"].includes(key) ? (
// // //                                         <input
// // //                                             type="number"
// // //                                             step={1}
// // //                                             min={0}
// // //                                             name={key}
// // //                                             value={formData[key]}
// // //                                             onChange={handleInputChange}
// // //                                             placeholder={key.replace("_", " ").toUpperCase()}
// // //                                             className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
// // //                                         />
// // //                                     ) : (
// // //                                         <input
// // //                                             type="text"
// // //                                             name={key}
// // //                                             value={formData[key]}
// // //                                             onChange={handleInputChange}
// // //                                             placeholder={key.replace("_", " ").toUpperCase()}
// // //                                             className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
// // //                                         />
// // //                                     )}
// // //                                 </div>

// // //                             )
// // //                         )}

// // //                         <div className="w-full flex items-center justify-center">
// // //                             <button type="submit" className="w-max bg-slate-900 hover:bg-slate-800 transition-all duration-300 text-white px-4 py-2 rounded-full mt-4 ">
// // //                                 Save Document
// // //                             </button>
// // //                         </div>
// // //                     </form>
// // //                 </>
// // //             )}
// // //             {!showForm && (
// // //                 <div className="overflow-x-auto mt-6 text-left">
// // //                     <Table
// // //                         columns={columns}
// // //                         dataSource={documents}
// // //                         rowKey="id"
// // //                         className="mt-4"
// // //                         pagination={{ pageSize: 10 }}
// // //                     />
// // //                 </div>

// // //             )}
// // //         </div>
// // //     );
// // // }

// // // export default AgencyDocuments;


// // import React, { useEffect, useState } from "react";
// // import {
// //     getAgencyDocuments,
// //     createAgencyDocument,
// //     updateAgencyDocument,
// //     deleteAgencyDocument,
// //     getAgencies,
// //     getAgents,
// //     getAuctionHouses,
// //     getBuyers,
// // } from "../UserManagement/api"; // Import API functions
// // import { MdEditDocument } from "react-icons/md";
// // import { TiDocumentAdd } from "react-icons/ti";
// // import { TiDocumentDelete } from "react-icons/ti";
// // import { IoClose } from "react-icons/io5";
// // import Select from "react-select";
// // import { Button, Table, Input, Space, Popconfirm } from "antd";
// // import { SearchOutlined } from "@ant-design/icons";

// // const AgencyDocuments = () => {
// //     const [documents, setDocuments] = useState([]);
// //     const [formData, setFormData] = useState({
// //         agency: "",
// //         agent: "",
// //         auction_house: "",
// //         port: "",
// //         vessel_status: "",
// //         vessel_type: "",
// //         vessel_number: "",
// //         buyer: "",
// //         chasis: '',
// //         vehicle_name: "",
// //         color: "",
// //         model: "",
// //         year: "",
// //         mileage: "",
// //         engine: "",
// //         buying_price: "",
// //         storage_charges: "",
// //         dhl_charges: "",
// //         repairing_charges: "",
// //         inland_transportation: "",
// //         sale_price: "",
// //         cubic_meters: "",
// //         etd: "",
// //         eta: "",
// //         ec: null,
// //         as_doc: null,
// //         bl: null,
// //         psi: null,
// //         dhl: null,
// //         ky: null,
// //         co: null,
// //         pc: null,
// //     });
// //     const [editingDocId, setEditingDocId] = useState(null);
// //     const [showForm, setShowForm] = useState(false);
// //     const [agencies, setAgencies] = useState([]);
// //     const [agents, setAgents] = useState([]);
// //     const [auctionHouses, setAuctionHouses] = useState([]);
// //     const [buyers, setBuyers] = useState([]);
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
// //     useEffect(() => {
// //         fetchDocuments();
// //         fetchDropdownData();

// //     }, []);

// //     const fetchDocuments = async () => {
// //         try {
// //             const response = await getAgencyDocuments();
// //             setDocuments(response.data);
// //         } catch (error) {
// //             console.error("Failed to fetch documents:", error);
// //         }
// //     };

// //     const fetchDropdownData = async () => {
// //         try {
// //             const agenciesResponse = await getAgencies();
// //             const agentsResponse = await getAgents();
// //             const auctionHousesResponse = await getAuctionHouses();
// //             const buyersResponse = await getBuyers();
// //             setAgencies(agenciesResponse.data.map(agency => ({
// //                 value: agency.id,
// //                 label: agency.username
// //             })));
// //             setAgents(agentsResponse.data.map(agent => ({
// //                 value: agent.id,
// //                 label: agent.username
// //             })));
// //             setAuctionHouses(auctionHousesResponse.data.map(auction_house => ({
// //                 value: auction_house.id,
// //                 label: auction_house.name
// //             })));
// //             setBuyers(buyersResponse.data.map(buyer => ({
// //                 value: buyer.id,
// //                 label: buyer.name
// //             })));
// //         } catch (error) {
// //             console.error("Failed to fetch dropdown data:", error);
// //         }
// //     };

// //     const handleInputChange = (e) => {
// //         const { name, value, type, files } = e.target;
// //         setFormData({
// //             ...formData,
// //             [name]: type === "file" ? files[0] : value,
// //         });
// //     };
// //     const handleSelectChange = (selectedOption, actionMeta) => {
// //         const { name } = actionMeta;
// //         setFormData({
// //             ...formData,
// //             [name]: selectedOption ? selectedOption.value : ""
// //         });
// //     };

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         const data = {
// //             agency: formData.agency,
// //             agent: formData.agent,
// //             ...formData,
// //         };
// //         try {
// //             if (editingDocId) {
// //                 await updateAgencyDocument(editingDocId, data);
// //             } else {
// //                 console.log(data)
// //                 await createAgencyDocument(data);
// //             }
// //             fetchDocuments();
// //             setShowForm(false);
// //             resetForm();
// //         } catch (error) {
// //             console.error("Failed to save document:", error);
// //         }
// //     };

// //     const handleDelete = async (docId) => {
// //         if (window.confirm("Are you sure you want to delete this document?")) {
// //             try {
// //                 await deleteAgencyDocument(docId);
// //                 fetchDocuments();
// //             } catch (error) {
// //                 console.error("Failed to delete document:", error);
// //             }
// //         }
// //     };

// //     const resetForm = () => {
// //         setFormData({
// //             agency: "",
// //             agent: "",
// //             auction_house: "",
// //             port: "",
// //             vessel_status: "",
// //             vessel_type: "",
// //             vessel_number: "",
// //             buyer: "",
// //             chassis: "",
// //             vehicle_name: "",
// //             color: "",
// //             model: "",
// //             year: "",
// //             mileage: "",
// //             buying_price: "",
// //             storage_charges: "",
// //             a2b_charges: "",
// //             dhl_charges: "",
// //             repairing_charges: "",
// //             inland_transportation: "",
// //             sale_price: "",
// //             cubic_meters: "",
// //             etd: "",
// //             eta: "",
// //             ec: null,
// //             as_doc: null,
// //             bl: null,
// //             psi: null,
// //             dhl: null,
// //             ky: null,
// //             co: null,
// //             pc: null,
// //         });
// //         setEditingDocId(null);
// //     };

// //     const handleEdit = (doc) => {
// //         const editableFields = {
// //             agency: doc.agency || "",
// //             agent: doc.agent || "",
// //             auction_house: doc.auction_house || "",
// //             buyer: doc.buyer || "",
// //             port: doc.port || "",
// //             vessel_status: doc.vessel_status || "",
// //             vessel_type: doc.vessel_status ==='APPLIED' ? doc.vessel_type : "" || "",
// //             vessel_number: doc.vessel_status ==='APPLIED' ? doc.vessel_number : "" || "",
// //             chassis: doc.chassis || "",
// //             vehicle_name: doc.vehicle_name || "",
// //             color: doc.color || "",
// //             model: doc.model || "",
// //             year: doc.year || "",
// //             mileage: doc.mileage || "",
// //             buying_price: doc.buying_price || "",
// //             storage_charges: doc.storage_charges || "",
// //             repairing_charges: doc.repairing_charges || "",
// //             dhl_charges: doc.dhl_charges || "",
// //             a2b_charges: doc.a2b_charges || "",
// //             inland_transportation: doc.inland_transportation || "",
// //             sale_price: doc.sale_price || "",
// //             cubic_meters: doc.cubic_meters || "",
// //             etd: doc.etd || "",
// //             eta: doc.eta || "",
// //             ec: null,
// //             as_doc: null,
// //             bl: null,
// //             psi: null,
// //             dhl: null,
// //             ky: null,
// //             co: null,
// //             pc: null,
// //         };

// //         setFormData({
// //             ...editableFields,
// //             agency: doc.agency,
// //             agent: doc.agent,
// //             auction_house: doc.auction_house,
// //             buyer: doc.buyer,
// //         });

// //         setEditingDocId(doc.id);
// //         setShowForm(true);
// //     };
// //     const getColumnSearchProps = (dataIndex) => ({
// //         filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
// //             <div style={{ padding: 8 }}>
// //                 <Input
// //                     placeholder={`Search ${dataIndex}`}
// //                     value={selectedKeys[0]}
// //                     onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
// //                     onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
// //                     style={{ marginBottom: 8, display: "block" }}
// //                 />
// //                 <Space>
// //                     <Button
// //                         type="primary"
// //                         onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
// //                         icon={<SearchOutlined />}
// //                         size="small"
// //                         style={{ width: 90 }}
// //                     >
// //                         Search
// //                     </Button>
// //                     <Button
// //                         onClick={() => handleReset(clearFilters)}
// //                         size="small"
// //                         style={{ width: 90 }}
// //                     >
// //                         Reset
// //                     </Button>
// //                 </Space>
// //             </div>
// //         ),
// //         filterIcon: (filtered) => (
// //             <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />
// //         ),
// //         onFilter: (value, record) =>
// //             record[dataIndex]
// //                 ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase())
// //                 : "",
// //         onFilterDropdownVisibleChange: (visible) => {
// //             if (visible) {
// //                 setTimeout(() => document.getElementById("searchInput").select(), 100);
// //             }
// //         },
// //     });

// //     const handleSearch = (selectedKeys, confirm, dataIndex) => {
// //         confirm();
// //         setSearchText(selectedKeys[0]);
// //         setSearchedColumn(dataIndex);
// //     };

// //     const handleReset = (clearFilters) => {
// //         clearFilters();
// //         setSearchText("");
// //     };

// //     // Table Columns
// //     const columns = [
// //         {
// //             title: "ID",
// //             dataIndex: "id",
// //             key: "id",
// //             sorter: (a, b) => a.id - b.id,
// //         },
// //         {
// //             title: "Agency",
// //             dataIndex: "agency_name",
// //             key: "agency_name",
// //             ...getColumnSearchProps("agency_name"),
// //         },
// //         {
// //             title: "Agent",
// //             dataIndex: "agent_name",
// //             key: "agent_name",
// //             ...getColumnSearchProps("agent_name"),
// //         },
// //         {
// //             title: "Buyer",
// //             dataIndex: "buyer_name",
// //             key: "buyer_name",
// //             ...getColumnSearchProps("buyer_name"),
// //         },
// //         {
// //             title: "Auction House",
// //             dataIndex: "auction_house_name",
// //             key: "auction_house_name",
// //             ...getColumnSearchProps("auction_house_name"),
// //         },
// //         {
// //             title: "Chassis",
// //             dataIndex: "chassis",
// //             key: "chassis",
// //             ...getColumnSearchProps("chassis"),

// //         },
// //         {
// //             title: "Vehicle Name",
// //             dataIndex: "vehicle_name",
// //             key: "vehicle_name",
// //         },
// //         {
// //             title: "Buying Price",
// //             dataIndex: "buying_price",
// //             key: "buying_price",
// //             sorter: (a, b) => a.buying_price - b.buying_price,
// //         },
// //         {
// //             title: "Sale Price",
// //             dataIndex: "sale_price",
// //             key: "sale_price",
// //             sorter: (a, b) => a.sale_price - b.sale_price,
// //         },
// //         {
// //             title: "Profit/Loss",
// //             dataIndex: "profit_loss",
// //             key: "profit_loss",
// //             sorter: (a, b) => a.profit_loss - b.profit_loss,
// //         },
// //         {
// //             title: "Vessel Status",
// //             dataIndex: "vessel_status",
// //             key: "vessel_status",
// //             ...getColumnSearchProps("vessel_status"),
// //         },
// //         {
// //             title: "Vessel Type",
// //             dataIndex: "vessel_type",
// //             key: "vessel_type",
// //             ...getColumnSearchProps("vessel_type"),
// //         },
// //         {
// //             title: "Vessel Number",
// //             dataIndex: "vessel_number",
// //             key: "vessel_number",
// //             ...getColumnSearchProps("vessel_number"),
// //         },
// //         {
// //             title: "DHL Charges",
// //             dataIndex: "dhl_charges",
// //             key: "dhl_charges",
// //             sorter: (a, b) => a.dhl_charges - b.dhl_charges,
// //         },
// //         {
// //             title: "Repairing Charges",
// //             dataIndex: "repairing_charges",
// //             key: "repairing_charges",
// //             sorter: (a, b) => a.repairing_charges - b.repairing_charges,
// //         },
// //         {
// //             title: "Actions",
// //             key: "actions",
// //             render: (_, record) => (
// //                 <Space>
// //                     <Button onClick={() => handleEdit(record)}>Edit</Button>
// //                     <Popconfirm
// //                         title="Are you sure to delete?"
// //                         onConfirm={() => handleDelete(record.id)}
// //                     >
// //                         <Button danger>Delete</Button>
// //                     </Popconfirm>
// //                 </Space>
// //             ),
// //         },
// //     ];

// //     const vesselStatusOptions = [
// //         { value: "APPLIED", label: "Applied" },
// //         { value: "NOT APPLIED", label: "Not Applied" },
// //     ];

// //     const vesselTypeOptions = [
// //         { value: "RORO", label: "RORO" },
// //         { value: "CONTAINER", label: "Container" },
// //     ];
// //     return (
// //         <div className="p-10 w-full parkin">
// //             <div className="flex justify-between items-start flex-row">
// //                 <h1 className="text-3xl font-bold mb-4">Agency Documents</h1>
// //                 <button
// //                     className={`${showForm ? "bg-red-600 px-1 py-1" : "bg-slate-900 px-4 py-2"
// //                         } text-white rounded-full mb-4 text-sm`}
// //                     onClick={() => setShowForm(!showForm)}
// //                 >
// //                     {showForm ?
// //                         <p onClick={resetForm}><IoClose size={20} /></p> : <div className="flex items-center gap-3">Add Document <span><TiDocumentAdd size={20} /></span></div>}
// //                 </button>
// //             </div>
// //             {showForm && (
// //                 <>
// //                     <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-4 mt-5">
// //                         {/* Dropdowns for related fields */}
// //                         <div className="w-full text-sm">
// //                             <label htmlFor="agency" className="block font-medium mb-1">
// //                                 Agency
// //                             </label>
// //                             <Select
// //                                 styles={customStyles}
// //                                 name="agency"
// //                                 value={agencies.find(option => option.value === formData.agency)}
// //                                 onChange={handleSelectChange}
// //                                 options={agencies}
// //                                 isClearable
// //                                 placeholder="Select Agency"
// //                                 className="outline-none border bg-transparent w-full rounded-full"
// //                             />
// //                         </div>

// //                         <div className="w-full text-sm">
// //                             <label htmlFor="agent" className="block font-medium mb-1">
// //                                 Agent
// //                             </label>
// //                             <Select
// //                                 styles={customStyles}
// //                                 name="agent"
// //                                 value={agents.find(option => option.value === formData.agent)}
// //                                 onChange={handleSelectChange}
// //                                 options={agents}
// //                                 isClearable
// //                                 placeholder="Select Agent"
// //                                 className="outline-none border bg-transparent w-full rounded-full"
// //                             />
// //                         </div>

// //                         <div className="w-full rounded-full text-sm">
// //                             <label htmlFor="auction_house" className="block font-medium mb-1">
// //                                 Auction House
// //                             </label>
// //                             <Select
// //                                 styles={customStyles}
// //                                 name="auction_house"
// //                                 value={auctionHouses.find(option => option.value === formData.auction_house)}
// //                                 onChange={handleSelectChange}
// //                                 options={auctionHouses}
// //                                 isClearable
// //                                 placeholder="Select Auction House"
// //                                 className="outline-none border-none bg-transparent w-full rounded-full"
// //                             />
// //                         </div>

// //                         <div className="w-full text-sm">
// //                             <label htmlFor="buyer" className="block font-medium mb-1">
// //                                 Buyer
// //                             </label>
// //                             <Select
// //                                 styles={customStyles}
// //                                 name="buyer"
// //                                 value={buyers.find(option => option.value === formData.buyer)}
// //                                 onChange={handleSelectChange}
// //                                 options={buyers}
// //                                 isClearable
// //                                 placeholder="Select Buyer"
// //                                 className="outline-none border bg-transparent w-full rounded-full"
// //                             />
// //                         </div>

// //                         <div className="w-full text-sm">
// //                             <label htmlFor="vessel_status" className="block font-medium mb-1">
// //                                 Vessel Status
// //                             </label>
// //                             <Select
// //                                 styles={customStyles}
// //                                 name="vessel_status"
// //                                 value={vesselStatusOptions.find(option => option.value === formData.vessel_status)}
// //                                 onChange={handleSelectChange}
// //                                 options={vesselStatusOptions}
// //                                 isClearable
// //                                 placeholder="Select Vessel Status"
// //                                 className="outline-none border bg-transparent w-full rounded-full"
// //                             />
// //                         </div>
// //                         { formData.vessel_status === 'APPLIED' ?
// //                             <>
// //                                 <div className="w-full text-sm">
// //                                     <label htmlFor="vessel_type" className="block font-medium mb-1">
// //                                         Vessel Type
// //                                     </label>
// //                                     <Select
// //                                         styles={customStyles}
// //                                         name="vessel_type"
// //                                         value={vesselTypeOptions.find(option => option.value === formData.vessel_type)}
// //                                         onChange={handleSelectChange}
// //                                         options={vesselTypeOptions}
// //                                         isClearable
// //                                         placeholder="Select Vessel Type"
// //                                         className="outline-none border bg-transparent w-full rounded-full"
// //                                     />
// //                                 </div>

// //                                 <div className="w-full text-sm">
// //                                     <label htmlFor="vessel_number" className="block font-medium mb-1">
// //                                         Vessel Number
// //                                     </label>
// //                                     <input
// //                                         type="text"
// //                                         name="vessel_number"
// //                                         value={formData.vessel_number}
// //                                         onChange={handleInputChange}
// //                                         placeholder="Vessel Number"
// //                                         className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
// //                                     />
// //                                 </div>
// //                             </> : null
// //                         }
// //                         <div className="w-full text-sm">
// //                             <label htmlFor="dhl_charges" className="block font-medium mb-1">
// //                                 DHL Charges
// //                             </label>
// //                             <input
// //                                 type="number"
// //                                 step="0.01"
// //                                 min="0"
// //                                 name="dhl_charges"
// //                                 value={formData.dhl_charges}
// //                                 onChange={handleInputChange}
// //                                 placeholder="DHL Charges"
// //                                 className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
// //                             />
// //                         </div>

// //                         <div className="w-full text-sm">
// //                             <label htmlFor="repairing_charges" className="block font-medium mb-1">
// //                                 Repairing Charges
// //                             </label>
// //                             <input
// //                                 type="number"
// //                                 step="0.01"
// //                                 min="0"
// //                                 name="repairing_charges"
// //                                 value={formData.repairing_charges}
// //                                 onChange={handleInputChange}
// //                                 placeholder="Repairing Charges"
// //                                 className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
// //                             />
// //                         </div>

// //                         {/* Other fields */}
// //                         {Object.keys(formData).map((key) =>
// //                             ["agency", "agent", "auction_house", "buyer", "vessel_status", "vessel_type", "vessel_number", "dhl_charges", "repairing_charges"].includes(key) ? null : (
// //                                 <div className="w-full text-sm" key={key}>
// //                                     <label htmlFor={key} className="block  font-medium mb-1">
// //                                         {key.replace("_", " ").toUpperCase()}
// //                                     </label>
// //                                     {["ec", "as_doc", "bl", "psi", "dhl", "ky", "co", "pc"].includes(key) ? (
// //                                         <input
// //                                             type="file"
// //                                             name={key}
// //                                             onChange={handleInputChange}
// //                                             accept=".pdf,.jpg,.png"
// //                                             className="outline-none border bg-transparent px-3 py-2 rounded-full w-full type-file"
// //                                         />
// //                                     ) : ["etd", "eta"].includes(key) ? (
// //                                         <input
// //                                             type="date"
// //                                             name={key}
// //                                             value={formData[key]}
// //                                             onChange={handleInputChange}
// //                                             className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
// //                                         />
// //                                     ) : ["buying_price", "storage_charges", "a2b_charges", "inland_transportation", "sale_price", "cubic_meters", "mileage", "year"].includes(key) ? (
// //                                         <input
// //                                             type="number"
// //                                             step={1}
// //                                             min={0}
// //                                             name={key}
// //                                             value={formData[key]}
// //                                             onChange={handleInputChange}
// //                                             placeholder={key.replace("_", " ").toUpperCase()}
// //                                             className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
// //                                         />
// //                                     ) : (
// //                                         <input
// //                                             type="text"
// //                                             name={key}
// //                                             value={formData[key]}
// //                                             onChange={handleInputChange}
// //                                             placeholder={key.replace("_", " ").toUpperCase()}
// //                                             className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
// //                                         />
// //                                     )}
// //                                 </div>

// //                             )
// //                         )}

// //                         <div className="w-full flex items-center justify-center">
// //                             <button type="submit" className="w-max bg-slate-900 hover:bg-slate-800 transition-all duration-300 text-white px-4 py-2 rounded-full mt-4 ">
// //                                 Save Document
// //                             </button>
// //                         </div>
// //                     </form>
// //                 </>
// //             )}
// //             {!showForm && (
// //                 <div className="overflow-x-auto mt-6 text-left">
// //                     <Table
// //                         columns={columns}
// //                         dataSource={documents}
// //                         rowKey="id"
// //                         className="mt-4"
// //                         pagination={{ pageSize: 10 }}
// //                     />
// //                 </div>

// //             )}
// //         </div>
// //     );
// // }

// // export default AgencyDocuments;




// "use client"

// import { useEffect, useState } from "react"
// import {
//   getAgencyDocuments,
//   createAgencyDocument,
//   updateAgencyDocument,
//   deleteAgencyDocument,
//   getAgencies,
//   getAgents,
//   getAuctionHouses,
//   getBuyers,
// } from "../UserManagement/api" // Import API functions
// import { TiDocumentAdd } from "react-icons/ti"
// import { IoClose } from "react-icons/io5"
// import Select from "react-select"
// import { Button, Table, Input, Space, Popconfirm } from "antd"
// import { SearchOutlined } from "@ant-design/icons"
// import * as XLSX from "xlsx"
// import jsPDF from "jspdf"
// import "jspdf-autotable"

// const AgencyDocuments = () => {
//   const [documents, setDocuments] = useState([])
//   const [formData, setFormData] = useState({
//     agency: "",
//     agent: "",
//     auction_house: "",
//     port: "",
//     vessel_status: "",
//     vessel_type: "",
//     vessel_number: "",
//     buyer: "",
//     chasis: "",
//     vehicle_name: "",
//     color: "",
//     model: "",
//     year: "",
//     mileage: "",
//     engine: "",
//     buying_price: "",
//     storage_charges: "",
//     dhl_charges: "",
//     repairing_charges: "",
//     inland_transportation: "",
//     sale_price: "",
//     cubic_meters: "",
//     etd: "",
//     eta: "",
//     ec: null,
//     as_doc: null,
//     bl: null,
//     psi: null,
//     dhl: null,
//     ky: null,
//     co: null,
//     pc: null,
//   })
//   const [editingDocId, setEditingDocId] = useState(null)
//   const [showForm, setShowForm] = useState(false)
//   const [agencies, setAgencies] = useState([])
//   const [agents, setAgents] = useState([])
//   const [auctionHouses, setAuctionHouses] = useState([])
//   const [buyers, setBuyers] = useState([])
//   const [searchText, setSearchText] = useState("")
//   const [searchedColumn, setSearchedColumn] = useState("")
//   const customStyles = {
//     control: (base) => ({
//       ...base,
//       borderRadius: "500px",
//       border: "1px solid #ccc",
//       padding: "2px 4px",
//       backgroundColor: "transparent",
//     }),
//     option: (base, { isFocused }) => ({
//       ...base,
//       backgroundColor: isFocused ? "#f1f1f1" : "white",
//       color: "black",
//       borderRadius: "100px",
//     }),
//   }
//   useEffect(() => {
//     fetchDocuments()
//     fetchDropdownData()
//   }, [])

//   const fetchDocuments = async () => {
//     try {
//       const response = await getAgencyDocuments()
//       setDocuments(response.data)
//     } catch (error) {
//       console.error("Failed to fetch documents:", error)
//     }
//   }

//   const fetchDropdownData = async () => {
//     try {
//       const agenciesResponse = await getAgencies()
//       const agentsResponse = await getAgents()
//       const auctionHousesResponse = await getAuctionHouses()
//       const buyersResponse = await getBuyers()
//       setAgencies(
//         agenciesResponse.data.map((agency) => ({
//           value: agency.id,
//           label: agency.username,
//         })),
//       )
//       setAgents(
//         agentsResponse.data.map((agent) => ({
//           value: agent.id,
//           label: agent.username,
//         })),
//       )
//       setAuctionHouses(
//         auctionHousesResponse.data.map((auction_house) => ({
//           value: auction_house.id,
//           label: auction_house.name,
//         })),
//       )
//       setBuyers(
//         buyersResponse.data.map((buyer) => ({
//           value: buyer.id,
//           label: buyer.name,
//         })),
//       )
//     } catch (error) {
//       console.error("Failed to fetch dropdown data:", error)
//     }
//   }

//   const handleInputChange = (e) => {
//     const { name, value, type, files } = e.target
//     setFormData({
//       ...formData,
//       [name]: type === "file" ? files[0] : value,
//     })
//   }
//   const handleSelectChange = (selectedOption, actionMeta) => {
//     const { name } = actionMeta
//     setFormData({
//       ...formData,
//       [name]: selectedOption ? selectedOption.value : "",
//     })
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     const data = {
//       agency: formData.agency,
//       agent: formData.agent,
//       ...formData,
//     }
//     try {
//       if (editingDocId) {
//         await updateAgencyDocument(editingDocId, data)
//       } else {
//         console.log(data)
//         await createAgencyDocument(data)
//       }
//       fetchDocuments()
//       setShowForm(false)
//       resetForm()
//     } catch (error) {
//       console.error("Failed to save document:", error)
//     }
//   }

//   const handleDelete = async (docId) => {
//     if (window.confirm("Are you sure you want to delete this document?")) {
//       try {
//         await deleteAgencyDocument(docId)
//         fetchDocuments()
//       } catch (error) {
//         console.error("Failed to delete document:", error)
//       }
//     }
//   }

//   const resetForm = () => {
//     setFormData({
//       agency: "",
//       agent: "",
//       auction_house: "",
//       port: "",
//       vessel_status: "",
//       vessel_type: "",
//       vessel_number: "",
//       buyer: "",
//       chassis: "",
//       vehicle_name: "",
//       color: "",
//       model: "",
//       year: "",
//       mileage: "",
//       buying_price: "",
//       storage_charges: "",
//       a2b_charges: "",
//       dhl_charges: "",
//       repairing_charges: "",
//       inland_transportation: "",
//       sale_price: "",
//       cubic_meters: "",
//       etd: "",
//       eta: "",
//       ec: null,
//       as_doc: null,
//       bl: null,
//       psi: null,
//       dhl: null,
//       ky: null,
//       co: null,
//       pc: null,
//     })
//     setEditingDocId(null)
//   }

//   const handleEdit = (doc) => {
//     const editableFields = {
//       agency: doc.agency || "",
//       agent: doc.agent || "",
//       auction_house: doc.auction_house || "",
//       buyer: doc.buyer || "",
//       port: doc.port || "",
//       vessel_status: doc.vessel_status || "",
//       vessel_type: doc.vessel_status === "APPLIED" ? doc.vessel_type : "" || "",
//       vessel_number: doc.vessel_status === "APPLIED" ? doc.vessel_number : "" || "",
//       chassis: doc.chassis || "",
//       vehicle_name: doc.vehicle_name || "",
//       color: doc.color || "",
//       model: doc.model || "",
//       year: doc.year || "",
//       mileage: doc.mileage || "",
//       buying_price: doc.buying_price || "",
//       storage_charges: doc.storage_charges || "",
//       repairing_charges: doc.repairing_charges || "",
//       dhl_charges: doc.dhl_charges || "",
//       a2b_charges: doc.a2b_charges || "",
//       inland_transportation: doc.inland_transportation || "",
//       sale_price: doc.sale_price || "",
//       cubic_meters: doc.cubic_meters || "",
//       etd: doc.etd || "",
//       eta: doc.eta || "",
//       ec: null,
//       as_doc: null,
//       bl: null,
//       psi: null,
//       dhl: null,
//       ky: null,
//       co: null,
//       pc: null,
//     }

//     setFormData({
//       ...editableFields,
//       agency: doc.agency,
//       agent: doc.agent,
//       auction_house: doc.auction_house,
//       buyer: doc.buyer,
//     })

//     setEditingDocId(doc.id)
//     setShowForm(true)
//   }
//   const getColumnSearchProps = (dataIndex) => ({
//     filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
//       <div style={{ padding: 8 }}>
//         <Input
//           placeholder={`Search ${dataIndex}`}
//           value={selectedKeys[0]}
//           onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
//           onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
//           style={{ width: 188, marginBottom: 8, display: "block" }}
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
//           <Button onClick={() => handleReset(clearFilters)} size="small" style={{ width: 90 }}>
//             Reset
//           </Button>
//         </Space>
//       </div>
//     ),
//     filterIcon: (filtered) => <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />,
//     onFilter: (value, record) =>
//       record[dataIndex] ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()) : "",
//     onFilterDropdownVisibleChange: (visible) => {
//       if (visible) {
//         setTimeout(() => document.getElementById("searchInput").select(), 100)
//       }
//     },
//     render: (text) => (searchedColumn === dataIndex ? <span style={{ fontWeight: "bold" }}>{text}</span> : text),
//   })

//   const handleSearch = (selectedKeys, confirm, dataIndex) => {
//     confirm()
//     setSearchText(selectedKeys[0])
//     setSearchedColumn(dataIndex)
//   }

//   const handleReset = (clearFilters) => {
//     clearFilters()
//     setSearchText("")
//   }

//   const exportToExcel = () => {
//     const worksheet = XLSX.utils.json_to_sheet(documents)
//     const workbook = XLSX.utils.book_new()
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Agency Documents")
//     XLSX.writeFile(workbook, "agency_documents.xlsx")
//   }

//   const exportToPDF = () => {
//     const doc = new jsPDF()
//     doc.autoTable({
//       head: [columns.map((column) => column.title)],
//       body: documents.map((item) => columns.map((column) => item[column.dataIndex])),
//     })
//     doc.save("agency_documents.pdf")
//   }

//   // Table Columns
//   const columns = [
//     {
//       title: "ID",
//       dataIndex: "id",
//       key: "id",
//       sorter: (a, b) => a.id - b.id,
//       ...getColumnSearchProps("id"),
//     },
//     {
//       title: "Agency",
//       dataIndex: "agency_name",
//       key: "agency_name",
//       ...getColumnSearchProps("agency_name"),
//     },
//     {
//       title: "Agent",
//       dataIndex: "agent_name",
//       key: "agent_name",
//       ...getColumnSearchProps("agent_name"),
//     },
//     {
//       title: "Buyer",
//       dataIndex: "buyer_name",
//       key: "buyer_name",
//       ...getColumnSearchProps("buyer_name"),
//     },
//     {
//       title: "Auction House",
//       dataIndex: "auction_house_name",
//       key: "auction_house_name",
//       ...getColumnSearchProps("auction_house_name"),
//     },
//     {
//       title: "Chassis",
//       dataIndex: "chassis",
//       key: "chassis",
//       ...getColumnSearchProps("chassis"),
//     },
//     {
//       title: "Vehicle Name",
//       dataIndex: "vehicle_name",
//       key: "vehicle_name",
//       ...getColumnSearchProps("vehicle_name"),
//     },
//     {
//       title: "Buying Price",
//       dataIndex: "buying_price",
//       key: "buying_price",
//       sorter: (a, b) => a.buying_price - b.buying_price,
//       ...getColumnSearchProps("buying_price"),
//     },
//     {
//       title: "Sale Price",
//       dataIndex: "sale_price",
//       key: "sale_price",
//       sorter: (a, b) => a.sale_price - b.sale_price,
//       ...getColumnSearchProps("sale_price"),
//     },
//     {
//       title: "Profit/Loss",
//       dataIndex: "profit_loss",
//       key: "profit_loss",
//       sorter: (a, b) => a.profit_loss - b.profit_loss,
//       ...getColumnSearchProps("profit_loss"),
//     },
//     {
//       title: "Vessel Status",
//       dataIndex: "vessel_status",
//       key: "vessel_status",
//       ...getColumnSearchProps("vessel_status"),
//     },
//     {
//       title: "Vessel Type",
//       dataIndex: "vessel_type",
//       key: "vessel_type",
//       ...getColumnSearchProps("vessel_type"),
//     },
//     {
//       title: "Vessel Number",
//       dataIndex: "vessel_number",
//       key: "vessel_number",
//       ...getColumnSearchProps("vessel_number"),
//     },
//     {
//       title: "DHL Charges",
//       dataIndex: "dhl_charges",
//       key: "dhl_charges",
//       sorter: (a, b) => a.dhl_charges - b.dhl_charges,
//       ...getColumnSearchProps("dhl_charges"),
//     },
//     {
//       title: "Repairing Charges",
//       dataIndex: "repairing_charges",
//       key: "repairing_charges",
//       sorter: (a, b) => a.repairing_charges - b.repairing_charges,
//       ...getColumnSearchProps("repairing_charges"),
//     },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (_, record) => (
//         <Space>
//           <Button onClick={() => handleEdit(record)}>Edit</Button>
//           <Popconfirm title="Are you sure to delete?" onConfirm={() => handleDelete(record.id)}>
//             <Button danger>Delete</Button>
//           </Popconfirm>
//         </Space>
//       ),
//     },
//   ]

//   const vesselStatusOptions = [
//     { value: "APPLIED", label: "Applied" },
//     { value: "NOT APPLIED", label: "Not Applied" },
//   ]

//   const vesselTypeOptions = [
//     { value: "RORO", label: "RORO" },
//     { value: "CONTAINER", label: "Container" },
//   ]
//   return (
//     <div className="p-10 w-full parkin">
//       <div className="flex justify-between items-start flex-row">
//         <h1 className="text-3xl font-bold mb-4">Agency Documents</h1>
//         <div>
//           <button className="bg-green-600 text-white px-4 py-2 rounded-full mr-2" onClick={exportToExcel}>
//             Export to Excel
//           </button>
//           <button className="bg-red-600 text-white px-4 py-2 rounded-full mr-2" onClick={exportToPDF}>
//             Export to PDF
//           </button>
//           <button
//             className={`${showForm ? "bg-red-600 px-1 py-1" : "bg-slate-900 px-4 py-2"} text-white rounded-full mb-4 text-sm`}
//             onClick={() => setShowForm(!showForm)}
//           >
//             {showForm ? (
//               <p onClick={resetForm}>
//                 <IoClose size={20} />
//               </p>
//             ) : (
//               <div className="flex items-center gap-3">
//                 Add Document{" "}
//                 <span>
//                   <TiDocumentAdd size={20} />
//                 </span>
//               </div>
//             )}
//           </button>
//         </div>
//       </div>
//       {showForm && (
//         <>
//           <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-4 mt-5">
//             {/* Dropdowns for related fields */}
//             <div className="w-full text-sm">
//               <label htmlFor="agency" className="block font-medium mb-1">
//                 Agency
//               </label>
//               <Select
//                 styles={customStyles}
//                 name="agency"
//                 value={agencies.find((option) => option.value === formData.agency)}
//                 onChange={handleSelectChange}
//                 options={agencies}
//                 isClearable
//                 placeholder="Select Agency"
//                 className="outline-none border bg-transparent w-full rounded-full"
//               />
//             </div>

//             <div className="w-full text-sm">
//               <label htmlFor="agent" className="block font-medium mb-1">
//                 Agent
//               </label>
//               <Select
//                 styles={customStyles}
//                 name="agent"
//                 value={agents.find((option) => option.value === formData.agent)}
//                 onChange={handleSelectChange}
//                 options={agents}
//                 isClearable
//                 placeholder="Select Agent"
//                 className="outline-none border bg-transparent w-full rounded-full"
//               />
//             </div>

//             <div className="w-full rounded-full text-sm">
//               <label htmlFor="auction_house" className="block font-medium mb-1">
//                 Auction House
//               </label>
//               <Select
//                 styles={customStyles}
//                 name="auction_house"
//                 value={auctionHouses.find((option) => option.value === formData.auction_house)}
//                 onChange={handleSelectChange}
//                 options={auctionHouses}
//                 isClearable
//                 placeholder="Select Auction House"
//                 className="outline-none border-none bg-transparent w-full rounded-full"
//               />
//             </div>

//             <div className="w-full text-sm">
//               <label htmlFor="buyer" className="block font-medium mb-1">
//                 Buyer
//               </label>
//               <Select
//                 styles={customStyles}
//                 name="buyer"
//                 value={buyers.find((option) => option.value === formData.buyer)}
//                 onChange={handleSelectChange}
//                 options={buyers}
//                 isClearable
//                 placeholder="Select Buyer"
//                 className="outline-none border bg-transparent w-full rounded-full"
//               />
//             </div>

//             <div className="w-full text-sm">
//               <label htmlFor="vessel_status" className="block font-medium mb-1">
//                 Vessel Status
//               </label>
//               <Select
//                 styles={customStyles}
//                 name="vessel_status"
//                 value={vesselStatusOptions.find((option) => option.value === formData.vessel_status)}
//                 onChange={handleSelectChange}
//                 options={vesselStatusOptions}
//                 isClearable
//                 placeholder="Select Vessel Status"
//                 className="outline-none border bg-transparent w-full rounded-full"
//               />
//             </div>
//             {formData.vessel_status === "APPLIED" ? (
//               <>
//                 <div className="w-full text-sm">
//                   <label htmlFor="vessel_type" className="block font-medium mb-1">
//                     Vessel Type
//                   </label>
//                   <Select
//                     styles={customStyles}
//                     name="vessel_type"
//                     value={vesselTypeOptions.find((option) => option.value === formData.vessel_type)}
//                     onChange={handleSelectChange}
//                     options={vesselTypeOptions}
//                     isClearable
//                     placeholder="Select Vessel Type"
//                     className="outline-none border bg-transparent w-full rounded-full"
//                   />
//                 </div>

//                 <div className="w-full text-sm">
//                   <label htmlFor="vessel_number" className="block font-medium mb-1">
//                     Vessel Number
//                   </label>
//                   <input
//                     type="text"
//                     name="vessel_number"
//                     value={formData.vessel_number}
//                     onChange={handleInputChange}
//                     placeholder="Vessel Number"
//                     className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
//                   />
//                 </div>
//               </>
//             ) : null}
//             <div className="w-full text-sm">
//               <label htmlFor="dhl_charges" className="block font-medium mb-1">
//                 DHL Charges
//               </label>
//               <input
//                 type="number"
//                 step="0.01"
//                 min="0"
//                 name="dhl_charges"
//                 value={formData.dhl_charges}
//                 onChange={handleInputChange}
//                 placeholder="DHL Charges"
//                 className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
//               />
//             </div>

//             <div className="w-full text-sm">
//               <label htmlFor="repairing_charges" className="block font-medium mb-1">
//                 Repairing Charges
//               </label>
//               <input
//                 type="number"
//                 step="0.01"
//                 min="0"
//                 name="repairing_charges"
//                 value={formData.repairing_charges}
//                 onChange={handleInputChange}
//                 placeholder="Repairing Charges"
//                 className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
//               />
//             </div>

//             {/* Other fields */}
//             {Object.keys(formData).map((key) =>
//               [
//                 "agency",
//                 "agent",
//                 "auction_house",
//                 "buyer",
//                 "vessel_status",
//                 "vessel_type",
//                 "vessel_number",
//                 "dhl_charges",
//                 "repairing_charges",
//               ].includes(key) ? null : (
//                 <div className="w-full text-sm" key={key}>
//                   <label htmlFor={key} className="block  font-medium mb-1">
//                     {key.replace("_", " ").toUpperCase()}
//                   </label>
//                   {["ec", "as_doc", "bl", "psi", "dhl", "ky", "co", "pc"].includes(key) ? (
//                     <input
//                       type="file"
//                       name={key}
//                       onChange={handleInputChange}
//                       accept=".pdf,.jpg,.png"
//                       className="outline-none border bg-transparent px-3 py-2 rounded-full w-full type-file"
//                     />
//                   ) : ["etd", "eta"].includes(key) ? (
//                     <input
//                       type="date"
//                       name={key}
//                       value={formData[key]}
//                       onChange={handleInputChange}
//                       className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
//                     />
//                   ) : [
//                       "buying_price",
//                       "storage_charges",
//                       "a2b_charges",
//                       "inland_transportation",
//                       "sale_price",
//                       "cubic_meters",
//                       "mileage",
//                       "year",
//                     ].includes(key) ? (
//                     <input
//                       type="number"
//                       step={1}
//                       min={0}
//                       name={key}
//                       value={formData[key]}
//                       onChange={handleInputChange}
//                       placeholder={key.replace("_", " ").toUpperCase()}
//                       className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
//                     />
//                   ) : (
//                     <input
//                       type="text"
//                       name={key}
//                       value={formData[key]}
//                       onChange={handleInputChange}
//                       placeholder={key.replace("_", " ").toUpperCase()}
//                       className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
//                     />
//                   )}
//                 </div>
//               ),
//             )}

//             <div className="w-full flex items-center justify-center">
//               <button
//                 type="submit"
//                 className="w-max bg-slate-900 hover:bg-slate-800 transition-all duration-300 text-white px-4 py-2 rounded-full mt-4 "
//               >
//                 Save Document
//               </button>
//             </div>
//           </form>
//         </>
//       )}
//       {!showForm && (
//         <div className="overflow-x-auto mt-6 text-left">
//           <Table columns={columns} dataSource={documents} rowKey="id" className="mt-4" pagination={{ pageSize: 10 }} />
//         </div>
//       )}
//     </div>
//   )
// }

// export default AgencyDocuments




import { useEffect, useState } from "react"
import {
  getAgencyDocuments,
  createAgencyDocument,
  updateAgencyDocument,
  deleteAgencyDocument,
  getAgencies,
  getAgents,
  getAuctionHouses,
  getBuyers,
} from "../UserManagement/api"
import Select from "react-select"
import { Button, Table, Input, Space, Popconfirm } from "antd"
import { SearchOutlined } from "@ant-design/icons"
import * as XLSX from "xlsx"
import jsPDF from "jspdf"
import "jspdf-autotable"

const AgencyDocuments = () => {
  const [documents, setDocuments] = useState([])
  const [filteredDocuments, setFilteredDocuments] = useState([])
  const [formData, setFormData] = useState({
    agency: "",
    agent: "",
    auction_house: "",
    port: "",
    vessel_status: "",
    vessel_type: "",
    vessel_number: "",
    buyer: "",
    chasis: "",
    vehicle_name: "",
    color: "",
    model: "",
    year: "",
    mileage: "",
    engine: "",
    buying_price: "",
    storage_charges: "",
    dhl_charges: "",
    repairing_charges: "",
    inland_transportation: "",
    sale_price: "",
    cubic_meters: "",
    etd: "",
    eta: "",
    ec: null,
    as_doc: null,
    bl: null,
    psi: null,
    dhl: null,
    ky: null,
    co: null,
    pc: null,
  })
  const [editingDocId, setEditingDocId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [agencies, setAgencies] = useState([])
  const [agents, setAgents] = useState([])
  const [auctionHouses, setAuctionHouses] = useState([])
  const [buyers, setBuyers] = useState([])
  const [filters, setFilters] = useState({})

  useEffect(() => {
    fetchDocuments()
    fetchDropdownData()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [documents, filters]) //This hook specifies more dependencies than necessary: documents, filters

  const fetchDocuments = async () => {
    try {
      const response = await getAgencyDocuments()
      setDocuments(response.data)
      setFilteredDocuments(response.data)
    } catch (error) {
      console.error("Failed to fetch documents:", error)
    }
  }

  const fetchDropdownData = async () => {
    try {
      const [agenciesResponse, agentsResponse, auctionHousesResponse, buyersResponse] = await Promise.all([
        getAgencies(),
        getAgents(),
        getAuctionHouses(),
        getBuyers(),
      ])

      setAgencies(agenciesResponse.data.map((agency) => ({ value: agency.id, label: agency.username })))
      setAgents(agentsResponse.data.map((agent) => ({ value: agent.id, label: agent.username })))
      setAuctionHouses(
        auctionHousesResponse.data.map((auctionHouse) => ({ value: auctionHouse.id, label: auctionHouse.name })),
      )
      setBuyers(buyersResponse.data.map((buyer) => ({ value: buyer.id, label: buyer.name })))
    } catch (error) {
      console.error("Failed to fetch dropdown data:", error)
    }
  }

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target
    setFormData({
      ...formData,
      [name]: type === "file" ? files[0] : value,
    })
  }

  const handleSelectChange = (selectedOption, actionMeta) => {
    const { name } = actionMeta
    setFormData({
      ...formData,
      [name]: selectedOption ? selectedOption.value : "",
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingDocId) {
        await updateAgencyDocument(editingDocId, formData)
      } else {
        await createAgencyDocument(formData)
      }
      fetchDocuments()
      setShowForm(false)
      resetForm()
    } catch (error) {
      console.error("Failed to save document:", error)
    }
  }

  const handleDelete = async (docId) => {
    try {
      await deleteAgencyDocument(docId)
      fetchDocuments()
    } catch (error) {
      console.error("Failed to delete document:", error)
    }
  }

  const resetForm = () => {
    setFormData({
      agency: "",
      agent: "",
      auction_house: "",
      port: "",
      vessel_status: "",
      vessel_type: "",
      vessel_number: "",
      buyer: "",
      chassis: "",
      vehicle_name: "",
      color: "",
      model: "",
      year: "",
      mileage: "",
      buying_price: "",
      storage_charges: "",
      a2b_charges: "",
      dhl_charges: "",
      repairing_charges: "",
      inland_transportation: "",
      sale_price: "",
      cubic_meters: "",
      etd: "",
      eta: "",
      ec: null,
      as_doc: null,
      bl: null,
      psi: null,
      dhl: null,
      ky: null,
      co: null,
      pc: null,
    })
    setEditingDocId(null)
  }

  const handleEdit = (doc) => {
    setFormData({
      agency: doc.agency,
      agent: doc.agent,
      auction_house: doc.auction_house,
      buyer: doc.buyer,
      port: doc.port,
      vessel_status: doc.vessel_status,
      vessel_type: doc.vessel_type,
      vessel_number: doc.vessel_number,
      chassis: doc.chassis,
      vehicle_name: doc.vehicle_name,
      color: doc.color,
      model: doc.model,
      year: doc.year,
      mileage: doc.mileage,
      buying_price: doc.buying_price,
      storage_charges: doc.storage_charges,
      repairing_charges: doc.repairing_charges,
      dhl_charges: doc.dhl_charges,
      a2b_charges: doc.a2b_charges,
      inland_transportation: doc.inland_transportation,
      sale_price: doc.sale_price,
      cubic_meters: doc.cubic_meters,
      etd: doc.etd,
      eta: doc.eta,
      ec: null,
      as_doc: null,
      bl: null,
      psi: null,
      dhl: null,
      ky: null,
      co: null,
      pc: null,
    })
    setEditingDocId(doc.id)
    setShowForm(true)
  }

  const applyFilters = () => {
    let result = documents
    Object.keys(filters).forEach((key) => {
      if (filters[key]) {
        result = result.filter(
          (item) => item[key] && String(item[key]).toLowerCase().includes(String(filters[key]).toLowerCase()),
        )
      }
    })
    setFilteredDocuments(result)
  }

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(filteredDocuments)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, "Agency Documents")
    XLSX.writeFile(workbook, "agency_documents.xlsx")
  }

  const exportToPDF = () => {
    const doc = new jsPDF()
    doc.autoTable({
      head: [columns.map((column) => column.title)],
      body: filteredDocuments.map((item) => columns.map((column) => item[column.dataIndex])),
    })
    doc.save("agency_documents.pdf")
  }

  const getColumnSearchProps = (dataIndex, options) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
          style={{ width: 188, marginBottom: 8, display: "block" }}
        />
        {options && (
          <Select
            style={{ width: 188, marginBottom: 8 }}
            placeholder={`Select ${dataIndex}`}
            onChange={(value) => setSelectedKeys([value])}
            options={options}
          />
        )}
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
          <Button onClick={() => handleReset(clearFilters)} size="small" style={{ width: 90 }}>
            Reset
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered) => <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />,
    onFilter: (value, record) =>
      record[dataIndex] ? String(record[dataIndex]).toLowerCase().includes(String(value).toLowerCase()) : "",
    onFilterDropdownVisibleChange: (visible) => {
      if (visible) {
        setTimeout(() => document.getElementById("searchInput").select(), 100)
      }
    },
  })

  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm()
    handleFilterChange(dataIndex, selectedKeys[0])
  }

  const handleReset = (clearFilters) => {
    clearFilters()
    handleFilterChange("", null)
  }

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      sorter: (a, b) => a.id - b.id,
      ...getColumnSearchProps("id"),
    },
    {
      title: "Agency",
      dataIndex: "agency_name",
      key: "agency_name",
      ...getColumnSearchProps("agency_name", agencies),
    },
    {
      title: "Agent",
      dataIndex: "agent_name",
      key: "agent_name",
      ...getColumnSearchProps("agent_name", agents),
    },
    {
      title: "Buyer",
      dataIndex: "buyer_name",
      key: "buyer_name",
      ...getColumnSearchProps("buyer_name", buyers),
    },
    {
      title: "Auction House",
      dataIndex: "auction_house_name",
      key: "auction_house_name",
      ...getColumnSearchProps("auction_house_name", auctionHouses),
    },
    {
      title: "Chassis",
      dataIndex: "chassis",
      key: "chassis",
      ...getColumnSearchProps("chassis"),
    },
    {
      title: "Vehicle Name",
      dataIndex: "vehicle_name",
      key: "vehicle_name",
      ...getColumnSearchProps("vehicle_name"),
    },
    {
      title: "Buying Price",
      dataIndex: "buying_price",
      key: "buying_price",
      sorter: (a, b) => a.buying_price - b.buying_price,
      ...getColumnSearchProps("buying_price"),
    },
    {
      title: "Sale Price",
      dataIndex: "sale_price",
      key: "sale_price",
      sorter: (a, b) => a.sale_price - b.sale_price,
      ...getColumnSearchProps("sale_price"),
    },
    {
      title: "Profit/Loss",
      dataIndex: "profit_loss",
      key: "profit_loss",
      sorter: (a, b) => a.profit_loss - b.profit_loss,
      ...getColumnSearchProps("profit_loss"),
    },
    {
      title: "Vessel Status",
      dataIndex: "vessel_status",
      key: "vessel_status",
      ...getColumnSearchProps("vessel_status", [
        { value: "APPLIED", label: "Applied" },
        { value: "NOT APPLIED", label: "Not Applied" },
      ]),
    },
    {
      title: "Vessel Type",
      dataIndex: "vessel_type",
      key: "vessel_type",
      ...getColumnSearchProps("vessel_type", [
        { value: "RORO", label: "RORO" },
        { value: "CONTAINER", label: "Container" },
      ]),
    },
    {
      title: "Vessel Number",
      dataIndex: "vessel_number",
      key: "vessel_number",
      ...getColumnSearchProps("vessel_number"),
    },
    {
      title: "DHL Charges",
      dataIndex: "dhl_charges",
      key: "dhl_charges",
      sorter: (a, b) => a.dhl_charges - b.dhl_charges,
      ...getColumnSearchProps("dhl_charges"),
    },
    {
      title: "Repairing Charges",
      dataIndex: "repairing_charges",
      key: "repairing_charges",
      sorter: (a, b) => a.repairing_charges - b.repairing_charges,
      ...getColumnSearchProps("repairing_charges"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button onClick={() => handleEdit(record)}>Edit</Button>
          <Popconfirm title="Are you sure to delete?" onConfirm={() => handleDelete(record.id)}>
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  const vesselStatusOptions = [
    { value: "APPLIED", label: "Applied" },
    { value: "NOT APPLIED", label: "Not Applied" },
  ]

  const vesselTypeOptions = [
    { value: "RORO", label: "RORO" },
    { value: "CONTAINER", label: "Container" },
  ]

  const customStyles = {
    control: (provided) => ({
      ...provided,
      border: "1px solid #ced4da",
      borderRadius: "0.25rem",
      boxShadow: "none",
      "&:hover": {
        borderColor: "#80bdff",
      },
    }),
    valueContainer: (provided) => ({
      ...provided,
      padding: "0.5rem 1rem",
    }),
    input: (provided) => ({
      ...provided,
      margin: "0",
    }),
    indicatorSeparator: (provided) => ({
      ...provided,
      display: "none",
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      padding: "0.5rem 1rem",
    }),
  }

  return (
    <div className="p-10 w-full parkin">
      <div className="flex justify-between items-start flex-row">
        <h1 className="text-3xl font-bold mb-4">Agency Documents</h1>
        <div>
          <Button onClick={exportToExcel} type="primary" style={{ marginRight: 8 }}>
            Export to Excel
          </Button>
          <Button onClick={exportToPDF} type="primary" danger style={{ marginRight: 8 }}>
            Export to PDF
          </Button>
          <Button onClick={() => setShowForm(!showForm)} type={showForm ? "danger" : "primary"}>
            {showForm ? "Cancel" : "Add Document"}
          </Button>
        </div>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="grid grid-cols-3 gap-4 mt-5">
          {/* Dropdowns for related fields */}
          <div className="w-full text-sm">
            <label htmlFor="agency" className="block font-medium mb-1">
              Agency
            </label>
            <Select
              styles={customStyles}
              name="agency"
              value={agencies.find((option) => option.value === formData.agency)}
              onChange={handleSelectChange}
              options={agencies}
              isClearable
              placeholder="Select Agency"
              className="outline-none border bg-transparent w-full rounded-full"
            />
          </div>

          <div className="w-full text-sm">
            <label htmlFor="agent" className="block font-medium mb-1">
              Agent
            </label>
            <Select
              styles={customStyles}
              name="agent"
              value={agents.find((option) => option.value === formData.agent)}
              onChange={handleSelectChange}
              options={agents}
              isClearable
              placeholder="Select Agent"
              className="outline-none border bg-transparent w-full rounded-full"
            />
          </div>

          <div className="w-full rounded-full text-sm">
            <label htmlFor="auction_house" className="block font-medium mb-1">
              Auction House
            </label>
            <Select
              styles={customStyles}
              name="auction_house"
              value={auctionHouses.find((option) => option.value === formData.auction_house)}
              onChange={handleSelectChange}
              options={auctionHouses}
              isClearable
              placeholder="Select Auction House"
              className="outline-none border-none bg-transparent w-full rounded-full"
            />
          </div>

          <div className="w-full text-sm">
            <label htmlFor="buyer" className="block font-medium mb-1">
              Buyer
            </label>
            <Select
              styles={customStyles}
              name="buyer"
              value={buyers.find((option) => option.value === formData.buyer)}
              onChange={handleSelectChange}
              options={buyers}
              isClearable
              placeholder="Select Buyer"
              className="outline-none border bg-transparent w-full rounded-full"
            />
          </div>

          <div className="w-full text-sm">
            <label htmlFor="vessel_status" className="block font-medium mb-1">
              Vessel Status
            </label>
            <Select
              styles={customStyles}
              name="vessel_status"
              value={vesselStatusOptions.find((option) => option.value === formData.vessel_status)}
              onChange={handleSelectChange}
              options={vesselStatusOptions}
              isClearable
              placeholder="Select Vessel Status"
              className="outline-none border bg-transparent w-full rounded-full"
            />
          </div>
          {formData.vessel_status === "APPLIED" ? (
            <>
              <div className="w-full text-sm">
                <label htmlFor="vessel_type" className="block font-medium mb-1">
                  Vessel Type
                </label>
                <Select
                  styles={customStyles}
                  name="vessel_type"
                  value={vesselTypeOptions.find((option) => option.value === formData.vessel_type)}
                  onChange={handleSelectChange}
                  options={vesselTypeOptions}
                  isClearable
                  placeholder="Select Vessel Type"
                  className="outline-none border bg-transparent w-full rounded-full"
                />
              </div>

              <div className="w-full text-sm">
                <label htmlFor="vessel_number" className="block font-medium mb-1">
                  Vessel Number
                </label>
                <input
                  type="text"
                  name="vessel_number"
                  value={formData.vessel_number}
                  onChange={handleInputChange}
                  placeholder="Vessel Number"
                  className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
                />
              </div>
            </>
          ) : null}
          <div className="w-full text-sm">
            <label htmlFor="dhl_charges" className="block font-medium mb-1">
              DHL Charges
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              name="dhl_charges"
              value={formData.dhl_charges}
              onChange={handleInputChange}
              placeholder="DHL Charges"
              className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
            />
          </div>

          <div className="w-full text-sm">
            <label htmlFor="repairing_charges" className="block font-medium mb-1">
              Repairing Charges
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              name="repairing_charges"
              value={formData.repairing_charges}
              onChange={handleInputChange}
              placeholder="Repairing Charges"
              className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
            />
          </div>

          {/* Other fields */}
          {Object.keys(formData).map((key) =>
            [
              "agency",
              "agent",
              "auction_house",
              "buyer",
              "vessel_status",
              "vessel_type",
              "vessel_number",
              "dhl_charges",
              "repairing_charges",
            ].includes(key) ? null : (
              <div className="w-full text-sm" key={key}>
                <label htmlFor={key} className="block  font-medium mb-1">
                  {key.replace("_", " ").toUpperCase()}
                </label>
                {["ec", "as_doc", "bl", "psi", "dhl", "ky", "co", "pc"].includes(key) ? (
                  <input
                    type="file"
                    name={key}
                    onChange={handleInputChange}
                    accept=".pdf,.jpg,.png"
                    className="outline-none border bg-transparent px-3 py-2 rounded-full w-full type-file"
                  />
                ) : ["etd", "eta"].includes(key) ? (
                  <input
                    type="date"
                    name={key}
                    value={formData[key]}
                    onChange={handleInputChange}
                    className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
                  />
                ) : [
                    "buying_price",
                    "storage_charges",
                    "a2b_charges",
                    "inland_transportation",
                    "sale_price",
                    "cubic_meters",
                    "mileage",
                    "year",
                  ].includes(key) ? (
                  <input
                    type="number"
                    step={1}
                    min={0}
                    name={key}
                    value={formData[key]}
                    onChange={handleInputChange}
                    placeholder={key.replace("_", " ").toUpperCase()}
                    className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
                  />
                ) : (
                  <input
                    type="text"
                    name={key}
                    value={formData[key]}
                    onChange={handleInputChange}
                    placeholder={key.replace("_", " ").toUpperCase()}
                    className="outline-none border bg-transparent px-3 py-2 rounded-full w-full"
                  />
                )}
              </div>
            ),
          )}

          <div className="w-full flex items-center justify-center">
            <Button type="primary" htmlType="submit">
              {editingDocId ? "Update Document" : "Save Document"}
            </Button>
          </div>
        </form>
      )}

      {!showForm && (
        <div className="overflow-x-auto mt-6 text-left">
          <Table
            columns={columns}
            dataSource={filteredDocuments}
            rowKey="id"
            className="mt-4"
            pagination={{ pageSize: 10 }}
          />
        </div>
      )}
    </div>
  )
}

export default AgencyDocuments

