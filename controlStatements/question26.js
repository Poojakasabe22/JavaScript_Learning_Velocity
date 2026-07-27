// 26. Payment Method
// UPI         -> Payment Successful
// CARD        -> Processing Payment
// NETBANKING  -> Redirecting to Bank


let payment = "UPI";

switch (payment) {

    case "UPI":
        console.log("Payment Successful");
        break;

    case "CARD":
        console.log("Processing Payment");
        break;

    case "NETBANKING":
        console.log("Redirecting to Bank");
        break;

    default:
        console.log("Invalid Payment Method");

}