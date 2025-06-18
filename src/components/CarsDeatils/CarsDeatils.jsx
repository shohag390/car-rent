import { Link, useLoaderData } from 'react-router';
import { FaCheckCircle, FaCarSide, FaGasPump, FaCogs, FaChair, FaPalette, FaTachometerAlt } from 'react-icons/fa';
import SectionWithBb from '../SectionWithBb/SectionWithBb';
import { IoCheckmarkCircle } from 'react-icons/io5';

const CarsDeatils = () => {
    const car = useLoaderData();

    return (
        <div className="container mx-auto lg:px-[120px] md:px-[50px] px-[20px] bg-[#F8F8F8] py-[55px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Car Image */}
                <div>
                    <img
                        src={car.imageUrl}
                        alt={car.model}
                        className="w-full h-[350px] object-cover rounded-lg shadow-sm"
                    />
                </div>

                {/* Car Details */}
                <div className="space-y-4">
                    <h2 className="text-3xl font-bold text-gray-800">{car.model}</h2>
                    <p className="text-xl text-blue-600 font-semibold">৳ {car.price}</p>

                    <div className="text-sm text-gray-600 space-y-1">
                        <p><strong>Availability:</strong> {car.availability}</p>
                        <p><strong>Registration No:</strong> {car.registrationNumber}</p>
                        <p className="flex items-center gap-2"><FaGasPump className="text-gray-500" /> <strong>Fuel Type:</strong> {car.fuelType || "Petrol"}</p>
                        <p className="flex items-center gap-2"><FaCogs className="text-gray-500" /> <strong>Transmission:</strong> {car.transmission || "Manual"}</p>
                        <p className="flex items-center gap-2"><FaTachometerAlt className="text-gray-500" /> <strong>Mileage:</strong> {car.mileage || "15 km/l"}</p>
                        <p className="flex items-center gap-2"><FaChair className="text-gray-500" /> <strong>Seating:</strong> {car.seatingCapacity || "5"}</p>
                        <p className="flex items-center gap-2"><FaPalette className="text-gray-500" /> <strong>Color:</strong> {car.color || "White"}</p>
                    </div>

                    {/* Features */}
                    {car.features?.length > 0 && (
                        <div>
                            <h3 className="text-lg font-semibold text-gray-700 mb-2 mt-4">Features</h3>
                            <ul className="grid grid-cols-2 gap-2">
                                {car.features.map((feature, index) => (
                                    <li key={index} className="flex items-center gap-2 text-sm text-gray-700">
                                        <FaCheckCircle className="text-green-500" /> {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Description */}
                    <div className="mt-4">
                        <h3 className="text-lg font-semibold text-gray-700 mb-1">Description</h3>
                        <p className="text-sm text-gray-700 leading-relaxed">{car.description || "No description provided."}</p>
                    </div>

                    {/* Book Button */}
                    <Link to={`/bookCar/${car._id}`}>
                        <button className="relative lg:px-[40px] px-[20px] py-[10px] text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                            <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                            <span className="relative z-10 flex items-center lg:gap-[10px] gap-[5px]">
                                <span>
                                    Book Now
                                </span>
                                <IoCheckmarkCircle className='text-[20px]' />
                            </span>
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CarsDeatils;