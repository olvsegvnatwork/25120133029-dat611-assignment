// QUESTION 1
const multiply = (...numbers) => numbers.length ===0? 0: numbers.reduce((acc, curr) => acc * curr, 1);
console.log( multiply())
console.log( multiply(1, 2, 3))


// QUESTION 2
const fetchGeoLocations = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        const locations = users.map(user => ({
            x: parseFloat(user.address.geo.lng),
            y: parseFloat(user.address.geo.lat)
        }));
        console.log(locations);
        return locations;
    } catch (error) {
        console.error('Error fetching users:', error);
    }
};

const plotGeoData = (data) => {
    const surface = {name: 'User Geo Locations', tab: 'Charts'};
    tfvis.render.scatterplot(
        surface,
        {values: [data], series: ['User Locations']},
        {
            xLabel: 'Longitude',
            yLabel: 'Latitude',
            height: 500
        }
    );
};

fetchGeoLocations().then(data => {
    if (data) {
        plotGeoData(data);
    }
});