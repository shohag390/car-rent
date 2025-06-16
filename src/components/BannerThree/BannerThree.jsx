import React from 'react';
import image from '../../assets/images/display_car.png'

const BannerThree = () => {
    return (
        <div className='flex items-center justify-center'>
            <img className='lg:h-[450px]' src={image} alt="" />
        </div>
    );
};

export default BannerThree;