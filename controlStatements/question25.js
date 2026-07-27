// 25. User Role System
// admin    -> Full Access
// manager  -> Medium Access
// employee -> Basic Access
// guest    -> Limited Access


let role = "manager";

switch (role) {

    case "admin":
        console.log("Full Access");
        break;

    case "manager":
        console.log("Medium Access");
        break;

    case "employee":
        console.log("Basic Access");
        break;

    case "guest":
        console.log("Limited Access");
        break;

    default:
        console.log("Invalid Role");

}