import { ScaleLoader } from "react-spinners";

const Loading = () => {
    return (
        <div className="flex justify-center items-center min-h-[100vh]">
            <ScaleLoader color="#3b82f6" size={50} speedMultiplier={1.5} />
        </div>
    );
};

export default Loading;