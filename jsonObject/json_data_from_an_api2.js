// Question 2: Read JSON Data from an API
// Scenario
// Your application receives the following JSON response from a server.
// const response = '{"id":1,"name":"Laptop","price":55000}';
// Tasks
// Convert the JSON string into a JavaScript object.
// Print the product name.
// Print the product price.
// Print the data type after conversion.
// Expected Concepts
// JSON.parse()
// Object property access



const response = '{"id":1,"name":"Laptop","price":55000}';

const product = JSON.parse(response);

console.log(product);

console.log(product.name);

console.log(product.price);

console.log(typeof product);