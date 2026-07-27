// Q7. Discount Calculator
// Given
// let prices = [100,200,300,400];
// Using one generic callback function, create
// 10% Discount
// 20% Discount
// GST 18%


let prices = [100,200,300,400];

const discount10 = (arr)=>{

    return arr.map(price=>price-(price*10/100));
};

const discount20 = (arr)=>{

    return arr.map(price => price-(price*20/100));
};

const discount18 =(arr)=>{

    return arr.map(price => price-(price*18/100));

};

const discountCalculator =(message,arr,callback)=>{
    console.log(message);
    return callback(arr);
};

console.log(discountCalculator("10% Discount",prices,discount10));

console.log(discountCalculator("20% Discount",prices,discount20));

console.log(discountCalculator("18% Discount",prices,discount18));