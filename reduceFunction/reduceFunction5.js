// Homework 5: Count Positive and Negative Numbers
// Create an object that stores the count of positive and negative numbers.
// const numbers = [10, -5, 7, -8, 20, -1, 3];
// Expected Output
// {
//     positive: 4,
//     negative: 3
// }




const numbers = [10, -5, 7, -8, 20, -1, 3];

let result = numbers.reduce((count, num) => {


    if (num > 0) {

        count.positive++;

    } else {
        count.negative++;

    }
    return count;


}, {

    positive: 0,
    negative: 0
});

console.log(result);