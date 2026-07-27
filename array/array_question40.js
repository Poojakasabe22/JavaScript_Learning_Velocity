// 40.
// Predict the output.
// Explain why both outputs are different.

console.log(typeof []); //  object
console.log(Array.isArray([])); // true

// "typeof [] gives object 
// because JavaScript treats arrays as objects. 
// Array.isArray([]) gives true 
// because it is designed specifically 
// to check whether a value is an array.
//  So both outputs are different 
//  because they perform different checks."

