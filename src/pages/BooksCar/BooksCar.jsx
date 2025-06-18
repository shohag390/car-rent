import React from 'react';
import { useNavigate, useParams } from 'react-router';
import UseAuth from '../../hooks/UseAuth';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaIdCard, FaAddressCard } from 'react-icons/fa';
import Testimonials from '../../components/Testimonials/Testimonials';

const BooksCar = () => {
    const { id: carId } = useParams();
    const { user } = UseAuth();
    const navigate = useNavigate()

    const handleBooking = (e) => {
        e.preventDefault();
        const form = e.target;
        const laicence = form.laicence.value;
        const nid = form.nid.value;

        const application = {
            carId,
            applicant: user.email,
            laicence,
            nid
        };

        axios.post('https://server-snowy-chi.vercel.app/car-booking', application)
            .then((res) => {
                if (res.data.insertedId) {
                    toast.success('Booking Successful!');
                    navigate('/my-booking')
                    form.reset();
                }
            })
            .catch((error) => {
                console.error(error);
                toast.error('Booking Failed');
            });
    };

    return (
        <div className="bg-[#F8F8F8] container mx-auto lg:px-[120px] md:px-[50px] px-[20px] py-[55px] flex items-center justify-center">
            <form data-aos="fade-up" onSubmit={handleBooking} className="lg:w-[80%] w-full bg-[#fff] lg:p-[40px] p-[20px] rounded-md flex flex-col gap-[20px]">
                <h4 className="text-center font-bold text-[25px]">
                    Booking Car
                </h4>
                <div className="flex flex-col items-center gap-[20px]">
                    <input
                        type="url"
                        name="laicence"
                        placeholder="https://your-licence-url"
                        required
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                    <input
                        type="url"
                        name="nid"
                        placeholder="https://your-nid-url"
                        required
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                </div>

                <button type="submit" className="relative lg:px-[40px] px-[20px] py-[10px] flex items-center justify-center text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                    <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                    <span className="relative z-10">
                        Booking
                    </span>
                </button>
            </form>
        </div>
    );
};

export default BooksCar;