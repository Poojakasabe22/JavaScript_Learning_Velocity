// 4. Count how many Armstrong numbers are present in the array.
// Input: [153, 370, 123]
// Output: 2


let arr = [153, 370, 123];

let count = 0;

for (let i = 0; i < arr.length; i++) {

    let num = arr[i];

    let original = num;

    let sum = 0;

    let digits = num.toString().length;

    while (num > 0) {

        let digit = num % 10;

        sum = sum + (digit ** digits);

        num = Math.floor(num / 10);
    }

    if (sum === original) {
        
        count++;
    }
}

console.log(count);