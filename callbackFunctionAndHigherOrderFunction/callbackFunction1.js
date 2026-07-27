// Homework - Callback Functions & Higher Order Functions
// Easy Level
// Q1. Welcome Message
// Create a function welcome() that prints:
// Welcome to JavaScript
// Create another function startClass(callback) that calls the callback 3 times.
// Expected Output
// Welcome to JavaScript
// Welcome to JavaScript
// Welcome to JavaScript



const welcome = () =>{

    console.log(" Welcome to JavaScript");
};


const startClass = (callback)=>{


     callback();
     callback();
     callback();
}

startClass(welcome);