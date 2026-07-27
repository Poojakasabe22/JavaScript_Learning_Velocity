// 18.
// Products:
// Laptop
// Keyboard
// Mouse

// Add
// Monitor
// Speaker
// between Laptop and Keyboard.

// Remove the last two elements using splice().


let products =['Laptop','Keyboard','Mouse'];

products.splice(1,0,"Monitor","Speaker")

console.log(products);

products.splice(products.length-2,2);

console.log(products);



