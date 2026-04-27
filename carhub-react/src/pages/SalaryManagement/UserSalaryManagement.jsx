// import React, { useState, useEffect } from "react"
// import { Table, Button, Modal, Form, Input, Select, InputNumber, message } from "antd"
// import { getUserSalaries, updateUserSalary, addUserSalary, getUsers, getUsersTypeUser } from "../UserManagement/api"

// // const UserSalaryManagement = () => {
// //     const [users, setUsers] = useState([])
// //     const [isLoading, setIsLoading] = useState(true)
// //     const [isModalVisible, setIsModalVisible] = useState(false)
// //     const [currentUser, setCurrentUser] = useState(null)
// //     const [form] = Form.useForm()

// //     useEffect(() => {
// //       fetchUsers()
// //     }, [])

// //     const fetchUsers = async () => {
// //       setIsLoading(true)
// //       try {
// //         const data = await getUserSalaries()
// //         setUsers(data)
// //         console.log(data);
// //       } catch (error) {
// //         console.error("Failed to fetch users:", error)
// //         message.error("Failed to fetch users")
// //       }
// //       setIsLoading(false)
// //     }

// //     const handleEdit = (user) => {
// //       setCurrentUser(user)
// //       form.setFieldsValue(user)
// //       setIsModalVisible(true)
// //     }

// //     const handleAdd = () => {
// //       setCurrentUser(null)
// //       form.resetFields()
// //       setIsModalVisible(true)
// //     }

// //     const handleSubmit = async () => {
// //       try {
// //         const values = await form.validateFields()
// //         if (currentUser) {
// //           await updateUserSalary(currentUser.id, values)
// //           message.success("User salary updated successfully")
// //         } else {
// //           await addUserSalary(values)
// //           message.success("User salary added successfully")
// //         }
// //         setIsModalVisible(false)
// //         fetchUsers()
// //       } catch (error) {
// //         console.error("Failed to save user salary:", error)
// //         message.error("Failed to save user salary")
// //       }
// //     }

// //     const columns = [
// //       {
// //         title: "Username",
// //         dataIndex: "username",
// //         key: "username",
// //       },
// //       {
// //         title: "Position",
// //         dataIndex: "position",
// //         key: "position",
// //       },
// //       {
// //         title: "Base Salary",
// //         dataIndex: "base_salary",
// //         key: "base_salary",
// //       },
// //       {
// //         title: "Commission Rate",
// //         dataIndex: "commission_rate",
// //         key: "commission_rate",
// //         render: (text) => `${text}%`,
// //       },
// //       {
// //         title: "Actions",
// //         key: "actions",
// //         render: (_, record) => <Button onClick={() => handleEdit(record)}>Edit</Button>,
// //       },
// //     ]

// //     return (
// //       <div style={{ padding: "24px" }}>
// //         <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "16px" }}>User Salary Management</h1>
// //         <Button onClick={handleAdd} type="primary" style={{ marginBottom: "16px" }}>
// //           Add New User Salary
// //         </Button>
// //         <Table columns={columns} dataSource={users} rowKey="id" loading={isLoading} />
// //         <Modal
// //           title={currentUser ? "Edit User Salary" : "Add User Salary"}
// //           visible={isModalVisible}
// //           onOk={handleSubmit}
// //           onCancel={() => setIsModalVisible(false)}
// //         >
// //           <Form form={form} layout="vertical">
// //             <Form.Item
// //               name="username"
// //               label="Username"
// //               rules={[{ required: true, message: "Please input the username!" }]}
// //             >
// //               <Input />
// //             </Form.Item>
// //             <Form.Item
// //               name="position"
// //               label="Position"
// //               rules={[{ required: true, message: "Please input the position!" }]}
// //             >
// //               <Input />
// //             </Form.Item>
// //             <Form.Item
// //               name="base_salary"
// //               label="Base Salary"
// //               rules={[{ required: true, message: "Please input the base salary!" }]}
// //             >
// //               <InputNumber min={0} step={0.01} style={{ width: "100%" }} />
// //             </Form.Item>
// //             <Form.Item
// //               name="commission_rate"
// //               label="Commission Rate (%)"
// //               rules={[{ required: true, message: "Please input the commission rate!" }]}
// //             >
// //               <InputNumber min={0} max={100} step={0.01} style={{ width: "100%" }} />
// //             </Form.Item>
// //           </Form>
// //         </Modal>
// //       </div>
// //     )
// //   }

