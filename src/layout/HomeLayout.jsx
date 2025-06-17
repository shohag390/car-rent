import Hero from '../pages/Hero/Hero';
import Plans from '../pages/Plans/Plans';
import About from '../pages/About/About';
import BannerTwo from '../components/BannerTwo/BannerTwo';
import BannerThree from '../components/BannerThree/BannerThree';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Faqs from '../pages/Faqs/Faqs';
import Testimonials from '../components/Testimonials/Testimonials';
import Cars from '../pages/Cars/Cars';
import { Suspense } from 'react';
import Loading from '../components/Loading/Loading';

const HomeLayout = () => {

    const carsPromise = fetch('https://server-8amfg072z-md-shohag-alis-projects.vercel.app/cars').then((res) => res.json());

    return (
        <>
            <Hero />
            <Plans />
            <Suspense fallback={<Loading />}>
                <Cars carsPromise={carsPromise} />
            </Suspense>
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