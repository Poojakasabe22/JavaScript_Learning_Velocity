// Q18.
// Create
// processName(name, callback)
// Call it using arrow functions to
// Convert to Uppercase
// Convert to Lowercase
// Add "Mr."
// Find Length


let names = "pooja";

const convert = (names,callback) =>{

return callback(names);

};

console.log(convert(names,str=>str.toUpperCase()));

console.log(convert(names,str => str.toLowerCase()));

console.log(convert(names,str => "Ms. "+str));

console.log(convert(names,str => str.length));