// //   export default UserSalaryManagement



// const { Option } = Select

// const UserSalaryManagement = () => {
//     const [salaries, setSalaries] = useState([])
//     const [users, setUsers] = useState([])
//     const [isLoading, setIsLoading] = useState(true)
//     const [isModalVisible, setIsModalVisible] = useState(false)
//     const [currentSalary, setCurrentSalary] = useState(null)
//     const [form] = Form.useForm()

//     useEffect(() => {
//         fetchSalaries()
//         fetchUsers()
//     }, [])

//     const fetchSalaries = async () => {
//         setIsLoading(true)
//         try {
//             const data = await getUserSalaries()
//             setSalaries(data)
//         } catch (error) {
//             console.error("Failed to fetch salaries:", error)
//             message.error("Failed to fetch salaries")
//         }
//         setIsLoading(false)
//     }

//     const fetchUsers = async () => {
//         try {
//             const data = await getUsersTypeUser()
//             setUsers(data)
//             console.log(data)
//         } catch (error) {
//             console.error("Failed to fetch users:", error)
//             message.error("Failed to fetch users")
//         }
//     }

//     const handleEdit = (salary) => {
//         console.log(salary)
//         setCurrentSalary(salary)
//         form.setFieldsValue({
//             user: salary.id,
//             position: salary.position,
//             base_salary: salary.base_salary,
//             commission_rate: salary.commission_rate,
//         })
//         setIsModalVisible(true)
//     }

//     const handleAdd = () => {
//         setCurrentSalary(null)
//         form.resetFields()
//         setIsModalVisible(true)
//     }

//     const handleSubmit = async () => {
//         try {
//             const values = await form.validateFields()
//             if (currentSalary) {
//                 await updateUserSalary(currentSalary.id, values)
//                 message.success("User salary updated successfully")
//             } else {
//                 await addUserSalary(values)
//                 message.success("User salary added successfully")
//             }
//             setIsModalVisible(false)
//             fetchSalaries()
//         } catch (error) {
//             console.error("Failed to save user salary:", error)
//             message.error("Failed to save user salary")
//         }
//     }

//     const columns = [
//         {
//             title: "ID",
//             dataIndex: "id",
//             key: "id",
//         },
//         {
//             title: "Username",
//             dataIndex: "username",
//             key: "username",
//         },
//         {
//             title: "Position",
//             dataIndex: "position",
//             key: "position",
//             render: (text) => text === null ? "Not Defined" : text,
//         },
//         {
//             title: "Base Salary",
//             dataIndex: "base_salary",
//             key: "base_salary",
//             render: (text) => `Rs ${text} /-`,

//         },
//         {
//             title: "Commission Rate",
//             dataIndex: "commission_rate",
//             key: "commission_rate",
//             render: (text) => `Rs ${text} /-`,
//         },
//         {
//             title: "Actions",
//             key: "actions",
//             render: (_, record) => <Button onClick={() => handleEdit(record)}>Edit</Button>,
//         },
//     ]

//     return (
//         <div className="container mx-auto px-10 py-10 parkin">
//             <div className="flex w-full justify-between pt-5 pb-10">
//                 <h1 className="text-2xl font-bold mb-5 ">Users Salary Management</h1>
//                 <Button onClick={handleAdd} type="primary" className="mb-5 parkin bg-slate-900">
//                     Add New User Salary
//                 </Button>
//             </div>
//             <Table className="capitalize" columns={columns} dataSource={salaries} rowKey="id" loading={isLoading} />
//             <Modal
//                 title={currentSalary ? "Edit User Salary" : "Add User Salary"}
//                 open={isModalVisible}
//                 onOk={handleSubmit}
//                 onCancel={() => setIsModalVisible(false)}
//             >
//                 <Form form={form} layout="vertical">
//                     <Form.Item name="user" label="User" rules={[{ required: true, message: "Please select a user!" }]}>
//                         <Select
//                             showSearch
//                             placeholder="Select a user"
//                             optionFilterProp="children"
//                             filterOption={(input, option) => option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
//                         >
//                             {users.map((user) => (
//                                 <Option key={user.id} value={user.id}>
//                                     {user.username}
//                                 </Option>
//                             ))}
//                         </Select>
//                     </Form.Item>
//                     <Form.Item
//                         name="position"
//                         label="Position"
//                         rules={[{ required: true, message: "Please input the position!" }]}
//                     >
//                         <Input />
//                     </Form.Item>
//                     <Form.Item
//                         name="base_salary"
//                         label="Base Salary"
//                         rules={[{ required: true, message: "Please input the base salary!" }]}
//                     >
//                         <InputNumber min={0} step={0.01} style={{ width: "100%" }} />
//                     </Form.Item>
//                     <Form.Item
//                         name="commission_rate"
//                         label="Commission Rate Per Unit"
//                         rules={[{ required: true, message: "Please input the commission rate!" }]}
//                     >
//                         <InputNumber  style={{ width: "100%" }} />
//                     </Form.Item>
//                 </Form>
//             </Modal>
//         </div>
//     )
// }

