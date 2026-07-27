// Q9.
// Write an arrow function that returns the reverse of a string.
// Example
// "hello"

// Output

// "olleh"


const reverse = ( str) =>{

return str.split("").reverse().join("");
};

console.log(reverse("hello"));