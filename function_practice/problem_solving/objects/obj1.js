// let obj = {
//     // name : "harry",
//     name : 26,
//     food : "meals"
// }

// let aa = 'name';
// console.log(obj[aa]);

//-----------------------------------------------------

const user = {
    name: "harry",
    address: {
        city: "bangkok",
        pin: 456781,
        location:{
            latitude: 23.5,
            longitude: 77.2,
        },
    },
};

// let {address:{location:{longitude}}} = user;

//other way to get the value is

// console.log(user.address.location.longitude); 

// other way also is there to get the value

let {latitude,longitude} = user.address.location; // this is destructuring

console.log(longitude);

