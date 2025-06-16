import React from 'react';
import image from '../../assets/images/display_car.png'

const BannerThree = () => {
    return (
        <div className='flex container mx-auto lg:px-[120px] md:px-[50px] px-[20px] items-center justify-center'>
            <img className='lg:h-[450px] h-full' src={image} alt="" />
        </div>
    );
};

export default BannerThree;