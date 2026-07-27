// Q15.
// Given
// let names = ["Rahul","Anjali","Pooja","Ramesh"];
// Use an arrow function to create a new array
// Mr./Ms. Rahul

// Mr./Ms. Anjali

// Mr./Ms. Pooja

// Mr./Ms. Ramesh



let names = ["rahul","pooja","anjali","ramesh"];

const stusent = (arr) =>{


    return arr.map(names=>(("Mr./Ms " + names)));
};

console.log(stusent(names));