// Question 5: Build a Product Catalog
// Scenario
// An e-commerce application stores products in a JSON string received from a backend service.
// const products = `[
//   {
//     "id":1,
//     "name":"Laptop",
//     "price":50000
//   },
//   {
//     "id":2,
//     "name":"Mouse",
//     "price":800
//   },
//   {
//     "id":3,
//     "name":"Keyboard",
//     "price":1500
//   }
// ]`;
// Tasks
// Convert the JSON string into a JavaScript array.
// Print the names of all products using a loop.
// Find the total price of all products.
// Print the product with the highest price.
// Expected Concepts
// JSON.parse()
// Arrays of objects
// Loops
// reduce()
// Object property access




const products = `[
  {
    "id":1,
    "name":"Laptop",
    "price":50000
  },
  {
    "id":2,
    "name":"Mouse",
    "price":800
  },
  {
    "id":3,
    "name":"Keyboard",
    "price":1500
  }
]`;

console.log("Type Of Products", typeof products);

const productList = JSON.parse(products);

console.log(productList);

console.log("Type of Product List : ", typeof productList);

for (let i = 0; i < productList.length; i++) {

    console.log(productList[i].name);

}

const totalPrice = productList.reduce((acc, product) => {

    return acc + product.price;

}, 0);

console.log("Total Price : ", totalPrice);

let highestProduct = productList[0];

for (let i = 1; i < productList.length; i++) {

    if (productList[i].price > highestProduct.price) {

        highestProduct = productList[i];

    }

}
console.log("Higest Product Price : ", highestProduct);

console.log("Heigest Product Name : ", highestProduct.name);