const coding = ["js", "ruby", "java", "python", "cpp"]

coding.forEach(function (val){
    // console.log(val);

})

coding.forEach((item) =>  {
    console.log(item);

})

// We can write for function also

// function printme(item){
//     console.log(item);
    
// }

// coding.forEach(printme)


// coding.forEach((item, index, arr) => {
//     console.log(item, index , arr);
    
// })

// //  Imp : Here we declare object under array and then by using forEach method we display language name 

// const myCoding = [
//     {
//         languageName : "Java",
//         languagefileName : "Java"
//     },
//     {
//         languageName : "python",
//         languagefileName : "py"
//     },
//     {
//         languageName : "Javascript",
//         languagefileName : "Js"
//     }
// ]
// myCoding.forEach((item) => {
//     console.log(item.languageName);
    
// })