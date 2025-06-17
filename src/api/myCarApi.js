export const myCarPromise = (email) => {
    return fetch(`https://server-8amfg072z-md-shohag-alis-projects.vercel.app/cars?email=${email}`).then((res) => res.json());
}