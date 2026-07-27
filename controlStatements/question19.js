// 19. Income Tax Category
// 0 - 3 Lakhs      -> No Tax
// 3 - 7 Lakhs      -> 5% Tax
// 7 - 10 Lakhs     -> 10% Tax
// Above 10 Lakhs   -> 20% Tax


let income = 650000;

if (income <= 300000) {

    console.log("No Tax");

} else if (income <= 700000) {

    console.log("5% Tax");

} else if (income <= 1000000) {

    console.log("10% Tax");

} else {

    console.log("20% Tax");

}