import imageOne from '../../assets/images/banner_image.png';
import imageTwo from '../../assets/images/banner_car.png';
import { IoArrowRedoCircleSharp, IoCheckmarkCircle } from 'react-icons/io5';


const Hero = () => {


    return (
        <div className='lg:h-[89vh] h-full w-full lg:relative container mx-auto bg-[#F8F8F8]'>
            <img className='lg:h-[89vh] lg:absolute lg:right-0 lg:inline-block hidden' src={imageOne} alt="" />
            <div className='lg:absolute lg:top-0 lg:left-0 lg:right-0 h-full w-full lg:flex lg:items-center lg:justify-between lg:px-[120px] md:px-[50px] px-[20px] lg:py-0 py-[50px]'>
                <div className='lg:w-[50%] w-full' data-aos="fade-right">
                    <h4 className='font-medium lg:text-[22px] text-[20px] capitalize pb-[8px]'>
                        Plan your trip now
                    </h4>
                    <h2 className='font-bold lg:text-[50px] text-[35px] lg:leading-[55px] leading-[40px]'>
                        Drive <span className='text-[#ff4c30]'>Your</span> Dreams <br /> Today!
                    </h2>
                    <p className='text-[#817F91] lg:pt-[15px] pt-[10px] lg:pb-[25px] lg:w-[85%] w-full pb-[20px]'>
                        To contribute to positive change and achieve our sustainability goals with many extraordinary
                    </p>
                    <div className='flex items-center lg:gap-[20px] gap-[15px]'>
                        <button className="relative lg:px-[40px] px-[20px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                            <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                            <span className="relative z-10 flex items-center lg:gap-[10px] gap-[5px]">
                                <span>
                                    Book Ride
                                </span>
                                <IoCheckmarkCircle className='text-[20px]' />
                            </span>
                        </button>

                        <button className="relative lg:px-[40px] px-[20px] py-[10px] text-white bg-[#000] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                            <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-[#ffffff] opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                            <span className="relative z-10 flex items-center lg:gap-[10px] gap-[5px]">
                                <span>
                                    Learn More
                                </span>
                                <IoArrowRedoCircleSharp className='text-[20px]' />
                            </span>
                        </button>
                    </div>
                </div>
                <div data-aos="fade-left">
                    <img className='lg:h-[450px] h-full lg:pt-0 pt-[30px]' src={imageTwo} alt="" />
                </div>
            </div>
        </div>
    );
};

export default Hero;