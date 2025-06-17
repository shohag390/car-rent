import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const initialCars = [
    { id: 1, model: "Toyota Corolla", price: 20000, fuel: "Petrol" },
    { id: 2, model: "Honda Civic", price: 25000, fuel: "Diesel" },
    { id: 3, model: "Tesla Model 3", price: 45000, fuel: "Electric" },
    { id: 4, model: "Tesla Model 3", price: 45000, fuel: "Electric" },
];

const COLORS = ["#8884d8", "#82ca9d", "#ffc658"];

const MyCars = () => {
    const [cars, setCars] = useState(initialCars);

    const handleDelete = (id) => {
        setCars(cars.filter((car) => car.id !== id));
    };

    const handleEdit = (id) => {
        alert(`Edit car with ID ${id}`);
    };

    // For chart data
    const barData = cars.map((car) => ({
        name: car.model,
        price: car.price,
    }));

    const pieData = [
        { name: "Petrol", value: cars.filter(c => c.fuel === "Petrol").length },
        { name: "Diesel", value: cars.filter(c => c.fuel === "Diesel").length },
        { name: "Electric", value: cars.filter(c => c.fuel === "Electric").length },
    ];

    return (
        <div className="container mx-auto lg:px-[120px] md:px-[50px] px-[20px] py-[55px]">
            <h1 className="text-2xl font-bold mb-4">My Cars</h1>


            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-[40px]">
                <div className="bg-white rounded-lg shadow p-4">
                    <h2 className="text-lg font-semibold mb-2">Price Comparison</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={barData}>
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="price" fill="#8884d8" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-lg shadow p-4">
                    <h2 className="text-lg font-semibold mb-2">Fuel Type Distribution</h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="overflow-x-auto mb-6">
                <table className="min-w-full border rounded-md">
                    <thead className="bg-gray-200 text-left">
                        <tr>
                            <th className="p-3 border">Model</th>
                            <th className="p-3 border">Price</th>
                            <th className="p-3 border">Fuel</th>
                            <th className="p-3 border">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cars.map((car) => (
                            <tr key={car.id} className="hover:bg-gray-100">
                                <td className="p-3 border">{car.model}</td>
                                <td className="p-3 border">${car.price}</td>
                                <td className="p-3 border">{car.fuel}</td>
                                <td className="p-3 border space-x-2">
                                    <button onClick={() => handleEdit(car.id)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(car.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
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