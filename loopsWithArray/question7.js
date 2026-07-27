// 7. Find the equilibrium index
// An equilibrium index is an index where:
// sum of left elements = sum of right elements
// Example:
// Input: [1, 3, 5, 2, 2]
// Output: 2
// Explanation:
// Left Sum  = 1 + 3 = 4
// Right Sum = 2 + 2 = 4
// Therefore, index 2 is the equilibrium index.


let arr = [1, 3, 5, 2, 2];

let totalSum = 0;

let leftSum = 0;

let index = -1;

for (let i = 0; i < arr.length; i++) {

    totalSum = totalSum + arr[i];
}

for (let i = 0; i < arr.length; i++) {

    totalSum = totalSum - arr[i];

    if (leftSum === totalSum) {

        index = i;
        
        break;
    }

    leftSum = leftSum + arr[i];
}

console.log(index);