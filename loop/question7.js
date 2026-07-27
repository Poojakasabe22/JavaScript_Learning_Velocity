// 7. Print all Factors of a Number and also count them.
// Example:
// Input: 12
// Factors: 1 2 3 4 6 12
// Total Factors: 6


let num = 12;

let count = 0;

for (let i = 1; i <= num; i++) {

    if (num % i === 0) {

        console.log(i);

        count++;
    }
}

console.log("Total Factors: " + count);