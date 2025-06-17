export const myBookingPromise = (email) => {
    return fetch(`https://server-8amfg072z-md-shohag-alis-projects.vercel.app/my_car_books?email=${email}`).then((res) => res.json());
}