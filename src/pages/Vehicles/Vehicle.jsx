import React from 'react';
import { Link } from 'react-router';

const Vehicle = ({ car }) => {
    console.log(car);

    return (
        <div
            className="w-full"
        >
            <img
                src={car.imageUrl}
                alt="car-image"
                className="w-full h-[200px]"
            />
            <div className="">
                <div className='flex items-center justify-between'>
                    <h3 className="text-[18px] font-medium line-clamp-1">{car.carModel}</h3>
                    <h3 className="text-[18px] font-medium line-clamp-1 text-[#FF4C30]">
                        ${car.dailyRentalPrice}/day
                    </h3>
                </div>
                <p className="text-sm text-gray-500">{car.location}</p>

                <div className="mt-2">
                    <Link
                        to={`/car/${car._id}`}
                        className="inline-block mt-2 bg-[#FF4C30] text-white px-4 py-2 rounded hover:bg-[#e43e20]"
                    >
                        Book Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Vehicle;