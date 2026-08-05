// Question 3: Find Invalid JSON
// Scenario
// A junior developer has written the following JSON examples. Some are valid, while others are not.
// Identify which ones are valid JSON and explain why the invalid ones fail.


/*
 A
{                   
    "name":"John",  // VALID JSON :- because Keys and string values use double quotes
    "age":25
}

 B
{
    name:"John", // INVALID JSON :- because keys are not enclosed in double quotes
    age:25
}

 C
{
    "name":"John", //INVALID JSON :- because Contains a trailing comma after the last property
    "age":25,
}

 D
{
    "name":"John",  // VALID JSON :- Boolean values are allowed and JSON syntax is correct.
    "isStudent":true
}
*/
