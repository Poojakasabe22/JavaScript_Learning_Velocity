// Q14.
// Convert every number into
// Value : 10

// Value : 20

// Value : 30
// using an arrow function.


let numbers =[10,20,30];

const convertValue = (arr)=>{

    return arr.map(numbers=>"value: "+numbers);
};

console.log(convertValue(numbers));