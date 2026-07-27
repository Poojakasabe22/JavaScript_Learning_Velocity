// 2. Find the Product of Digits of a Number.
// Example:
// Input: 1234
// Output: 24


let num = 1234;

let product = 1;

while (num > 0) {

    let digit = num % 10;

    product = product * digit;
    
    num = Math.floor(num / 10);
}

console.log(product);