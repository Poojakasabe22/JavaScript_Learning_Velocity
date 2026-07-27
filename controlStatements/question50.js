// 50. E-Commerce Order Status
// PLACED
// SHIPPED
// OUT_FOR_DELIVERY
// DELIVERED
// CANCELLED
// Use switch to display the proper message.


let orderStatus = "SHIPPED";

switch (orderStatus) {

    case "PLACED":
        console.log("Your order has been placed successfully.");
        break;

    case "SHIPPED":
        console.log("Your order has been shipped.");
        break;

    case "OUT_FOR_DELIVERY":
        console.log("Your order is out for delivery.");
        break;

    case "DELIVERED":
        console.log("Your order has been delivered.");
        break;

    case "CANCELLED":
        console.log("Your order has been cancelled.");
        break;

    default:
        console.log("Invalid Order Status.");
}