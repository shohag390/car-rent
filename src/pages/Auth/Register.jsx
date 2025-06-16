import image from '../../assets/images/register.png';
import { Link } from 'react-router';
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaFacebookF, FaGoogle, FaUser } from "react-icons/fa";
import { TbBrandGithubFilled } from "react-icons/tb";
import { IoMdPhotos } from "react-icons/io";

const Register = () => {

    const handleRegister = (e) => {
        e.preventDefault();
    }

    return (
        <div className='h-full container mx-auto lg:px-[120px] md:px-[50px] px-[20px] flex items-center justify-center bg-[#F8F8F8] py-[55px]'>
            <div className='h-full lg:w-[70%] w-full bg-[#fff] rounded-md lg:flex items-center'>
                <div className='lg:w-[50%] w-full flex flex-col items-center justify-center'>
                    <img className='lg:h-[50vh] h-full' src={image} alt="image" />
                    <p className='text-[#817F91]' to={"/register"}>
                        Already have an account? <Link to={"/login"} className='text-blue-900 underline hover:text-red-600'>Sign In</Link>
                    </p>
                </div>
                <div className='lg:w-[50%] w-full p-[40px]'>
                    <h4 className='text-center font-bold text-[25px] pb-[25px]'>
                        Sign Up
                    </h4>

                    <form className='flex flex-col gap-[25px]' onSubmit={handleRegister}>
                        <div className='flex items-center border-b-[2px] border-[#817F91] pb-[8px] w-full'>
                            <FaUser className='text-[22px] text-[#FF4C30]' />
                            <input
                                className='w-full focus:outline-none px-[10px] border-none'
                                type="text"
                                placeholder='Enter Your Name' />
                        </div>
                        <div className='flex items-center border-b-[2px] border-[#817F91] pb-[8px] w-full'>
                            <IoMdPhotos className='text-[23px] text-[#FF4C30]' />
                            <input
                                className='w-full focus:outline-none px-[10px] border-none'
                                type="text"
                                placeholder='Enter Your ProfileUrl' />
                        </div>
                        <div className='flex items-center border-b-[2px] border-[#817F91] pb-[8px] w-full'>
                            <MdEmail className='text-[23px] text-[#FF4C30]' />
                            <input
                                className='w-full focus:outline-none px-[10px] border-none'
                                type="email"
                                placeholder='Enter Your Email' />
                        </div>

                        <div className='flex items-center border-b-[2px] border-[#817F91] pb-[8px] w-full'>
                            <RiLockPasswordFill className='text-[23px] text-[#FF4C30]' />
                            <input
                                className='w-full focus:outline-none px-[10px] border-none'
                                type="email"
                                placeholder='Enter Your Password' />
                        </div>

                        <div className='flex items-center gap-[5px]'>
                            <input type="checkbox" />
                            <p className='text-[#817f91]'>Remember me!</p>
                        </div>

                        <button type='submit' className="relative px-[40px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                            <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                            <span className="relative z-10">
                                Sign Up
                            </span>
                        </button>
                    </form>

                    <div className='flex items-center flex-col gap-[15px] pt-[25px]'>
                        <div className='flex items-center lg:gap-[10px] w-full'>
                            <span className='h-[1px] bg-[#817f91] lg:w-full w-[40%]'></span>
                            <p className='w-full text-center'>Or Login With</p>
                            <span className='h-[1px] bg-[#817f91] lg:w-full w-[40%]'></span>
                        </div>
                        <div className='flex items-center justify-center gap-[20px]'>
                            <button className="relative h-[40px] w-[40px] text-white bg-[#1877F2] overflow-hidden group rounded-md border-[1px] btn active:scale-[.9] duration-500 flex items-center justify-center">
                                <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-10 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                                <span className="relative z-10">
                                    <FaFacebookF className='text-[20px]' />
                                </span>
                            </button>
                            <button className="relative h-[40px] w-[40px] text-white bg-[#EA4335] overflow-hidden group rounded-md border-[1px] btn active:scale-[.9] duration-500 flex items-center justify-center">
                                <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-10 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                                <span className="relative z-10">
                                    <FaGoogle className='text-[20px]' />
                                </span>
                            </button>
                            <button className="relative h-[40px] w-[40px] text-white bg-[#6e5494] overflow-hidden group rounded-md border-[1px] btn active:scale-[.9] duration-500 flex items-center justify-center">
                                <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-10 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                                <span className="relative z-10">
                                    <TbBrandGithubFilled className='text-[20px]' />
                                </span>
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Register;