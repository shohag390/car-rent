import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
// import "swiper/css/navigation";
import "swiper/css/pagination";
import SectionHeader from '../SectionHeader/SectionHeader';
import { FaQuoteRight } from "react-icons/fa6";

const Testimonials = () => {
    const cards = [
        {
            title: "I rented a car for a 3-day business trip, and the experience was fantastic!The car was clean, modern, and fuel-efficient.Pick-up and drop-off were quick and hassle-free",
            userImage: "https://i.ibb.co/gMQ9XXmj/young-bearded-man-with-striped-shirt-273609-5677.jpg",
            name: "Randy E. Jones",
            location: "Davenport, IA 52803"
        },
        {
            title: "We used this service for our family road trip.The SUV was spacious and super comfortable.Kids loved the ride and my wife. The booking process was smooth and stress-free.",
            userImage: "https://i.ibb.co/TNX13bs/download.jpg",
            name: "Patrick J. McBride",
            location: "Houston, TX 77036"
        },
        {
            title: "I was nervous about renting a car for the first time.But the staff explained everything clearly and patiently.No hidden charges, and the rates were affordable.Now I feel confident renting anytime!",
            userImage: "https://i.ibb.co/cct5N6g2/images.jpg",
            name: "Danny A. Morris",
            location: "Glendale, AZ 85301"
        },
        {
            title: "My boyfriend and I booked a car for a weekend trip.We got a sleek sedan that looked and felt luxurious.The rental was super clean and smelled great too!Loved the easy online booking and timely pickup.",
            userImage: "https://i.ibb.co/HLsPcMvX/images-3.jpg",
            name: "Matthew R. Carpenter",
            location: "Milwaukee, WI 53202"
        },
        {
            title: "I've used this rental service multiple times now.They always deliver clean, reliable vehicles.The loyalty discounts are a nice bonus!I appreciate the consistent service and friendly staff.",
            userImage: "https://i.ibb.co/4RqvM3fc/images-2.jpg",
            name: "Drew C. Fujimoto",
            location: "Mandarin, FL 32223"
        },
    ];



    return (
        <div className='container mx-auto lg:px-[120px] md:px-[50px] px-[20px] lg:py-[55px] py-[45px] bg-[#F8F8F8]'>
            <SectionHeader header={"Clients' Testimonials"} title={"Reviewed by People"} description={"Certain but she but shyness why cottage. Guy the put instrument sir entreaties affronting. Pretended exquisite see cordially the you. Weeks quiet do vexed."} />

            <div className="relative pb-[55px]">
                <Swiper
                    modules={[Pagination, Autoplay]}
                    spaceBetween={20}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        el: ".swiper-pagination",
                        clickable: true,
                    }}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        640: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }}
                    className="mySwiper"
                >
                    {cards.map((card, index) => (
                        <SwiperSlide key={index}>
                            <div className="bg-[#fff] p-[25px] rounded-md">
                                <h2 className="text-justify line-clamp-4">
                                    "{card?.title}"
                                </h2>
                                <div className="flex items-baseline justify-between pt-[20px]">
                                    <div className="flex items-center gap-[15px]">
                                        <img className="h-[50px] w-[50px] rounded-full border-[1px]" src={card?.userImage} alt="" />
                                        <div>
                                            <h4 className="text-[18px] font-medium">
                                                {card?.name}
                                            </h4>
                                            <p className="text-[#817F91] text-[14px]">
                                                {card?.location}
                                            </p>
                                        </div>
                                    </div>
                                    <div>
                                        <FaQuoteRight className="text-[35px] text-[#FF4C30]" />
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Pagination Dots */}
                <div className="swiper-pagination mt-6 text-center"></div>
            </div>

        </div>
    );
};

export default Testimonials;