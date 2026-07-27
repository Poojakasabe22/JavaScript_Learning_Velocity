// Q8.
// Write an arrow function that checks whether a number is positive or negative.


// const number = (num) =>{

//     return num>0  ? "positive" : "negative";
      
//     };

//     console.log(number(-20));



const show = (num) =>{

    if(num>0){

        return "positive";
    }
    else{
         return "negative";
    }
}

console.log(show(-5));