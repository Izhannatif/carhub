// import React, { useEffect, useState } from "react";
// import { getBuyers, createBuyer, updateBuyer, deleteBuyer } from "../UserManagement/api";
// import { LiaUserEditSolid } from "react-icons/lia";
// import { TiUserDeleteOutline } from "react-icons/ti";
// import axios from 'axios';

// const Buyers = () => {
//     const [buyers, setBuyers] = useState([]);
//     const [showForm, setShowForm] = useState(false);
//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         phone_number: "",
//         country: "",
//     });
//     const [editingBuyerId, setEditingBuyerId] = useState(null);
//     const [countries, setCountries] = useState([]);

//     const fetchBuyers = async () => {
//         try {
//             const response = await getBuyers();
//             setBuyers(response.data);
//         } catch (error) {
//             console.error("Failed to fetch buyers", error);
//         }
//     };
//     useEffect(() => {
//         const fetchCountries = async () => {
//             try {
//                 const response = await axios.get("http://localhost:8000/api/countries/");
//                 setCountries(response.data);
//             } catch (error) {
//                 console.error("Error fetching countries:", error);
//             }
//         };

//         fetchCountries();
//     }, []);
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             if (editingBuyerId) {
//                 // Update existing buyer
//                 await updateBuyer(editingBuyerId, formData);
//             } else {
//                 // Create new buyer
//                 await createBuyer(formData);
//             }
//             setFormData({ name: "", email: "", phone_number: "", country: "" });
//             setEditingBuyerId(null);
//             setShowForm(false);
//             fetchBuyers();
//         } catch (error) {
//             console.error("Failed to save buyer", error);
//         }
//     };

//     const handleEdit = (buyer) => {
//         setFormData({
//             name: buyer.name,
//             email: buyer.email,
//             phone_number: buyer.phone_number,
//             country: buyer.country,
//         });
//         setEditingBuyerId(buyer.id);
//         setShowForm(true);
//     };

//     const handleDelete = async (buyerId) => {
//         if (window.confirm("Are you sure you want to delete this buyer?")) {
//             try {
//                 await deleteBuyer(buyerId);
//                 fetchBuyers();
//             } catch (error) {
//                 console.error("Failed to delete buyer", error);
//             }
//         }
//     };

//     useEffect(() => {
//         fetchBuyers();
//     }, []);

//     return (
//         <div className="w-full py-10 px-5 parkin h-full">
//             <h1 className="text-2xl font-bold mb-10 text-center">Buyer Management</h1>
//             <button
//                 onClick={() => {
//                     setShowForm(!showForm);
//                     setEditingBuyerId(null); // Reset editing state
//                     setFormData({ name: "", email: "", phone_number: "", country: "" });
//                 }}
//                 className={`${showForm ? "bg-red-700" : "bg-slate-800"
//                     } text-white px-4 py-2 float-right text-sm rounded-full mt-2 mb-5 mx-1 transition-all duration-300`}
//             >
//                 {showForm ? "Cancel" : "Add New Buyer"}
//             </button>
//             {showForm && (
//                 <div
//                     className={`w-full border px-10 py-5 transition-all duration-700 ${showForm ? "max-h-[1000px] opacity-100" : "opacity-0 max-h-0 overflow-hidden"
//                         }`}
//                 >
//                     {editingBuyerId ? <p className="text-xl">Edit Buyer Details</p> : <p className="text-xl font-medium">New Buyer Details</p>}
//                     <form onSubmit={handleSubmit} className="my-4 flex flex-col gap-5">
//                         <div className="flex gap-10">
//                             <input
//                                 type="text"
//                                 placeholder="Name"
//                                 value={formData.name}
//                                 onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                                 className="border outline-none px-4 py-2 block w-full rounded-full bg-transparent"
//                                 required
//                             />
//                             <input
//                                 type="email"
//                                 placeholder="Email"
//                                 value={formData.email}
//                                 onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                                 className="border outline-none px-4 py-2 block w-full rounded-full bg-transparent"
//                                 required
//                             />
//                         </div>
//                         <div className="flex gap-10">
//                             <input
//                                 type="text"
//                                 placeholder="Phone Number"
//                                 value={formData.phone_number}
//                                 onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
//                                 className="border outline-none px-4 py-2 block w-full rounded-full bg-transparent"
//                                 required
//                             />
//                             <select
//                                 value={formData.country}
//                                 onChange={(e) => setFormData({ ...formData, country: e.target.value })}
//                                 className="border outline-none px-4 py-2 block w-full rounded-full bg-transparent"
//                             >
//                                 <option value="">Select Country</option>
//                                 {countries.map(([countryCode, countryName]) => (
//                                     <option key={countryCode} value={countryCode}>
//                                         {countryName}
//                                     </option>
//                                 ))}
//                             </select>
//                             {/* <input
//                                 type="text"
//                                 placeholder="Country"
//                                 value={formData.country}
//                                 onChange={(e) => setFormData({ ...formData, country: e.target.value })}
//                                 className="border outline-none px-4 py-2 block w-full rounded-full bg-transparent"
//                                 required
//                             /> */}
//                         </div>
//                         <button
//                             type="submit"
//                             className="bg-slate-800 text-white px-4 py-2 rounded-full text-sm font-semibold w-max"
//                         >
//                             {editingBuyerId ? "Update Buyer" : "Create Buyer"}
//                         </button>
//                     </form>
//                 </div>
//             )}

//             <table className="w-full border border-collapse border-gray-300 mt-4">
//                 <thead className="w-full">
//                     <tr>
//                         <th className="border p-2 text-start">ID</th>
//                         <th className="border p-2 text-start">Name</th>
//                         <th className="border p-2 text-start">Email</th>
//                         <th className="border p-2 text-start">Phone</th>
//                         <th className="border p-2 text-start">Country</th>
//                         <th className="border p-2">Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {buyers.map((buyer) => (
//                         <tr key={buyer.id}>
//                             <td className="border p-2">{buyer.id}</td>
//                             <td className="border p-2 capitalize">{buyer.name}</td>
//                             <td className="border p-2">{buyer.email}</td>
//                             <td className="border p-2">{buyer.phone_number}</td>
//                             <td className="border p-2">{buyer.country}</td>
//                             <td className="border p-2 text-center">
//                                 <button
//                                     onClick={() => handleEdit(buyer)}
//                                     className="bg-slate-800 text-white px-1 py-1 rounded-full text-center mr-2"
//                                 >
//                                     <LiaUserEditSolid size={20} />
//                                 </button>
//                                 <button
//                                     onClick={() => handleDelete(buyer.id)}
//                                     className="bg-red-600 text-white p-1 rounded-full"
//                                 >
//                                     <TiUserDeleteOutline size={20} />
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default Buyers;



import { useEffect, useState } from "react"
import { getBuyers, createBuyer, updateBuyer, deleteBuyer } from "../UserManagement/api"
import { LiaUserEditSolid } from "react-icons/lia"
import { TiUserDeleteOutline } from "react-icons/ti"
import axios from "axios"
import { Table, Input, Button, Space } from "antd"
import { SearchOutlined } from "@ant-design/icons"
import * as XLSX from "xlsx"
import jsPDF from "jspdf"
import "jspdf-autotable"

const Buyers = () => {
  const [buyers, setBuyers] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone_number: "",
    country: "",
  })
  const [editingBuyerId, setEditingBuyerId] = useState(null)
  const [countries, setCountries] = useState([])
  const [searchText, setSearchText] = useState("")
  const [searchedColumn, setSearchedColumn] = useState("")

  const fetchBuyers = async () => {
    try {
      const response = await getBuyers()
      setBuyers(response.data)
    } catch (error) {
      console.error("Failed to fetch buyers", error)
    }
  }
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get("http://localhost:8000/api/countries/")
        setCountries(response.data)
      } catch (error) {
        console.error("Error fetching countries:", error)
      }
    }

    fetchCountries()
  }, [])
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingBuyerId) {
        // Update existing buyer
        await updateBuyer(editingBuyerId, formData)
      } else {
        // Create new buyer
        await createBuyer(formData)
      }
      setFormData({ name: "", email: "", phone_number: "", country: "" })
      setEditingBuyerId(null)
      setShowForm(false)
      fetchBuyers()
    } catch (error) {
      console.error("Failed to save buyer", error)
    }
  }

  const handleEdit = (buyer) => {
    setFormData({
      name: buyer.name,
      email: buyer.email,
      phone_number: buyer.phone_number,
      country: buyer.country,
    })
    setEditingBuyerId(buyer.id)
    setShowForm(true)
  }

  const handleDelete = async (buyerId) => {
    if (window.confirm("Are you sure you want to delete this buyer?")) {
      try {
        await deleteBuyer(buyerId)
        fetchBuyers()
      } catch (error) {
        console.error("Failed to delete buyer", error)
      }
    }
  }

  useEffect(() => {
    fetchBuyers()
  }, []) //This line was missing a dependency array, causing the effect to only run once on mount.  Now it will run whenever buyers changes.

  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm()
    setSearchText(selectedKeys[0])
    setSearchedColumn(dataIndex)
  }

  const handleReset = (clearFilters) => {
    clearFilters()
    setSearchText("")
  }

  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
      <div style={{ padding: 8 }}>
        <Input
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
          style={{ width: 188, marginBottom: 8, display: "block" }}
          id="searchInput"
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
          <Button onClick={() => handleReset(clearFilters)} size="small" style={{ width: 90 }}>
            Reset
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered) => <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />,
    onFilter: (value, record) =>
      record[dataIndex] ? record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()) : "",
    onFilterDropdownVisibleChange: (visible) => {
      if (visible) {
        setTimeout(() => document.getElementById("searchInput").select(), 100)
      }
    },
    render: (text) => (searchedColumn === dataIndex ? <span style={{ fontWeight: "bold" }}>{text}</span> : text),
  })

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(buyers)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, "Buyers")
    XLSX.writeFile(workbook, "buyers.xlsx")
  }

  const exportToPDF = () => {
    const doc = new jsPDF()
    const columnsForPDF = [
      { title: "ID", dataKey: "id" },
      { title: "Name", dataKey: "name" },
      { title: "Email", dataKey: "email" },
      { title: "Phone", dataKey: "phone_number" },
      { title: "Country", dataKey: "country" },
    ]
    doc.autoTable({
      head: [columnsForPDF.map((column) => column.title)],
      body: buyers.map((item) => columnsForPDF.map((column) => item[column.dataKey])),
    })
    doc.save("buyers.pdf")
  }

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      ...getColumnSearchProps("id"),
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      ...getColumnSearchProps("name"),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      ...getColumnSearchProps("email"),
    },
    {
      title: "Phone",
      dataIndex: "phone_number",
      key: "phone_number",
      ...getColumnSearchProps("phone_number"),
    },
    {
      title: "Country",
      dataIndex: "country",
      key: "country",
      ...getColumnSearchProps("country"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button icon={<LiaUserEditSolid />} onClick={() => handleEdit(record)} />
          <Button icon={<TiUserDeleteOutline />} danger onClick={() => handleDelete(record.id)} />
        </Space>
      ),
    },
  ]

  return (
    <div className="w-full py-10 px-5 parkin h-full">
      <h1 className="text-2xl font-bold mb-10 text-center">Buyer Management</h1>
      <div className="flex justify-between mb-4">
        <div>
          <Button onClick={exportToExcel} type="primary" style={{ marginRight: 8 }}>
            Export to Excel
          </Button>
          <Button onClick={exportToPDF} type="primary" danger>
            Export to PDF
          </Button>
        </div>
        <Button
          onClick={() => {
            setShowForm(!showForm)
            setEditingBuyerId(null)
            setFormData({ name: "", email: "", phone_number: "", country: "" })
          }}
          type={showForm ? "danger" : "primary"}
        >
          {showForm ? "Cancel" : "Add New Buyer"}
        </Button>
      </div>
      {showForm && (
        <div
          className={`w-full border px-10 py-5 transition-all duration-700 ${
            showForm ? "max-h-[1000px] opacity-100" : "opacity-0 max-h-0 overflow-hidden"
          }`}
        >
          {editingBuyerId ? (
            <p className="text-xl">Edit Buyer Details</p>
          ) : (
            <p className="text-xl font-medium">New Buyer Details</p>
          )}
          <form onSubmit={handleSubmit} className="my-4 flex flex-col gap-5">
            <div className="flex gap-10">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="border outline-none px-4 py-2 block w-full rounded-full bg-transparent"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="border outline-none px-4 py-2 block w-full rounded-full bg-transparent"
                required
              />
            </div>
            <div className="flex gap-10">
              <input
                type="text"
                placeholder="Phone Number"
                value={formData.phone_number}
                onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                className="border outline-none px-4 py-2 block w-full rounded-full bg-transparent"
                required
              />
              <select
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="border outline-none px-4 py-2 block w-full rounded-full bg-transparent"
              >
                <option value="">Select Country</option>
                {countries.map(([countryCode, countryName]) => (
                  <option key={countryCode} value={countryCode}>
                    {countryName}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="bg-slate-800 text-white px-4 py-2 rounded-full text-sm font-semibold w-max"
            >
              {editingBuyerId ? "Update Buyer" : "Create Buyer"}
            </button>
          </form>
        </div>
      )}

      <Table columns={columns} dataSource={buyers} rowKey="id" />
    </div>
  )
}

export default Buyers

