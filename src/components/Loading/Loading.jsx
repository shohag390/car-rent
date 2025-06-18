import { ScaleLoader } from "react-spinners";

const Loading = () => {
    return (
        <div className="flex justify-center items-center h-[90vh] bg-[#F8F8F8]">
            <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-[#FF4C30]"></div>
        </div>
    );
};

export default Loading;