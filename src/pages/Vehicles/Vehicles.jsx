import { useState, useEffect } from "react";
import { FaTh, FaList } from "react-icons/fa";
import Vehicle from "./Vehicle";
import { FiSearch } from "react-icons/fi";
import { IoMdCloudDownload } from "react-icons/io";
import Loading from "../../components/Loading/Loading";


const Vehicles = () => {
    const [cars, setCars] = useState([]);
    const [viewType, setViewType] = useState("grid");
    const [sortOption, setSortOption] = useState("newest");
    const [visibleCount, setVisibleCount] = useState(8);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        fetch("https://server-snowy-chi.vercel.app/cars")
            .then(res => res.json())
            .then(data => {
                setCars(data.filter(car => car.availability));
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <Loading />
    }

    const filteredCars = cars.filter(car =>
        car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const sortedCars = [...filteredCars].sort((a, b) => {
        if (sortOption === "newest") return b._id.localeCompare(a._id);
        if (sortOption === "oldest") return a._id.localeCompare(b._id);
        if (sortOption === "lowest") return a.dailyRentalPrice - b.dailyRentalPrice;
        if (sortOption === "highest") return b.dailyRentalPrice - a.dailyRentalPrice;
        return 0;
    });

    const visibleCars = sortedCars.slice(0, visibleCount);

    return (
        <div className="container mx-auto pb-[55px]">
            <div className="lg:h-[30vh] h-[20vh] w-full cars-bg lg:px-[120px] md:px-[50px] px-[20px] flex items-center justify-center">
                <div className="flex items-center justify-between gap-[2px] lg:p-[15px] p-[5px] glass-card rounded-md lg:w-[80%]">
                    <input
                        type="text"
                        placeholder="Search by model or location..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="lg:w-[60%] w-[50%] lg:h-[50px] h-[40px] bg-[#fff] focus:outline-0 rounded-l-md px-[25px]"
                    />

                    <select
                        onChange={e => setSortOption(e.target.value)}
                        className="w-[20%] lg:h-[50px] h-[40px] bg-[#fff] focus:outline-0"
                    >
                        <option value="newest">Newest</option>
                        <option value="oldest">Oldest</option>
                        <option value="lowest">Low to High</option>
                        <option value="highest">High to Low</option>
                    </select>

                    <button className="relative lg:w-[20%] w-[30%] lg:h-[50px] h-[40px] text-white bg-[#FF4C30] overflow-hidden group rounded-r-md flex items-center justify-center btn duration-500">
                        <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                        <span className="relative z-10 flex items-center lg:gap-[10px] gap-[5px]">
                            <span className="uppercase">
                                Search
                            </span>
                            <FiSearch className='text-[20px]' />
                        </span>
                    </button>
                </div>
            </div>

            <div className="flex justify-between items-start lg:px-[120px] md:px-[50px] px-[20px] lg:py-[30px] py-[20px]">
                <h4 className='lg:text-[22px] text-[20px] font-medium'>
                    Our Available Cars
                </h4>
                <div className="flex gap-4 items-center">
                    <button onClick={() => setViewType("grid")}><FaTh className="lg:text-[20px] text-[18px] hover:text-[#FF4C30] duration-500" /></button>
                    <button onClick={() => setViewType("list")}><FaList className="lg:text-[20px] text-[18px] hover:text-[#FF4C30] duration-500" /></button>
                </div>
            </div>
            {/* Card Contanear */}
            <div
                className={`
                    ${viewType === "grid"
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px]"
                        : "flex flex-col gap-6"} lg:px-[120px] md:px-[50px] px-[20px]`}
            >
                {visibleCars.map(car => <Vehicle key={car?._id} car={car} />)}
            </div>

            {/* Load More Button */}

            {visibleCount < sortedCars.length && (
                <div className="text-center mt-8">
                    <button
                        onClick={() => setVisibleCount(prev => prev + 4)}
                        className="relative px-[40px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                        <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                        <span className="relative z-10 flex items-center gap-[10px]">
                            <span className="uppercase">
                                Load More
                            </span>
                            <IoMdCloudDownload className='text-[20px]' />
                        </span>
                    </button>
                </div>
            )}
        </div>
    );
};

export default Vehicles;