// 44.
// Predict the output.

//Explain why.


let str = "JavaScript";

console.log(str.includes("script")); // false


// includes("script") returns false 
// because includes() is case-sensitive, 
// and "script" (small s) does not exactly 
// match "Script" (capital S) in "JavaScript".