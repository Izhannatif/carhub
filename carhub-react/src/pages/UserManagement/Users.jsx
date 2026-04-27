import React, { useEffect, useState } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "./api";
import { LiaUserEditSolid } from "react-icons/lia";
import { TiUserDeleteOutline } from "react-icons/ti";

const Users = () => {
    const [users, setUsers] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        user_type: "USER",
    });
    const [editingUserId, setEditingUserId] = useState(null);

    const fetchUsers = async () => {
        try {
            const response = await getUsers();
            setUsers(response.data);
        } catch (error) {
            console.error("Failed to fetch users", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingUserId) {
                // Update existing user
                await updateUser(editingUserId, formData);
            } else {
                // Create new user
                await createUser(formData);
            }
            setFormData({ username: "", email: "", password: "", user_type: "USER" });
            setEditingUserId(null);
            setShowForm(false);
            fetchUsers();
        } catch (error) {
            console.error("Failed to save user", error);
        }
    };

    const handleEdit = (user) => {
        setFormData({
            username: user.username,
            email: user.email,
            password: "", // Password won't be pre-filled for security reasons
            user_type: user.user_type,
        });
        setEditingUserId(user.id);
        setShowForm(true);
    };

    const handleDelete = async (userId) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                await deleteUser(userId);
                fetchUsers();
            } catch (error) {
                console.error("Failed to delete user", error);
            }
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="w-full py-10 px-5 parkin h-full">
            <h1 className="text-2xl font-bold mb-10 text-center">User Management</h1>
            <button
                onClick={() => {
                    setShowForm(!showForm);
                    setEditingUserId(null); // Reset editing state
                    setFormData({ username: "", email: "", password: "", user_type: "USER" });
                }}
                className={`${showForm? 'bg-red-700' : 'bg-slate-800'} text-white px-4 py-2 float-right text-sm rounded-full mt-2 mb-5 mx-1 transition-all duration-300`}
            >
                {showForm ? "Cancel" : "Add New User"}
            </button>
            {showForm && (
                <div className={`w-full border px-10 py-5 transition-all duration-700 ${showForm? 'max-h-[1000px] opacity-100': 'opacity-0 max-h-0 overflow-hidden'}`}>
                    {editingUserId ? <p className="text-xl">Edit User Details</p> : <p className="text-xl font-medium">New User Details</p>}
                    <form onSubmit={handleSubmit} className="my-4 flex flex-col gap-5">
                        <div className="flex gap-10">
                            <input
                            
                                type="text"
                                placeholder="Username"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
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
                                type="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="border outline-none px-4 py-2 block w-full rounded-full bg-transparent"
                                required={!editingUserId} // Password required only for new users
                            />
                            <select
                                value={formData.user_type}
                                onChange={(e) => setFormData({ ...formData, user_type: e.target.value })}
                                className="border outline-none px-4 py-2 block w-full rounded-full bg-transparent"
                            >
                                <option value="USER">User</option>
                                <option value="AGENCY">Agency</option>
                                <option value="ADMIN">Admin</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            className="bg-slate-800 text-white px-4 py-2 rounded-full text-sm font-semibold w-max"
                        >
                            {editingUserId ? "Update User" : "Create User"}
                        </button>
                    </form>
                </div>
            )}

            <table className="w-full  border border-collapse border-gray-300 mt-4 ">
                <thead className="w-full">
                    <tr>
                        <th className="border p-2 text-start">ID</th>
                        <th className="border p-2 text-start">Username</th>
                        <th className="border p-2 text-start">Email</th>
                        <th className="border p-2 text-start">User Type</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td className="border p-2">{user.id}</td>
                            <td className="border p-2 capitalize">{user.username}</td>
                            <td className="border p-2">{user.email}</td>
                            <td className="border p-2 lowercase">{user.user_type}</td>
                            <td className="border p-2 text-center">
                                <button
                                    onClick={() => handleEdit(user)}
                                    className="bg-slate-800 text-white px-1 py-1 rounded-full  text-center mr-2"
                                >
                                    <LiaUserEditSolid size={20} />
                                </button>
                                <button

                                    onClick={() => handleDelete(user.id)}
                                    className="bg-red-600 text-white p-1 rounded-full"
                                >
                                    <TiUserDeleteOutline size={20} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Users;
