// 47. Cinema Ticket Pricing
// Age < 12  -> ₹100
// Age < 60  -> ₹200
// Age >= 60 -> ₹150


let age = 25;

let result =
    age < 12 ? "Ticket Price ₹100": age < 60 ? "Ticket Price ₹200": "Ticket Price ₹150";

console.log(result);