//if

// const temp = 40;
// if(temp<50){
//     console.log("less than 50");
// }
// else{
//     console.log("greater than 50");
// }

// < , > ,<=, >=, ==, !=, ===, !==


//  const score = 200;
//  if(score>100){
//     let power = "fly"
//      console.log(`user name : ${power}`);
// }
// console.log(`user nmae : ${fly}`);

// const salary =400
// if( salary > 500){
//     console.log("more than 500");
// }
// else if(salary < 500){
//     console.log("less than 500");
// }
// else {
//     console.log("more than 1K");
    
// }


const userLoggedIn = true ;
const debitCard = true;
const loggedInFromGoogle = false;
const loggedInFromEmail = true;

if (userLoggedIn && debitCard){
//    console.log("allow to buy course");
}
if(loggedInFromGoogle || loggedInFromEmail){
//    console.log("user logged in");
}


// Nullish Coalishing Operator (??): null undefined 

let val1;
val1 = 10 ?? 20;
val1 = null ?? 10;
val1 = undefined ?? 15;
val1 = null ?? 10 ?? 15;

console.log(val1);


// Terniary Operator

// condition ? true : false

const iceCube = 100;
iceCube <= 80 ? console.log("less than 80") : console.log("more than 80");


