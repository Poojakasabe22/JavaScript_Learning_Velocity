// Medium Level
// Q6. Build your own map()
// Given
// let numbers = [2,4,6,8,10];
// Create
// modifyArray(arr, callback)
// Use it to create
// Triple of every number
// Half of every number



let numbers = [2,4,6,8,10];

const triple= (arr)=>{

    return arr.map(number=>number*3);
};

const half = (arr)=>{

    return arr.map(number=>number/2);

};

const modifyArray =(arr,callback)=>{

    return callback(arr);

};

console.log(modifyArray( numbers, triple));

console.log(modifyArray( numbers, half));