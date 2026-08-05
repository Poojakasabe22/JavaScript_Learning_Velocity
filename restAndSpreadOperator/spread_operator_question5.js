// 5. Passing Data to a Function (Spread Operator)
// Scenario
// A function expects three separate arguments, but the values are stored in an array. Pass the array values correctly to the function.
// function introduce(name, age, city) {
//   console.log(`${name} is ${age} years old and lives in ${city}`);
// }

// const person = ["Rahul", 24, "Pune"];

// // Call the function
// Expected Output
// Rahul is 24 years old and lives in Pune


function introduce(name, age, city) {
    
    console.log(`${name} is ${age} years old and lives in ${city}`);
}

const person = ["Rahul", 24, "Pune"];

introduce(...person);