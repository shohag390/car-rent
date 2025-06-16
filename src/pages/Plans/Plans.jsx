import imgOne from '../../assets/icones/iconbox1.png';
import imgTwo from '../../assets/icones/iconbox2.png';
import imgThree from '../../assets/icones/iconbox3.png';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import Plan from './Plan';
import { IoArrowRedoCircleSharp } from 'react-icons/io5';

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
        <div className='container mx-auto lg:px-[120px] md:px-[50px] px-[20px] lg:py-[55px] py-[45px]'>
            <SectionHeader header={"Quick & easy car rental"} title={"Plan your trip now"} description={"To contribute to positive change and achieve our sustainability goals with many extraordinary"} />
            <div className='grid lg:grid-cols-3 grid-cols-1 gap-[30px]'>
                {
                    carPlans?.map((item) => <Plan key={item?.id} item={item} />)
                }
            </div>

            <div className='flex items-center justify-center lg:pt-[55px] pt-[45px] lg:pb-[20px] pb-[15px]'>
                <button className="relative lg:px-[40px] px-[20px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                    <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                    <span className="relative z-10 flex items-center lg:gap-[10px] gap-[5px]">
                        <span>
                            Learn More
                        </span>
                        <IoArrowRedoCircleSharp className='text-[20px]' />
                    </span>
                </button>
            </div>


        </div>
    );
};

export default Plans;