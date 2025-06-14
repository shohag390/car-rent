import React from 'react';
import imgOne from '../../assets/icones/iconbox1.png';
import imgTwo from '../../assets/icones/iconbox2.png';
import imgThree from '../../assets/icones/iconbox3.png';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import Plan from './Plan';

const carPlans = [
    {
        id: "1",
        icone: imgOne,
        heading: "Select Car",
        paragraph: "To contribute to positive chang and achive our sustainability goals with many extraordinary"
    },
    {
        id: "2",
        icone: imgTwo,
        heading: "Contact Operator",
        paragraph: "To contribute to positive chang and achive our sustainability goals with many extraordinary"
    },
    {
        id: "3",
        icone: imgThree,
        heading: "Let's Drive",
        paragraph: "To contribute to positive chang and achive our sustainability goals with many extraordinary"
    },

]

const Plans = () => {
    return (
        <div className='container mx-auto lg:px-[120px] md:px-[50px] px-[20px] py-[55px]'>
            <SectionHeader header={"Quick & easy car rental"} title={"Plan your trip now"} description={"To contribute to positive change and achieve our sustainability goals with many extraordinary"} />
            <div className='grid grid-cols-3 gap-[30px]'>
                {
                    carPlans?.map((item) => <Plan key={item?.id} item={item} />)
                }
            </div>
        </div>
    );
};

export default Plans;