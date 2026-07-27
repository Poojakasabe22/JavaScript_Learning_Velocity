// 3. Find the sum of all prime numbers in an array.
// Input: [2, 4, 5, 6, 7]
// Output: 14


let arr = [2, 4, 5, 6, 7];

let sum = 0;

for (let i = 0; i < arr.length; i++) {

    let num = arr[i];

    let isPrime = true;

    if (num < 2) {

        isPrime = false;
    }

    for (let j = 2; j < num; j++) {

        if (num % j === 0) {

            isPrime = false;

            break;
        }
    }

    if (isPrime) {
        
        sum = sum + num;
    }
}

console.log(sum);