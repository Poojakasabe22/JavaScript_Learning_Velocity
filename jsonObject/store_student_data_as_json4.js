// Question 4: Store Student Data as JSON
// Scenario
// Create a JavaScript object representing a student.
// The object should contain:
// id
// name
// course
// marks
// isPassed
// Tasks
// Create the object.
// Convert it into a JSON string.
// Convert the JSON string back into an object.
// Print the student's name and marks.
// Expected Concepts
// Object creation
// JSON.stringify()
// JSON.parse()


let student = {

    id: 101,

    name:"pooja",

    course:"MERN Stack",

    marks:100,

    isPassed:true
}

let result1 = JSON.stringify(student);

console.log(result1);

let result2 = JSON.parse(result1);

console.log(result2);

console.log("Name : ",result2.name);

console.log("Marks : ",result2.marks);