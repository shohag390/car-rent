import React from 'react';
import { MdKeyboardArrowRight } from "react-icons/md";
import { Link } from 'react-router';


const SectionWithBb = ({ header, taitle, path }) => {
    return (
        <div className='h-[30vh] w-full banner-section text-[#fff] flex flex-col justify-center items-center'>
            <h4 className='text-[35px] font-bold uppercase'>{header}</h4>
            <p>{taitle}</p>
            <p className='flex items-center gap-[2px] font-medium pt-[10px] uppercase'>
                <Link to={"/"}>Home</Link>
                <MdKeyboardArrowRight className='text-[22px]' />
                <span>{path}</span>
            </p>
        </div>
    );
};

export default SectionWithBb;