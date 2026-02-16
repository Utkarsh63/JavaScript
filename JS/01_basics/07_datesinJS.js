let mydate = new Date();
// console.log(mydate.toString());
// console.log(mydate.toDateString());
// console.log(mydate.toLocaleString());
// console.log(typeof mydate);   //object

//let myCreatedDate = new Date(2024 , 1 , 18 ,5 ,3 );
//console.log(myCreatedDate.toDateString());
let myCreatedDate = new Date("10-18-2024")
//console.log(myCreatedDate.toLocaleString());


// let myTimeStamp = Date.now();   // let myTimeStamp = new Date()

// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));

let newDate = new Date();
console.log(newDate);
console.log(newDate.getMonth()+1);
console.log(newDate.getDay());

// console.log(newDate.toLocaleString("default",{
//     weekday: "long",
    
// }))