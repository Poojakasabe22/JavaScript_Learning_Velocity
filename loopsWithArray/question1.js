// 1. Find the longest number (maximum digits).
// Input: [10, 2345, 123, 89]
// Output: 2345



let arr = [10, 2345, 123, 89];

let longest = arr[0];

for (let i = 1; i < arr.length; i++) {

    if (arr[i].toString().length > longest.toString().length) {

        longest = arr[i];

    }
}

console.log(longest);