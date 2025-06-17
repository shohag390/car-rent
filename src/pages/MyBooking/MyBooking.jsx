import React, { useState } from "react";
import {
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";

const initialBookings = [
    {
        id: 1,
        customerName: "John Doe",
        carModel: "Toyota Corolla",
        date: "2025-06-18",
        status: "Confirmed",
    },
    {
        id: 2,
        customerName: "Jane Smith",
        carModel: "Honda Civic",
        date: "2025-06-20",
        status: "Confirmed",
    },
    {
        id: 3,
        customerName: "Ali Khan",
        carModel: "Tesla Model 3",
        date: "2025-06-22",
        status: "Cancelled",
    },
];

const COLORS = ["#00C49F", "#FFBB28", "#FF8042"];

const MyBooking = () => {
    const [bookings, setBookings] = useState(initialBookings);

    const handleEdit = (id) => {
        alert(`Edit booking ID: ${id}`);
    };

    const handleDelete = (id) => {
        setBookings(bookings.filter((b) => b.id !== id));
    };

    const pieData = [
        { name: "Confirmed", value: bookings.filter((b) => b.status === "Confirmed").length },
        { name: "Pending", value: bookings.filter((b) => b.status === "Pending").length },
        { name: "Cancelled", value: bookings.filter((b) => b.status === "Cancelled").length },
    ];

    return (
        <div className="container mx-auto lg:px-[120px] md:px-[50px] px-[20px] py-[55px]">
            <h1 className="text-2xl font-bold mb-4">My Bookings</h1>


            {/* Pie Chart */}
            <div className="bg-white rounded-lg shadow p-4 max-w-xl mx-auto mb-[40px]">
                <h2 className="text-lg font-semibold mb-2">Booking Status</h2>
                <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                        <Pie
                            data={pieData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            label
                        >
                            {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            {/* Booking Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full border rounded-md">
                    <thead className="bg-gray-200 text-left">
                        <tr>
                            <th className="p-3 border">Customer</th>
                            <th className="p-3 border">Car Model</th>
                            <th className="p-3 border">Date</th>
                            <th className="p-3 border">Status</th>
                            <th className="p-3 border">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map((booking) => (
                            <tr key={booking.id} className="hover:bg-gray-100">
                                <td className="p-3 border">{booking.customerName}</td>
                                <td className="p-3 border">{booking.carModel}</td>
                                <td className="p-3 border">{booking.date}</td>
                                <td className="p-3 border">{booking.status}</td>
                                <td className="p-3 border space-x-2">
                                    <button
                                        onClick={() => handleEdit(booking.id)}
                                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(booking.id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                    >
                                        Delete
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

export default MyBooking;