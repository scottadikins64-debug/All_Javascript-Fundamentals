// From the object below, print the latitude:

const location = {
    city: "Bangalore",
    coordinates: {
        lat: 23.2,
        lng: 77.4,
    }
};

let {lat,lng} = location.coordinates;

console.log(lat);

let location2 = JSON.parse(JSON.stringify(location));

location2.coordinates.lat = 45.5;

console.log(location2);


