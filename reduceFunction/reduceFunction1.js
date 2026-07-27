// Homework 1: Find the Total Even Numbers
// Write a program to count how many even numbers are present in the array using reduce().
// const numbers = [12, 7, 18, 25, 30, 41, 56];
// Expected Output
// 4


const numbers = [12,7,18,25,30,41,56];

let result = numbers.reduce((count,num) => {

    if(num %2 === 0){

        return count +1;
    }
    return count ;

} , 0 );

console.log(result);