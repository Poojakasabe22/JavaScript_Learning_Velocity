// Q2. Calculator using Callback
// Write functions
// addition()
// subtraction()
// Create
// performOperation(callback)
// Call it with both functions.



const addition = () => {
    console.log(10 + 20);

};

const subtraction = () => {

    console.log(50 - 4);
};

const performOperation = (callback) => {
    callback();

};

performOperation(addition);

performOperation(subtraction);