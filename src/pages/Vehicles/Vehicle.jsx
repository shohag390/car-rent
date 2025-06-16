import React from 'react';
import { Link } from 'react-router';
import { MdLocationPin } from "react-icons/md";
import { FaCarOn } from "react-icons/fa6";
import { IoCheckmarkCircle } from 'react-icons/io5';



const Vehicle = ({ car }) => {
    console.log(car);

    return (
        <div className="w-full p-[8px] shadow rounded-md group overflow-hidden">
            <div className="overflow-hidden rounded-md">
                <img
                    src={car.imageUrl}
                    alt="car-image"
                    className="w-full h-[200px] rounded-md duration-500 group-hover:scale-[1.1]"
                />
            </div>

            <div>
                <div className='flex items-center justify-between pt-[5px]'>
                    <h3 className="text-[18px] font-medium line-clamp-1">{car.carModel}</h3>
                    <h3 className="text-[18px] font-medium line-clamp-1 text-[#FF4C30]">
                        ${car.dailyRentalPrice}/day
                    </h3>
                </div>
                <div className='flex items-center gap-[4px]'>
                    <MdLocationPin className='text-[#FF4C30]' />
                    <p className="text-gray-500">{car.location}</p>
                </div>

                <div className='flex items-center gap-[4px] pb-[5px]'>
                    <FaCarOn className='text-[#FF4C30]' />
                    <p className="text-gray-500">Feature</p>
                </div>

                <ul className="flex flex-wrap gap-[5px]">
                    {car?.features.map((feature, index) => (
                        <li key={index} className="p-[2px] text-[14px] bg-[#ff4c301a] rounded-md">{feature}</li>
                    ))}
                </ul>

                <div className="mt-2">
                    <Link to={`/car/${car._id}`}>
                        <button className="relative w-full flex items-center justify-center py-[10px] text-white bg-[#FF4C30] overflow-hidden rounded-md btn active:scale-[.9] duration-500 mt-[15px]">
                            <span className="absolute -top-1/2 -left-[40%] w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                            <span className="relative z-10 flex items-center gap-[10px]">
                                <span>Book Now</span>
                                <IoCheckmarkCircle className='text-[20px]' />
                            </span>
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Vehicle;