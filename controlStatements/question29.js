// 29. Day Type
// Saturday, Sunday -> Weekend
// Others -> Weekday


let day = "Saturday";

switch (day) {

    case "Saturday":
    case "Sunday":
        console.log("Weekend");
        break;

    default:
        console.log("Weekday");

}