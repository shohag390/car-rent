import { createBrowserRouter } from "react-router";
import App from "../App";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import HomeLayout from "../layout/HomeLayout";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import CarsLayout from "../layout/CarsLayout";
import AddCar from "../pages/AddCar/AddCar";
import PrivateRoute from "./PrivateRoute";
import CarsDeatils from "../components/CarsDeatils/CarsDeatils";
import MyBookingLayout from "../layout/MyBookingLayout";
import MyCarsLayout from "../layout/MyCarsLayout";
import BooksCar from "../pages/BooksCar/BooksCar";
import ShowBooking from "../pages/ShowBooking/ShowBooking";

const router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                path: "/",
                Component: HomeLayout
            },
            {
                path: "/login",
                element: <Login />
            },
            {
                path: "/register",
                element: <Register />
            },
            {
                path: "/available-car",
                element: <CarsLayout />
            },
            {
                path: "/car/:id",
                element: <CarsDeatils />,
                loader: ({ params }) => fetch(`https://server-8amfg072z-md-shohag-alis-projects.vercel.app/cars/${params.id}`)
            },
            {
                path: "/bookCar/:id",
                element: <PrivateRoute>
                    <BooksCar />
                </PrivateRoute>
            },
            {
                path: "/show-booking/:id",
                element: <PrivateRoute>
                    <ShowBooking />
                </PrivateRoute>,
                loader: ({ params }) => fetch(`https://server-8amfg072z-md-shohag-alis-projects.vercel.app/car-booking-count/car/${params.id}`)
            },
            {
                path: "/add-car",
                element: <PrivateRoute>
                    <AddCar />
                </PrivateRoute>
            },
            {
                path: "/my-cars",
                element: <PrivateRoute>
                    <MyCarsLayout />
                </PrivateRoute>
            },
            {
                path: "/my-booking",
                element: <PrivateRoute>
                    <MyBookingLayout />
                </PrivateRoute>
            },

        ]
    },
]);

export default router;