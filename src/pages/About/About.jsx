import React from 'react';
import image from '../../assets/images/about_image.jpg';
import iconeOne from '../../assets/icones/transportation.png';
import iconeTwo from '../../assets/icones/car.png';
import iconeThree from '../../assets/icones/parking.png';

const About = () => {
    return (
        <div className='lg:flex lg:items-center lg:justify-between gap-[20px] lg:px-[120px] md:px-[50px] px-[20px] container mx-auto py-[100px]'>
            <div className='w-[40%]'>
                <img className='rounded-md' src={image} alt="" />
            </div>
            <div className='w-[60%]'>
                <h4 className='text-[22px] font-medium pb-[10px]'>
                    About Company
                </h4>
                <h1 className='font-bold text-[50px] leading-[55px] capitalize'>
                    You start the engine <br /> and your adventure <br /> begins
                </h1>
                <p className='text-[#817f91] text-justify pt-[15px]'>
                    Certain but she but shyness why cottage. Guy the put instrument sir entreaties affronting. Pretended exquisite see cordially the you. Weeks quiet do vexed or whose. Motionless if no to affronting imprudence no precaution. My indulged as disposal strongly attended.
                </p>

                <div className='lg:flex lg:items-center gap-[30px] pt-[35px]'>
                    <div className=''>
                        <img src={iconeOne} alt="image" />
                        <div className='flex items-center gap-[15px]'>
                            <h2 className='text-[45px] font-bold'>20</h2>
                            <p className='text-[#817f91] font-medium leading-[20px]'>car <br /> Types</p>
                        </div>
                    </div>
                    <div className=''>
                        <img src={iconeTwo} alt="image" />
                        <div className='flex items-center gap-[15px]'>
                            <h2 className='text-[45px] font-bold'>85</h2>
                            <p className='text-[#817f91] font-medium leading-[20px]'>Rental <br /> Outlets</p>
                        </div>
                    </div>
                    <div className=''>
                        <img src={iconeThree} alt="image" />
                        <div className='flex items-center gap-[15px]'>
                            <h2 className='text-[45px] font-bold'>75</h2>
                            <p className='text-[#817f91] font-medium leading-[20px]'>car <br /> Types</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;