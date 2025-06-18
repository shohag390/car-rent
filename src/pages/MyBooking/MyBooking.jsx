import { use, useEffect, useState } from "react";
import { Link } from "react-router";
import SectionWithBb from "../../components/SectionWithBb/SectionWithBb";
import axios from "axios";
import { toast } from "react-toastify";

const MyBooking = ({ myBookingPromise }) => {
    const loadedBookings = use(myBookingPromise);
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        setBookings(loadedBookings);
    }, [loadedBookings]);


    const handleDelete = (id) => {
        axios.delete(`https://server-snowy-chi.vercel.app/bookings/${id}`)
            .then((res) => {
                if (res.data.deletedCount > 0) {
                    toast.success("Booking deleted successfully!");
                    setBookings(prev => prev.filter(b => b._id !== id));
                } else {
                    toast.error("Failed to delete booking.");
                }
            })
            .catch(err => {
                console.error(err);
                toast.error("Something went wrong.");
            });
    };

    return (
        <div className="">
            <SectionWithBb
                header={"List of All Bookings"}
                taitle={"Here you can view and manage all your car bookings in one place."}
                path={'My Booking'}
            />

            {/* Booking Table */}
            <div className="overflow-x-auto container mx-auto lg:px-[120px] px-[20px] md:px-[50px] pb-[55px] pt-[50px]">
                <div className="pb-[20px] flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <div className="flex items-center justify-between flex-wrap gap-3">
                            <h4 className="font-bold text-[20px]">My Bookings: {bookings.length}</h4>
                        </div>
                        <p className="text-gray-600 mt-2 text-sm md:text-base">
                            Here is a list of all the bookings you have made. You can edit or cancel them if needed.
                        </p>
                    </div>

                    {/* Action Button (Right Side) */}
                    <div>
                        <Link to="/available-car">
                            <button
                                className="relative lg:px-[30px] px-[20px] lg:py-[10px] py-[7px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                                <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                                <span className="relative z-10">
                                    + Book Another Car
                                </span>
                            </button>
                        </Link>
                    </div>
                </div>
                <table data-aos="fade-up" className="min-w-full border rounded-md text-sm">
                    <thead className="bg-gray-100 text-left">
                        <tr>
                            <th className="p-[15px] border border-[#817F91] text-center w-[5%]">#</th>
                            <th className="p-[15px] border border-[#817F91] text-center w-[15%]">Image</th>
                            <th className="p-[15px] border border-[#817F91] text-center w-[40%]">Model</th>
                            <th className="p-[15px] border border-[#817F91] text-center w-[20%]">Price</th>
                            <th className="p-[15px] border border-[#817F91] text-center w-[20%]">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center p-4 text-gray-500">
                                    No bookings found! Plz Booking The Car.
                                </td>
                            </tr>
                        ) : (
                            bookings.map((booking, index) => (
                                <tr key={booking._id || index} className="hover:bg-gray-50 transition">
                                    <td className="p-[9px] border text-center w-[5%] border-[#817F91]">{index + 1}</td>
                                    <td className="p-[9px] h-full w-[15%] text-center border border-[#817F91]">
                                        <div className="h-full w-full flex items-center justify-center">
                                            <img
                                                src={booking.imageUrl}
                                                alt="Car"
                                                className="w-[80px] h-[60px] rounded-md"
                                            />
                                        </div>
                                    </td>
                                    <td className="p-[9px] w-[40%] text-center border border-[#817F91]">{booking.model}</td>
                                    <td className="p-[9px] w-[20%] border border-[#817F91] text-center">${booking.price}</td>
                                    <td className="p-[9px] w-[20%] border border-[#817F91] text-center space-x-2">
                                        <button
                                            onClick={() => handleDelete(booking._id)}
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

export default MyBooking;