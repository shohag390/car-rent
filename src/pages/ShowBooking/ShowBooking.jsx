import React, { useState } from 'react';
import { useLoaderData } from 'react-router';

const ShowBooking = () => {
    const bookingsData = useLoaderData();
    const [bookings, setBookings] = useState(bookingsData);

    const handleStatusChange = (id, newStatus) => {
        setBookings(prev =>
            prev.map(booking =>
                booking.id === id ? { ...booking, status: newStatus } : booking
            )
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto bg-white shadow rounded-lg p-4 overflow-x-auto">
                <h1 className="text-2xl font-bold mb-4">All Bookings ({bookings.length})</h1>
                <table className="min-w-full border text-sm">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="p-3 border">#</th>
                            <th className="p-3 border">Image</th>
                            <th className="p-3 border">Model</th>
                            <th className="p-3 border">Price</th>
                            <th className="p-3 border">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map((booking, index) => (
                            <tr key={booking.id || index} className="hover:bg-gray-50">
                                <td className="p-3 border">{index + 1}</td>
                                <td className="p-3 border">
                                    <img
                                        src={booking.imageUrl || "https://via.placeholder.com/60x40"}
                                        alt="Car"
                                        className="h-[40px] w-[60px] object-cover rounded"
                                    />
                                </td>
                                <td className="p-3 border">{booking.model}</td>
                                <td className="p-3 border">${booking.price}</td>
                                <td className="p-3 border">
                                    <select
                                        value={booking.status}
                                        onChange={(e) =>
                                            handleStatusChange(booking.id, e.target.value)
                                        }
                                        className="border rounded p-1"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="confirmed">Confirmed</option>
                                        <option value="canceled">Canceled</option>
                                    </select>
                                </td>
                                <td className="p-3 border">
                                    <button
                                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                                    >
                                        Update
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

export default ShowBooking;