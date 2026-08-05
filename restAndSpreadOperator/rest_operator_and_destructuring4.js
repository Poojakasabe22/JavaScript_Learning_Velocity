// 4. Extract User Information (Rest Operator + Destructuring)
// Scenario
// Your application receives a user object, but an API only needs the user's name. Store the remaining properties in another object.
// const user = {
//   id: 1,
//   name: "Alice",
//   email: "alice@gmail.com",
//   role: "Admin"
// };

// // Extract name
// Expected Output
// name
// // "Alice"

// remainingDetails
// {
//   id: 1,
//   email: "alice@gmail.com",
//   role: "Admin"
// }


const user = {

    id: 1,

    name: "Alice",

    email: "alice@gmail.com",

    role: "Admin"

};

const { name, ...remainingDetails } = user;

console.log(name);

console.log(remainingDetails);

