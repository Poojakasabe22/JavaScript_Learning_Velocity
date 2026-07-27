// sort()
// Q19
// Sort the following numbers in ascending and descending order.
// [45,12,78,1,99,25]


let numbers = [45,12,78,1,99,25];

let result = numbers.sort((num1, num2) => num1 - num2);

console.log("numbers in ascending order : " ,result);

let result1 = numbers.sort((num1, num2) => num2 - num1);

console.log("numbers in descending order : " ,result1);