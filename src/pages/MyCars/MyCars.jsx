import React, { useState, useEffect } from "react";
import { Link } from 'react-router';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import Loading from "../../components/Loading/Loading";

const COLORS = ["#8884d8", "#82ca9d", "#ffc658"];

const MyCars = ({ myCarPromise }) => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadCars = async () => {
            const data = await myCarPromise;
            setCars(data);
            setLoading(false);
        };
        loadCars();
    }, [myCarPromise]);

    const handleEdit = (id) => {
        console.log("Edit car with ID:", id);
        // Navigation or modal logic goes here
    };

    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this car?");
        if (confirmDelete) {
            setCars((prev) => prev.filter((car) => car.id !== id));
            // Optionally call API to delete on backend
        }
    };

    if (loading)
        return <Loading />;

    if (cars.length === 0)
        return <p className="text-center py-10 text-xl font-semibold">You haven't added any cars yet.</p>;

    const barData = cars.map((car) => ({
        name: car.model,
        price: car.price,
    }));

    return (
        <div className="container mx-auto lg:px-[120px] px-[20px] md:px-[50px] py-[55px]">
            <h1 className="text-2xl font-bold mb-6 text-center sm:text-left">My Cars</h1>

            {/* Chart */}
            <div className="bg-white rounded-lg shadow p-6 mb-10">
                <h2 className="text-lg font-semibold mb-4">Price Comparison</h2>
                <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={barData}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="price" fill="#8884d8" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full border rounded-md text-sm sm:text-base">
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
                        {cars.map((car, index) => (
                            <tr key={car.id || index} className="hover:bg-gray-50 transition">
                                <td className="p-3 border">{index + 1}</td>
                                <td className="p-3 border">
                                    <img
                                        src={car.imageUrl || "https://via.placeholder.com/80"}
                                        alt={car.model}
                                        className="w-16 h-10 object-cover rounded"
                                    />
                                </td>
                                <td className="p-3 border">{car.model}</td>
                                <td className="p-3 border">${car.price}</td>
                                <td className="p-3 border space-x-2">

                                    <Link to={`/show-booking/${car?._id}`}>
                                        <button
                                            onClick={() => handleEdit(car.id)}
                                            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                                        >
                                            View Booking
                                        </button>
                                    </Link>

                                    <button
                                        onClick={() => handleDelete(car.id)}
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

export default MyCars;