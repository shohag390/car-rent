import React from 'react';
import image from '../../assets/images/about_image.jpg';
import iconeOne from '../../assets/icones/transportation.png';
import iconeTwo from '../../assets/icones/car.png';
import iconeThree from '../../assets/icones/parking.png';

const About = () => {
    return (
        <div className='flex lg:flex-row flex-col lg:items-center lg:justify-between gap-[20px] lg:px-[120px] md:px-[50px] px-[20px] container mx-auto lg:py-[100px] py-[50px]'>
            <div data-aos="fade-right" className='lg:w-[40%] w-full'>
                <img className='rounded-md' src={image} alt="" />
            </div>
            <div data-aos="fade-left" className='lg:w-[60%] w-full'>
                <h4 className='lg:text-[22px] text-[20px] font-medium lg:pb-[10px] pb-[5px]'>
                    About Company
                </h4>
                <h1 className='font-bold lg:text-[50px] text-[35px] lg:leading-[55px] leading-[40px]'>
                    You start the engine <br className='lg:inline-block hidden' /> and your adventure <br className='lg:inline-block hidden' /> begins
                </h1>
                <p className='text-[#817f91] text-justify pt-[15px]'>
                    Certain but she but shyness why cottage. Guy the put instrument sir entreaties affronting. Pretended exquisite see cordially the you. Weeks quiet do vexed or whose. Motionless if no to affronting imprudence no precaution. My indulged as disposal strongly attended.
                </p>

                <div className='flex items-center lg:gap-[30px] gap-[15px] lg:pt-[35px] pt-[25px]'>
                    <div className=''>
                        <img className='lg:h-[40px] h-[30px]' src={iconeOne} alt="image" />
                        <div className='flex items-center gap-[15px]'>
                            <h2 className='lg:text-[45px] text-[30px] font-bold'>20</h2>
                            <p className='text-[#817f91] font-medium lg:leading-[20px] leading-[16px]'>car <br /> Types</p>
                        </div>
                    </div>
                    <div className=''>
                        <img className='lg:h-[40px] h-[30px]' src={iconeTwo} alt="image" />
                        <div className='flex items-center gap-[15px]'>
                            <h2 className='lg:text-[45px] text-[30px] font-bold'>85</h2>
                            <p className='text-[#817f91] font-medium lg:leading-[20px] leading-[16px]'>Rental <br /> Outlets</p>
                        </div>
                    </div>
                    <div className=''>
                        <img className='lg:h-[40px] h-[30px]' src={iconeThree} alt="image" />
                        <div className='flex items-center gap-[15px]'>
                            <h2 className='lg:text-[45px] text-[30px] font-bold'>75</h2>
                            <p className='text-[#817f91] font-medium lg:leading-[20px] leading-[16px]'>car <br /> Types</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;