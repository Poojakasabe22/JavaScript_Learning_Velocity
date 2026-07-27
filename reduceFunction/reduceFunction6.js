// Homework 6: Convert an Array into an Object
// Convert the following array into an object where the key is id and the value is name.
// const users = [
//     { id: 101, name: "Rahul" },
//     { id: 102, name: "Priya" },
//     { id: 103, name: "Amit" }
// ];
// Expected Output
// {
//     101: "Rahul",
//     102: "Priya",
//     103: "Amit"
// }



const users = [
    {
        id: 101, 
        name: "Rahul"

    },

    {
        id: 102, 
        name: "Priya"

    },

    {
        id: 103, 
        name: "Amit"

    }
];

let groupes = users.reduce((acc,word)=>{
      
    acc[users.words];
    
    return word;
    
    
},{});

console.log(groupes);