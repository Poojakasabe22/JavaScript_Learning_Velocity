// Q5. Greeting Users
// Given
// let users = ["Rahul", "Anjali", "Ramesh"];
// Write
// greetUsers(arr, callback)
// Use callback to print
// Hello Rahul
// Hello Anjali
// Hello Ramesh


let users = ["Rahul","Anjali","Ramesh"];

const greetUsers = (arr) =>{

arr.map(user => console.log("Hello  " + user));
};

const greeting = (arr,callback) =>{

    callback(arr);

};

greeting(users,greetUsers);