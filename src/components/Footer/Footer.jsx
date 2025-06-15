import React from 'react';
import { FaFacebookF, FaTwitter } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";



const company = [
    {
        path: "/",
        display: "New York"
    },
    {
        path: "/",
        display: "Careers"
    },
    {
        path: "/",
        display: "Mobile"
    },
    {
        path: "/",
        display: "Blog"
    },
    {
        path: "/",
        display: "How we work"
    },
]
const working = [
    {
        display: "Mon-Fri: 09:00AM - 09:00PM"
    },
    {
        display: "Sat: 09:00AM - 07:00PM"
    },
    {
        display: "Sun: Closed"
    },
]


const Footer = () => {
    return (
        <footer className='container mx-auto lg:px-[120px] md:px-[50px] px-[20px]'>
            <div>

            </div>

            <div className='flex items-center justify-between'>
                <div>
                    <p>&copy; 2025 <span>Car Rantal.</span> All Rights Reserved</p>
                </div>
                <div className='flex items-center gap-[10px]'>
                    <div>
                        <FaFacebookF />
                    </div>
                    <div>
                        <FaTwitter />
                    </div>
                    <div>
                        <AiFillInstagram />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;