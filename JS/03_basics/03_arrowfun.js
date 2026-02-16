const user = {
    username :"utkarsh",
    age : 21,

    welcomeMessage : function(){
        //console.log(`${this.username} , welcome to website`);  //this function refer the current context
        //console.log(this)
        
    }
}
// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

//console.log(this);   // here we recieve the empty object becoz we inside in node environment becoz there is no context global here


// function chai(){
//     let username = "utkarsh"
//     console.log(this)
//     console.log(this.username)   //this gives undefined as we canot use this inside function like we did in object 
// }
// chai()



// const chai = function(){            another way to define function
//     let username = "utkarsh"
//     console.log(this.username)

// }
// chai()


// const chai = () =>{
//     let username = "utkarsh"
//     console.log(this.username)
//     console.log(this);
// }
// chai()


// const addTwo = (num1,num2) => {   explicit return here we use curly bracket and return statement is mandatory
//     return num1+num2
// }

// console.log(addTwo(3,4));


//const addTwo = (num1,num2) =>  num1+num2  // another way to define arrow fun.(Implicit return no neend of return)

//const addTwo = (num1,num2) =>  (num1+num2)   //  same above but here we use parentesis best sytax too much use REACT 
                                             //  (Implicit return no neend of return)

const addTwo = (num1,num2) => ({username: "Utkarsh"})


//console.log(addTwo(3,4));




