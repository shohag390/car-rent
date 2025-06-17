import React from 'react';

const Plan = ({ item }) => {
    return (
        <div data-aos="flip-right" className='flex flex-col text-center justify-center items-center'>
            <img className='h-[150px] w-[150px]' src={item?.icone} alt="" />
            <h4 className='lg:text-[25px] text-[22px] font-bold'>
                {item?.heading}
            </h4>
            <p className='text-[#817f91]'>
                {item?.paragraph}
            </p>
        </div>
    );
};

export default Plan;