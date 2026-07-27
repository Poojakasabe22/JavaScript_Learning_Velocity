// Mini Project (Real-Time) -1
// Student Management System
// Create an array of students.
// Initially:
// Rahul
// Amit
// Sneha
// Priya
// Rohan
// Perform the following operations:
// Add Ankit at the end.
// Add Neha at the beginning.
// Remove the last student.
// Remove the first student.
// Replace Amit with Karan.
// Create a backup of the first three students.
// Print:
// Original array
// Backup array
// Total students
// First student
// Last student
// Check whether the student list is an array.



let students = ['rahul','amit','snhea','priya','rohan'];



students.push('ankit');
console.log(students);

students.unshift('neha');
console.log(students);

students.pop();
console.log(students);

students.shift();
console.log(students);

students.splice(1,1,'karan');
console.log(students);

let backup = students.slice(0,3);
console.log(backup);

let totalStudents = students.length ;
console.log(totalStudents);


console.log(students[0]);

console.log(students[students.length-1]);

console.log("Is Array:", Array.isArray(students));




