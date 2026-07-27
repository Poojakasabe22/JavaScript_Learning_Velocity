// Q13.
// Convert every number into a string.
// Example
// 10

// ↓

// "10"

let numbers = [10,20,30,40,50,60,];

const convertString = (arr) =>{

return arr.map(numbers=>String(numbers));
};

console.log(convertString(numbers));