import React, { useState, useEffect } from "react";
import { assignBuyers, getUsers, getBuyers, fetchAssignedBuyers, deleteAssignment } from "../UserManagement/api";
import { IoClose } from "react-icons/io5";
import { AiOutlineUsergroupAdd } from "react-icons/ai";
import { toast } from "react-toastify";

const AssignBuyersPage = () => {
    const [users, setUsers] = useState([]);
    const [buyers, setBuyers] = useState([]);
    const [filteredBuyers, setFilteredBuyers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedBuyers, setSelectedBuyers] = useState([]);
    const [assignedAgentBuyers, setAssignedAgentBuyers] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(false);

    // Fetch users and buyers on mount
    useEffect(() => {
        const loadUsersAndBuyers = async () => {
            try {
                const userResponse = await getUsers();
                setUsers(userResponse.data.filter(user => user.user_type === "USER"));
                const buyerResponse = await getBuyers();
                setBuyers(buyerResponse.data);
                setFilteredBuyers(buyerResponse.data);

            } catch (error) {
                console.error("Error loading data:", error);
            }
        };

        loadUsersAndBuyers();
    }, []);

    // Fetch assigned buyers for the selected user
    useEffect(() => {
        if (selectedUser) {
            const loadAssignedBuyers = async () => {
                try {
                    const response = await fetchAssignedBuyers(selectedUser.id);
                    setAssignedAgentBuyers(response.data);
                } catch (error) {
                    console.error("Error fetching assigned buyers:", error);
                }
            };
            loadAssignedBuyers();
        }
    }, [selectedUser]);

    // Filter buyers based on search query
    useEffect(() => {
        const filtered = buyers.filter(buyer =>
            buyer.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredBuyers(filtered);
    }, [searchQuery, buyers]);

    // Filter out already assigned buyers and selected buyers from the dropdown
    const availableBuyers = filteredBuyers.filter(
        buyer => !assignedAgentBuyers.some(ab => {
            ab.buyer_id === buyer.id
        }) && !selectedBuyers.includes(buyer.id)
    );


    const toggleBuyer = (buyerId) => {
        const isAlreadyAssigned = assignedAgentBuyers.some(
            (assignment) => assignment.buyer_id === buyerId
        );
        if (isAlreadyAssigned) {
            toast.error("Buyer is already assigned.");
            return;
        }

        // Toggle the buyer selection
        if (selectedBuyers.includes(buyerId)) {
            setSelectedBuyers(selectedBuyers.filter((id) => id !== buyerId));
        } else {
            setSelectedBuyers([...selectedBuyers, buyerId]);
        }
    };

    // Remove buyer from the agent
    const handleRemoveBuyer = async buyerId => {
        try {
            const assignmentToRemove = assignedAgentBuyers.find(assignment => assignment.buyer.id === buyerId);
            if (assignmentToRemove) {
                console.log(assignmentToRemove.id);
                await deleteAssignment(assignmentToRemove.id);
                console.log(assignedAgentBuyers)
                setAssignedAgentBuyers(assignedAgentBuyers.filter(assignment => assignment.id !== assignmentToRemove.id));
                toast.success("Buyer unassigned.")
            }
        } catch (error) {
            console.error("Error removing buyer:", error);
        }
    };

    // Handle buyer assignment submission
    const handleSubmit = async () => {
        if (!selectedUser || selectedBuyers.length === 0) return;
        setLoading(true);

        try {
            const payload = selectedBuyers.map(buyerId => ({
                user: selectedUser.id,
                buyer: buyerId
            }));
            console.log(payload);
            await assignBuyers(payload);
            toast.success("Buyers assigned successfully!");
            setSelectedUser(null);
            setSelectedBuyers([]);
        } catch (error) {
            console.error("Error assigning buyers:", error);
            toast.error("Failed to assign buyers. try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full px-6 py-10 parkin">
            <h1 className="text-2xl font-semibold mb-5 text-center">Assign Buyers to Users</h1>

            {selectedUser && (
                <div className="p-4 rounded-3xl border mb-6">
                    <div className="flex w-full justify-between ">
                        <h2 className="text-md mb-2">Assigning Buyers to: <span className="text-lg capitalize font-semibold"> {selectedUser.username}</span></h2>
                        <div
                            onClick={() => {
                                setSelectedUser(null);
                            }}
                            className="h-6 w-6 border text-white bg-red-600 rounded-full flex items-center justify-center pointer-events-auto cursor-pointer">
                            <IoClose size={15} className="" />
                        </div>
                    </div>

                    <input
                        type="text"
                        placeholder="Search buyers..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="border p-2 mb-4 w-full rounded-full bg-transparent"
                    />

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">Select Buyers</label>
                        <select
                            className="border p-2 rounded-3xl bg-transparent w-full outline-none"
                            multiple
                            value={[]}
                            onChange={(e) => toggleBuyer(parseInt(e.target.value))}
                        >
                            {availableBuyers.map(buyer => (
                                <option key={buyer.id} value={buyer.id}>
                                    {buyer.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {selectedBuyers.map(buyerId => {
                            const buyer = buyers.find(b => b.id === buyerId);
                            return buyer ? (
                                <div
                                    key={buyer.id}
                                    className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border bg-green-500 text-white"
                                >
                                    {buyer.name}
                                    <IoClose
                                        className="cursor-pointer "
                                        onClick={() => toggleBuyer(buyer.id)}
                                    />
                                </div>
                            ) : null;
                        })}
                    </div>
                    <p className="text-sm font-semibold py-3">Previously Assigned Buyers</p>
                    <div className="w-full border h-full flex gap-2 p-4 rounded-full">
                        {assignedAgentBuyers.length > 0 ? (
                            assignedAgentBuyers.map((ab, i) => (
                                <div key={i} className="flex flex-row text-white text-sm">
                                    <div className="flex items-center rounded-full w-max px-3 py-1 bg-slate-900 gap-5">
                                        <div>
                                            <p>{ab.buyer_name}</p>
                                        </div>
                                        <div>
                                            <IoClose
                                                className="cursor-pointer pointer-events-auto"
                                                onClick={() => handleRemoveBuyer(ab.buyer.id)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-sm font-medium text-gray-500">No Buyers Assigned.</p>
                        )}
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="mt-4 bg-slate-900 text-white px-6 py-2 rounded-full shadow hover:bg-slate-800 disabled:bg-gray-400 transition-all duration-200"
                    >
                        {loading ? "Assigning..." : "Assign Buyers"}
                    </button>
                </div>
            )}

            <div className="">
                <table className="w-full border  border-collapse mt-5">
                    <thead className="w-full">
                        <tr className="border-b ">
                            <th className="px-4 py-2 text-start">ID</th>
                            <th className="px-4 py-2 text-start">Username</th>
                            <th className="px-4 py-2 text-start">Email</th>
                            <th className="px-4 py-2 text-start">Role</th>
                            <th className="px-4 py-2 ">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="border-b">
                                <td className="px-4 py-2">{user.id}</td>
                                <td className="px-4 py-2">{user.username}</td>
                                <td className="px-4 py-2">{user.email}</td>
                                <td className="px-4 py-2">
                                    {user.user_type === "USER" ? "Agent" : ""}
                                </td>
                                <td className="px-4 py-2 text-center">
                                    <button
                                        onClick={() => {
                                            setSelectedUser(user);
                                            setSelectedBuyers([]);
                                        }}
                                        className="rounded-full bg-slate-900 text-white px-3 py-2  shadow hover:bg-slate-800 text-sm transition-all duration-200"
                                    >
                                        <div className="flex gap-3 items-center">
                                            Assign Buyer
                                            <AiOutlineUsergroupAdd size={15} />
                                        </div>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AssignBuyersPage;
