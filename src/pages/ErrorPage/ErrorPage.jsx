import React from 'react';
import image from '../../assets/icones/Oops.png';
import { Link } from 'react-router';


const ErrorPage = () => {
    return (
        <div className='container mx-auto h-[100vh] lg:px-[90px] md:px-[50px] px-[20px] flex flex-col items-center justify-center'>
            <img className='h-[400px]' src={image} alt="image" />
            <Link className='mt-[30px]' to={"/"}>
                <button className="relative px-[40px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md border-[1px] btn active:scale-[.9] duration-500">
                    <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-10 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                    <span className="relative z-10">
                        Go To Home
                    </span>
                </button>
            </Link>
        </div>
    );
};

export default ErrorPage;