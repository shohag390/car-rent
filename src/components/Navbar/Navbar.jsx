import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../../assets/icones/logo_v4.png';
import { IoLogIn } from 'react-icons/io5';


const navLinks = [
    {
        path: "/",
        display: "Home"
    },
    {
        path: "/available-car",
        display: "Available Cars"
    },
    {
        path: "/add-car",
        display: "Add Car"
    },
    {
        path: "/my-car",
        display: "My Cars"
    },
    {
        path: "/my-booking",
        display: "My Booking"
    },
]

const Navbar = () => {
    const [user, setUser] = useState(true);
    const [navbar, setNavbar] = useState(false);

    const changeBackground = () => {
        if (window.scrollY >= 80) {
            setNavbar(true);
        } else {
            setNavbar(false);
        }
    };

    window.addEventListener("scroll", changeBackground);

    const visibleLinks = user
        ? navLinks
        : navLinks.slice(0, 2);

    return (
        <nav className={`${navbar
            ? "navbar"
            : ""
            } flex items-center justify-between duration-500 container mx-auto lg:px-[120px] md:px-[50px] px-[20px] lg:h-[11vh] md:h-[10vh] h-full md:py-0 py-[10px] sticky top-0 left-0 z-50 bg-[#fff]`}>
            <Link to={"/"}>
                <img className='h-[40px]' src={logo} alt="" />
            </Link>

            <div className='flex items-center gap-[30px]'>
                <ul className='lg:flex lg:items-center lg:gap-[30px] hidden'>
                    {
                        visibleLinks?.map((link, index) => (
                            <li key={index}>
                                <NavLink className={className => className?.isActive ? "text-[#FF4C30]" : "text-[#000010]"} to={link?.path}>
                                    {link?.display}
                                </NavLink>
                            </li>
                        ))
                    }
                </ul>
                <Link to={"/login"}>
                    <button className="relative px-[40px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                        <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                        <span className="relative z-10 flex items-center gap-[10px]">
                            <span>
                                Login
                            </span>
                            <IoLogIn className='text-[20px]' />
                        </span>
                    </button>
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;