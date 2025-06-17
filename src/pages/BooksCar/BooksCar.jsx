import React from 'react';
import { useParams } from 'react-router';
import UseAuth from '../../hooks/UseAuth';
import axios from 'axios';
import { toast } from 'react-toastify';

const BooksCar = () => {

    const { id: carId } = useParams();
    const { user } = UseAuth()

    console.log(user);

    const handleBooking = (e) => {
        e.preventDefault();

        const form = e.target;
        const laicence = form.laicence.value;
        const nid = form.nid.value;
        console.log(laicence, nid);
        const application = {
            carId,
            applicant: user.email,
            laicence,
            nid
        }

        console.log(application);


        axios.post('https://server-8amfg072z-md-shohag-alis-projects.vercel.app/car-booking', application)
            .then((res) => {
                if (res.data.insertedId) {
                    toast.success('Booking Success')
                }
            })
            .catch((error) => {
                toast.error(error)

            })

    }

    return (
        <div>
            <form className='flex flex-col gap-[20px]' onSubmit={handleBooking}>
                <input
                    type="url"
                    placeholder='Driving Laicence PhotoURL'
                    name='laicence' />
                <input
                    type="url"
                    placeholder='Nid PhotoURL'
                    name='nid' />
                <button type='submit'>
                    Book It
                </button>
            </form>
        </div>
    );
};

export default BooksCar;