export const myBookingPromise = (email) => {
    return fetch(`https://server-snowy-chi.vercel.app/my_car_books?email=${email}`).then((res) => res.json());
}