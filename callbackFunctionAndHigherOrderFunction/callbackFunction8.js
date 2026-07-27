// Q8. Student Marks
// Given
// let marks = [35,48,70,90,22];
// Using callback function create new arrays
// Grace marks (+5)
// Percentage (out of 100)
// Double marks


let marks = [35,48,70,90,22];

const graceMarks = (arr)=>{

    return arr.map(marks=>marks+5);
}

const percentage = (arr)=>{

    return arr.map(marks=>marks+ "%");

}

const doubleMarks = (arr)=>{

    return arr.map(marks=>marks*2);
};


const final = (message,arr,callback)=>{

    console.log(message);
return callback(arr);
};

console.log(final("Grace Marks",marks,graceMarks));

console.log(final("Percentage Marks",marks,percentage));

console.log(final("Double Marks",marks,doubleMarks));
