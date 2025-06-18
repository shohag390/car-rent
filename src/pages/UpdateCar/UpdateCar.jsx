import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import UseAuth from '../../hooks/UseAuth';
import { useNavigate, useParams } from 'react-router';
import Loading from '../../components/Loading/Loading';

const UpdateCar = () => {
    const { user } = UseAuth();
    const [car, setCar] = useState(null);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        axios
            .get(`https://server-snowy-chi.vercel.app/cars/${id}`)
            .then((res) => setCar(res.data))
            .catch((err) => console.error("Failed to load car:", err));
    }, [id]);

    if (!car) {
        return <Loading />;
    }

    const handleUpdate = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        const featuresArray = data.features.split(',').map(item => item.trim());
        data.features = featuresArray;
        data.status = "active";

        axios
            .patch(`https://server-snowy-chi.vercel.app/cars/${id}`, data)
            .then((res) => {
                if (res.data.modifiedCount > 0) {
                    toast.success("Car updated successfully!");
                    navigate('/my-cars')

                } else {
                    toast.warning("No changes made or update failed.");
                }
            })
            .catch((error) => {
                console.error("Update error:", error);
                toast.error("Failed to update the car.");
            });
    };


    return (
        <div className="bg-[#F8F8F8] container mx-auto lg:px-[120px] md:px-[50px] px-[20px] py-[55px] flex items-center justify-center">
            <form data-aos="fade-up" onSubmit={handleUpdate} className="lg:w-[80%] w-full bg-[#fff] lg:p-[40px] p-[20px] rounded-md flex flex-col gap-[20px]">
                <h4 className="text-center font-bold text-[25px]">
                    Update Car
                </h4>
                <div className="flex lg:flex-row flex-col items-center gap-[20px]">
                    <input
                        type="text"
                        name="model"
                        defaultValue={car?.model}
                        placeholder="Car Model"
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                    <input
                        type="number"
                        name="price"
                        defaultValue={car?.price}
                        placeholder="Daily Rental Price"
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                </div>
                <div className="flex lg:flex-row flex-col items-center gap-[20px]">
                    <input
                        type="text"
                        name="availability"
                        defaultValue={car?.availability}
                        placeholder="Availability (yes,no)"
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                    <input
                        type="text"
                        name="registrationNumber"
                        defaultValue={car?.registrationNumber}
                        placeholder="Vehicle Registration Number"
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                </div>
                <div className="flex lg:flex-row flex-col items-center gap-[20px]">
                    <input
                        type="text"
                        name="features"
                        defaultValue={car?.features?.join(", ")}
                        placeholder="Features (e.g., GPS, AC)"
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                    <input
                        type="text"
                        name="location"
                        defaultValue={car?.location}
                        placeholder="Location"
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                </div>
                <div className="flex lg:flex-row flex-col items-center gap-[20px]">
                    <input
                        type="name"
                        name="name"
                        readOnly
                        defaultValue={user?.displayName}
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                    <input
                        type="email"
                        name="email"
                        readOnly
                        defaultValue={user?.email}
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                </div>
                <input
                    type="text"
                    name="imageUrl"
                    defaultValue={car?.imageUrl}
                    placeholder="Image URL"
                    className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                />
                <textarea
                    name="description"
                    defaultValue={car?.description}
                    placeholder="Description"
                    rows={3}
                    className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                ></textarea>


                <button type="submit" className="relative lg:px-[40px] px-[20px] py-[10px] flex items-center justify-center text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                    <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                    <span className="relative z-10">
                        Add Car
                    </span>
                </button>
            </form>
        </div>
    );
};

export default UpdateCar;