import React, { use, useEffect, useState } from "react";
import { Link } from 'react-router';
import SectionWithBb from "../../components/SectionWithBb/SectionWithBb";
import axios from "axios";
import { toast } from "react-toastify";

const MyCars = ({ myCarPromise }) => {
    const loadedCars = use(myCarPromise);
    const [cars, setCars] = useState([]);

    useEffect(() => {
        setCars(loadedCars);
    }, [loadedCars]);


    const handleDelete = (id) => {
        axios
            .delete(`https://server-snowy-chi.vercel.app/cars/${id}`)
            .then((res) => {
                if (res.data.deletedCount > 0) {
                    toast.success("Car deleted successfully!");
                    setCars(prevCars => prevCars.filter(car => car._id !== id));
                } else {
                    toast.error("Failed to delete car.");
                }
            })
            .catch((err) => {
                console.error("Delete Error:", err);
                toast.error("Something went wrong.");
            });
    };

    return (
        <div className="">
            <SectionWithBb
                header={"List of All Posted Cars"}
                taitle={" Here you can view all the cars you have posted for rent."}
                path={'My Car'} />


            {/* Table */}
            <div className="overflow-x-auto container mx-auto lg:px-[120px] px-[20px] md:px-[50px] pb-[55px] pt-[50px]">
                <div className="pb-[20px] flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <div className="flex items-center justify-between flex-wrap gap-3">
                            <h4 className="font-bold text-[20px]">My Posted Cars: {cars.length}</h4>
                        </div>
                        <p className="text-gray-600 mt-2 text-sm md:text-base">
                            Below is a list of all the cars you've added. You can manage your posts, view booking details.
                        </p>
                    </div>

                    {/* Action Button (Right Side) */}
                    <div>
                        <Link to="/add-car">
                            <button
                                className="relative lg:px-[30px] px-[20px] lg:py-[10px] py-[7px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                                <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                                <span className="relative z-10">
                                    + Add New Car
                                </span>
                            </button>
                        </Link>
                    </div>
                </div>

                <table data-aos="fade-up" className="w-full border rounded-md border-[#817F91] text-sm sm:text-base">
                    <thead className="bg-[#e9e9e9] text-left">
                        <tr>
                            <th className="p-[15px] border border-[#817F91] text-center w-[5%]">#</th>
                            <th className="p-[15px] border border-[#817F91] text-center w-[15%]">Image</th>
                            <th className="p-[15px] border border-[#817F91] text-center w-[40%]">Model</th>
                            <th className="p-[15px] border border-[#817F91] text-center w-[20%]">Price</th>
                            <th className="p-[15px] border border-[#817F91] text-center w-[20%]">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cars.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center p-4 text-gray-500">
                                    No Your Car found! Plz Add New Car
                                </td>
                            </tr>
                        ) : (
                            cars.map((car, index) => (
                                <tr key={car.id || index} className="hover:bg-gray-50 transition">
                                    <td className="p-[9px] border text-center w-[5%] border-[#817F91]">{index + 1}</td>
                                    <td className="p-[9px] h-full w-[15%] text-center border border-[#817F91]">
                                        <div className="h-full w-full flex items-center justify-center">
                                            <img
                                                src={car.imageUrl}
                                                alt={car.model}
                                                className="w-[80px] h-[60px] rounded-md"
                                            />
                                        </div>
                                    </td>
                                    <td className="p-[9px] w-[40%] text-center border border-[#817F91]">{car.model}</td>
                                    <td className="p-[9px] w-[20%] border border-[#817F91] text-center">${car.price}</td>
                                    <td className="p-[9px] w-[20%] border border-[#817F91] text-center space-x-2">
                                        <Link to={`/update_car/${car?._id}`}>
                                            <button
                                                className="relative lg:px-[30px] px-[20px] lg:py-[6px] py-[5px] text-white bg-[#000] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                                                <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                                                <span className="relative z-10">
                                                    Update
                                                </span>
                                            </button>
                                        </Link>

                                        <button
                                            onClick={() => handleDelete(car._id)}
                                            className="relative lg:px-[30px] px-[20px] lg:py-[6px] py-[5px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                                            <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                                            <span className="relative z-10">
                                                Delete
                                            </span>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyCars;