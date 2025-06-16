import Hero from '../pages/Hero/Hero';
import Plans from '../pages/Plans/Plans';
import About from '../pages/About/About';
import BannerTwo from '../components/BannerTwo/BannerTwo';
import BannerThree from '../components/BannerThree/BannerThree';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Faqs from '../pages/Faqs/Faqs';
import Testimonials from '../components/Testimonials/Testimonials';
import Cars from '../pages/Cars/Cars';

const HomeLayout = () => {
    return (
        <>
            <Hero />
            <Plans />
            <Cars />
            <About />
            <BannerTwo />
            <WhyChooseUs />
            <BannerThree />
            <Faqs />
            <Testimonials />
        </>
    );
};

export default HomeLayout;