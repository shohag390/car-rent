import image from '../../assets/images/register.png';
import { Link, useNavigate } from 'react-router';
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaFacebookF, FaGoogle, FaUser } from "react-icons/fa";
import { TbBrandGithubFilled } from "react-icons/tb";
import { IoMdPhotos } from "react-icons/io";
import { use } from 'react';
import { AuthContext } from '../../Context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {

    const navigate = useNavigate();
    const { createUser } = use(AuthContext);
    console.log(createUser);


    const handleSignup = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const photo = e.target.photo.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        createUser(email, password, name, photo)
            .then(result => {
                console.log("User created:", result.user);
                toast.success("SignUp Successfull");
                navigate('/login');

            })
            .catch(err => {
                toast.error(err);
            });
    };


    return (
        <div className='h-full container mx-auto lg:px-[120px] md:px-[50px] px-[20px] flex items-center justify-center bg-[#F8F8F8] py-[55px]'>
            <div data-aos="fade-up" className='h-full lg:w-[70%] w-full bg-[#fff] rounded-md lg:flex items-center'>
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

                    <form className='flex flex-col gap-[25px]' onSubmit={handleSignup}>
                        <div className='flex items-center border-b-[2px] border-[#817F91] pb-[8px] w-full'>
                            <FaUser className='text-[22px] text-[#FF4C30]' />
                            <input
                                className='w-full focus:outline-none px-[10px] border-none'
                                type="text"
                                name='name'
                                placeholder='Enter Your Name' />
                        </div>
                        <div className='flex items-center border-b-[2px] border-[#817F91] pb-[8px] w-full'>
                            <IoMdPhotos className='text-[23px] text-[#FF4C30]' />
                            <input
                                className='w-full focus:outline-none px-[10px] border-none'
                                type="text"
                                name='photo'
                                placeholder='Enter Your ProfileUrl' />
                        </div>
                        <div className='flex items-center border-b-[2px] border-[#817F91] pb-[8px] w-full'>
                            <MdEmail className='text-[23px] text-[#FF4C30]' />
                            <input
                                className='w-full focus:outline-none px-[10px] border-none'
                                type="email"
                                name='email'
                                placeholder='Enter Your Email' />
                        </div>

                        <div className='flex items-center border-b-[2px] border-[#817F91] pb-[8px] w-full'>
                            <RiLockPasswordFill className='text-[23px] text-[#FF4C30]' />
                            <input
                                className='w-full focus:outline-none px-[10px] border-none'
                                type="password"
                                name='password'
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
                </div>
            </div>
        </div>
    );
};

export default Register;