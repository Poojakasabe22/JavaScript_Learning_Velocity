// Q3. Temperature Converter
// Write two callback functions.
// toFahrenheit()
// toCelsius()
// Create
// convertTemperature(temp, callback)
// Call it using both callbacks.




const toFahrenheit = (temp) =>{

console.log((temp*9/5)+32);

};

const toCelsius = (temp) =>{

console.log((temp-32)*5/9);

};

const convertTemperature = (temp,callback) =>{

callback(temp);

};

convertTemperature(30, toFahrenheit);

convertTemperature(86, toCelsius);