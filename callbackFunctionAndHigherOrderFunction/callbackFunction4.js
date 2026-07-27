// Q4. Salary Calculator
// Given
// let salary = 50000;
// Create callback functions
// addBonus
// deductTax
// Use
// calculateSalary(salary, callback)

let salary = 50000;

const addBonus = (salary) =>{

    console.log(salary+1000);
};

const deductTax = (salary)=>{

    console.log(salary-5000);
};

const calculateSalary = (salary,callback)=>{

callback(salary)    ;
};

calculateSalary(salary,addBonus);

calculateSalary(salary,deductTax);
