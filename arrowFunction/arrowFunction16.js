// Part D - Arrow Functions with Callback
// Q16.
// Create a function
// performCalculation(number, callback)
// Call it using arrow functions to
// Square
// Cube
// Multiply by 10
// Divide by 5


const performCalculation = (number,callback) =>{


    return callback(number);
};

console.log(performCalculation(5 , num => num * num));
console.log(performCalculation(6,num=>num*num*num));
console.log(performCalculation(7,num=>num*10));
console.log(performCalculation(10,num=>num/2));
