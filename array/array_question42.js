// Mini Project (Real-Time) - 2
// E-Commerce Cart Management
// Create a shopping cart:
// Laptop
// Mouse
// Keyboard
// Monitor
// Headphones
// Perform the following operations:
// Add Webcam at the end.
// Add USB Hub at the beginning.
// Remove Keyboard.
// Replace Mouse with Wireless Mouse.
// Create a backup of the first four products.
// Print:
// Total products
// First product
// Last product
// Backup products
// Final shopping cart





let cart = [
    "Laptop",
    "Mouse",
    "Keyboard",
    "Monitor",
    "Headphones"
];

cart.push("Webcam");

cart.unshift("USB Hub");

let keyboardIndex = cart.indexOf("Keyboard");

cart.splice(keyboardIndex, 1);

let mouseIndex = cart.indexOf("Mouse");

cart.splice(mouseIndex, 1, "Wireless Mouse");

let backupProducts = cart.slice(0, 4);

console.log("Total Products:", cart.length);

console.log("First Product:", cart[0]);

console.log("Last Product:", cart[cart.length - 1]);

console.log("Backup Products:", backupProducts);

console.log("Final Shopping Cart:", cart);