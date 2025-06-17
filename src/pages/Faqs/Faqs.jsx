import React, { useState } from 'react';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import leftImage from '../../assets/images/accordian_car.png';
import Faq from './Faq';

const faqs = [
    {
        question: "Is there a mileage limit on rental cars?",
        answer: "Most of our rentals include unlimited mileage. However, some luxury or long-distance rentals may have mileage restrictions. Please check the rental terms."
    },
    {
        question: "What documents do I need to rent a car?",
        answer: "You'll need a valid driver's license, a national ID or passport, and a credit or debit card for payment."
    },
    {
        question: "Can I return the car to a different location?",
        answer: "Yes, we offer one-way rentals. Additional charges may apply depending on the drop-off location."
    },
    {
        question: "What happens if I return the car late?",
        answer: "A grace period may apply, but additional hourly or daily charges will be incurred for late returns. We recommend contacting us if you're running late."
    }
];

const Faqs = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleFAQ = (index) => {
        if (openIndex === index) return;
        setOpenIndex(index);
    };

    return (
        <div className="container mx-auto lg:px-[120px] md:px-[50px] px-[20px] lg:py-[55px] py-[45px] faq-bg">
            <SectionHeader
                header={"Frequently Asked Questions"}
                title={"FAQ"}
                description={
                    "Use securing confined his shutters. Delightful as he it acceptance an solicitude discretion reasonably. Carriage we husbands advanced an perceive greatest."
                }
            />
            <div className="flex lg:flex-row flex-col lg:items-center lg:justify-between lg:gap-[20px] gap-[15px]">
                <div data-aos="fade-right" className="w-full lg:w-1/2">
                    <img className='w-full' src={leftImage} alt="FAQ" />
                </div>
                <div data-aos="flip-left" className="w-full lg:w-1/2 flex flex-col">
                    {faqs.map((faq, index) => {
                        const isActive = openIndex === index;
                        return (
                            <Faq
                                key={index}
                                faq={faq}
                                toggleFAQ={toggleFAQ}
                                index={index}
                                isActive={isActive}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Faqs;