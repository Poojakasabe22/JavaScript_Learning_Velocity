// Q10. Area Calculator
// Create callback functions
// squareArea()
// rectangleArea()
// circleArea()
// Use
// findArea(callback)


const squareArea = (side) =>{

return side*side;
};

const rectangleArea = (length,width) =>{

    return  length*width;
} ;

const circleArea = (radius) =>{

return Math.PI * radius*radius;

};

const finalArea = (message,callback,...num)=>{

    console.log(message);

    return callback(...num);


};

console.log(finalArea("Square Area : ",squareArea,5));

console.log(finalArea("Rectangle Area : ",rectangleArea,6,6));

console.log(finalArea("Circle  Area : ",circleArea,7));


