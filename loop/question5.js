// 5. Find the Smallest Digit in a Number.
// Example:
// Input: 58329
// Output: 2


let num = 58329;

let smallest = 9;

while (num > 0) {

    let digit = num % 10;

    if (digit < smallest) {
        
        smallest = digit;
    }

    num = Math.floor(num / 10);
}

console.log(smallest);