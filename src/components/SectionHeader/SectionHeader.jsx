import React from 'react';

const SectionHeader = ({ header, title, description }) => {

    console.log(header, title);


    return (
        <div className='lg:pb-[50px] pb-[20px] flex flex-col items-center justify-center text-center'>
            <h4 className='lg:text-[22px] text-[20px] font-medium'>{title}</h4>
            <h2 className='font-bold lg:text-[35px] text-[30px] capitalize'>{header}</h2>
            <p className='text-[#817f91] lg:w-[35%] w-full'>
                {description}
            </p>
        </div>
    );
};

export default SectionHeader;