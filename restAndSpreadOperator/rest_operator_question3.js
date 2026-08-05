// 3. Dynamic Shopping Cart Total (Rest Operator)
// Scenario
// A shopping cart can contain any number of item prices. Create a function that accepts unlimited prices and returns the total amount.
// cartTotal(100, 200, 300);
// cartTotal(50, 20);
// cartTotal(1000);
// Expected Output
// 600
// 70
// 1000


function cartTotal(...prices){

    let total = 0;

    for(let i=0;i<prices.length;i++){

     total += prices[i];
    }

    console.log(total);
}

cartTotal(100,200,300);
cartTotal(50,20);
cartTotal(1000);