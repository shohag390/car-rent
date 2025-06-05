import React, { useState } from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../../assets/icones/logo_v4.png';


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

    const visibleLinks = user
        ? navLinks
        : navLinks.slice(0, 2);

    return (
        <nav className='flex items-center justify-between container mx-auto lg:px-[90px] md:px-[50px] px-[20px] lg:h-[11vh] md:h-[10vh] h-full md:py-0 py-[10px]'>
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
                    Login
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;