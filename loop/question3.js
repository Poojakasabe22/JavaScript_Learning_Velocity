// 3. Count the Total Number of Digits in a Number.
// Example:
// Input: 98765
// Output: 5


let num = 98765;

let count = 0;

while (num > 0) {

    num = Math.floor(num / 10);
    
    count++;
}

console.log(count);