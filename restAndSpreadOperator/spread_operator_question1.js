// 1. Updating User Profile (Spread Operator)
// Scenario
// You are building a user profile page. When the user updates their city, you should not mutate the original object. Instead, create a new object with the updated city.
// const user = {
//   id: 101,
//   name: "John",
//   city: "Delhi"
// };

// // Update city to "Mumbai"
// Expected Output
// {
//   id: 101,
//   name: "John",
//   city: "Mumbai"
// }


const user ={

    id: 101,
    name: "john",
    city: "Delhi"
};

const user1 = {...user};

console.log(user1);

const updated ={

    ...user,
    city: "Mumbai"
};

console.log(updated);