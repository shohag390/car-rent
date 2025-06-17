import { Link, useLoaderData } from 'react-router';
import { FaCheckCircle, FaCarSide, FaGasPump, FaCogs, FaChair, FaPalette, FaTachometerAlt } from 'react-icons/fa';

const CarsDeatils = () => {
    const car = useLoaderData();

    return (
        <div className="max-w-6xl mx-auto p-6 mt-10 bg-white rounded-lg shadow-lg">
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
                        <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow">
                            Book This Car
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CarsDeatils;