// export default UserSalaryManagement


import { useState, useEffect } from "react"
import { Table, Button, Modal, Form, Input, Select, InputNumber, message } from "antd"
import { getUserSalaries, updateUserSalary, addUserSalary, getUsersTypeUser } from "../UserManagement/api"

const { Option } = Select

const UserSalaryManagement = () => {
  const [salaries, setSalaries] = useState([])
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [currentSalary, setCurrentSalary] = useState(null)
  const [form] = Form.useForm()

  useEffect(() => {
    fetchSalaries()
    fetchUsers()
  }, [])

  const fetchSalaries = async () => {
    setIsLoading(true)
    try {
      const data = await getUserSalaries()
      setSalaries(data)
    } catch (error) {
      console.error("Failed to fetch salaries:", error)
      message.error("Failed to fetch salaries")
    }
    setIsLoading(false)
  }

  const fetchUsers = async () => {
    try {
      const data = await getUsersTypeUser()
      setUsers(data)
    } catch (error) {
      console.error("Failed to fetch users:", error)
      message.error("Failed to fetch users")
    }
  }

  const handleEdit = (salary) => {
    setCurrentSalary(salary)
    form.setFieldsValue({
      user: salary.id,
      position: salary.position,
      base_salary: salary.base_salary,
      commission_rate: salary.commission_rate,
    })
    setIsModalVisible(true)
  }

  const handleAdd = () => {
    setCurrentSalary(null)
    form.resetFields()
    setIsModalVisible(true)
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      if (currentSalary) {
        await updateUserSalary(currentSalary.id, values)
        message.success("User salary updated successfully")
      } else {
        await addUserSalary(values)
        message.success("User salary added successfully")
      }
      setIsModalVisible(false)
      fetchSalaries()
    } catch (error) {
      console.error("Failed to save user salary:", error)
      message.error("Failed to save user salary")
    }
  }

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Username",
      dataIndex: "username",
      key: "username",
    },
    {
      title: "Position",
      dataIndex: "position",
      key: "position",
      render: (text) => (text === null ? "Not Defined" : text),
    },
    {
      title: "Base Salary",
      dataIndex: "base_salary",
      key: "base_salary",
      render: (text) => `Rs ${text} /-`,
    },
    {
      title: "Commission Rate",
      dataIndex: "commission_rate",
      key: "commission_rate",
      render: (text) => `Rs ${text} /-`,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => <Button onClick={() => handleEdit(record)}>Edit</Button>,
    },
  ]

  return (
    <div className="container mx-auto px-10 py-10">
      <div className="flex w-full justify-between pt-5 pb-10">
        <h1 className="text-2xl font-bold mb-5">Users Salary Management</h1>
        <Button onClick={handleAdd} type="primary" className="mb-5 bg-slate-900">
          Add New User Salary
        </Button>
      </div>
      <Table className="capitalize" columns={columns} dataSource={salaries} rowKey="id" loading={isLoading} />
      <Modal
        title={currentSalary ? "Edit User Salary" : "Add User Salary"}
        open={isModalVisible}
        onOk={handleSubmit}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="user" label="User" rules={[{ required: true, message: "Please select a user!" }]}>
            <Select
              showSearch
              placeholder="Select a user"
              optionFilterProp="children"
              filterOption={(input, option) => option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0}
            >
              {users.map((user) => (
                <Option key={user.id} value={user.id}>
                  {user.username}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="position"
            label="Position"
            rules={[{ required: true, message: "Please input the position!" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="base_salary"
            label="Base Salary"
            rules={[{ required: true, message: "Please input the base salary!" }]}
          >
            <InputNumber min={0} step={0.01} style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item
            name="commission_rate"
            label="Commission Rate Per Unit"
            rules={[{ required: true, message: "Please input the commission rate!" }]}
          >
            <InputNumber style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default UserSalaryManagement