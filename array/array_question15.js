// 15 Verify that using slice() does not modify the original array.

let arr =[1,2,3,4,5,6];

let result = arr.slice(0 ,5);

console.log("new array :" ,result)

console.log("original array :" ,arr);



