import React from 'react';
import { IoCheckmarkCircle } from "react-icons/io5";

const BannerTwo = () => {
    return (
        <div className='banner-two conta mx-auto lg:px-[120px] md:px-[50px] px-[20px] lg:h-[40vh] h-full lg:py-0 py-[45px] lg:flex lg:items-center lg:justify-between'>
            <div>
                <h1 className='font-bold lg:text-[50px] text-[35px] lg:leading-[55px] leading-[40px] text-[#fff]'>
                    Save big with our cheap <br className='lg:inline-block hidden' /> car rental!
                </h1>
                <h4 className='font-medium text-[#fff] lg:text-[20px] text-[18px] lg:pt-[8px] pt-[4px]'>
                    Top Airports. Local Suppliers. 24/7 Support.
                </h4>
            </div>

            <div className='lg:pb-0 pt-[20px]'>
                <button className="relative lg:px-[40px] px-[20px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                    <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                    <span className="relative z-10 flex items-center lg:gap-[10px] gap-[5px]">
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