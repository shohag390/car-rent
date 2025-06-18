import axios from "axios";
import { toast } from "react-toastify";
import UseAuth from "../../hooks/UseAuth";
import { IoCheckmarkCircle } from "react-icons/io5";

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
            .post("https://server-snowy-chi.vercel.app/car-post", data)
            .then((res) => {
                if (res.data.insertedId) {
                    toast.success("Car successfully posted!");
                    form.reset();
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
        <div className="bg-[#F8F8F8] container mx-auto lg:px-[120px] md:px-[50px] px-[20px] py-[55px] flex items-center justify-center">
            <form data-aos="fade-up" onSubmit={handleSubmit} className="lg:w-[80%] w-full bg-[#fff] lg:p-[40px] p-[20px] rounded-md flex flex-col gap-[20px]">
                <h4 className="text-center font-bold text-[25px]">
                    Add Cars
                </h4>
                <div className="flex lg:flex-row flex-col items-center gap-[20px]">
                    <input
                        type="text"
                        name="model"
                        placeholder="Car Model"
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                    <input
                        type="number"
                        name="price"
                        placeholder="Daily Rental Price"
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                </div>
                <div className="flex lg:flex-row flex-col items-center gap-[20px]">
                    <input
                        type="text"
                        name="availability"
                        placeholder="Availability (yes,no)"
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                    <input
                        type="text"
                        name="registrationNumber"
                        placeholder="Vehicle Registration Number"
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                </div>
                <div className="flex lg:flex-row flex-col items-center gap-[20px]">
                    <input
                        type="text"
                        name="features"
                        placeholder="Features (e.g., GPS, AC)"
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                    <input
                        type="text"
                        name="location"
                        placeholder="Location"
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                </div>
                <div className="flex lg:flex-row flex-col items-center gap-[20px]">
                    <input
                        type="name"
                        name="name"
                        readOnly
                        defaultValue={user.displayName}
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                    <input
                        type="email"
                        name="email"
                        readOnly
                        defaultValue={user.email}
                        className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                    />
                </div>
                <input
                    type="text"
                    name="imageUrl"
                    placeholder="Image URL"
                    className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                />
                <textarea
                    name="description"
                    placeholder="Description"
                    rows={3}
                    className="rounded-md border-[1px] border-[#817F91] py-[10px] px-[20px] w-full focus:outline-[1px] outline-[#ff4c30]"
                ></textarea>


                <button type="submit" className="relative lg:px-[40px] px-[20px] py-[10px] flex items-center justify-center text-white bg-[#FF4C30] overflow-hidden group rounded-md btn active:scale-[.9] duration-500">
                    <span className="absolute -top-1/2 -left-1/2 w-full h-[200%] bg-white opacity-15 rotate-45 group-hover:translate-x-full transition-transform duration-500 ease-out"></span>
                    <span className="relative z-10">
                        Add Car
                    </span>
                </button>
            </form>
        </div>
    );
};

export default AddCar;