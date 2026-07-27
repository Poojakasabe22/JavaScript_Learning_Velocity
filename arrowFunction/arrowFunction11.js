// Part C - Arrays + Arrow Functions
// Q11.
// Given
// let numbers = [10,20,30,40,50];
// Use an arrow function with your custom calculate() function to create a new array that contains the double of every number.


let numbers = [10, 20, 30, 40, 50];

const cal = (arr) => {

    let result = [];

    for (let i = 0; i < arr.length; i++) {

        result.push(arr[i] * 2);
    }
    return result;


};

console.log(cal(numbers));

