// Q20.
// Create one generic function
// transform(arr, callback)
// Use arrow functions to produce
// Triple of every number
// Half of every number
// Number + 100
// Number - 50


let numbers = [10, 20 ,30,40,50,60];

const transform =(arr,callback)=>{

return(callback(arr));

};

console.log(transform(numbers,arr=>arr.map(num=>num*3)));

console.log(transform(numbers,arr=>arr.map(num=>num*2)));

console.log(transform(numbers,arr=>arr.map(num=>num/2)));

console.log(transform(numbers,arr=>arr.map(num=>num+100)));

console.log(transform(numbers,arr=>arr.map(num=>num-50)));