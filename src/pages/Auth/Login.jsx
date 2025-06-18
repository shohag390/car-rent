import image from '../../assets/images/login.png';
import { Link, useLocation, useNavigate } from 'react-router';
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaFacebookF, FaGoogle } from "react-icons/fa";
import { TbBrandGithubFilled } from "react-icons/tb";
import { AuthContext } from '../../Context/AuthContext';
import { use } from 'react';
import { toast } from 'react-toastify';


const Login = () => {

    const navigate = useNavigate();
    const { signInUser, googleLogin, githubLogin } = use(AuthContext);
    const location = useLocation();
    const from = location.state || '/';




    // Login With Email Password
    const handleLogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        signInUser(email, password)
            .then(result => {
                navigate(from);
                console.log(result);
                toast.success("Login Successfull");
            })
            .then(err => {
                toast.error(err);
            })
    }


    // Login With Google 
    const handleGoogleSignIn = () => {
        googleLogin()
            .then(result => {
                console.log(result);
                toast.success("Login Successfull");
                navigate(from);

            }).catch(err => {
                toast.error(err);
            })
    }
    // Login With Google 
    const handleGithubSignIn = () => {
        githubLogin()
            .then(result => {
                console.log(result);
                toast.success("Login Successfull");
                navigate(from);

            }).catch(err => {
                toast.error(err);
            })
    }


    return (
        <div className='h-full container mx-auto lg:px-[120px] md:px-[50px] px-[20px] flex items-center justify-center bg-[#F8F8F8] lg:py-[55px] py-[45px]'>
            <div data-aos="fade-up" className='h-full lg:w-[65%] bg-[#fff] rounded-md lg:flex items-center'>
                <div className='lg:w-[50%] w-full flex flex-col items-center justify-center'>
                    <img className='lg:h-[50vh] h-full' src={image} alt="image" />
                    <p className='text-[#817F91]' to={"/register"}>
                        Don't have an account? <Link to={"/register"} className='text-blue-900 underline hover:text-red-600'>Sign Up</Link>
                    </p>
                </div>
                <div className='lg:w-[50%] w-full p-[40px]'>
                    <h4 className='text-center font-bold text-[25px] pb-[25px]'>
                        Sign In
                    </h4>

                    <form className='flex flex-col gap-[25px]' onSubmit={handleLogin}>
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
                                Sign In
                            </span>
                        </button>
                    </form>

                    <div className='flex items-center flex-col gap-[15px] pt-[25px]'>
                        <div className='flex items-center lg:gap-[10px] w-full'>
                            <span className='h-[1px] bg-[#817f91] lg:w-full w-[40%]'></span>
                            <p className='w-full text-center'>Or Login With</p>
                            <span className='h-[1px] bg-[#817f91] lg:w-full w-[40%]'></span>
                        </div>
                        <div className='w-full flex items-center justify-between gap-[10px]'>
                            <button
                                onClick={handleGoogleSignIn} className="relative h-[40px] w-[50%] text-white bg-[#EA4335] overflow-hidden group rounded-md border-[1px] btn active:scale-[.9] duration-500 flex items-center justify-center">
                                <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-10 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                                <span className="relative z-10">
                                    <FaGoogle className='text-[20px]' />
                                </span>
                            </button>
                            <button
                                onClick={handleGithubSignIn}
                                className="relative h-[40px] w-[50%] text-white bg-[#6e5494] overflow-hidden group rounded-md border-[1px] btn active:scale-[.9] duration-500 flex items-center justify-center">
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

export default Login;