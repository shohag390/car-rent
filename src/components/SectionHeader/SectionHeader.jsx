import React from 'react';

const SectionHeader = ({ header, title, description }) => {

    console.log(header, title);


    return (
        <div className='pb-[50px] flex flex-col items-center justify-center text-center'>
            <h4 className='text-[22px] font-medium'>{title}</h4>
            <h2 className='font-bold text-[35px] capitalize'>{header}</h2>
            <p className='text-[#817f91] w-[35%]'>
                {description}
            </p>
        </div>
    );
};

export default SectionHeader;