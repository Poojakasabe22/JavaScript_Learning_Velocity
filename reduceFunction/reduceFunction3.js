// Homework 3: Find the Average Marks
// Calculate the average marks of all students using reduce().
// const marks = [78, 85, 92, 66, 89];
// Expected Output
// Average = 82


const marks = [ 78,85,92,66,89];

totalMarks = marks.reduce((count, num)=>{

    return count+num;

    // return count;
} ,0);

console.log("Totl Marks : ",totalMarks);

let average = totalMarks/marks.length;

console.log("Average : " , average);
