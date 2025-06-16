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
        <div className=' container mx-auto lg:px-[120px] md:px-[50px] px-[20px] lg:flex lg:items-center lg:justify-between py-[80px]'>
            <div className='w-1/2'>
                <h4 className='text-[22px] font-medium'>
                    Why Choose Us
                </h4>
                <h2 className='font-bold text-[35px] capitalize'>
                    Best valued deals you <br /> will ever find
                </h2>
                <p className='text-[#817f91] pt-[20px] pb-[35px]'>
                    Thrown shy denote ten ladies though ask saw. Or by to he going think <br /> order event music. Incommode so intention defective at convinced. <br /> Led income months itself and houses you.
                </p>

                <button className="relative px-[40px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                    <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-[#ffffff] opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                    <span className="relative z-10 flex items-center gap-[10px]">
                        <span>
                            Find Deals
                        </span>

                        <IoArrowRedoCircleSharp className='text-[20px]' />

                    </span>
                </button>
            </div>
            <div className='w-1/2 flex flex-col gap-[20px]'>
                {
                    deals?.map((item, index) => (
                        <div key={index} className='flex items-center gap-[30px]'>
                            <div>
                                <img className='w-[150px] rounded-full' src={item?.image} alt="Icone" />
                            </div>
                            <div>
                                <h4 className='text-[22px] font-medium pb-[8px]'>{item?.heading}</h4>
                                <p className='text-[#817F91] w-[90%]'>{item?.para}</p>
                            </div>
                        </div>
                    ))

                }
            </div>
        </div>
    );
};

export default WhyChooseUs;