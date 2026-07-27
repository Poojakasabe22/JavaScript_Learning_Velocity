// Homework Questions on Loop
// 1. Check whether a number is an Armstrong Number or not.
// Example:
// 153 → Armstrong Number
// 123 → Not an Armstrong Number


let num = 153;

let originalNum = num;

let sum = 0;

let digits = num.toString().length;

while (num > 0) {

    let digit = num % 10;

    sum = sum + (digit ** digits);

    num = Math.floor(num / 10);
}

if (sum === originalNum) {

    console.log(originalNum + " is an Armstrong Number");

} else {
    
    console.log(originalNum + " is Not an Armstrong Number");
}