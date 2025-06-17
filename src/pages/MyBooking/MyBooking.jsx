import { use } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

const MyBooking = ({ myBookingPromise }) => {
    const bookings = use(myBookingPromise);

    const handleEdit = (id) => {
        console.log("Edit booking with ID:", id);
    };

    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this booking?");
        if (confirmDelete) {
            console.log("Deleted booking ID:", id);
            // Delete logic here
        }
    };

    if (!bookings)
        return <p className="text-center py-10 text-xl font-semibold">Loading your bookings...</p>;

    if (bookings.length === 0)
        return <p className="text-center py-10 text-xl font-semibold">You haven't made any bookings yet.</p>;

    // Prepare BarChart data: count by status
    const statusCount = bookings.reduce((acc, booking) => {
        acc[booking.status] = (acc[booking.status] || 0) + 1;
        return acc;
    }, {});

    const barData = Object.entries(statusCount).map(([status, count]) => ({
        status,
        count,
    }));

    return (
        <div className="container mx-auto lg:px-[120px] md:px-[50px] px-[20px] py-[55px]">
            <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

            {/* Bar Chart */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="bg-white rounded-lg shadow p-6">
                    <h2 className="text-lg font-semibold mb-4">Booking Status Overview</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={barData}>
                            <XAxis dataKey="status" />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="count" fill="#82ca9d" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Booking Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full border rounded-md text-sm">
                    <thead className="bg-gray-100 text-left">
                        <tr>
                            <th className="p-3 border">#</th>
                            <th className="p-3 border">Image</th>
                            <th className="p-3 border">Model</th>
                            <th className="p-3 border">Price</th>
                            <th className="p-3 border">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map((booking, index) => (
                            <tr key={booking.id || index} className="hover:bg-gray-50 transition">
                                <td className="p-3 border">{index + 1}</td>
                                <td className="p-3 border">
                                    <img
                                        src={booking.imageUrl || "https://via.placeholder.com/60x40"}
                                        alt="Car"
                                        className="h-[40px] w-[60px] object-cover rounded-md"
                                    />
                                </td>
                                <td className="p-3 border">{booking.model}</td>
                                <td className="p-3 border">${booking.price}</td>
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