export const myCarPromise = (email) => {
    return fetch(`https://server-snowy-chi.vercel.app/cars?email=${email}`).then((res) => res.json());
}