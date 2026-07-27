// Homework 4: Find the Total Price of Products
// Calculate the total bill amount.
// const products = [
//     { name: "Laptop", price: 55000 },
//     { name: "Mouse", price: 1200 },
//     { name: "Keyboard", price: 2500 },
//     { name: "Monitor", price: 18000 }
// ];
// Expected Output
// 76700


const products = [

    { name: "Laptop", price: 55000 },

    { name: "Mouse", price: 1200 },

    { name: "Keyboard", price: 2500 },

    { name: "Monitor", price: 18000 },

];


let result = products.reduce((total,product) =>{

    return total+ product.price;

},0); 

console.log("Total Price of Products : ",result);