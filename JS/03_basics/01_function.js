// function sayMyname(){
//     console.log("U");
//     console.log("T");
//     console.log("K");
//     console.log("A");
//     console.log("R");
//     console.log("S");
//     console.log("H");
// }
// sayMyname()

// function addTwoNUm(number1, number2){
//     number1+number2
//     console.log(number1+number2);
// }
// addTwoNUm(2,7)
// addTwoNUm(2,null)
// addTwoNUm(2,"a")


function addTwoNUmber(num1,num2){
    let result = num1+num2
   // return result
   return num1+num2
}
    
const result = addTwoNUmber(6,7)

//console.log("result:", result);

// function loginUserMsg(username){
//     return `${username} just logged in`

// }
// console.log(loginUserMsg("utkarsh"))


function loginUsermsg(username){
    if(!username){
        console.log("please enter a user name")
        return
    }
    return `${username} just logged in `
}
//console.log(loginUsermsg());


function calculateCartprice (...num1){   //spread operator gives values in a array
    return num1
}
///console.log(calculateCartprice(20,45,89))


function calculateCartprice (val1, val2, ...num1){
    return num1
}
console.log(calculateCartprice(20,45,89,4500,890))

const user={
    username: "hitesh",
    price: 500

}
function handleObject(anyobject){
    //console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}

//handleObject(user)
handleObject({
    username: "sam",
    price: 399
})


const myNewArray = [200,45,800,289]

function returnSecondValue(getArray){
    return getArray[1]

}
// console.log(returnSecondValue(myNewArray));
// console.log(returnSecondValue([200,567,98]));
