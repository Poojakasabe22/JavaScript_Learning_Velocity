// 2. Count how many palindrome numbers are present in the array.
// Input: [121, 45, 111, 123]
// Output: 2



let arr = [121, 45, 111, 123];

let count = 0;

for (let i = 0; i < arr.length; i++) {

    let num = arr[i];

    let original = num;

    let reverse = 0;

    while (num > 0) {

        let digit = num % 10;

        reverse = (reverse * 10) + digit;

        num = Math.floor(num / 10);
    }

    if (original === reverse) {
        
        count++;
    }
}

console.log(count);