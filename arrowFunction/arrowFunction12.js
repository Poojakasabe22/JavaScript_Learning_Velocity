// let numbers = [10,20,30,40,50];
// Use an arrow function with your custom calculate() function to create a new array that contains the double of every number.

// Q12.
// Using the same array, create a new array containing the square of every number.


let numbers = [10,20,30,40,50,60];

const calculate = (arr) =>{

    let result =[];

    for(let i=0;i<arr.length;i++){

        result.push(arr[i]* arr[i]);
    }

        return result;
    };

    console.log(calculate(numbers));


