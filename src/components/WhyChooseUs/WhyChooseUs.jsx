import React from 'react';
import { IoArrowRedoCircleSharp } from 'react-icons/io5';
import imageOne from '../../assets/icones/drive.png';
import imageTwo from '../../assets/icones/price.png';
import imageThree from '../../assets/icones/charge.png';


const deals = [
    {
        image: imageOne,
        heading: "Wide Variety of Cars.",
        para: "Speedily say has suitable disposal add boy. On forth doubt miles of child. Exercise joy man children rejoiced."
    },
    {
        image: imageTwo,
        heading: "Affordable Prices.",
        para: "Yet uncommonly his ten who diminution astonished. Demesne new manners savings staying had,"
    },
    {
        image: imageThree,
        heading: "Easy Booking Process",
        para: "Under folly balls death own point now men. Match way these she avoid see. She whose drift their fat off."
    },
]


const WhyChooseUs = () => {
    return (
        <div className='container mx-auto lg:px-[120px] md:px-[50px] px-[20px] flex lg:flex-row flex-col lg:items-center lg:justify-between lg:gap-0 gap-[40px]  lg:py-[80px] py-[50px]'>
            <div data-aos="fade-right" className='lg:w-1/2 w-full'>
                <h4 className='lg:text-[22px] text-[20px] font-medium'>
                    Why Choose Us
                </h4>
                <h2 className='font-bold lg:text-[50px] text-[35px] lg:leading-[55px] leading-[40px]'>
                    Best valued deals you <br className='lg:inline-block hidden' /> will ever find
                </h2>
                <p className='text-[#817f91] lg:pt-[20px] pt-[15px] text-justify lg:pb-[35px] pb-[25px]'>
                    Thrown shy denote ten ladies though ask saw. Or by to he going think <br className='lg:inline-block hidden' /> order event music. Incommode so intention defective at convinced. <br className='lg:inline-block hidden' /> Led income months itself and houses you.
                </p>

                <button className="relative lg:px-[40px] px-[20px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                    <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-[#ffffff] opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                    <span className="relative z-10 flex items-center lg:gap-[10px] gap-[5px]">
                        <span>
                            Find Deals
                        </span>

                        <IoArrowRedoCircleSharp className='text-[20px]' />

                    </span>
                </button>
            </div>
            <div data-aos="fade-left" className='lg:w-1/2 w-full flex flex-col gap-[20px]'>
                {
                    deals?.map((item, index) => (
                        <div key={index} className='flex lg:flex-row flex-col items-center lg:gap-[30px] gap-[15px] lg:text-left text-center'>
                            <div>
                                <img className='lg:w-[150px] w-[100px] rounded-full' src={item?.image} alt="Icone" />
                            </div>
                            <div>
                                <h4 className='lg:text-[22px] text-[20px] font-medium pb-[8px]'>{item?.heading}</h4>
                                <p className='text-[#817F91] lg:w-[90%] w-full'>{item?.para}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default WhyChooseUs;