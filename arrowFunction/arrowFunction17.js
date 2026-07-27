// 17.
// Given
// let salary = 45000;
// Use arrow functions to
// Add Bonus
// Deduct Tax
// Add HRA
// Calculate PF
// using one generic function.


let salary = 45000;

const calculateSalary =(salary,callback)=>{

return callback(salary);
};

console.log(calculateSalary(salary,sal=>sal+1000));

console.log(calculateSalary(salary,abc=>abc-1000));
