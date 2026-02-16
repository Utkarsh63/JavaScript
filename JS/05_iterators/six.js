const coding = ["js", "ruby", "java", "python", "cpp"]

const values = coding.forEach((item) => {
    console.log(item);
    return item
    
})

console.log(values);



//******************************  FILTER   ************************/

const Mynum = [0,1,2,3,4,5,6,7,8,9,10]

// const newNum = Mynum.filter( (num) => num > 5)   // in this firstly we define callback fun. then  give cond.
// console.log(newNum);


const newNum = Mynum.filter( (num) => {
    return num > 5;
})                          //       here if we open scope{} / apply parenthisis then we have to
                           //          write return to display it 
console.log(newNum);


// By using foreach loop

// const newNum = []

//  newNum.forEach( (num) => {
//     if (num > 4){
//         newNum.push(num)
//     }
//  })

// console.log(newNum);
 


