import React, { Suspense } from 'react';
import MyCars from '../pages/MyCars/MyCars';
import Testimonials from '../components/Testimonials/Testimonials';
import { myCarPromise } from '../api/myCarApi';
import Loading from '../components/Loading/Loading';
import UseAuth from '../hooks/UseAuth';

const MyCarsLayout = () => {

    const { user } = UseAuth()

    return (
        <div>
            <Suspense fallback={<Loading />}>
                <MyCars myCarPromise={(myCarPromise(user?.email))} />
            </Suspense>
            <Testimonials />
        </div>
    );
};

export default MyCarsLayout;