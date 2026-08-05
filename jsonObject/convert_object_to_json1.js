// Question 1: Convert Object to JSON
// Scenario
// You are sending user information to a server through an API. APIs typically expect data in JSON format.
// Given the following object:
// const user = {
//   id: 101,
//   name: "Rahul",
//   age: 24,
//   city: "Pune"
// };
// Tasks
// Convert the JavaScript object into a JSON string.
// Print the JSON string.
// Print the data type of the converted value.
// Expected Concepts
// JSON.stringify()
// typeof



const user = {

    id: 101,

    name: "Rahul",

    age: 24,

    city: "Pune"

};

const convertjson = JSON.stringify(user);

console.log(convertjson);

console.log(typeof convertjson);

