// Student Profile Formatter
// Store the following information:
// Name = "rahul sharma"
// City = " pune "
// Course = "javascript"
// Email = "RAHUL@GMAIL.COM"
// Your program should:
// Remove extra spaces from the city.
// Convert the name to title case (e.g., Rahul Sharma).
// Convert the course to uppercase.
// Convert the email to lowercase.
// Print the first name.
// Print the last name.
// Print the length of the full name.
// Create a username using the first name and city.
// Print all formatted information in a clean report.


let name = "rahul sharma";

let city = " pune ";

let course = "javascript";

let email = "RAHUL@GMAIL.COM";

city = city.trim();

let words = name.split(" ");

let firstName = words[0].charAt(0).toUpperCase() + words[0].slice(1);

let lastName = words[1].charAt(0).toUpperCase() + words[1].slice(1);

let fullName = firstName + " " + lastName;

course = course.toUpperCase();

email = email.toLowerCase();

let username = firstName + city;

console.log("===== Student Profile =====");

console.log("Name      :", fullName);

console.log("City      :", city);

console.log("Course    :", course);

console.log("Email     :", email);

console.log("First Name:", firstName);

console.log("Last Name :", lastName);

console.log("Name Length:", fullName.length);

console.log("Username  :", username);
