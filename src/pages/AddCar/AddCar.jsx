import axios from "axios";
import { toast } from "react-toastify";
import UseAuth from "../../hooks/UseAuth";

const AddCar = () => {

    const { user } = UseAuth();


    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        const featuresString = data.features;
        const featuresArray = featuresString.split(',');
        const features = featuresArray.map(req => req.trim());
        data.features = features;
        data.status = "active";

        axios
            .post("https://server-8amfg072z-md-shohag-alis-projects.vercel.app/car-post", data)
            .then((res) => {
                if (res.data.insertedId) {
                    toast.success("Car successfully posted!");
                } else {
                    toast.error("Something went wrong, please try again.");
                }
            })
            .catch((error) => {
                console.error("Post error:", error);
                toast.error("Failed to post the car.");
            });
    };

    return (
        <div className="max-w-3xl mx-auto bg-[#F8F8F8] p-8 mt-10 shadow-lg rounded-lg">
            <h2 className="text-2xl font-bold text-center mb-6">Add New Car</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                    type="text"
                    name="model"
                    placeholder="Car Model"
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="number"
                    name="price"
                    placeholder="Daily Rental Price"
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="text"
                    name="availability"
                    placeholder="Availability (yes,no)"
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="text"
                    name="registrationNumber"
                    placeholder="Vehicle Registration Number"
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="text"
                    name="features"
                    placeholder="Features (e.g., GPS, AC)"
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="text"
                    name="imageUrl"
                    placeholder="Image URL"
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="email"
                    name="email"
                    readOnly
                    defaultValue={user.email}
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <input
                    type="name"
                    name="name"
                    readOnly
                    defaultValue={user.displayName}
                    className="border border-gray-300 px-4 py-2 rounded-md w-full"
                />
                <textarea
                    name="description"
                    placeholder="Description"
                    rows={3}
                    className="border border-gray-300 px-4 py-2 rounded-md w-full md:col-span-2"
                ></textarea>

                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-semibold mt-4 md:col-span-2"
                >
                    Add Car
                </button>
            </form>
        </div>
    );
};

export default AddCar;