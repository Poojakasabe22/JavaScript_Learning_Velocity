// Homework 2: Find the Total Odd Numbers
// Write a program to count how many odd numbers are present in the array using reduce().
// const numbers = [15, 8, 21, 40, 33, 18, 51];
// Expected Output
// 4


const numbers = [15, 8, 21, 40, 33, 18, 51];

let result = numbers.reduce((count, num) => {

    if (num % 2 === 1) {

        return count +1;
    }

    return count;

}, 0);

console.log("Total Odd Numbers : ", result);