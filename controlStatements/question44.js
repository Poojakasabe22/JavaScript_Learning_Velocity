// 44. Bank Loan Eligibility
// Salary >= 30000
// AND
// Credit Score >= 700
// → Eligible


let salary = 45000;
let creditScore = 750;

let result = salary >= 30000 && creditScore >= 700? "Eligible" : "Not Eligible";

console.log(result);