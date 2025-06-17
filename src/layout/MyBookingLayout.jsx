import React from 'react';
import MyBooking from '../pages/MyBooking/MyBooking';
import Testimonials from '../components/Testimonials/Testimonials';
import { Suspense } from 'react';
import Loading from '../components/Loading/Loading';
import UseAuth from '../hooks/UseAuth';
import { myBookingPromise } from '../api/bookisApi';



const MyBookingLayout = () => {

    const { user } = UseAuth()

    return (
        <div>
            <Suspense fallback={<Loading />}>
                <MyBooking myBookingPromise={myBookingPromise(user.email)} />
            </Suspense>
            <Testimonials />
        </div>
    );
};

export default MyBookingLayout;