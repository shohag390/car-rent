import { useState, useEffect } from "react";
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import Vehicle from "../Vehicles/Vehicle";
import { Link } from "react-router";
import { MdReadMore } from "react-icons/md";

const Cars = () => {

    const [cars, setCars] = useState([]);
    const [sortOption, setSortOption] = useState("newest");
    const [visibleCount, setVisibleCount] = useState(8);


    useEffect(() => {
        fetch("/cars.json")
            .then(res => res.json())
            .then(data => setCars(data.filter(car => car.availability)));
    }, []);

    const sortedCars = [...cars].sort((a, b) => {
        if (sortOption === "newest") return b._id.localeCompare(a._id);
        return 0;
    });

    const visibleCars = sortedCars.slice(0, visibleCount);

    return (
        <div className='container mx-auto lg:px-[120px] md:px-[50px] px-[20px] pt-[55px] bg-[#F8F8F8]'>
            <SectionHeader header={"Our rental fleet"} title={"Vehicle Models"} description={"To contribute to positive change and achieve our sustainability goals with many extraordinary"} />

            {/* Card Contanear */}
            <div className="grid lg:grid-cols-4 grid-cols-1 gap-[20px]">
                {visibleCars.map(car => <Vehicle key={car?._id} car={car} />)}
            </div>

            <div className="flex items-center justify-center pt-[40px] pb-[55px]">
                <Link to={"/available-car"}>

                    <button
                        onClick={() => setVisibleCount(prev => prev + 4)}
                        className="relative lg:px-[40px] px-[20px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                        <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                        <span className="relative z-10 flex items-center lg:gap-[10px] gap-[5px]">
                            <span className="capitalize">
                                Available Cars
                            </span>
                            <MdReadMore className='text-[20px]' />
                        </span>
                    </button>

                </Link>
            </div>
        </div>
    );
};

export default Cars;