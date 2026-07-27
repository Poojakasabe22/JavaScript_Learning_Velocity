// 13. Electricity Bill Category
// 0-100 units     -> Low Consumption
// 101-300 units   -> Medium Consumption
// Above 300 units -> High Consumption


let units = 250;

if (units <= 100) {

    console.log("Low Consumption");

} else if (units <= 300) {

    console.log("Medium Consumption");

} else {

    console.log("High Consumption");

}