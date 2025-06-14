import React, { useState } from 'react';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import leftImage from '../../assets/images/accordian_car.png';
import Faq from './Faq';

const faqs = [
    {
        question: "What is special about comparing rental car deals?",
        answer:
            "Use securing confined his shutters. Delightful as he it acceptance an solicitude discretion reasonably. Carriage we husbands advanced an perceive greatest. Totally dearest expense on demesne ye he. Curiosity excellent commanded in me. Unpleasing impression themselves to at assistance acceptance my or.",
    },
    {
        question: "How do I find the best car rental deals?",
        answer:
            "Use securing confined his shutters. Delightful as he it acceptance an solicitude discretion reasonably. Carriage we husbands advanced an perceive greatest. Totally dearest expense on demesne ye he. Curiosity excellent commanded in me. Unpleasing impression themselves to at assistance acceptance my or.",
    },
    {
        question: "Can I change my order after placing it?",
        answer: "Yes, you can change your order within 2 hours of placing it.",
    },
];

const Faqs = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="container mx-auto lg:px-[120px] md:px-[50px] px-[20px] py-[55px]">
            <SectionHeader
                header={"Frequently Asked Questions"}
                title={"FAQ"}
                description={
                    "Use securing confined his shutters. Delightful as he it acceptance an solicitude discretion reasonably. Carriage we husbands advanced an perceive greatest."
                }
            />
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
                <div className="w-full lg:w-1/2">
                    <img src={leftImage} alt="FAQ" />
                </div>
                <div className="w-full lg:w-1/2 flex flex-col">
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