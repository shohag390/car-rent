import { FaFacebookF, FaTwitter } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";
import { Link } from "react-router";
import logo from "../../assets/icones/logo_v4.png";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { RiArrowRightDoubleFill } from "react-icons/ri";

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
        path: "/",
        display: "Mon-Fri: 09:00AM - 09:00PM"
    },
    {
        path: "/",
        display: "Sat: 09:00AM - 07:00PM"
    },
    {
        path: "/",
        display: "Sun: Closed"
    },
]


const Footer = () => {
    return (
        <footer className='container mx-auto lg:px-[120px] md:px-[50px] px-[20px] lg:pt-[50px] pt-[45px]'>
            <div className='pb-[40px] grid lg:grid-cols-4 grid-cols-1 lg:gap-0 gap-[25px]'>
                <div>
                    <Link to={"/"}>
                        <img className='h-[40px]' src={logo} alt="" />
                    </Link>
                    <p className='text-[#817F91] lg:pt-[20px] pt-[16px]'>
                        Use securing confined his shutters. <br className="lg:inline-block hidden" /> Delightful as he it acceptance an <br className="lg:inline-block hidden" /> solicitude discretion.
                    </p>

                    <div className='flex flex-col gap-[10px] lg:pt-[25px] pt-[20px]'>
                        <div className='flex items-center lg:gap-[10px] gap-[6px]'>
                            <FaPhoneAlt />
                            <span>
                                +880 1315390470
                            </span>
                        </div>
                        <div className='flex items-center lg:gap-[10px] gap-[6px]'>
                            <MdEmail />
                            <span>
                                carrental@gmail.com
                            </span>
                        </div>
                    </div>
                </div>
                <div>
                    <h4 className='uppercase font-medium text-[#000] lg:text-[22px] text-[20px]'>
                        Company
                    </h4>

                    <ul className='lg:pt-[20px] pt-[10px] flex flex-col lg:gap-[10px] gap-[8px]'>
                        {
                            company?.map((item, index) => (
                                <li key={index}>
                                    <Link to={item?.path} className='flex items-center gap-[5px]'>
                                        <RiArrowRightDoubleFill className='text-[#FF4C30]' />
                                        <span className='text-[#817f91] hover:text-[#FF4C30] duration-500'>
                                            {
                                                item?.display
                                            }
                                        </span>
                                    </Link>
                                </li>
                            ))
                        }
                    </ul>

                </div>
                <div>
                    <h4 className='uppercase font-medium text-[#000] lg:text-[22px] text-[20px]'>
                        working hours
                    </h4>

                    <ul className='lg:pt-[20px] pt-[10px] flex flex-col lg:gap-[10px] gap-[8px]'>
                        {
                            working?.map((item, index) => (
                                <li key={index}>
                                    <Link to={item?.path} className='flex items-center gap-[5px]'>
                                        <RiArrowRightDoubleFill className='text-[#FF4C30]' />
                                        <span className='text-[#817f91] hover:text-[#FF4C30] duration-500'>
                                            {
                                                item?.display
                                            }
                                        </span>
                                    </Link>
                                </li>
                            ))
                        }
                    </ul>
                </div>
                <div>
                    <h4 className='uppercase font-medium text-[#000] lg:text-[22px] text-[20px]'>
                        subscription
                    </h4>
                    <p className='text-[#817F91] lg:pt-[20px] pt-[16px] lg:pb-[18px] pb-[15px]'>
                        Subscribe your Email address for latest news & updates.
                    </p>

                    <form className='flex flex-col gap-[12px] items-center'>
                        <input className='py-[10px] px-[20px] bg-[#e3e3e3] w-full rounded-[5px] focus:outline-none' type="email" placeholder='Enter Email Address' />
                        <button className="relative px-[40px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500 w-full">
                            <span className="absolute -top-1/2 -left-[40%] w-full h-[400px] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                            <span className="relative z-10">
                                Submit
                            </span>
                        </button>
                    </form>
                </div>
            </div>

            <div className='h-[1px] w-full bg-gray-300'></div>


            {/* CopyRight Section */}
            <div className='flex items-center justify-between py-[20px]'>
                <div>
                    <p className='text-[#817F91]'>&copy; 2025 <span className='text-[#000] font-medium'>Car Rantal.</span> All Rights Reserved</p>
                </div>
                <div className='flex items-center lg:gap-[10px] gap-[8px]'>
                    <a href='https://www.facebook.com/smshohag.hossen.790/'>
                        <FaFacebookF className='text-[18px] hover:text-[#FF4C30] duration-500' />
                    </a>
                    <a href='https://x.com/md_shohag_29'>
                        <FaTwitter className='text-[18px] hover:text-[#FF4C30] duration-500' />
                    </a>
                    <a href='https://www.instagram.com/mdshohag9263/?hl=en'>
                        <AiFillInstagram className='text-[18px] hover:text-[#FF4C30] duration-500' />
                    </a>
                </div>
            </div >
        </footer >
    );
};

export default Footer;