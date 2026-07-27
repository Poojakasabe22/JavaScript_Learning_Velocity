// Part 11: Mini Project -2
// Given:
// let sentence = "JavaScript is Awesome";
// Solve the following:
// Convert the sentence to uppercase.
// Convert it to lowercase.
// Replace "Awesome" with "Powerful".
// Check whether it contains "Java".
// Print the first word.
// Print the last word.
// Count the total number of words.
// Print only "Script" from "JavaScript".
// Create the output:
// I am learning JavaScript.
// Remove all spaces from the sentence.



let sentence = "JavaScript is Awesome";

console.log(sentence.toUpperCase());

console.log(sentence.toLowerCase());

console.log(sentence.replace("Awesome", "Powerful"));

console.log(sentence.includes("Java"));

console.log(sentence.split(" ")[0]);

console.log(sentence.split(" ")[2]);

console.log(sentence.split(" ").length);

console.log(sentence.split(" ")[0].slice(4));

let language = "JavaScript";

console.log("I am learning " + language + ".");

console.log(sentence.replaceAll(" ", ""));