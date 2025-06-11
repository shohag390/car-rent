import Hero from '../pages/Hero/Hero';
import Plans from '../pages/Plans/Plans';
import Vehicles from '../pages/Vehicles/Vehicles';
import About from '../pages/About/About';
import BannerTwo from '../components/BannerTwo/BannerTwo';
import BannerThree from '../components/BannerThree/BannerThree';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Testimonials from '../components/Testimonials/Testimonials';
import Faqs from '../pages/Faqs/Faqs';

const HomeLayout = () => {
    return (
        <div>
            <Hero />
            <About />
            <Plans />
            <BannerTwo />
            <Vehicles />
            <BannerThree />
            <WhyChooseUs />
            <Testimonials />
            <Faqs />
        </div>
    );
};

export default HomeLayout;