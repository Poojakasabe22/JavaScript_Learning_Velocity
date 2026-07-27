// 5. Find the first palindrome number in an array.
// Input: [12, 45, 121, 33]
// Output: 121


let arr = [12, 45, 121, 33];

let palindrome = 0;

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

        palindrome = original;
        
        break;
    }
}

console.log(palindrome);