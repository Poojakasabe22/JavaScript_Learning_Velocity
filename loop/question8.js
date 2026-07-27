// 8. Print all Prime Numbers between 1 and N.
// Example:
// Input: 20
// Output: 2 3 5 7 11 13 17 19

let n = 20;

for (let num = 2; num <= n; num++) {

    let isPrime = true;

    for (let i = 2; i < num; i++) {

        if (num % i === 0) {

            isPrime = false;

            break;
        }
    }

    if (isPrime) {
        
        console.log(num);
    }
}