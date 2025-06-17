export const myBookingPromise = (email) => {
    return fetch(`http://localhost:3000/my_car_books?email=${email}`).then((res) => res.json());
}