const score = 400;
//console.log(score);


const balance = new Number(100);
//console.log(balance)

// console.log(balance.toString().length);
// console.log(balance.toFixed(2)); //gives the number after the decimal

const otherNumber = 1234.657
//console.log(otherNumber.toPrecision(4));


const hundreds = 10000000;
//console.log(hundreds.toLocaleString('en-IN')); // gives comma in Inndia system (1,00,00,000)



//                    ***************Maths*********************

console.log(Math);
console.log(Math.abs(-4));
console.log(Math.round(3.6));
 console.log(Math.floor(4.1));  // below value
console.log(Math.ceil(6.8));   // top number
console.log(Math.max(4,5,8,1));
console.log(Math.min(4,5,8,1));


// console.log(Math.random());  // Gives the value between 0 and 1

// console.log((Math.random()*10)+1);
// console.log((Math.floor(Math.random()*10)+1));


const min = 10;
const max = 20;

console.log(Math.floor(Math.random()*(max-min+1))+min);

