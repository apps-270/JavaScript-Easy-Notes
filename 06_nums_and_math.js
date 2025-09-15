const score= 400;
console.log(score); //400
console.log(typeof(score)); //number

const balance = new Number(100); //number object
console.log(balance); //[Number: 100]

console.log(balance.toString()); //100
console.log(typeof(balance.toString())); //string
console.log(balance.length); //3
console.log(balance.toFixed(2)); //100.00
console.log(balance.toString().length); //3

let number=100;
console.log(number.toPrecision(1)); //1e+2
console.log(number.toPrecision(2));

let money =123.456789;
console.log(money.toPrecision(3)); //123

const hundreds = 100000000000000000000000000000000000000000000000000000000000;
console.log(hundreds.toLocaleString()); //US format commas 100,000,000,000,000,000,000,000,000,000,000,000,000,000,000

const hundreds2= 1000000000000000000000000000000000000000000000000000000000000000000000000000;
console.log(hundreds2.toLocaleString("en-In")); //Indian format commas 10,00,00,00,00,00,00,00,00,00,00,00,00,00,000




//+++++++++++++++++++++++++Math object+++++++++++++++++++++++++++++++++++++


console.log(Math); //Math object with properties and methods
console.log(Math.abs(-4)); //4 //absolute value only for neg- to pos+, pos+ remains the same
console.log(Math.round(4.6)); //5
console.log(Math.round(4.4)); //4
console.log(Math.ceil(4.4)); //5 - rounds up
console.log(Math.floor(4.7)); //4 - rounds down
console.log(Math.min(4,5,6,7,8,-1,-4)); //-4
console.log(Math.max(4,5,6,7,8,-1,-4)); //8
console.log(Math.random()); //random number between 0 and 1
console.log(Math.random()*10); //random number between 0 and 10
console.log(Math.floor(Math.random()*10)+1); //random number between 1 and 10
console.log(Math.floor(Math.random()*10)+1); //random number between 1 and 10

const min=10;
const max=20;
console.log (Math.floor(Math.random()*(max-min+1))+min); //random number between 10 and 20