// Q15
// Check whether any product costs more than ₹5000.


let productsCoasts = [2000,4567,6000,3456,9876];

let result = productsCoasts.some(costs =>costs>5000);

console.log("product costs more than ₹5000 : ", result);