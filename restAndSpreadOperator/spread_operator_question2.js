// 2. Combining Product Lists (Spread Operator)
// Scenario
// An e-commerce website receives products from two APIs. Merge both product lists into a single array without modifying the original arrays.
// const electronics = ["Laptop", "Mobile"];
// const accessories = ["Mouse", "Keyboard"];

// // Merge them
// Expected Output
// [
//   "Laptop",
//   "Mobile",
//   "Mouse",
//   "Keyboard"
// ]


const  electronics =["Laptop","Mobile"];

const accessories =["Mouse","Keyboard"];

const result =[...electronics,...accessories];

console.log([result]);