// Real-Time Scenario Questions (Interview Style)
// 41. Netflix Subscription
// Age >= 18 and subscription active
// → Allow access
// Else
// → Access denied


let age = 22;
let subscription = true;

let result = age >= 18 && subscription ? "Allow Access": "Access Denied";

console.log(result);