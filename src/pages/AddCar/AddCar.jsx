import axios from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";

const AddCar = () => {
    const [carData, setCarData] = useState({
        model: "",
        price: "",
        availability: "",
        registrationNumber: "",
        features: "",
        description: "",
        bookingCount: 0,
        imageUrl: "",
        location: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCarData({ ...carData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Ensure features are split and trimmed properly
        const featuresArray = carData.features
            .split(",")
            .map((feature) => feature.trim())
            .filter((f) => f !== ""); // Remove empty strings if any

        // Create a new object to send (avoid directly mutating carData)
        const carToPost = {
            ...carData,
            features: featuresArray,
            bookingCount: 0, // Ensure default if not editable
        };

        axios
            .post("http://localhost:3000/car-post", carToPost)
            .then((res) => {
                if (res.data.insertedId) {
                    toast.success("Car successfully posted!");
                } else {
                    toast.error("Something went wrong, please try again.");
                }
            })
            .catch((error) => {
                console.error("Post error:", error);
                alert("🚫 Failed to post the car. Check the console for errors.");
            });
    };

    return (
        <div className="max-w-3xl mx-auto bg-[#F8F8F8] p-8 mt-10 shadow-lg rounded-lg">
            <h2 className="text-2xl font-bold text-center mb-6">Add New Car</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                    type="text"
                    name="model"
                    placeholder="Car Model"
                    value={carData.model}
                    onChange={handleChange}
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="number"
                    name="price"
                    placeholder="Daily Rental Price"
                    value={carData.price}
                    onChange={handleChange}
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="text"
                    name="availability"
                    placeholder="Availability (yes,no)"
                    value={carData.availability}
                    onChange={handleChange}
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="text"
                    name="registrationNumber"
                    placeholder="Vehicle Registration Number"
                    value={carData.registrationNumber}
                    onChange={handleChange}
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="text"
                    name="features"
                    placeholder="Features (e.g., GPS, AC)"
                    value={carData.features}
                    onChange={handleChange}
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={carData.location}
                    onChange={handleChange}
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="text"
                    name="imageUrl"
                    placeholder="Image URL"
                    value={carData.imageUrl}
                    onChange={handleChange}
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <textarea
                    name="description"
                    placeholder="Description"
                    value={carData.description}
                    onChange={handleChange}
                    rows={3}
                    className="border border-gray-300 px-4 py-2 rounded-md w-full md:col-span-2"
                ></textarea>

                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-semibold mt-4 md:col-span-2"
                >
                    Submit Car Info
                </button>
            </form>
        </div>
    );
};

export default AddCar;