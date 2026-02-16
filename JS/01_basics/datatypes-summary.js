// Primitive 
// 7 types : String , number , boolean , null , undefined , symbol ,bigInt

// const score = 100;
// const scoreValue = 100.3;

// const outsideTemp = null;
// let userEmail;

// const id = Symbol('123')
// const anotherId = Symbol('123')

// console.log(id === anotherId);

// const bigNumber = 345627363738n;

// // Reference (Non-primitive)

// // array ; objects ; function 
// const heroes = ["superman" , "batman" , "ironman"];

// let myObj = {
//     name : "utkarsh",  //all thing which are inside curly bracket is objects
//     age : 18,
// }


// const myFunction= function(){
//     console.log("hello world");
// }

// console.log(typeof myFunction);
// console.log(typeof myObj);
// console.log(typeof heroes);

// console.log(typeof bigNumber);
// console.log(typeof id);


     //+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
               // stack(Primitive) ,  Heap(Non-Primitive)    

//  let myYoutubename = "stellar";
//  let anothername = myYoutubename;
 
//   anothername = "sattelite";

//   console.log(anothername);
//   console.log(myYoutubename);
  
  let userone = {
     email: "user@gmail.com",
     upi : "user@ybl",
  }

  let usertwo = userone 

  usertwo.email = "utkarsh@google.com"

  console.log(userone.email);
  console.log(usertwo.email);
  