import React, { use, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import logo from '../../assets/icones/logo_v4.png';
import { IoClose, IoLogIn, IoLogOut, IoMenu } from 'react-icons/io5';
import { AuthContext } from '../../Context/AuthContext';
import { toast } from 'react-toastify';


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
        path: "/my-cars",
        display: "My Cars"
    },
    {
        path: "/my-booking",
        display: "My Booking"
    },
]

const Navbar = () => {
    const navigate = useNavigate();
    const [navbar, setNavbar] = useState(false);
    const [open, setOpen] = useState(false)

    const { user, signOutUser } = use(AuthContext);

    const changeBackground = () => {
        if (window.scrollY >= 80) {
            setNavbar(true);
        } else {
            setNavbar(false);
        }
    };

    const handleSignOut = () => {
        signOutUser()
            .then(() => {
                toast.success("Sign Out SuccessFull");
                navigate('/login');
            })
            .then((err) => {
                toast.err(err)
            })
    }

    window.addEventListener("scroll", changeBackground);

    const visibleLinks = user
        ? navLinks
        : navLinks.slice(0, 2);

    return (
        <nav className={`${navbar
            ? "navbar"
            : ""
            } flex items-center justify-between duration-500 container mx-auto lg:px-[120px] md:px-[50px] px-[20px] lg:h-[11vh] md:h-[10vh] h-[9vh] sticky top-0 left-0 z-50 bg-[#fff]`}>

            {/* Navbar Logo */}
            <Link to={"/"}>
                <img className='lg:h-[40px] h-[32px]' src={logo} alt="" />
            </Link>

            <div className='flex items-center gap-[30px]'>

                {/* Desktop Navbar */}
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
                <div className='flex items-center gap-[20px]'>
                    {/* Login & Logout Button */}
                    {
                        !user ? (
                            <Link to={"/login"}>
                                <button className="relative lg:px-[30px] px-[20px] lg:py-[10px] py-[7px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                                    <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                                    <span className="relative z-10 flex items-center lg:gap-[10px] gap-[5px]">
                                        <span>
                                            Login
                                        </span>
                                        <IoLogIn className='lg:text-[20px] text-[18px]' />
                                    </span>
                                </button>
                            </Link>
                        ) : (
                            <button
                                onClick={handleSignOut}
                                className="relative lg:px-[30px] px-[20px] lg:py-[10px] py-[7px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                                <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                                <span className="relative z-10 flex items-center lg:gap-[10px] gap-[5px]">
                                    <span>
                                        Logout
                                    </span>
                                    <IoLogOut className='lg:text-[20px] text-[18px]' />
                                </span>
                            </button>
                        )
                    }

                    {/* Menu Bar */}
                    <button className='lg:hidden' onClick={() => setOpen(!open)}>
                        {!open ? <IoMenu className='text-[26px]' /> : <IoClose className='text-[26px]' />}
                    </button>
                </div>
            </div >

            {/* Mobile Navbar */}
            <ul className={`lg:hidden w-full h-[50vh] bg-[#fff] flex flex-col gap-[20px] md:top-[10vh] top-[9vh] items-center justify-center absolute duration-500 ${open ? "left-0" : "-left-[100%]"}`}>
                {
                    visibleLinks?.map((link, index) => (
                        <li key={index}>
                            <NavLink onClick={() => setOpen(!open)} className={className => className?.isActive ? "text-[#FF4C30]" : "text-[#000010]"} to={link?.path}>
                                {link?.display}
                            </NavLink>
                        </li>
                    ))
                }
            </ul>
        </nav >
    );
};

export default Navbar;