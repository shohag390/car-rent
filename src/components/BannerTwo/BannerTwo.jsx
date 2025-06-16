import React from 'react';
import { IoCheckmarkCircle } from "react-icons/io5";

const BannerTwo = () => {
    return (
        <div className='banner-two conta mx-auto lg:px-[120px] md:px-[50px] px-[20px] h-[40vh] lg:flex lg:items-center lg:justify-between'>
            <div>
                <h1 className='font-bold text-[50px] leading-[55px] capitalize text-[#fff]'>
                    Save big with our cheap <br /> car rental!
                </h1>
                <h4 className='font-medium text-[#fff] text-[20px] pt-[8px]'>
                    Top Airports. Local Suppliers. 24/7 Support.
                </h4>
            </div>

            <div>
                <button className="relative px-[40px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                    <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                    <span className="relative z-10 flex items-center gap-[10px]">
                        <span>
                            Book Ride
                        </span>
                        <IoCheckmarkCircle className='text-[20px]' />
                    </span>
                </button>
            </div>
        </div>
    );
};

export default BannerTwo;