// Q9. String Modifier
// Given
// let names = ["amit","rohit","pooja"];
// Using callback function
// Create
// Uppercase
// Lowercase
// Add Mr./Ms.



let names = ["amit","rohit","pooja"];

const uppercase = (arr)=>{

return arr.map(name=>name.toUpperCase());
};

const lowercase = (arr)=>{

    return arr.map(name=>name.toLowerCase());
};

const add = (arr) =>{

    return arr.map(name=>"Mr/Ms : " + name);
};

const finalConvertNames = (arr,callback) =>{

return callback(arr);
};

console.log(finalConvertNames(names,uppercase));

console.log(finalConvertNames(names,lowercase));

console.log(finalConvertNames(names,add));
