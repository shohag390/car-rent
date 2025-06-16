import React from 'react';
import imageOne from '../../assets/images/banner_image.png';
import imageTwo from '../../assets/images/banner_car.png';
import { IoArrowRedoCircleSharp, IoCheckmarkCircle } from 'react-icons/io5';


const Hero = () => {
    return (
        <div className='h-[89vh] w-full relative container mx-auto bg-[#F8F8F8]'>
            <img className='h-[89vh] absolute right-0' src={imageOne} alt="" />
            <div className='absolute top-0 left-0 right-0 h-full w-full lg:flex lg:items-center lg:justify-between lg:px-[120px] md:px-[50px] px-[20px]'>
                <div className='w-[50%]'>
                    <h4 className='font-medium text-[22px] capitalize pb-[8px]'>
                        Plan your trip now
                    </h4>
                    <h2 className='font-bold text-[50px] leading-[55px]'>
                        Drive <span className='text-[#ff4c30]'>Your</span> Dreams <br /> Today!
                    </h2>
                    <p className='text-[#817F91] pt-[15px] pb-[25px]'>
                        To contribute to positive change and achieve our sustainability <br /> goals with many extraordinary
                    </p>
                    <div className='flex items-center gap-[20px]'>
                        <button className="relative px-[40px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                            <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                            <span className="relative z-10 flex items-center gap-[10px]">
                                <span>
                                    Book Ride
                                </span>
                                <IoCheckmarkCircle className='text-[20px]' />
                            </span>
                        </button>

                        <button className="relative px-[40px] py-[10px] text-white bg-[#000] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                            <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-[#ffffff] opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                            <span className="relative z-10 flex items-center gap-[10px]">
                                <span>
                                    Learn More
                                </span>

                                <IoArrowRedoCircleSharp className='text-[20px]' />

                            </span>
                        </button>
                    </div>
                </div>
                <div>
                    <img className='h-[450px]' src={imageTwo} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Hero;